"""Tests for the fake Mongo layer and the phase-pipeline stand-in.

The fakes are test infrastructure other suites rely on, so they are tested here.
"""

from typing import Any

import pytest

from app import database
from app.config import settings
from app.models.training import PhaseCreate
from app.services import training_services
from tests.fakes.mongo import (
    FakeAsyncCollection,
    FakeAsyncCursor,
    FakeAsyncDatabase,
    FakeAsyncMongoClient,
)
from tests.fakes.phase_pipeline import phase_with_workouts, phases_aggregate_override
from tests.helpers import (
    insert_record,
    load_seed_json,
    make_assessment_data,
    make_workout_data,
)

UNSUPPORTED = [
    {"$match": {"x": 1}},
    {"$lookup": {"from": "b", "let": {"a": "$x"}, "pipeline": [], "as": "out"}},
]


# --- client / database / collection access -------------------------------


async def test_client_returns_cached_database_and_closes() -> None:
    client = FakeAsyncMongoClient()
    assert client["a"] is client["a"]
    assert client["a"] is not client["b"]
    assert client.closed is False
    await client.close()
    assert client.closed is True


def test_attribute_and_item_access_return_same_collection(
    fake_db: FakeAsyncDatabase,
) -> None:
    assert isinstance(fake_db["records"], FakeAsyncCollection)
    assert fake_db.records is fake_db["records"]
    assert fake_db.records.name == "records"


def test_private_attribute_access_raises(fake_db: FakeAsyncDatabase) -> None:
    with pytest.raises(AttributeError):
        _ = fake_db._nope


def test_fake_db_is_installed_behind_get_database(fake_db: FakeAsyncDatabase) -> None:
    assert database.get_database() is fake_db
    assert fake_db.sync.name == settings.mongo_db


def test_client_fixture_lifespan_resets_client(
    client: Any, fake_db: FakeAsyncDatabase
) -> None:
    # Inside the TestClient context the lifespan has run connect_db (no-op).
    assert database.get_database() is fake_db


# --- find / cursor -------------------------------------------------------


async def test_find_async_iteration_and_filter(fake_db: FakeAsyncDatabase) -> None:
    fake_db.sync["c"].insert_many([{"n": 1}, {"n": 2}, {"n": 3}])
    seen = [d["n"] async for d in fake_db["c"].find({"n": {"$gt": 1}})]
    assert sorted(seen) == [2, 3]


async def test_find_is_a_sync_call_returning_cursor(fake_db: FakeAsyncDatabase) -> None:
    assert isinstance(fake_db["c"].find(), FakeAsyncCursor)


async def test_cursor_to_list_variants(fake_db: FakeAsyncDatabase) -> None:
    fake_db.sync["c"].insert_many([{"n": i} for i in range(5)])
    assert len(await fake_db["c"].find().to_list()) == 5
    assert len(await fake_db["c"].find().to_list(length=2)) == 2
    cursor = fake_db["c"].find()
    first = await cursor.to_list(length=2)
    rest = await cursor.to_list(length=None)
    assert len(first) == 2 and len(rest) == 3
    assert await cursor.to_list(length=1) == []


async def test_cursor_exhaustion_raises_stop_async_iteration() -> None:
    cursor = FakeAsyncCursor([])
    with pytest.raises(StopAsyncIteration):
        await cursor.__anext__()


# --- single-document operations -----------------------------------------


async def test_find_one_with_sort_and_missing(fake_db: FakeAsyncDatabase) -> None:
    fake_db.sync["c"].insert_many([{"n": 1}, {"n": 5}, {"n": 3}])
    top = await fake_db["c"].find_one({}, sort=[("n", -1)])
    bottom = await fake_db["c"].find_one({}, sort=[("n", 1)])
    assert top is not None and top["n"] == 5
    assert bottom is not None and bottom["n"] == 1
    assert await fake_db["c"].find_one({"n": 99}) is None


async def test_insert_one_and_many_and_count(fake_db: FakeAsyncDatabase) -> None:
    one = await fake_db["c"].insert_one({"n": 1})
    many = await fake_db["c"].insert_many([{"n": 2}, {"n": 3}])
    assert one.inserted_id is not None
    assert len(many.inserted_ids) == 2
    assert await fake_db["c"].count_documents({}) == 3
    assert await fake_db["c"].count_documents({"n": {"$gte": 2}}) == 2


