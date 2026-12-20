import math

from pymongo.asynchronous.database import AsyncDatabase

from app.models.assessment import Assessment
from app.models.exercise import Exercise
from app.models.records import AssessmentData
from app.models.training import Phase, PrescriptionType, Workout
from app.services import assessment_services, exercise_services, records_services
from app.views.training import PhaseWithWorkouts


async def get_all_workouts(db):
    """
    Get all workouts from the database.
    Args:
        db: The database session.
    """
    workouts: list[Workout] = []
    async for workout in db["workouts"].find():
        workouts.append(Workout(**workout))
    return workouts


async def get_all_workouts_in_phase(db, phase_number: int):
    """
    Get all workouts from the database.
    Args:
        db: The database session.
        phase_number: The phase number to retrieve.
    """
    workouts: list[Workout] = []
    async for workout in db["workouts"].find({"phase": phase_number}):
        workouts.append(Workout(**workout))
    return workouts


async def get_workout_by_slug(db, slug: str) -> Workout | None:
    """
    Get {slug} workout from the database.
    Args:
        db: The database session.
        slug: The slug of the workout to retrieve
    """
    response = await db["workouts"].find_one({"slug": slug})
    if response is None:
        return None
    return Workout(**response)


async def get_workout_by_slug_with_exercises(
    db, slug: str
) -> tuple[Workout | None, dict[str, Exercise]]:
    """
    Get {slug} workout from the database.
    Args:
        db: The database session.
        slug: The slug of the workout to retrieve
    """
    response = await db["workouts"].find_one({"slug": slug})
    if not response:
        return None, {}
    workout = Workout(**response)
    slugs = [
        exercise.exercise for block in workout.blocks for exercise in block.exercises
    ]
    slugs.extend(
        [exercise.exercise for exercise in workout.supplemental.exercises]
        if workout.supplemental
        else []
    )
    exercises = await exercise_services.get_exercises_by_slugs(db, slugs)

    return workout, exercises


async def get_prev_and_next_workouts(
    db, current_workout: Workout
) -> tuple[Workout | None, Workout | None]:
    """
    Get the previous and next workouts in the same phase as the current workout.
    Args:
        db: The database session.
        current_workout: The current workout to find the previous and next workouts for.
    """
    prev_workout = await db["workouts"].find_one(
        {
            "phase": current_workout.phase,
            "$or": [
                # 1. Earlier day in the SAME week
                {
                    "week": current_workout.week,
                    "day": {"$lt": current_workout.day},
                },
                # 2. Any day in an EARLIER week of this phase
                {
                    "week": {"$lt": current_workout.week},
                },
            ],
        },
        sort=[("week", -1), ("day", -1)],
    )
    next_workout = await db["workouts"].find_one(
        {
            "phase": current_workout.phase,
            "$or": [
                # 1. Later day in the SAME week
                {
                    "week": current_workout.week,
                    "day": {"$gt": current_workout.day},
                },
                # 2. Any day in a SUBSEQUENT week of this phase
                {
                    "week": {"$gt": current_workout.week},
                },
            ],
        },
        sort=[("week", 1), ("day", 1)],
    )
    return (
        Workout(**prev_workout) if prev_workout else None,
        Workout(**next_workout) if next_workout else None,
    )


async def get_all_phases(db) -> list[Phase]:
    """
    Get all phases from the database, ordered by phase number.
    Args:
        db: The database session.
    """
    phases: list[Phase] = []
    async for phase in db["phases"].find(sort=[("phase", 1)]):
        phases.append(Phase(**phase))
    return phases


async def get_phase(db, phase_number: int) -> Phase | None:
    """
    Get specific phase information from the database.
    Args:
        db: The database session.
        phase_number: The phase number to retrieve.
    """
    phase_dict = await db["phases"].find_one({"phase": phase_number})
    return Phase(**phase_dict) if phase_dict else None


