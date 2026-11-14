"""Tests for ``app.services.training_services``.

Most tests run against ``seeded_db`` (real production seed data). Tests that need
exact control over a workout's contents build one by hand with :func:`workout_doc`.
"""

from collections.abc import Callable
from typing import Any

import pytest
from bson import ObjectId
from pydantic import ValidationError

from app.models.assessment import Assessment
from app.models.records import AssessmentData
from app.models.training import (
    ExercisePrescription,
    Phase,
    PrescriptionType,
    Workout,
)
from app.services import records_services, training_services
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import (
    insert_record,
    load_seed_json,
    make_assessment_data,
    make_workout_data,
)

# --------------------------------------------------------------------------- helpers


def workout_doc(
    slug: str = "w",
    *,
    exercises: list[dict[str, Any]] | None = None,
    supplemental: list[dict[str, Any]] | None = None,
    **overrides: Any,
) -> dict[str, Any]:
    """Minimal valid workout document (no ``_id``)."""
    doc: dict[str, Any] = {
        "slug": slug,
        "phase": 1,
        "week": 1,
        "day": 1,
        "title": "T",
        "mission": "M",
        "type": "training",
        "duration": 10,
        "warmup": [{"name": "warm"}],
        "blocks": [
            {
                "name": "b",
                "exercises": exercises or [{"exercise": "push-up", "type": "fixed"}],
            }
        ],
        "recovery": [{"name": "cool"}],
        "coachTips": ["tip"],
    }
    if supplemental is not None:
        doc["supplemental"] = {
            "name": "s",
            "duration": 5,
            "description": "d",
            "exercises": supplemental,
        }
    doc.update(overrides)
    return doc


def make_workout(**kwargs: Any) -> Workout:
    return Workout(**workout_doc(**kwargs), _id=ObjectId())


def basis_exercise(exercise: str = "push-up", **basis: Any) -> dict[str, Any]:
    """Exercise prescription dict with a basis (defaults: 100 %, min 1)."""
    return {
        "exercise": exercise,
        "type": "scaled",
        "target": 99,
        "basis": {
            "source": "assessment",
            "exercise": exercise,
            "percent": 100,
            "min": 1,
            **basis,
        },
    }


def first_exercise(workout: Workout) -> ExercisePrescription:
    return workout.blocks[0].exercises[0]


def seed_workouts(db: FakeAsyncDatabase, phase: int | None = None) -> list[Workout]:
    """Seeded workouts ordered by (phase, week, day)."""
    query = {} if phase is None else {"phase": phase}
    docs = db.sync.workouts.find(query)
    return sorted((Workout(**d) for d in docs), key=lambda w: (w.phase, w.week, w.day))


def complete(db: FakeAsyncDatabase, workout: Workout, done: bool = True) -> None:
    insert_record(db, make_workout_data(workout.slug, completed=done))


# ------------------------------------------------------------------- simple queries


async def test_get_all_workouts(seeded_db: FakeAsyncDatabase) -> None:
    workouts = await training_services.get_all_workouts(seeded_db)
    expected = sum(len(load_seed_json(f"phase-{n}")) for n in (1, 2, 3))
    assert len(workouts) == expected
    assert all(isinstance(w, Workout) for w in workouts)


@pytest.mark.parametrize(("phase", "count"), [(1, 20), (2, 20), (3, 30), (99, 0)])
async def test_get_all_workouts_in_phase(
    seeded_db: FakeAsyncDatabase, phase: int, count: int
) -> None:
    workouts = await training_services.get_all_workouts_in_phase(seeded_db, phase)
    assert len(workouts) == count
    assert {w.phase for w in workouts} <= {phase}


async def test_get_workout_by_slug_found(seeded_db: FakeAsyncDatabase) -> None:
    slug = seed_workouts(seeded_db, 2)[3].slug
    workout = await training_services.get_workout_by_slug(seeded_db, slug)
    assert workout.slug == slug


