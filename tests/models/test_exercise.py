"""Tests for ``app.models.exercise``."""

from typing import Any

import pytest
from bson import ObjectId
from pydantic import ValidationError

from app.models.exercise import (
    Exercise,
    ExerciseCreate,
    ExerciseIllustration,
    ExerciseUpdate,
)
from tests.helpers import load_seed_json


def _exercise_payload(**overrides: Any) -> dict[str, Any]:
    payload: dict[str, Any] = {
        "number": 1,
        "slug": "push-up",
        "name": "Push-Up",
        "subtitle": "Press the floor away",
        "difficulty": "Recruit",
        "equipment": "None",
        "primary": "Chest",
        "secondary": "Triceps",
        "mission": "Build pressing strength",
        "setup": ["Hands under shoulders"],
        "execution": ["Lower", "Press"],
        "commonMistakes": ["Sagging hips"],
        "coachTips": ["Brace the core"],
        "regressions": ["Knee push-up"],
        "progressions": ["Decline push-up"],
    }
    payload.update(overrides)
    return payload


def test_create_accepts_aliases_and_maps_to_field_names() -> None:
    ex = ExerciseCreate(**_exercise_payload())
    assert ex.common_mistakes == ["Sagging hips"]
    assert ex.coaching_tips == ["Brace the core"]
    assert ex.illustration is None


def test_create_accepts_field_names() -> None:
    payload = _exercise_payload()
    payload["common_mistakes"] = payload.pop("commonMistakes")
    payload["coaching_tips"] = payload.pop("coachTips")
    assert ExerciseCreate(**payload).coaching_tips == ["Brace the core"]


@pytest.mark.parametrize(
    "overrides",
    [
        {"number": 0},
        {"slug": ""},
        {"difficulty": "Elite"},
        {"setup": []},
        {"commonMistakes": []},
    ],
)
def test_create_rejects_invalid(overrides: dict[str, Any]) -> None:
    with pytest.raises(ValidationError):
        ExerciseCreate(**_exercise_payload(**overrides))


def test_illustration_credit_optional() -> None:
    ill = ExerciseIllustration(src="/a.svg", alt="alt", caption="cap")
    assert ill.credit is None
    ex = ExerciseCreate(**_exercise_payload(illustration=ill.model_dump()))
    assert ex.illustration == ill


def test_update_all_fields_optional() -> None:
    assert ExerciseUpdate().model_dump(exclude_none=True) == {}
    with pytest.raises(ValidationError):
        ExerciseUpdate(number=0)


def test_exercise_reads_mongo_id() -> None:
    oid = ObjectId()
    ex = Exercise(**_exercise_payload(_id=oid))
    assert ex.id == str(oid)


def test_exercise_populates_by_name() -> None:
    ex = Exercise(**_exercise_payload(id="507f1f77bcf86cd799439011"))
    assert ex.id == "507f1f77bcf86cd799439011"


def test_exercise_requires_id() -> None:
    with pytest.raises(ValidationError):
        Exercise(**_exercise_payload())


def test_all_seed_exercises_validate() -> None:
    from app.scripts.load_exercises_to_db import modify_exercises

    raw = load_seed_json("exercises")
    modify_exercises(raw)
    assert raw
    for item in raw:
        ExerciseCreate(**item)
