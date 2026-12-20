from fastapi import APIRouter, Request  # , Depends, HTTPException
from fastapi.responses import HTMLResponse

from app.database import get_database
from app.dependencies import DisplayTZ
from app.resources import templates

from ..models.records import AssessmentData, WorkoutData
from ..services import records_services, training_services

training_router = APIRouter(
    prefix="/training",
    tags=["training"],
)


@training_router.get("/", response_class=HTMLResponse)
async def read_training_index(request: Request):
    """Training program index page"""
    phases = await training_services.get_all_phases(get_database())
    return templates.TemplateResponse(
        request,
        "training/index.jinja",
        {
            "title": "Training Program",
            "description": "Military-style bodyweight training program for Operation Iron Foundation.",
            "section": "Training Program",
            "phases": phases,
        },
    )


@training_router.get("/progress/", response_class=HTMLResponse)
async def read_training_progress(request: Request):
    """Training progress page"""
    bests = training_services.load_training_bests()
    return templates.TemplateResponse(
        request,
        "training/progress.jinja",
        {
            "title": "Training Progress",
            "description": "Track your training progress and performance.",
            "section": "Training Record",
            "pushUpBest": bests["pushUpBest"],
            "airSquatBest": bests["airSquatBest"],
            "plankBest": bests["plankBest"],
        },
    )


@training_router.get("/history/", response_class=HTMLResponse)
async def read_training_history(request: Request, tz: DisplayTZ):
    """Training history page"""
    db = get_database()
    history = await records_services.get_training_history(db)
    return templates.TemplateResponse(
        request,
        "training/history.jinja",
        {
            "title": "Training History",
            "description": "Review completed training sessions and recorded results.",
            "section": "Training Record",
            "history": history,
            "tz": tz,
        },
    )


# NOTE: keep the catch-all /{slug}/ route last so it doesn't shadow static paths.
@training_router.get("/{slug}/", response_class=HTMLResponse)
async def read_training_detail(request: Request, slug: str, tz: DisplayTZ):
    """Individual training detail page"""
    db = get_database()
    # Get the workout and exercises for the given slug
    workout, exercises = await training_services.get_workout_by_slug_with_exercises(
        db, slug
    )
    if not workout:
        # Return 404 if not found
        return templates.TemplateResponse(
            request,
            "404.jinja",
            {
                "title": "Page Not Found",
                "description": "The page you're looking for doesn't exist.",
            },
        )

    # Adjust the workout exercises if needed
    workout = await training_services.adjust_workout_from_basis(db, workout)

    # Get the workout results data for the given slug or create a default if not found
    results_data = await records_services.get_workout_data_by_slug(db, slug)
    if results_data:
        results_data = results_data.to_datastar(tz)
    else:
        results_data = WorkoutData.create_default(slug)

    assessment = await training_services.get_assessment_by_workout(db, workout)
    if assessment:
        assessment_data = await records_services.get_assessment_data_by_slug(
            db, assessment.slug
        )
        if assessment_data:
            assessment_data = assessment_data.to_datastar(tz)
        else:
            assessment_data = AssessmentData.create_default(assessment.slug)
    else:
        assessment_data = None

    prev_workout, next_workout = await training_services.get_prev_and_next_workouts(
        db, workout
    )

    return templates.TemplateResponse(
        request,
        "training/detail.jinja",
        {
            "title": workout.title,
            "description": workout.mission,
            "section": f"Phase {workout.phase} Training",
            "number": f"W{workout.week}D{workout.day}",
            "results_data": results_data,
            "workout": workout,
            "assessment": assessment,
            "assessment_data": assessment_data,
            "exercises": exercises,
            "previous": prev_workout,
            "next": next_workout,
        },
    )


@training_router.get("/phase/{phase_number}", response_class=HTMLResponse)
async def read_training_phase(request: Request, phase_number: int, tz: DisplayTZ):
    """Training program phase page"""
    db = get_database()
    phase = await training_services.get_phase_with_workouts(db, phase_number)

    if not phase:
        # Return 404 if not found
        return templates.TemplateResponse(
            request,
            "404.jinja",
            {
                "title": "Page Not Found",
                "description": "The page you're looking for doesn't exist.",
            },
        )

    return templates.TemplateResponse(
        request,
        "training/phase.jinja",
        {
            "title": "Training Program",
            "description": "Military-style bodyweight training program for Operation Iron Foundation.",
            "section": "Training Program",
            "phase": phase,
            "tz": tz,
        },
    )