async def test_get_workout_by_slug_unknown_currently_raises_type_error(
    seeded_db: FakeAsyncDatabase,
) -> None:
    """Documents current behaviour: ``Workout(**None)`` blows up."""
    with pytest.raises(TypeError):
        await training_services.get_workout_by_slug(seeded_db, "nope")


@pytest.mark.xfail(
    strict=True,
    reason="BUG: get_workout_by_slug is typed -> Workout but an unknown slug "
    "crashes with an opaque TypeError (Workout(**None)) instead of a clear error",
)
async def test_get_workout_by_slug_unknown_gives_clear_outcome(
    seeded_db: FakeAsyncDatabase,
) -> None:
    try:
        result = await training_services.get_workout_by_slug(seeded_db, "nope")
    except LookupError:
        return
    assert result is None


async def test_get_workout_by_slug_with_exercises_collects_block_and_supplemental(
    seeded_db: FakeAsyncDatabase,
) -> None:
    fake_db = seeded_db
    fake_db.sync.workouts.insert_one(
        workout_doc(
            "custom",
            exercises=[
                {"exercise": "push-up", "type": "fixed"},
                {"exercise": "air-squat", "type": "fixed"},
            ],
            supplemental=[{"exercise": "plank", "type": "fixed"}],
        )
    )
    workout, exercises = await training_services.get_workout_by_slug_with_exercises(
        fake_db, "custom"
    )
    assert workout is not None
    assert workout.slug == "custom"
    assert set(exercises) == {"push-up", "air-squat", "plank"}


async def test_get_workout_by_slug_with_exercises_no_supplemental(
    seeded_db: FakeAsyncDatabase,
) -> None:
    seeded_db.sync.workouts.insert_one(
        workout_doc("plain", exercises=[{"exercise": "push-up", "type": "fixed"}])
    )
    workout, exercises = await training_services.get_workout_by_slug_with_exercises(
        seeded_db, "plain"
    )
    assert workout is not None
    assert workout.supplemental is None
    assert set(exercises) == {"push-up"}


async def test_get_workout_by_slug_with_exercises_missing(
    seeded_db: FakeAsyncDatabase,
) -> None:
    assert await training_services.get_workout_by_slug_with_exercises(
        seeded_db, "nope"
    ) == (None, {})


async def test_get_all_phases(seeded_db: FakeAsyncDatabase) -> None:
    phases = await training_services.get_all_phases(seeded_db)
    assert sorted(p.phase for p in phases) == [
        p["phase"] for p in load_seed_json("phases")
    ]
    assert all(isinstance(p, Phase) for p in phases)


async def test_get_phase_found_and_missing(seeded_db: FakeAsyncDatabase) -> None:
    phase = await training_services.get_phase(seeded_db, 2)
    assert phase is not None
    assert phase.phase == 2
    assert await training_services.get_phase(seeded_db, 99) is None


# ------------------------------------------------------- prev / next neighbour query


async def test_prev_next_first_workout_has_no_prev(
    seeded_db: FakeAsyncDatabase,
) -> None:
    ws = seed_workouts(seeded_db, 1)
    prev, nxt = await training_services.get_prev_and_next_workouts(seeded_db, ws[0])
    assert prev is None
    assert nxt is not None
    assert nxt.slug == ws[1].slug


async def test_prev_next_last_workout_has_no_next_and_does_not_cross_phase(
    seeded_db: FakeAsyncDatabase,
) -> None:
    ws = seed_workouts(seeded_db, 1)
    prev, nxt = await training_services.get_prev_and_next_workouts(seeded_db, ws[-1])
    assert prev is not None
    assert prev.slug == ws[-2].slug
    assert nxt is None  # phase 2 exists but is a different phase


async def test_prev_next_middle_workout(seeded_db: FakeAsyncDatabase) -> None:
    ws = seed_workouts(seeded_db, 2)
    prev, nxt = await training_services.get_prev_and_next_workouts(seeded_db, ws[7])
    assert prev is not None
    assert nxt is not None
    assert (prev.slug, nxt.slug) == (ws[6].slug, ws[8].slug)


