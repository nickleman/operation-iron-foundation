from app.models.training import Phase, PhaseWithWorkouts, Workout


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


async def get_all_phases(db) -> list[Phase]:
    """
    Get all phases from the database.
    Args:
        db: The database session.
    """
    phases: list[Phase] = []
    async for phase in db["phases"].find():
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


async def get_phase_with_workouts(db, phase_number: int) -> Phase | None:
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
        { "$limit": 1},
        # 2. Look up and aggregate matching documents from the trainings collection
        {
            "$lookup": {
                "from": "trainings",
                "let": {"phaseId": "$phase"},
                "pipeline": [
                    # Match trainings matching the phase ID
                    {"$match": {"$expr": {"$eq": ["$phase", "$$phaseId"]}}},
                    # Sort individual trainings by day
                    {"$sort": {"day": 1}},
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
    return PhaseWithWorkouts(**results[0]) if results else None