async def test_update_one_upsert_inserts_then_updates(
    fake_db: FakeAsyncDatabase,
) -> None:
    result = await fake_db["c"].update_one({"k": "a"}, {"$set": {"v": 1}}, upsert=True)
    assert result.upserted_id is not None
    result = await fake_db["c"].update_one({"k": "a"}, {"$set": {"v": 2}}, upsert=True)
    assert result.upserted_id is None and result.modified_count == 1
    assert await fake_db["c"].count_documents({"k": "a"}) == 1
    doc = await fake_db["c"].find_one({"k": "a"})
    assert doc is not None and doc["v"] == 2


async def test_update_one_without_upsert_is_noop(fake_db: FakeAsyncDatabase) -> None:
    result = await fake_db["c"].update_one({"k": "a"}, {"$set": {"v": 1}})
    assert result.matched_count == 0
    assert await fake_db["c"].count_documents({}) == 0


async def test_delete_one(fake_db: FakeAsyncDatabase) -> None:
    fake_db.sync["c"].insert_many([{"k": "a"}, {"k": "a"}, {"k": "b"}])
    result = await fake_db["c"].delete_one({"k": "a"})
    assert result.deleted_count == 1
    assert await fake_db["c"].count_documents({"k": "a"}) == 1
    assert (await fake_db["c"].delete_one({"k": "zzz"})).deleted_count == 0


async def test_drop(fake_db: FakeAsyncDatabase) -> None:
    fake_db.sync["c"].insert_one({"k": 1})
    await fake_db["c"].drop()
    assert await fake_db["c"].count_documents({}) == 0


# --- aggregate -----------------------------------------------------------


async def test_aggregate_simple_pipeline_via_mongomock(
    fake_db: FakeAsyncDatabase,
) -> None:
    fake_db.sync["c"].insert_many(
        [{"g": "a", "n": 1}, {"g": "a", "n": 2}, {"g": "b", "n": 5}]
    )
    cursor = await fake_db["c"].aggregate(
        [
            {"$group": {"_id": "$g", "total": {"$sum": "$n"}}},
            {"$sort": {"_id": 1}},
        ]
    )
    assert await cursor.to_list(length=10) == [
        {"_id": "a", "total": 3},
        {"_id": "b", "total": 5},
    ]


async def test_aggregate_uses_override_on_not_implemented(
    fake_db: FakeAsyncDatabase,
) -> None:
    calls: list[Any] = []

    def override(sync_db: Any, pipeline: list[dict[str, Any]]) -> list[dict[str, Any]]:
        calls.append((sync_db, pipeline))
        return [{"from": "override"}]

    fake_db.register_aggregate_override("things", override)
    cursor = await fake_db["things"].aggregate(UNSUPPORTED)
    assert await cursor.to_list(length=1) == [{"from": "override"}]
    assert calls == [(fake_db.sync, UNSUPPORTED)]


async def test_override_not_used_when_mongomock_can_run_pipeline(
    fake_db: FakeAsyncDatabase,
) -> None:
    def override(sync_db: Any, pipeline: list[dict[str, Any]]) -> list[dict[str, Any]]:
        raise AssertionError("override should not be called")

    fake_db.register_aggregate_override("c", override)
    fake_db.sync["c"].insert_one({"n": 1})
    cursor = await fake_db["c"].aggregate([{"$match": {"n": 1}}])
    assert len(await cursor.to_list()) == 1


async def test_aggregate_unsupported_without_override_raises_clear_error(
    fake_db: FakeAsyncDatabase,
) -> None:
    with pytest.raises(NotImplementedError, match="no aggregate override"):
        await fake_db["other"].aggregate(UNSUPPORTED)


async def test_override_is_per_collection(fake_db: FakeAsyncDatabase) -> None:
    fake_db.register_aggregate_override("a", lambda db, p: [{"x": 1}])
    with pytest.raises(NotImplementedError, match="'b'"):
        await fake_db["b"].aggregate(UNSUPPORTED)


# --- seeded data ---------------------------------------------------------