async def test_prev_next_crosses_week_boundary(seeded_db: FakeAsyncDatabase) -> None:
    ws = seed_workouts(seeded_db, 3)
    # Last workout of week 1 -> next is first of week 2, and vice versa.
    last_w1 = max((w for w in ws if w.week == 1), key=lambda w: w.day)
    first_w2 = min((w for w in ws if w.week == 2), key=lambda w: w.day)

    _, nxt = await training_services.get_prev_and_next_workouts(seeded_db, last_w1)
    assert nxt is not None
    assert nxt.slug == first_w2.slug
    assert nxt.week == 2

    prev, _ = await training_services.get_prev_and_next_workouts(seeded_db, first_w2)
    assert prev is not None
    assert prev.slug == last_w1.slug
    assert prev.week == 1


# ------------------------------------------------------------ phase with workouts


async def test_phase_unknown_returns_none(seeded_db: FakeAsyncDatabase) -> None:
    assert await training_services.get_phase_with_workouts(seeded_db, 99) is None


async def test_phase_zero_progress(seeded_db: FakeAsyncDatabase) -> None:
    ws = seed_workouts(seeded_db, 1)
    phase = await training_services.get_phase_with_workouts(seeded_db, 1)
    assert phase is not None
    assert phase.total_workouts == len(ws)
    assert phase.completed_workouts == 0
    assert phase.progress == 0
    assert phase.next_workout is not None
    assert phase.next_workout.slug == ws[0].slug
    assert phase.last_workout is None
    assert [w.week for w in phase.weeks] == sorted({w.week for w in ws})


async def test_phase_partial_progress_with_gap(seeded_db: FakeAsyncDatabase) -> None:
    ws = seed_workouts(seeded_db, 1)
    complete(seeded_db, ws[0])
    complete(seeded_db, ws[1], done=False)  # record exists but not completed
    complete(seeded_db, ws[2])
    phase = await training_services.get_phase_with_workouts(seeded_db, 1)
    assert phase is not None
    assert phase.completed_workouts == 2
    assert phase.progress == round(2 / len(ws) * 100) == 10
    assert phase.next_workout is not None
    assert phase.next_workout.slug == ws[1].slug  # first incomplete
    assert phase.last_workout is not None
    assert phase.last_workout.slug == ws[2].slug  # last completed


async def test_phase_progress_rounds_to_nearest_percent(
    seeded_db: FakeAsyncDatabase,
) -> None:
    ws = seed_workouts(seeded_db, 3)  # 30 workouts
    for w in ws[:7]:
        complete(seeded_db, w)
    phase = await training_services.get_phase_with_workouts(seeded_db, 3)
    assert phase is not None
    assert phase.progress == 23  # 7/30 = 23.33


async def test_phase_full_progress(seeded_db: FakeAsyncDatabase) -> None:
    ws = seed_workouts(seeded_db, 1)
    for w in ws:
        complete(seeded_db, w)
    phase = await training_services.get_phase_with_workouts(seeded_db, 1)
    assert phase is not None
    assert phase.completed_workouts == phase.total_workouts == len(ws)
    assert phase.progress == 100
    assert phase.next_workout is None
    assert phase.last_workout is not None
    assert phase.last_workout.slug == ws[-1].slug


async def test_phase_without_workouts_currently_raises(
    fake_db: FakeAsyncDatabase,
) -> None:
    """Documents current behaviour: ``PhaseWithWorkouts.weeks`` requires >= 1 week.

    Consequently the ``total_workouts > 0 else 0`` branch in the service is
    unreachable (dead code).
    """
    fake_db.sync.phases.insert_one({"phase": 1, "title": "t", "description": "d"})
    with pytest.raises(ValidationError):
        await training_services.get_phase_with_workouts(fake_db, 1)


# ------------------------------------------------------------ assessment by workout


async def test_assessment_by_workout_non_assessment_type(
    seeded_db: FakeAsyncDatabase,
) -> None:
    workout = make_workout(assessmentId="phase-1-assessment")  # type=training
    assert await training_services.get_assessment_by_workout(seeded_db, workout) is None


