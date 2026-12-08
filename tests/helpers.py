"""Plain helper functions shared by tests (import with ``from tests.helpers import ...``).

Fixtures live in ``tests/conftest.py``; these are ordinary functions so they can
be used from sync and async tests alike.
"""

import json
from datetime import datetime
from pathlib import Path
from typing import Any

from app.models.assessment import Assessment
from app.models.exercise import ExerciseCreate
from app.models.records import AssessmentData, WorkoutData
from app.models.training import PhaseCreate, WorkoutCreate
from app.scripts.load_exercises_to_db import modify_exercises
from tests.fakes.mongo import FakeAsyncDatabase

DATA_DIR = Path(__file__).resolve().parent.parent / "app" / "data"
RECORDS = "records"
PHASE_NUMBERS = (1, 2, 3, 4)


def load_seed_json(name: str) -> list[dict[str, Any]]:
    """Load ``app/data/<name>.json`` (e.g. ``"phase-1"``) as raw dicts."""
    with open(DATA_DIR / f"{name}.json") as f:
        return json.load(f)


def seed_database(db: FakeAsyncDatabase) -> None:
    """Load the production seed data into ``db`` exactly as ``app/scripts`` does.

    Collections: ``exercises``, ``assessments``, ``phases``, ``workouts``
    (phase-1..4). Documents are ``model_dump()`` output of the same models the
    loader scripts use. No ``records`` are created.
    """
    raw_exercises = load_seed_json("exercises")
    modify_exercises(raw_exercises)
    db.sync["exercises"].insert_many(
        [ExerciseCreate(**e).model_dump() for e in raw_exercises]
    )
    db.sync["assessments"].insert_many(
        [Assessment(**a).model_dump() for a in load_seed_json("assessments")]
    )
    db.sync["phases"].insert_many(
        [PhaseCreate(**p).model_dump() for p in load_seed_json("phases")]
    )
    workouts = [
        WorkoutCreate(**w).model_dump()
        for n in PHASE_NUMBERS
        for w in load_seed_json(f"phase-{n}")
    ]
    db.sync["workouts"].insert_many(workouts)


def make_workout_data(
    slug: str,
    *,
    completed: bool = False,
    completed_on: datetime | None = None,
    **mission: Any,
) -> WorkoutData:
    """Build a ``WorkoutData`` from ``WorkoutData.create_default(slug)``.

    ``completed`` / ``completed_on`` set the matching fields; other keyword
    arguments override ``MissionData`` fields by *snake_case* name
    (``push_ups=30``, ``effort="hard"``, ``notes="x"``).
    """
    data = WorkoutData(**WorkoutData.create_default(slug)["workoutData"])
    data.mission_data = data.mission_data.model_copy(
        update={"completed": completed, **mission}
    )
    data.completed_on = completed_on
    return data


def make_assessment_data(
    slug: str,
    *,
    completed_on: datetime | None = None,
    **record: Any,
) -> AssessmentData:
    """Build an ``AssessmentData`` from ``AssessmentData.create_default(slug)``.

    Keyword arguments override ``AssessmentRecord`` fields by *snake_case* name
    (``push_up=30``, ``air_squat=40``, ``plank=90``).
    """
    data = AssessmentData(**AssessmentData.create_default(slug)["assessmentData"])
    data.assessment_record = data.assessment_record.model_copy(update=record)
    data.completed_on = completed_on
    return data


def insert_record(db: FakeAsyncDatabase, data: WorkoutData | AssessmentData) -> None:
    """Persist a record the way ``records_services.save_*`` does (sync, upsert)."""
    db.sync[RECORDS].update_one(
        {"slug": data.slug, "record_type": data.record_type},
        {"$set": data.model_dump(context={"db": True})},
        upsert=True,
    )
