"""Tests for ``app.views.training``."""

from typing import Any

import pytest
from pydantic import ValidationError

from app.models.records import WorkoutData
from app.views.training import PhaseWithWorkouts, WeekWorkouts, WorkoutWithStatus
from tests.helpers import make_workout_data

OID = "507f1f77bcf86cd799439011"


def _workout(slug: str = "p1-w1-d1", **extra: Any) -> dict[str, Any]:
    return {
        "_id": OID,
        "slug": slug,
        "phase": 1,
        "week": 1,
        "day": 1,
        "title": "Day",
        "mission": "Go",
        "type": "training",
        "duration": 30,
        "warmup": [{"name": "Jog"}],
        "blocks": [
            {"name": "B", "exercises": [{"exercise": "push-up", "type": "fixed"}]}
        ],
        "recovery": [{"name": "Stretch"}],
        "coachTips": ["Breathe"],
        **extra,
    }


def _phase(**extra: Any) -> dict[str, Any]:
    return {
        "_id": OID,
        "phase": 1,
        "title": "Foundation",
        "description": "Start",
        "weeks": [{"week": 1, "workouts": [_workout()]}],
        **extra,
    }


def test_workout_data_is_optional() -> None:
    assert WorkoutWithStatus(**_workout()).workout_data is None


def test_workout_data_parses_dict_and_instance() -> None:
    record = make_workout_data("p1-w1-d1", completed=True)
    from_instance = WorkoutWithStatus(**_workout(workout_data=record))
    from_dict = WorkoutWithStatus(
        **_workout(workout_data=record.model_dump(context={"db": True}))
    )
    assert isinstance(from_dict.workout_data, WorkoutData)
    assert from_instance.workout_data is not None
    assert from_instance.workout_data.mission_data.completed is True
    assert from_dict.workout_data is not None
    assert from_dict.workout_data.mission_data.completed is True


def test_phase_defaults() -> None:
    phase = PhaseWithWorkouts(**_phase())
    assert (phase.total_workouts, phase.completed_workouts, phase.progress) == (0, 0, 0)
    assert phase.next_workout is None
    assert phase.last_workout is None
    assert phase.weeks[0].workouts[0].slug == "p1-w1-d1"


def test_phase_accepts_next_and_last_workout() -> None:
    phase = PhaseWithWorkouts(
        **_phase(
            next_workout=_workout("next"),
            last_workout=_workout("last"),
            total_workouts=3,
            completed_workouts=1,
            progress=33,
        )
    )
    assert phase.next_workout is not None
    assert phase.next_workout.slug == "next"
    assert phase.last_workout is not None
    assert phase.last_workout.slug == "last"


@pytest.mark.parametrize(
    "extra",
    [
        {"progress": -1},
        {"progress": 101},
        {"total_workouts": -1},
        {"completed_workouts": -1},
        {"weeks": []},
    ],
)
def test_phase_rejects_out_of_range(extra: dict[str, Any]) -> None:
    with pytest.raises(ValidationError):
        PhaseWithWorkouts(**_phase(**extra))


def test_week_requires_positive_number_and_workouts() -> None:
    with pytest.raises(ValidationError):
        WeekWorkouts(week=0, workouts=[_workout()])  # type: ignore[list-item]
    with pytest.raises(ValidationError):
        WeekWorkouts(week=1, workouts=[])
