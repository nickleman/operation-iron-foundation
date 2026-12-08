"""Tests for ``app.services.records_services`` against the fake DB."""

from datetime import UTC, datetime

from app.services import records_services
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import insert_record, make_assessment_data, make_workout_data


def insert_workouts(db: FakeAsyncDatabase, *slugs: str) -> None:
    """Insert minimal workout docs: phase 1, week 1, day = position (1-based)."""
    db.sync.workouts.insert_many(
        [
            {"slug": slug, "title": f"Title {slug}", "phase": 1, "week": 1, "day": n}
            for n, slug in enumerate(slugs, start=1)
        ]
    )


async def test_workout_save_get_round_trip(fake_db: FakeAsyncDatabase) -> None:
    when = datetime(2026, 1, 2, 3, 4, 5, tzinfo=UTC)
    data = make_workout_data(
        "w1", completed=True, completed_on=when, push_ups=30, notes="felt good"
    )
    await records_services.save_workout_data(fake_db.as_async, data)

    loaded = await records_services.get_workout_data_by_slug(fake_db.as_async, "w1")
    assert loaded is not None
    assert loaded.slug == "w1"
    assert loaded.mission_data.completed is True
    assert loaded.mission_data.push_ups == 30
    assert loaded.mission_data.notes == "felt good"
    assert loaded.completed_on == when
    assert fake_db.sync.records.count_documents({}) == 1


async def test_workout_get_missing_returns_none(fake_db: FakeAsyncDatabase) -> None:
    assert (
        await records_services.get_workout_data_by_slug(fake_db.as_async, "x") is None
    )


async def test_workout_save_twice_upserts(fake_db: FakeAsyncDatabase) -> None:
    await records_services.save_workout_data(fake_db.as_async, make_workout_data("w1"))
    await records_services.save_workout_data(
        fake_db.as_async, make_workout_data("w1", push_ups=77)
    )
    assert fake_db.sync.records.count_documents({"slug": "w1"}) == 1
    loaded = await records_services.get_workout_data_by_slug(fake_db.as_async, "w1")
    assert loaded is not None
    assert loaded.mission_data.push_ups == 77


async def test_workout_clear_removes_only_that_record(
    fake_db: FakeAsyncDatabase,
) -> None:
    insert_record(fake_db, make_workout_data("w1"))
    insert_record(fake_db, make_workout_data("w2"))
    await records_services.clear_workout_data(fake_db.as_async, "w1")
    assert (
        await records_services.get_workout_data_by_slug(fake_db.as_async, "w1") is None
    )
    assert (
        await records_services.get_workout_data_by_slug(fake_db.as_async, "w2")
        is not None
    )


async def test_workout_clear_missing_is_noop(fake_db: FakeAsyncDatabase) -> None:
    await records_services.clear_workout_data(fake_db.as_async, "ghost")
    assert fake_db.sync.records.count_documents({}) == 0


async def test_workout_by_slugs_filters_by_slug(fake_db: FakeAsyncDatabase) -> None:
    for slug in ("a", "b", "c"):
        insert_record(fake_db, make_workout_data(slug))
    result = await records_services.get_workout_data_by_slugs(fake_db, ["a", "c", "z"])
    assert set(result) == {"a", "c"}


async def test_assessment_save_get_round_trip(fake_db: FakeAsyncDatabase) -> None:
    data = make_assessment_data("as-1", push_up=30, air_squat=40, plank=90)
    await records_services.save_assessment_data(fake_db.as_async, data)

    loaded = await records_services.get_assessment_data_by_slug(
        fake_db.as_async, "as-1"
    )
    assert loaded is not None
    assert loaded.slug == "as-1"
    assert loaded.assessment_record.push_up == 30
    assert loaded.assessment_record.air_squat == 40
    assert loaded.assessment_record.plank == 90


async def test_assessment_get_missing_returns_none(fake_db: FakeAsyncDatabase) -> None:
    assert (
        await records_services.get_assessment_data_by_slug(fake_db.as_async, "x")
        is None
    )


async def test_assessment_save_twice_upserts(fake_db: FakeAsyncDatabase) -> None:
    await records_services.save_assessment_data(
        fake_db.as_async, make_assessment_data("as-1", push_up=10)
    )
    await records_services.save_assessment_data(
        fake_db.as_async, make_assessment_data("as-1", push_up=20)
    )
    assert fake_db.sync.records.count_documents({"slug": "as-1"}) == 1
    loaded = await records_services.get_assessment_data_by_slug(
        fake_db.as_async, "as-1"
    )
    assert loaded is not None
    assert loaded.assessment_record.push_up == 20


