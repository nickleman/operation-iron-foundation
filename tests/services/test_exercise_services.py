"""Tests for ``app.services.exercise_services`` against the seeded fake DB."""

from app.models.exercise import Exercise
from app.services import exercise_services
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import load_seed_json


async def test_get_all_exercises_returns_every_seed_exercise(
    seeded_db: FakeAsyncDatabase,
) -> None:
    exercises = await exercise_services.get_all_exercises(seeded_db)
    assert len(exercises) == len(load_seed_json("exercises"))
    assert all(isinstance(e, Exercise) for e in exercises)


async def test_get_all_exercises_empty_collection(fake_db: FakeAsyncDatabase) -> None:
    assert await exercise_services.get_all_exercises(fake_db) == []


async def test_get_exercise_by_slug_found(seeded_db: FakeAsyncDatabase) -> None:
    exercise = await exercise_services.get_exercise_by_slug(seeded_db, "push-up")
    assert exercise is not None
    assert exercise.slug == "push-up"


async def test_get_exercise_by_slug_missing_returns_none(
    seeded_db: FakeAsyncDatabase,
) -> None:
    assert await exercise_services.get_exercise_by_slug(seeded_db, "nope") is None


async def test_get_exercise_by_number_found(seeded_db: FakeAsyncDatabase) -> None:
    first = (await exercise_services.get_all_exercises(seeded_db))[0]
    found = await exercise_services.get_exercise_by_number(seeded_db, first.number)
    assert found is not None
    assert found.slug == first.slug


async def test_get_exercise_by_number_missing_returns_none(
    seeded_db: FakeAsyncDatabase,
) -> None:
    assert await exercise_services.get_exercise_by_number(seeded_db, 9999) is None


async def test_get_exercises_by_slugs_keys_by_slug_and_skips_unknown(
    seeded_db: FakeAsyncDatabase,
) -> None:
    result = await exercise_services.get_exercises_by_slugs(
        seeded_db, ["push-up", "air-squat", "unknown"]
    )
    assert set(result) == {"push-up", "air-squat"}
    assert result["push-up"].slug == "push-up"


async def test_get_exercises_by_slugs_empty_list(seeded_db: FakeAsyncDatabase) -> None:
    assert await exercise_services.get_exercises_by_slugs(seeded_db, []) == {}