async def get_phase_with_workouts(db, phase_number: int) -> PhaseWithWorkouts | None:
    """
    Get specific phase information from the database.
    Args:
        db: The database session.
        phase_number: The phase number to retrieve.
    """
    # Define the aggregation pipeline
    pipeline = [
        # 1. Find the target phase document
        {"$match": {"phase": phase_number}},
        # 1a. Only need one document so stop scanning
        {"$limit": 1},
        # 2. Look up and aggregate matching documents from the trainings collection
        {
            "$lookup": {
                "from": "workouts",
                "let": {"phaseId": "$phase"},
                "pipeline": [
                    # Match trainings matching the phase ID
                    {"$match": {"$expr": {"$eq": ["$phase", "$$phaseId"]}}},
                    # Sort individual trainings by day
                    {"$sort": {"day": 1}},
                    # Attach the matching workout record (if any) from records
                    {
                        "$lookup": {
                            "from": "records",
                            "let": {"workoutSlug": "$slug"},
                            "pipeline": [
                                {
                                    "$match": {
                                        "$expr": {
                                            "$and": [
                                                {"$eq": ["$record_type", "workout"]},
                                                {"$eq": ["$slug", "$$workoutSlug"]},
                                            ]
                                        }
                                    }
                                },
                                {"$limit": 1},
                            ],
                            "as": "workout_data",
                        }
                    },
                    # Turn the 0-or-1 element array into a single object (or null)
                    {"$set": {"workout_data": {"$first": "$workout_data"}}},
                    # Group by week
                    {"$group": {"_id": "$week", "workouts": {"$push": "$$ROOT"}}},
                    # Clean up the keys: rename _id to week
                    {"$project": {"_id": 0, "week": "$_id", "workouts": 1}},
                    # Sort the weeks in ascending order
                    {"$sort": {"week": 1}},
                ],
                "as": "weeks",
            }
        },
    ]

    # Execute the aggregation on the phases collection
    cursor = await db.phases.aggregate(pipeline)
    results = await cursor.to_list(length=1)  # Get the first result
    phase = PhaseWithWorkouts(**results[0]) if results else None
    if phase is None:
        return None
    # Flatten all workouts into a single sequence
    all_workouts = [workout for week in phase.weeks for workout in week.workouts]
    phase.total_workouts = len(all_workouts)
    phase.completed_workouts = sum(
        1
        for workout in all_workouts
        if workout.workout_data and workout.workout_data.mission_data.completed
    )
    phase.progress = (
        min(100, round(phase.completed_workouts / phase.total_workouts * 100))
        if phase.total_workouts > 0
        else 0
    )
    for workout in all_workouts:
        if phase.next_workout is None and (
            workout.workout_data is None
            or not workout.workout_data.mission_data.completed
        ):
            phase.next_workout = workout
        if workout.workout_data and workout.workout_data.mission_data.completed:
            phase.last_workout = workout

    return phase


async def get_assessment_by_workout(db, workout: Workout) -> Assessment | None:
    """
    Get the assessment associated with a specific workout.
    Args:
        db: The database session.
        workout: The workout to find the associated assessment for.
    """
    if workout.type != "assessment" or workout.assessment_id is None:
        return None
    return await assessment_services.get_assessment_by_slug(db, workout.assessment_id)


async def adjust_workout_from_basis(db: AsyncDatabase, workout: Workout) -> Workout:
    """
    Adjust the workout based on the basis workout.
    Args:
        db: The database session.
        workout: The workout to adjust.
        basis_workout: The basis workout to adjust from.
    """
    # Adjust the blocks
    assessment_cache: dict[tuple[str, ...], AssessmentData | None] = {}
    for block in workout.blocks:
        for exercise in block.exercises:
            basis = exercise.basis
            if basis:
                assessment_ids = tuple(
                    i
                    for i in (basis.prefer_assessment_id, basis.assessment_id)
                    if i is not None
                )
                if assessment_ids in assessment_cache:
                    assessment = assessment_cache[assessment_ids]
                else:
                    assessments = await records_services.get_assessment_data_by_slugs(
                        db, assessment_ids
                    )
                    preferred_assessment = assessments.get(basis.prefer_assessment_id)
                    alternate_assessment = assessments.get(basis.assessment_id)
                    assessment = None
                    if preferred_assessment:
                        assessment = preferred_assessment
                        if alternate_assessment:
                            assessment = assessment.merge(alternate_assessment)
                    elif alternate_assessment:
                        assessment = alternate_assessment
                    assessment_cache[assessment_ids] = assessment

                # If no basis assessment is found, set the exercise target to the
                # minimum value and mark it as authored
                if assessment is None:
                    exercise.target = basis.min
                    exercise.type = PrescriptionType.authored
                    continue
                basis_result = assessment.assessment_record[basis.exercise]
                if basis_result is None:
                    exercise.target = basis.min
                    exercise.type = PrescriptionType.authored
                    continue

                rounding_step = basis.round or 1
                raw = (basis_result if basis_result else 0) * basis.percent / 100
                # Use floor tom mimick javascripts always round .5 up.
                rounded = math.floor(raw / rounding_step + 0.5) * rounding_step
                clamped = int(
                    max(min(rounded, basis.max if basis.max else math.inf), basis.min)
                )

                exercise.target = clamped
                exercise.type = (
                    PrescriptionType.scaled
                    if basis_result
                    else PrescriptionType.authored
                )
                exercise.scaling_info = (
                    f" · scaled from your {exercise.exercise} result ({basis_result})"
                )

    return workout


# Load training data
def load_training_history():
    """Load training history data"""
    # This is a mock implementation - in a real app this would load from a database
    return []


def load_training_bests():
    """Load personal bests data"""
    # This is a mock implementation - in a real app this would load from a database
    return {"pushUpBest": "50", "airSquatBest": "30", "plankBest": "2:45"}