def test_seeded_db_collections(seeded_db: FakeAsyncDatabase) -> None:
    sync = seeded_db.sync
    assert sync["phases"].count_documents({}) == len(load_seed_json("phases"))
    assert sync["workouts"].count_documents({}) == sum(
        len(load_seed_json(f"phase-{n}")) for n in (1, 2, 3)
    )
    assert sync["assessments"].count_documents({}) == len(load_seed_json("assessments"))
    assert sync["exercises"].count_documents({}) == len(load_seed_json("exercises"))
    assert sync["records"].count_documents({}) == 0
    assert sync["assessments"].find_one({"slug": {"$exists": True}}) is not None


def test_helpers_build_and_insert_records(fake_db: FakeAsyncDatabase) -> None:
    w = make_workout_data("w-1", completed=True, push_ups=12)
    assert w.mission_data.completed is True and w.mission_data.push_ups == 12
    a = make_assessment_data("a-1", push_up=30)
    assert a.assessment_record.push_up == 30
    insert_record(fake_db, w)
    insert_record(fake_db, w)  # upsert, not duplicate
    insert_record(fake_db, a)
    sync = fake_db.sync["records"]
    assert sync.count_documents({}) == 2
    assert sync.find_one({"record_type": "workout"})["slug"] == "w-1"  # type: ignore[index]
    assert sync.find_one({"record_type": "assessment"})["slug"] == "a-1"  # type: ignore[index]


# --- phase_pipeline ------------------------------------------------------


def test_phase_pipeline_unknown_phase_is_empty(seeded_db: FakeAsyncDatabase) -> None:
    assert phase_with_workouts(seeded_db.sync, 99) == []


def test_phase_pipeline_shape_without_records(seeded_db: FakeAsyncDatabase) -> None:
    [phase] = phase_with_workouts(seeded_db.sync, 1)
    expected = load_seed_json("phase-1")
    assert phase["phase"] == 1
    weeks = phase["weeks"]
    assert [w["week"] for w in weeks] == sorted({w["week"] for w in expected})
    flat = [w for week in weeks for w in week["workouts"]]
    assert len(flat) == len(expected)
    for week in weeks:
        days = [w["day"] for w in week["workouts"]]
        assert days == sorted(days)
        assert all(w["week"] == week["week"] for w in week["workouts"])
        assert all(w["workout_data"] is None for w in week["workouts"])


def test_phase_pipeline_attaches_matching_record_only(
    seeded_db: FakeAsyncDatabase,
) -> None:
    slug = load_seed_json("phase-1")[0]["slug"]
    insert_record(seeded_db, make_workout_data(slug, completed=True))
    # An assessment record with the same slug must not be attached.
    insert_record(seeded_db, make_assessment_data(slug))
    [phase] = phase_with_workouts(seeded_db.sync, 1)
    flat = [w for week in phase["weeks"] for w in week["workouts"]]
    with_data = [w for w in flat if w["workout_data"] is not None]
    assert [w["slug"] for w in with_data] == [slug]
    assert with_data[0]["workout_data"]["record_type"] == "workout"


def test_phase_pipeline_phase_without_workouts(fake_db: FakeAsyncDatabase) -> None:
    fake_db.sync["phases"].insert_one(
        PhaseCreate(phase=7, title="Empty", description="d").model_dump()
    )
    [phase] = phase_with_workouts(fake_db.sync, 7)
    assert phase["weeks"] == []


def test_override_requires_phase_match(fake_db: FakeAsyncDatabase) -> None:
    with pytest.raises(NotImplementedError):
        phases_aggregate_override(fake_db.sync, [{"$limit": 1}])
    with pytest.raises(NotImplementedError):
        phases_aggregate_override(fake_db.sync, [])


async def test_get_phase_with_workouts_runs_through_fake(
    seeded_db: FakeAsyncDatabase,
) -> None:
    """End to end: the real service function against the override."""
    slug = load_seed_json("phase-1")[0]["slug"]
    insert_record(seeded_db, make_workout_data(slug, completed=True))
    phase = await training_services.get_phase_with_workouts(seeded_db, 1)
    assert phase is not None
    assert phase.completed_workouts == 1
    assert phase.last_workout is not None and phase.last_workout.slug == slug
    assert phase.next_workout is not None and phase.next_workout.slug != slug
    assert await training_services.get_phase_with_workouts(seeded_db, 99) is None
