"""Tests for ``app.models.assessment``."""

import pytest
from pydantic import ValidationError

from app.models.assessment import (
    Assessment,
    AssessmentExercise,
    AssessmentResultType,
)
from tests.helpers import load_seed_json


def _ex(
    name: str = "Push-Up",
    rtype: str = "repetitions",
    seconds: int | None = None,
) -> AssessmentExercise:
    return AssessmentExercise(
        exercise=name,
        resultType=rtype,
        durationSeconds=seconds,  # type: ignore[arg-type]
    )


@pytest.mark.parametrize(
    ("seconds", "minutes"),
    [(None, 0), (60, 1), (90, 2), (89, 1), (120, 2), (300, 5)],
)
def test_minutes_from_seconds(seconds: int | None, minutes: int) -> None:
    assert _ex(seconds=seconds).minutes_from_seconds() == minutes


@pytest.mark.parametrize(
    ("name", "rtype", "seconds", "label"),
    [
        ("Circuit", "work-capacity", 300, "5-Minute Work-Capacity Circuit"),
        ("Air Squat", "repetitions", 120, "Air Squat - 2 Minutes"),
        ("Plank", "timed", 90, "Plank - 2 Minutes"),
        ("Push-Up", "repetitions", None, "Push-Up"),
        # work-capacity without a duration falls through to the plain name
        ("Circuit", "work-capacity", None, "Circuit"),
    ],
)
def test_label(name: str, rtype: str, seconds: int | None, label: str) -> None:
    assert _ex(name, rtype, seconds).label() == label


def test_result_type_enum_values() -> None:
    assert AssessmentResultType("work-capacity") is AssessmentResultType.work_capacity


@pytest.mark.parametrize(
    "kwargs",
    [
        {"exercise": "", "resultType": "timed"},
        {"exercise": "x", "resultType": "bogus"},
        {"exercise": "x", "resultType": "timed", "durationSeconds": 0},
        {"exercise": "x", "resultType": "timed", "description": ""},
    ],
)
def test_assessment_exercise_validation(kwargs: dict[str, object]) -> None:
    with pytest.raises(ValidationError):
        AssessmentExercise(**kwargs)  # type: ignore[arg-type]


@pytest.fixture
def assessment() -> Assessment:
    return Assessment(
        id="baseline",
        name="Baseline",
        exercises=[_ex("Max Push-Up"), _ex("Max Air Squat")],  # type: ignore[arg-type]
    )


def test_slug_reads_id_alias(assessment: Assessment) -> None:
    assert assessment.slug == "baseline"


@pytest.mark.parametrize(
    ("query", "expected"),
    [
        ("push-up", True),
        ("PUSH-UP", True),
        ("Max Air Squat", True),
        ("max", False),  # suffix match only
        ("plank", False),
    ],
)
def test_has_exercise(assessment: Assessment, query: str, expected: bool) -> None:
    assert assessment.has_exercise(query) is expected


def test_get_exercise_found(assessment: Assessment) -> None:
    found = assessment.get_exercise("air squat")
    assert found is not None
    assert found.exercise == "Max Air Squat"


def test_get_exercise_missing(assessment: Assessment) -> None:
    assert assessment.get_exercise("plank") is None


def test_get_exercise_is_case_sensitive_on_query(assessment: Assessment) -> None:
    # Unlike has_exercise, the query is not lower-cased.
    assert assessment.get_exercise("Air Squat") is None


def test_all_seed_assessments_validate() -> None:
    raw = load_seed_json("assessments")
    assert raw
    for item in raw:
        Assessment(**item)