async def test_assessment_by_workout_missing_id(seeded_db: FakeAsyncDatabase) -> None:
    workout = make_workout(type="assessment")
    assert workout.assessment_id is None
    assert await training_services.get_assessment_by_workout(seeded_db, workout) is None


async def test_assessment_by_workout_unknown_assessment(
    seeded_db: FakeAsyncDatabase,
) -> None:
    workout = make_workout(type="assessment", assessmentId="nope")
    assert await training_services.get_assessment_by_workout(seeded_db, workout) is None


async def test_assessment_by_workout_found(seeded_db: FakeAsyncDatabase) -> None:
    workout = next(w for w in seed_workouts(seeded_db, 1) if w.type == "assessment")
    assessment = await training_services.get_assessment_by_workout(seeded_db, workout)
    assert isinstance(assessment, Assessment)
    assert assessment.slug == workout.assessment_id


# ------------------------------------------------------- adjust_workout_from_basis

PREFERRED = "pref-assessment"
ALTERNATE = "alt-assessment"


def put(db: FakeAsyncDatabase, slug: str, **record: Any) -> None:
    insert_record(db, make_assessment_data(slug, **record))


async def adjusted(
    db: FakeAsyncDatabase, *, assessment_id: str | None = ALTERNATE, **basis: Any
) -> ExercisePrescription:
    """Adjust a one-exercise workout and return that exercise."""
    exercise = basis_exercise(**basis)
    if assessment_id is not None:
        exercise["basis"]["assessmentId"] = assessment_id
    workout = make_workout(exercises=[exercise])
    result = await training_services.adjust_workout_from_basis(db, workout)
    assert result is workout
    return first_exercise(result)


async def test_adjust_without_basis_is_untouched(fake_db: FakeAsyncDatabase) -> None:
    workout = make_workout(
        exercises=[{"exercise": "push-up", "type": "fixed", "target": 12}]
    )
    await training_services.adjust_workout_from_basis(fake_db, workout)
    ex = first_exercise(workout)
    assert (ex.target, ex.type, ex.scaling_info) == (12, PrescriptionType.fixed, None)


async def test_adjust_no_assessment_uses_min_and_authored(
    fake_db: FakeAsyncDatabase,
) -> None:
    ex = await adjusted(fake_db, min=7, percent=50)
    assert (ex.target, ex.type) == (7, PrescriptionType.authored)
    assert ex.scaling_info is None


async def test_adjust_assessment_without_result_uses_min_and_authored(
    fake_db: FakeAsyncDatabase,
) -> None:
    put(fake_db, ALTERNATE, air_squat=40)  # no push_up result
    ex = await adjusted(fake_db, min=7)
    assert (ex.target, ex.type) == (7, PrescriptionType.authored)


async def test_adjust_preferred_only(fake_db: FakeAsyncDatabase) -> None:
    put(fake_db, PREFERRED, push_up=40)
    exercise = basis_exercise(percent=50, preferAssessmentId=PREFERRED)
    workout = make_workout(exercises=[exercise])
    await training_services.adjust_workout_from_basis(fake_db, workout)
    ex = first_exercise(workout)
    assert (ex.target, ex.type) == (20, PrescriptionType.scaled)
    assert ex.scaling_info == " · scaled from your push-up result (40)"


async def test_adjust_alternate_only(fake_db: FakeAsyncDatabase) -> None:
    put(fake_db, ALTERNATE, push_up=30)
    ex = await adjusted(fake_db, percent=50, preferAssessmentId=PREFERRED)
    assert (ex.target, ex.type) == (15, PrescriptionType.scaled)
    assert ex.scaling_info == " · scaled from your push-up result (30)"


