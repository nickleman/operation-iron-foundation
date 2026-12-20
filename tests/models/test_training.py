"""Tests for ``app.models.training``."""

from typing import Any

import pytest
from pydantic import ValidationError

from app.models.training import (
    ExercisePrescription,
    Phase,
    PhaseCreate,
    PrescriptionBasis,
    PrescriptionLoad,
    RecoveryActivity,
    SupplementalSession,
    WarmupActivity,
    Workout,
    WorkoutBlock,
    WorkoutCreate,
)
from tests.helpers import load_seed_json


def _workout_payload(**overrides: Any) -> dict[str, Any]:
    payload: dict[str, Any] = {
        "slug": "p1-w1-d1",
        "phase": 1,
        "week": 1,
        "day": 1,
        "title": "Day One",
        "mission": "Begin",
        "type": "training",
        "duration": 30,
        "warmup": [{"name": "Jog", "duration": 5, "unit": "minutes"}],
        "blocks": [
            {
                "name": "Main",
                "exercises": [{"exercise": "push-up", "type": "fixed", "sets": 3}],
            }
        ],
        "recovery": [{"name": "Stretch"}],
        "coachTips": ["Breathe"],
    }
    payload.update(overrides)
    return payload


def test_scaling_info_defaults_to_none() -> None:
    assert ExercisePrescription(exercise="push-up", type="fixed").scaling_info is None


def test_scaling_info_set_and_clear() -> None:
    p = ExercisePrescription(exercise="push-up", type="scaled")
    p.scaling_info = "80% of 30"
    assert p.scaling_info == "80% of 30"
    p.scaling_info = None
    assert p.scaling_info is None


def test_scaling_info_not_serialized() -> None:
    p = ExercisePrescription(exercise="push-up", type="scaled")
    p.scaling_info = "x"
    assert "scaling_info" not in p.model_dump()
    assert "_scaling_info" not in p.model_dump()


def test_scaling_info_is_per_instance() -> None:
    a = ExercisePrescription(exercise="a", type="fixed")
    b = ExercisePrescription(exercise="b", type="fixed")
    a.scaling_info = "only a"
    assert b.scaling_info is None


def test_prescription_basis_aliases_and_defaults() -> None:
    basis = PrescriptionBasis(
        source="assessment",
        assessmentId="baseline",
        preferAssessmentId="retest",
        exercise="push-up",
        percent=50,
        min=5,
    )
    assert basis.assessment_id == "baseline"
    assert basis.prefer_assessment_id == "retest"
    assert basis.round == 1
    assert basis.max is None


@pytest.mark.parametrize("field", ["percent", "min", "max", "round"])
def test_prescription_basis_rejects_non_positive(field: str) -> None:
    kwargs: dict[str, Any] = {
        "source": "s",
        "exercise": "e",
        "percent": 50,
        "min": 1,
        field: 0,
    }
    with pytest.raises(ValidationError):
        PrescriptionBasis(**kwargs)


def test_prescription_rest_may_be_zero_but_sets_may_not() -> None:
    assert ExercisePrescription(exercise="e", type="fixed", rest=0).rest == 0
    with pytest.raises(ValidationError):
        ExercisePrescription(exercise="e", type="fixed", sets=0)


def test_prescription_rejects_unknown_type_and_unit() -> None:
    with pytest.raises(ValidationError):
        ExercisePrescription(exercise="e", type="bogus")
    with pytest.raises(ValidationError):
        ExercisePrescription(exercise="e", type="fixed", unit="miles")


def test_block_alias_and_exercises_required() -> None:
    block = WorkoutBlock(
        name="b",
        restBetweenRounds=30,
        exercises=[ExercisePrescription(exercise="e", type="fixed")],
    )
    assert block.rest_between_rounds == 30
    with pytest.raises(ValidationError):
        WorkoutBlock(name="b", exercises=[])


def test_warmup_recovery_and_supplemental_validation() -> None:
    assert WarmupActivity(name="Jog", reps=10).reps == 10
    assert RecoveryActivity(name="Stretch", unit="minutes", duration=2).duration == 2
    with pytest.raises(ValidationError):
        WarmupActivity(name="Jog", reps=0)
    with pytest.raises(ValidationError):
        SupplementalSession(name="s", duration=0, description="d", exercises=[])
    assert SupplementalSession(name="s", duration=5, description="d", exercises=[])


