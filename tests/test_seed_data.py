"""Integrity tests for the seed data in ``app/data``."""

import copy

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