@pytest.mark.parametrize(
    ("preferred", "alternate", "expected_result"),
    [
        pytest.param({"push_up": 60}, {"push_up": 20}, 60, id="preferred-wins"),
        pytest.param({"air_squat": 9}, {"push_up": 20}, 20, id="fills-gap-from-alt"),
    ],
)
async def test_adjust_both_assessments_merge_preferring_preferred(
    fake_db: FakeAsyncDatabase,
    preferred: dict[str, int],
    alternate: dict[str, int],
    expected_result: int,
) -> None:
    put(fake_db, PREFERRED, **preferred)
    put(fake_db, ALTERNATE, **alternate)
    ex = await adjusted(fake_db, percent=100, max=None, preferAssessmentId=PREFERRED)
    assert ex.target == expected_result
    assert ex.type == PrescriptionType.scaled


@pytest.mark.parametrize(
    ("result", "percent", "step", "minimum", "maximum", "target", "ptype"),
    [
        # rounding: exact .5 rounds UP (Python's round() would give banker's 4 / 2)
        pytest.param(9, 50, 1, 1, None, 5, "scaled", id="half-rounds-up"),
        pytest.param(5, 50, 1, 1, None, 3, "scaled", id="half-rounds-up-not-even"),
        pytest.param(25, 50, 5, 1, None, 15, "scaled", id="half-step-rounds-up"),
        pytest.param(23, 100, 5, 1, None, 25, "scaled", id="step-5-up"),
        pytest.param(21, 100, 5, 1, None, 20, "scaled", id="step-5-down"),
        pytest.param(9, 49, 1, 1, None, 4, "scaled", id="below-half-down"),
        pytest.param(23, 100, None, 1, None, 23, "scaled", id="round-none-is-1"),
        # clamping
        pytest.param(10, 10, 1, 4, None, 4, "scaled", id="clamp-to-min"),
        pytest.param(100, 50, 1, 1, 30, 30, "scaled", id="clamp-to-max"),
        pytest.param(1000, 100, 1, 1, None, 1000, "scaled", id="max-unset"),
        pytest.param(100, 50, 1, 1, 50, 50, "scaled", id="equal-to-max"),
        # zero result: still looked up, but target=min and prescription authored
        pytest.param(0, 50, 1, 6, None, 6, "authored", id="zero-result"),
    ],
)
async def test_adjust_rounding_clamping_and_type(
    fake_db: FakeAsyncDatabase,
    result: int,
    percent: float,
    step: int | None,
    minimum: int,
    maximum: int | None,
    target: int,
    ptype: str,
) -> None:
    put(fake_db, ALTERNATE, push_up=result)
    ex = await adjusted(fake_db, percent=percent, round=step, min=minimum, max=maximum)
    assert ex.target == target
    assert ex.type == PrescriptionType(ptype)
    assert isinstance(ex.target, int)
    assert ex.scaling_info == f" · scaled from your push-up result ({result})"


async def test_adjust_hyphenated_exercise_maps_to_record_field(
    fake_db: FakeAsyncDatabase,
) -> None:
    put(fake_db, ALTERNATE, air_squat=40)
    ex = await adjusted(fake_db, exercise="air-squat", percent=50)
    assert ex.target == 20


class LookupSpy:
    """Counts calls to ``records_services.get_assessment_data_by_slugs``."""

    def __init__(self, real: Callable[..., Any]) -> None:
        self.real = real
        self.calls: list[tuple[str, ...]] = []

    async def __call__(self, db: Any, slugs: Any) -> dict[str, AssessmentData]:
        self.calls.append(tuple(slugs))
        return await self.real(db, slugs)


@pytest.fixture
def lookup_spy(monkeypatch: pytest.MonkeyPatch) -> LookupSpy:
    spy = LookupSpy(records_services.get_assessment_data_by_slugs)
    monkeypatch.setattr(records_services, "get_assessment_data_by_slugs", spy)
    return spy


