"""Content rules for ``app/data/phase-4.json`` (see the Phase 4 design doc).

Every test runs over whatever workouts the file holds, so they apply as the
phase grows week by week.
"""

from collections.abc import Iterator
from typing import Any

import pytest

from app.models.training import WorkoutCreate
from tests.helpers import load_seed_json

Workout = dict[str, Any]
Prescription = dict[str, Any]

PHASE_4: list[Workout] = sorted(
    load_seed_json("phase-4"), key=lambda w: (w["week"], w["day"])
)
EXERCISE_SLUGS = {e["slug"] for e in load_seed_json("exercises")}

ASSESSMENT_DAYS = {
    (3, 5): "phase-4-checkpoint",
    (6, 4): "phase-4-assessment-strength",
    (6, 5): "phase-4-assessment-capacity",
}
KETTLEBELLS = {10, 15, 20, 25, 35, 45}
DUMBBELLS = {10, 20}
SCALED_CORE = {"push-up", "air-squat", "inverted-row", "plank", "wall-sit"}
SCALED_DAYS = {1, 2, 4}  # Day 5 work-capacity circuits stay fixed, as in Phase 3.
BASIS_ASSESSMENT = {
    "wall-sit": "phase-3-assessment-capacity",
}  # every other scaled exercise: phase-3-assessment-strength


def _block_prescriptions(w: Workout) -> Iterator[Prescription]:
    for block in w["blocks"]:
        yield from block["exercises"]


def _all_prescriptions(w: Workout) -> Iterator[Prescription]:
    yield from _block_prescriptions(w)
    if w.get("supplemental"):
        yield from w["supplemental"]["exercises"]


def _earlier_phase_slugs() -> set[str]:
    return {
        p["exercise"]
        for n in (1, 2, 3)
        for w in load_seed_json(f"phase-{n}")
        for p in _all_prescriptions(w)
    }


def test_phase_4_has_workouts() -> None:
    assert len(PHASE_4) >= 15


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_workouts_validate(w: Workout) -> None:
    WorkoutCreate(**w)


def test_slugs_and_grid() -> None:
    seen = set()
    for w in PHASE_4:
        assert w["slug"] == f"phase-4-week-{w['week']}-day-{w['day']}"
        assert w["phase"] == 4
        assert (w["week"], w["day"]) not in seen
        seen.add((w["week"], w["day"]))
    for week in {w["week"] for w in PHASE_4}:
        assert sorted(d for wk, d in seen if wk == week) == [1, 2, 3, 4, 5]


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_day_types(w: Workout) -> None:
    key = (w["week"], w["day"])
    if key in ASSESSMENT_DAYS:
        assert w["type"] == "assessment"
        assert w["assessmentId"] == ASSESSMENT_DAYS[key]
    elif w["day"] == 3:
        assert w["type"] == "recovery"
    else:
        assert w["type"] == "training"


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_exercise_slugs_exist(w: Workout) -> None:
    assert {p["exercise"] for p in _all_prescriptions(w)} <= EXERCISE_SLUGS


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_loads_use_owned_equipment(w: Workout) -> None:
    for p in _all_prescriptions(w):
        load = p.get("load")
        if load is None:
            continue
        count = load.get("count", 1)
        if load["implement"] == "kettlebell":
            assert load["weight"] in KETTLEBELLS and count == 1, p
        else:
            assert load["implement"] == "dumbbell", p
            assert load["weight"] in DUMBBELLS and count in (1, 2), p


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_loaded_prescriptions_have_no_basis(w: Workout) -> None:
    for p in _all_prescriptions(w):
        if p.get("load") or p.get("targetMax"):
            assert p.get("basis") is None, p
        if p.get("targetMax"):
            assert p.get("target") is not None, p


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_bodyweight_core_tests_are_scaled(w: Workout) -> None:
    if w["type"] != "training" or w["day"] not in SCALED_DAYS:
        return
    for p in _block_prescriptions(w):
        if p["exercise"] not in SCALED_CORE:
            continue
        basis = p.get("basis")
        assert basis is not None, (w["slug"], p["exercise"])
        expected = BASIS_ASSESSMENT.get(p["exercise"], "phase-3-assessment-strength")
        assert basis["assessmentId"] == expected
        if w["week"] >= 4:
            assert basis.get("preferAssessmentId") == "phase-4-checkpoint"
        else:
            assert "preferAssessmentId" not in basis


@pytest.mark.parametrize(
    "w", [w for w in PHASE_4 if w["type"] == "training"], ids=lambda w: w["slug"]
)
def test_training_duration_30_to_40(w: Workout) -> None:
    assert 30 <= w["duration"] <= 40


def test_new_movement_introduction_rate() -> None:
    seen = _earlier_phase_slugs()
    for w in PHASE_4:
        new = {p["exercise"] for p in _all_prescriptions(w)} - seen
        if w["week"] <= 2:
            assert len(new) <= 3, (w["slug"], sorted(new))
        seen |= new


def test_heavy_unilateral_unloaded_early() -> None:
    for w in PHASE_4:
        if w["week"] > 2:
            continue
        for p in _all_prescriptions(w):
            if p["exercise"] in {"bulgarian-split-squat", "single-leg-deadlift"}:
                assert p.get("load") is None, (w["slug"], p["exercise"])


def test_turkish_get_up_first_appearance_unloaded() -> None:
    tgu = [
        p
        for w in PHASE_4
        for p in _all_prescriptions(w)
        if p["exercise"] == "turkish-get-up"
    ]
    assert tgu, "turkish-get-up never appears"
    assert tgu[0].get("load") is None


