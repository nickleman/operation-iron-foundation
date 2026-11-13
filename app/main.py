"""
FastAPI application for Operation Iron Foundation using Jinja2 templates
"""

from contextlib import asynccontextmanager

import jinja_partials
from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database import close_db, connect_db
from app.resources import templates
from app.routes import exercise_routes, results_routes, training_routes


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
jinja_partials.register_fastapi_extensions(app, templates)

# Mount static files
app.mount("/static", StaticFiles(directory="app/static"), name="static")

# Add routes
app.include_router(results_routes.results_router)
app.include_router(exercise_routes.exercise_router)
app.include_router(training_routes.training_router)


@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    """Home page"""
    return templates.TemplateResponse(
        request,
        "index.jinja",
        {
            "title": "Home",
            "description": "Operation Iron Foundation military-style bodyweight training system.",
            "section": "Command Headquarters",
        },
    )


# Additional training routes would go here...

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8000)