async def test_assessment_clear_removes_record(fake_db: FakeAsyncDatabase) -> None:
    insert_record(fake_db, make_assessment_data("as-1"))
    await records_services.clear_assessment_data(fake_db.as_async, "as-1")
    assert (
        await records_services.get_assessment_data_by_slug(fake_db.as_async, "as-1")
        is None
    )


async def test_assessment_by_slugs_accepts_any_iterable(
    fake_db: FakeAsyncDatabase,
) -> None:
    for slug in ("a", "b", "c"):
        insert_record(fake_db, make_assessment_data(slug))
    result = await records_services.get_assessment_data_by_slugs(fake_db, ("a", "c"))
    assert set(result) == {"a", "c"}


async def test_record_types_are_isolated_for_same_slug(
    fake_db: FakeAsyncDatabase,
) -> None:
    insert_record(fake_db, make_workout_data("same", push_ups=5))
    insert_record(fake_db, make_assessment_data("same", push_up=6))

    workout = await records_services.get_workout_data_by_slug(fake_db.as_async, "same")
    assessment = await records_services.get_assessment_data_by_slug(
        fake_db.as_async, "same"
    )
    assert workout is not None
    assert assessment is not None
    assert workout.mission_data.push_ups == 5
    assert assessment.assessment_record.push_up == 6

    assert set(await records_services.get_workout_data_by_slugs(fake_db, ["same"]))
    assert set(await records_services.get_assessment_data_by_slugs(fake_db, ["same"]))

    await records_services.clear_workout_data(fake_db.as_async, "same")
    assert (
        await records_services.get_workout_data_by_slug(fake_db.as_async, "same")
        is None
    )
    assert await records_services.get_assessment_data_by_slug(fake_db.as_async, "same")

    await records_services.clear_assessment_data(fake_db.as_async, "same")
    assert fake_db.sync.records.count_documents({}) == 0


async def test_training_history_adds_workout_title(fake_db: FakeAsyncDatabase) -> None:
    insert_workouts(fake_db, "w1", "w2")
    when = datetime(2026, 1, 2, 3, 4, 5, tzinfo=UTC)
    insert_record(
        fake_db, make_workout_data("w1", completed=True, completed_on=when, push_ups=30)
    )
    insert_record(fake_db, make_workout_data("w2", notes="tired"))
    insert_record(fake_db, make_assessment_data("a1", push_up=20))

    history = await records_services.get_training_history(fake_db.as_async)

    by_slug = {h.slug: h for h in history}
    assert set(by_slug) == {"w1", "w2"}
    assert by_slug["w1"].title == "Title w1"
    assert (by_slug["w1"].phase, by_slug["w1"].week, by_slug["w1"].day) == (1, 1, 1)
    assert by_slug["w1"].completed_on == when
    assert by_slug["w1"].mission_data.push_ups == 30
    assert by_slug["w1"].id is not None
    assert by_slug["w2"].title == "Title w2"
    assert (by_slug["w2"].phase, by_slug["w2"].week, by_slug["w2"].day) == (1, 1, 2)
    assert by_slug["w2"].mission_data.notes == "tired"


async def test_training_history_keeps_records_without_workout(
    fake_db: FakeAsyncDatabase,
) -> None:
    insert_record(fake_db, make_workout_data("orphan", push_ups=12))

    history = await records_services.get_training_history(fake_db.as_async)

    assert len(history) == 1
    orphan = history[0]
    assert orphan.slug == "orphan"
    assert orphan.mission_data.push_ups == 12
    assert (orphan.title, orphan.phase, orphan.week, orphan.day) == (
        None,
        None,
        None,
        None,
    )


async def test_training_history_empty(fake_db: FakeAsyncDatabase) -> None:
    assert await records_services.get_training_history(fake_db.as_async) == []


async def test_training_history_sorted_newest_first(fake_db: FakeAsyncDatabase) -> None:
    insert_workouts(fake_db, "mid", "never", "new", "old")
    insert_record(
        fake_db,
        make_workout_data("mid", completed_on=datetime(2026, 2, 1, tzinfo=UTC)),
    )
    insert_record(fake_db, make_workout_data("never"))
    insert_record(
        fake_db,
        make_workout_data("new", completed_on=datetime(2026, 3, 1, tzinfo=UTC)),
    )
    insert_record(
        fake_db,
        make_workout_data("old", completed_on=datetime(2026, 1, 1, tzinfo=UTC)),
    )

    history = await records_services.get_training_history(fake_db.as_async)

    assert [h.slug for h in history] == ["new", "mid", "old", "never"]