# -- whole-phase rules ----------------------------------------------------------

TRAINER_SLUGS = {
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
}


def test_phase_complete_30_workouts() -> None:
    assert len(PHASE_4) == 30
    assert {(w["week"], w["day"]) for w in PHASE_4} == {
        (week, day) for week in range(1, 7) for day in range(1, 6)
    }


def test_every_trainer_exercise_used() -> None:
    used = {p["exercise"] for w in PHASE_4 for p in _all_prescriptions(w)}
    assert TRAINER_SLUGS <= used, sorted(TRAINER_SLUGS - used)


def _percents(weeks: range) -> dict[tuple[str, int], list[float]]:
    out: dict[tuple[str, int], list[float]] = {}
    for w in PHASE_4:
        if w["week"] not in weeks or w["type"] != "training":
            continue
        for p in _block_prescriptions(w):
            if p.get("basis"):
                out.setdefault((p["exercise"], w["day"]), []).append(
                    p["basis"]["percent"]
                )
    return out


def test_back_half_percent_not_lower() -> None:
    # Weeks 4-5 build on the checkpoint; week 6 tapers before the assessments.
    front, back = _percents(range(1, 4)), _percents(range(4, 6))
    assert back, "no scaled prescriptions in weeks 4-5"
    for key, percents in back.items():
        assert min(percents) >= max(front[key]), key


def test_loaded_volume_progresses() -> None:
    volume: dict[tuple[str, int], list[tuple[int, int]]] = {}
    for w in PHASE_4:
        if w["week"] > 5 or w["type"] != "training":
            continue
        for block in w["blocks"]:
            for p in block["exercises"]:
                if p.get("load"):
                    total = p["sets"] * (block.get("rounds") or 1)
                    volume.setdefault((p["exercise"], w["day"]), []).append(
                        (w["week"], total)
                    )
    assert volume
    for key, series in volume.items():
        totals = [total for _, total in sorted(series)]
        assert totals == sorted(totals), (key, series)


def test_week_6_tapers() -> None:
    for day in (1, 2):
        w5, w6 = (
            next(w for w in PHASE_4 if (w["week"], w["day"]) == (week, day))
            for week in (5, 6)
        )
        assert w6["blocks"][0]["rounds"] < w5["blocks"][0]["rounds"]


# -- session length and progression wording (final-review fixes) ------------------

REP_SECONDS = 3
TRANSITION_SECONDS = 15
WARMUP_AND_COOLDOWN_MINUTES = 10
# Scaled bodyweight targets render from assessment results; assume a mid-range
# result so the estimate reflects a real session, not the authored minimum.
SCALED_ESTIMATE = {"reps": 15, "seconds": 60}


def _work_seconds(p: Prescription) -> int:
    if p.get("basis"):
        amount = SCALED_ESTIMATE[p["unit"]]
    else:
        amount = p.get("targetMax") or p["target"]
    seconds = amount if p["unit"] == "seconds" else amount * REP_SECONDS
    note = p.get("note", "")
    if any(side in note for side in ("Per arm", "Per leg", "Per side")):
        seconds *= 2
    return seconds


def estimate_minutes(w: Workout) -> float:
    """Rough session length: warm-up and cool-down, then every block."""
    total = WARMUP_AND_COOLDOWN_MINUTES * 60
    for block in w["blocks"]:
        if block.get("duration"):
            total += block["duration"] * 60
            continue
        exercises = block["exercises"]
        if block.get("rounds"):
            per_round = sum(
                _work_seconds(p) + (p.get("rest") or 0) + TRANSITION_SECONDS
                for p in exercises
            )
            rounds = block["rounds"]
            total += rounds * per_round + (rounds - 1) * block.get(
                "restBetweenRounds", 0
            )
        else:
            for p in exercises:
                total += p.get("sets", 1) * (_work_seconds(p) + (p.get("rest") or 0))
                total += TRANSITION_SECONDS
    return total / 60


@pytest.mark.parametrize(
    "w", [w for w in PHASE_4 if w["type"] == "training"], ids=lambda w: w["slug"]
)
def test_estimated_session_fits_40_minutes(w: Workout) -> None:
    assert estimate_minutes(w) <= 40, round(estimate_minutes(w), 1)


@pytest.mark.parametrize(
    "w", [w for w in PHASE_4 if w["type"] == "training"], ids=lambda w: w["slug"]
)
def test_duration_is_honest(w: Workout) -> None:
    assert w["duration"] >= estimate_minutes(w) - 2.5, (
        w["duration"],
        round(estimate_minutes(w), 1),
    )


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_loaded_prescriptions_name_their_next_step(w: Workout) -> None:
    for p in _all_prescriptions(w):
        if p.get("load"):
            assert "Next:" in p.get("note", ""), (w["slug"], p["exercise"])


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_light_dumbbell_lifts_never_jump_to_the_20s(w: Workout) -> None:
    # 10 lb -> 20 lb doubles the load; these progress by tempo or kettlebell instead.
    for p in _all_prescriptions(w):
        if p["exercise"] in {
            "lateral-raise",
            "front-raise",
            "floor-fly",
            "split-squat-curl",
        }:
            assert "20 lb" not in p.get("note", ""), (w["slug"], p["exercise"])


@pytest.mark.parametrize("w", PHASE_4, ids=lambda w: w["slug"])
def test_no_block_says_move_up_one_weight(w: Workout) -> None:
    for block in w["blocks"]:
        assert "move up one weight" not in (block.get("note") or ""), w["slug"]