async def test_adjust_cache_one_lookup_for_shared_assessment_ids(
    fake_db: FakeAsyncDatabase, lookup_spy: LookupSpy
) -> None:
    put(fake_db, ALTERNATE, push_up=30, air_squat=40)
    workout = make_workout(
        exercises=[
            basis_exercise("push-up", percent=50, assessmentId=ALTERNATE),
            basis_exercise("air-squat", percent=50, assessmentId=ALTERNATE),
        ]
    )
    # Second block, same ids again.
    workout.blocks.append(workout.blocks[0].model_copy(deep=True))
    await training_services.adjust_workout_from_basis(fake_db, workout)

    assert lookup_spy.calls == [(ALTERNATE,)]
    first, second = workout.blocks[0].exercises
    assert (first.target, second.target) == (15, 20)
    assert workout.blocks[1].exercises[0].target == 15


async def test_adjust_cache_remembers_missing_assessment(
    fake_db: FakeAsyncDatabase, lookup_spy: LookupSpy
) -> None:
    workout = make_workout(
        exercises=[
            basis_exercise("push-up", min=2, assessmentId=ALTERNATE),
            basis_exercise("air-squat", min=3, assessmentId=ALTERNATE),
        ]
    )
    await training_services.adjust_workout_from_basis(fake_db, workout)
    assert len(lookup_spy.calls) == 1
    assert [e.target for e in workout.blocks[0].exercises] == [2, 3]


async def test_adjust_cache_is_keyed_by_assessment_ids(
    fake_db: FakeAsyncDatabase, lookup_spy: LookupSpy
) -> None:
    put(fake_db, ALTERNATE, push_up=30)
    put(fake_db, PREFERRED, push_up=60)
    workout = make_workout(
        exercises=[
            basis_exercise("push-up", percent=50, assessmentId=ALTERNATE),
            basis_exercise(
                "push-up",
                percent=50,
                assessmentId=ALTERNATE,
                preferAssessmentId=PREFERRED,
            ),
        ]
    )
    await training_services.adjust_workout_from_basis(fake_db, workout)
    assert lookup_spy.calls == [(ALTERNATE,), (PREFERRED, ALTERNATE)]
    assert [e.target for e in workout.blocks[0].exercises] == [15, 30]


async def test_adjust_seed_workout_end_to_end(seeded_db: FakeAsyncDatabase) -> None:
    """Real phase-3 workout: checkpoint (preferred) over phase-2 assessment."""

    def basis_ex(w: Workout) -> ExercisePrescription:
        return next(e for b in w.blocks for e in b.exercises if e.basis is not None)

    workouts = seed_workouts(seeded_db, 3)
    slug = next(
        w.slug
        for w in workouts
        if any(
            e.basis and e.basis.prefer_assessment_id
            for b in w.blocks
            for e in b.exercises
        )
    )

    async def run() -> ExercisePrescription:
        w = await training_services.get_workout_by_slug(seeded_db, slug)
        await training_services.adjust_workout_from_basis(seeded_db, w)
        return basis_ex(w)

    probe = basis_ex(await training_services.get_workout_by_slug(seeded_db, slug))
    assert probe.basis is not None
    basis = probe.basis
    assert basis.assessment_id is not None
    assert basis.prefer_assessment_id is not None
    field = basis.exercise.replace("-", "_")

    # 1. nothing recorded -> authored minimum
    ex = await run()
    assert (ex.target, ex.type) == (basis.min, PrescriptionType.authored)

    # 2. only the fallback assessment recorded
    put(seeded_db, basis.assessment_id, **{field: 40})
    ex = await run()
    assert ex.type == PrescriptionType.scaled
    assert ex.target == max(basis.min, int(40 * basis.percent / 100 + 0.5))

    # 3. preferred assessment overrides it
    put(seeded_db, basis.prefer_assessment_id, **{field: 80})
    ex = await run()
    assert ex.target == max(basis.min, int(80 * basis.percent / 100 + 0.5))
    assert ex.scaling_info is not None
    assert "(80)" in ex.scaling_info


# --------------------------------------------------------------------- mock loaders


def test_load_training_history_is_empty_stub() -> None:
    assert training_services.load_training_history() == []


def test_load_training_bests_shape() -> None:
    assert set(training_services.load_training_bests()) == {
        "pushUpBest",
        "airSquatBest",
        "plankBest",
    }