def test_workout_create_parses_nested_payload() -> None:
    w = WorkoutCreate(**_workout_payload())
    assert w.coaching_tips == ["Breathe"]
    assert w.blocks[0].exercises[0].sets == 3
    assert w.assessment_id is None
    assert w.supplemental is None


def test_workout_assessment_id_alias() -> None:
    w = WorkoutCreate(**_workout_payload(type="assessment", assessmentId="baseline"))
    assert w.assessment_id == "baseline"


@pytest.mark.parametrize(
    "overrides",
    [
        {"phase": 0},
        {"type": "rest"},
        {"warmup": []},
        {"blocks": []},
        {"recovery": []},
        {"coachTips": []},
        {"notes": ""},
    ],
)
def test_workout_rejects_invalid(overrides: dict[str, Any]) -> None:
    with pytest.raises(ValidationError):
        WorkoutCreate(**_workout_payload(**overrides))


def test_workout_requires_id_unlike_create() -> None:
    with pytest.raises(ValidationError):
        Workout(**_workout_payload())
    w = Workout(**_workout_payload(_id="507f1f77bcf86cd799439011"))
    assert w.id == "507f1f77bcf86cd799439011"


def test_phase_models() -> None:
    payload = {"phase": 1, "title": "Foundation", "description": "Start"}
    assert PhaseCreate.model_validate(payload).title == "Foundation"
    assert (
        Phase.model_validate({**payload, "_id": "507f1f77bcf86cd799439011"}).phase == 1
    )
    with pytest.raises(ValidationError):
        PhaseCreate.model_validate({**payload, "phase": 0})


def test_phase_summary_is_optional_and_short() -> None:
    payload = {"phase": 1, "title": "Foundation", "description": "Start"}
    assert PhaseCreate.model_validate(payload).summary is None
    assert (
        PhaseCreate.model_validate({**payload, "summary": "Begin."}).summary == "Begin."
    )
    with pytest.raises(ValidationError):
        PhaseCreate.model_validate({**payload, "summary": "x" * 151})


def test_all_seed_phases_validate() -> None:
    raw = load_seed_json("phases")
    assert raw
    for item in raw:
        PhaseCreate(**item)


@pytest.mark.parametrize("phase", [1, 2, 3])
def test_all_seed_workouts_validate(phase: int) -> None:
    raw = load_seed_json(f"phase-{phase}")
    assert raw
    for item in raw:
        assert WorkoutCreate(**item).phase == phase


# -- load and rep range ---------------------------------------------------------


def test_load_label_singular_and_plural() -> None:
    assert (
        PrescriptionLoad(implement="kettlebell", weight=15).label == "15 lb kettlebell"
    )
    assert (
        PrescriptionLoad(implement="dumbbell", weight=10, count=2).label
        == "2 × 10 lb dumbbells"
    )


def test_prescription_range_and_load_by_alias() -> None:
    p = ExercisePrescription.model_validate(
        {
            "exercise": "arnold-press",
            "type": "fixed",
            "sets": 3,
            "target": 8,
            "targetMax": 12,
            "unit": "reps",
            "load": {"implement": "kettlebell", "weight": 10},
        }
    )
    assert (p.target, p.target_max) == (8, 12)
    assert p.load is not None
    assert p.load.count == 1


def test_prescription_new_fields_default_none() -> None:
    p = ExercisePrescription.model_validate(
        {"exercise": "push-up", "type": "fixed", "target": 5}
    )
    assert p.target_max is None
    assert p.load is None


@pytest.mark.parametrize(("target", "target_max"), [(12, 12), (12, 8), (None, 12)])
def test_prescription_rejects_bad_range(target: int | None, target_max: int) -> None:
    with pytest.raises(ValidationError):
        ExercisePrescription.model_validate(
            {
                "exercise": "x",
                "type": "fixed",
                "target": target,
                "targetMax": target_max,
            }
        )


@pytest.mark.parametrize(
    "bad",
    [
        {"implement": "barbell", "weight": 10},
        {"implement": "dumbbell", "weight": 0},
        {"implement": "dumbbell", "weight": 10, "count": 0},
    ],
)
def test_load_rejects_unknown_implement_and_non_positive(bad: dict[str, Any]) -> None:
    with pytest.raises(ValidationError):
        PrescriptionLoad.model_validate(bad)
