"""
FastAPI application for Operation Iron Foundation using Jinja2 templates
"""

from contextlib import asynccontextmanager

import jinja_partials
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from app.config import settings
from app.database import close_db, connect_db, get_database
from app.models.exercise import ExerciseBase
from app.routes import results_routes  # , exercise_routes, training_routes
from app.services import exercise_services, records_services, training_services


@asynccontextmanager
async def lifespan(_: FastAPI):
    await connect_db()
    yield
    await close_db()


app = FastAPI(
    title=settings.app_name,
    description="App for getting back in shape",
    version="0.1.0",
    lifespan=lifespan,
)
templates = Jinja2Templates(directory="app/templates")
jinja_partials.register_fastapi_extensions(app, templates)

# Mount static files
app.mount("/static", StaticFiles(directory="app/static"), name="static")

# Add routes
app.include_router(results_routes.results_router)


# Load exercise data
async def load_exercises() -> list[ExerciseBase]:
    """Load exercises data from JSON file"""
    db = get_database()
    exercises = await exercise_services.get_all_exercises(db)
    if exercises:
        return exercises
    return []


# Load training data
def load_training_history():
    """Load training history data"""
    # This is a mock implementation - in a real app this would load from a database
    return []


def load_training_bests():
    """Load personal bests data"""
    # This is a mock implementation - in a real app this would load from a database
    return {"pushUpBest": "50", "airSquatBest": "30", "plankBest": "2:45"}


@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    """Home page"""
    exercises = await load_exercises()
    return templates.TemplateResponse(
        "index.jinja",
        {
            "request": request,
            "title": "Home",
            "description": "Operation Iron Foundation military-style bodyweight training system.",
            "section": "Command Headquarters",
            "exercises": exercises,
        },
    )


@app.get("/exercise/", response_class=HTMLResponse)
async def read_exercise_index(request: Request):
    """Exercise encyclopedia index page"""
    exercises = await load_exercises()
    return templates.TemplateResponse(
        "exercise/index.jinja",
        {
            "request": request,
            "title": "Exercise Encyclopedia",
            "description": "Field manual exercise reference for Operation Iron Foundation.",
            "section": "Exercise Encyclopedia",
            "number": "00",
            "exercises": exercises,
        },
    )


@app.get("/exercise/{slug}/", response_class=HTMLResponse)
async def read_exercise_detail(request: Request, slug: str):
    """Individual exercise detail page"""
    exercises = await load_exercises()
    # Find the exercise with matching slug
    index, exercise = next(
        ((i, ex) for i, ex in enumerate(exercises) if ex.slug == slug),
        (None, None),
    )

    if not exercise or index is None:
        # Return 404 if not found
        return templates.TemplateResponse(
            "404.jinja",
            {
                "request": request,
                "title": "Page Not Found",
                "description": "The page you're looking for doesn't exist.",
            },
        )

    return templates.TemplateResponse(
        "exercise/detail.jinja",
        {
            "request": request,
            "title": exercise.name,
            "description": f"Exercise reference for {exercise.name} in Operation Iron Foundation.",
            "section": "Exercise Encyclopedia",
            "exercise": exercise,
            "previous": exercises[index - 1] if index else None,
            "next": exercises[index + 1] if index < len(exercises) - 1 else None,
        },
    )


@app.get("/training/", response_class=HTMLResponse)
async def read_training_index(request: Request):
    """Training program index page"""
    return templates.TemplateResponse(
        "training/index.jinja",
        {
            "request": request,
            "title": "Training Program",
            "description": "Military-style bodyweight training program for Operation Iron Foundation.",
            "section": "Training Program",
        },
    )


@app.get("/training/{slug}/", response_class=HTMLResponse)
async def read_training_detail(request: Request, slug: str):
    """Individual training detail page"""
    db = get_database()
    workout, exercises = await training_services.get_workout_by_slug_with_exercises(
        db, slug
    )
    results_data = await records_services.get_workout_data_by_slug(db, slug)
    print(results_data)
    if results_data:
        results_data = results_data.model_dump(by_alias=True)
        results_data["id"] = results_data.pop("_id")
    else:
        results_data = {
            "slug": slug,
            "uiData": {
                "completionText": "Incomplete",
                "recordSavedText": "No record saved",
                "dataSaved": False,
            },
            "mission": {
                "completed": False,
                "effort": "",
                "pushUps": "",
                "plank": "",
                "airSquats": "",
                "notes": "",
                "checkBoxes": {},
            },
        }
    print(results_data)
    assessment = await training_services.get_assessment_by_workout(db, workout)
    assessment_data = {
        "assessmentId": assessment.slug if assessment else None,
        "pushUps": "",
        "invertedRows": "",
        "rowModification": "Standard",
        "airSquats": "",
        "plank": "",
        "wallSit": "",
        "capacityRounds": "",
        "capacityReps": "",
        "notes": "",
        "recordStatus": "No assessment record saved",
        "dataSaved": False,
    }
    prev_workout, next_workout = await training_services.get_prev_and_next_workouts(
        db, workout
    )

    if not workout:
        # Return 404 if not found
        return templates.TemplateResponse(
            "404.jinja",
            {
                "request": request,
                "title": "Page Not Found",
                "description": "The page you're looking for doesn't exist.",
            },
        )

    return templates.TemplateResponse(
        "training/detail.jinja",
        {
            "request": request,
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


@app.get("/training/phase/{phase_number}", response_class=HTMLResponse)
async def read_training_phase(request: Request, phase_number: int):
    """Training program phase page"""
    db = get_database()
    phase = await training_services.get_phase_with_workouts(db, phase_number)

    if not phase:
        # Return 404 if not found
        return templates.TemplateResponse(
            "404.jinja",
            {
                "request": request,
                "title": "Page Not Found",
                "description": "The page you're looking for doesn't exist.",
            },
        )

    return templates.TemplateResponse(
        "training/phase.jinja",
        {
            "request": request,
            "title": "Training Program",
            "description": "Military-style bodyweight training program for Operation Iron Foundation.",
            "section": "Training Program",
            "phase": phase,
        },
    )


@app.get("/training/progress/", response_class=HTMLResponse)
async def read_training_progress(request: Request):
    """Training progress page"""
    bests = load_training_bests()
    return templates.TemplateResponse(
        "training/progress.jinja",
        {
            "request": request,
            "title": "Training Progress",
            "description": "Track your training progress and performance.",
            "section": "Training Record",
            "pushUpBest": bests["pushUpBest"],
            "airSquatBest": bests["airSquatBest"],
            "plankBest": bests["plankBest"],
        },
    )


@app.get("/training/history/", response_class=HTMLResponse)
async def read_training_history(request: Request):
    """Training history page"""
    history = load_training_history()
    return templates.TemplateResponse(
        "training/history.jinja",
        {
            "request": request,
            "title": "Training History",
            "description": "Review completed training sessions and recorded results.",
            "section": "Training Record",
            "history": history,
        },
    )


# Additional training routes would go here...

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
