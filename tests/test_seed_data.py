"""Integrity tests for the seed data in ``app/data``."""

import copy

import pytest

from app.models.assessment import Assessment
from app.models.exercise import ExerciseCreate
from app.scripts.load_exercises_to_db import modify_exercises
from tests.helpers import load_seed_json

# The Phase 4 exercises from the trainer's list, numbered 20-38 in this order.
NEW_SLUGS = [
    "lateral-lunge",
    "bulgarian-split-squat",
    "russian-twist",
    "side-heel-tap",
    "arnold-press",
    "split-squat-curl",
    "squat-press",
    "turkish-get-up",
    "triceps-extension",
    "front-raise",
    "lateral-raise",
    "floor-fly",
    "pullover",
    "plank-shoulder-tap",
    "plank-to-side-plank",
    "side-plank-hip-tap",
    "side-plank-reach-under",
    "single-leg-deadlift",
    "yates-row",
]


def test_new_exercises_present_numbered_20_to_38() -> None:
    by_slug = {e["slug"]: e for e in load_seed_json("exercises")}
    assert [int(by_slug[s]["number"]) for s in NEW_SLUGS] == list(range(20, 39))


def test_exercise_numbers_and_slugs_unique() -> None:
    ex = load_seed_json("exercises")
    assert len({int(e["number"]) for e in ex}) == len(ex)
    assert len({e["slug"] for e in ex}) == len(ex)


def test_new_exercises_validate_and_have_no_illustration() -> None:
    raw = [
        copy.deepcopy(e) for e in load_seed_json("exercises") if e["slug"] in NEW_SLUGS
    ]
    modify_exercises(raw)
    exercises = [ExerciseCreate(**r) for r in raw]
    assert len(exercises) == len(NEW_SLUGS)
    for e in exercises:
        assert e.illustration is None
        assert e.setup and e.execution
        assert e.regressions and e.progressions
        assert e.common_mistakes and e.coaching_tips


# -- Phase 4 listing and assessments --------------------------------------------


def _assessment(assessment_id: str) -> dict:
    return next(a for a in load_seed_json("assessments") if a["id"] == assessment_id)


def _tests(assessment_id: str) -> list[tuple]:
    return [
        (e["exercise"], e["resultType"], e.get("durationSeconds"))
        for e in _assessment(assessment_id)["exercises"]
    ]


def test_phase_4_listed() -> None:
    phases = load_seed_json("phases")
    assert [p["phase"] for p in phases] == [1, 2, 3, 4]
    assert phases[3]["title"] == "Loaded Strength"


@pytest.mark.parametrize(
    ("phase_3", "phase_4"),
    [
        ("phase-3-checkpoint", "phase-4-checkpoint"),
        ("phase-3-assessment-strength", "phase-4-assessment-strength"),
    ],
)
def test_phase_4_assessments_mirror_phase_3(phase_3: str, phase_4: str) -> None:
    assert _tests(phase_4) == _tests(phase_3)


def test_phase_4_capacity_assessment() -> None:
    assert _tests("phase-4-assessment-capacity") == [
        ("phase-4-work-capacity", "work-capacity", 720),
        ("wall-sit", "timed", None),
    ]


@pytest.mark.parametrize(
    "assessment_id",
    [
        "phase-4-checkpoint",
        "phase-4-assessment-strength",
        "phase-4-assessment-capacity",
    ],
)
def test_phase_4_assessments_validate(assessment_id: str) -> None:
    Assessment(**_assessment(assessment_id))


def test_every_phase_has_its_own_summary_and_description() -> None:
    phases = load_seed_json("phases")
    assert all(p.get("summary") for p in phases)
    assert len({p["summary"] for p in phases}) == len(phases)
    assert len({p["description"] for p in phases}) == len(phases)
