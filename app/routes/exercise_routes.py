from fastapi import APIRouter, Request
from fastapi.responses import HTMLResponse

from app.database import get_database
from app.resources import templates

from ..services import exercise_services

exercise_router = APIRouter(
    prefix="/exercise",
    tags=["results"],
)


@exercise_router.get("/", response_class=HTMLResponse)
async def read_exercise_index(request: Request):
    """Exercise encyclopedia index page"""
    db = get_database()
    exercises = await exercise_services.get_all_exercises(db)

    return templates.TemplateResponse(
        request,
        "exercise/index.jinja",
        {
            "title": "Exercise Encyclopedia",
            "description": "Field manual exercise reference for Operation Iron Foundation.",
            "section": "Exercise Encyclopedia",
            "number": "00",
            "exercises": exercises,
        },
    )


@exercise_router.get("/{slug}/", response_class=HTMLResponse)
async def read_exercise_detail(request: Request, slug: str):
    """Individual exercise detail page"""
    db = get_database()
    exercise = await exercise_services.get_exercise_by_slug(db, slug)
    if not exercise:
        # Return 404 if not found
        return templates.TemplateResponse(
            request,
            "404.jinja",
            {
                "title": "Page Not Found",
                "description": "The page you're looking for doesn't exist.",
            },
        )

    previous = await exercise_services.get_exercise_by_number(db, exercise.number - 1)
    next = await exercise_services.get_exercise_by_number(db, exercise.number + 1)

    return templates.TemplateResponse(
        request,
        "exercise/detail.jinja",
        {
            "title": exercise.name,
            "description": f"Exercise reference for {exercise.name} in Operation Iron Foundation.",
            "section": "Exercise Encyclopedia",
            "exercise": exercise,
            "previous": previous,
            "next": next,
        },
    )


