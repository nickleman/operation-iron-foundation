"""Tests for the seed loaders in ``app/scripts``, run against ``fake_db``.

The loaders read ``app/data/...`` relative to the working directory, so tests
chdir to the repository root. Each module's ``connect_db``/``close_db`` names are
replaced with async no-ops (the real ``close_db`` would reset the installed fake
client); ``get_database`` still resolves to ``fake_db``.
"""

from collections.abc import Awaitable, Callable
from pathlib import Path
from types import ModuleType
from typing import Any

import pytest

from app.scripts import (
    add_assessments_to_db,
    add_phases_to_db,
    load_exercises_to_db,
    load_workouts_to_db,
)
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import DATA_DIR, PHASE_NUMBERS, load_seed_json

REPO_ROOT = DATA_DIR.parent.parent


@pytest.fixture(autouse=True)
def _repo_cwd(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.chdir(REPO_ROOT)


@pytest.fixture
def stub_connection(monkeypatch: pytest.MonkeyPatch) -> list[str]:
    """Replace connect/close in every loader module; returns the call log."""
    calls: list[str] = []

    def make(name: str) -> Callable[[], Awaitable[None]]:
        async def noop() -> None:
            calls.append(name)

        return noop

    for module in (
        add_assessments_to_db,
        add_phases_to_db,
        load_exercises_to_db,
        load_workouts_to_db,
    ):
        monkeypatch.setattr(module, "connect_db", make("connect"))
        monkeypatch.setattr(module, "close_db", make("close"))
    return calls


async def test_save_assessments_upserts_all_seed_assessments(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
) -> None:
    await add_assessments_to_db.save_assessments_to_db()
    seed = load_seed_json("assessments")
    docs = list(fake_db.sync.assessments.find())
    assert len(docs) == len(seed)
    assert {d["slug"] for d in docs} == {a["id"] for a in seed}
    assert stub_connection == ["connect", "close"]
    assert f"Upserted {len(seed)} assessments ({len(seed)} new, 0 updated)" in (
        capsys.readouterr().out
    )


async def test_save_phases_upserts_all_seed_phases(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
) -> None:
    await add_phases_to_db.save_workouts_to_db()
    seed = load_seed_json("phases")
    docs = list(fake_db.sync.phases.find())
    assert sorted(d["phase"] for d in docs) == sorted(p["phase"] for p in seed)
    assert stub_connection == ["connect", "close"]
    assert f"Upserted {len(seed)} phases ({len(seed)} new, 0 updated)" in (
        capsys.readouterr().out
    )


# (loader, collection, key, a key value present in the seed data)
UPSERT_LOADERS = [
    pytest.param(
        add_phases_to_db.save_workouts_to_db, "phases", "phase", 1, id="phases"
    ),
    pytest.param(
        load_workouts_to_db.save_workouts_to_db,
        "workouts",
        "slug",
        load_seed_json("phase-1")[0]["slug"],
        id="workouts",
    ),
    pytest.param(
        add_assessments_to_db.save_assessments_to_db,
        "assessments",
        "slug",
        load_seed_json("assessments")[0]["id"],
        id="assessments",
    ),
]

Loader = Callable[[], Awaitable[None]]


@pytest.mark.parametrize(("loader", "collection", "key", "value"), UPSERT_LOADERS)
async def test_loader_twice_does_not_duplicate(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
    loader: Loader,
    collection: str,
    key: str,
    value: Any,
) -> None:
    await loader()
    count = fake_db.sync[collection].count_documents({})
    capsys.readouterr()
    await loader()
    assert fake_db.sync[collection].count_documents({}) == count
    assert f"(0 new, {count} updated)" in capsys.readouterr().out


@pytest.mark.parametrize(("loader", "collection", "key", "value"), UPSERT_LOADERS)
async def test_loader_replaces_existing_document_in_place(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    loader: Loader,
    collection: str,
    key: str,
    value: Any,
) -> None:
    old_id = (
        fake_db.sync[collection].insert_one({key: value, "stale": True}).inserted_id
    )
    await loader()
    doc = fake_db.sync[collection].find_one({key: value})
    assert doc is not None
    assert doc["_id"] == old_id
    assert "stale" not in doc
    assert len(doc) > 2  # the seed document's fields replaced the stale ones


@pytest.mark.parametrize(("loader", "collection", "key", "value"), UPSERT_LOADERS)
async def test_loader_creates_unique_index_on_key(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    loader: Loader,
    collection: str,
    key: str,
    value: Any,
) -> None:
    await loader()
    indexes = fake_db.sync[collection].index_information().values()
    assert any(ix["key"] == [(key, 1)] and ix.get("unique") for ix in indexes)


@pytest.mark.parametrize(("loader", "collection", "key", "value"), UPSERT_LOADERS)
async def test_loader_warns_when_old_duplicates_block_the_index(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
    loader: Loader,
    collection: str,
    key: str,
    value: Any,
) -> None:
    fake_db.sync[collection].insert_many([{key: value}, {key: value}])
    await loader()
    out = capsys.readouterr().out
    assert f"Warning: {collection} has duplicate {key!r} values" in out
    assert stub_connection == ["connect", "close"]


async def test_save_workouts_upserts_all_phases(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
) -> None:
    await load_workouts_to_db.save_workouts_to_db()
    expected = sum(len(load_seed_json(f"phase-{n}")) for n in PHASE_NUMBERS)
    assert fake_db.sync.workouts.count_documents({}) == expected
    for n in PHASE_NUMBERS:
        assert fake_db.sync.workouts.count_documents({"phase": n}) == len(
            load_seed_json(f"phase-{n}")
        )
    assert stub_connection == ["connect", "close"]
    assert f"Upserted {expected} workouts ({expected} new, 0 updated)" in (
        capsys.readouterr().out
    )


async def test_save_exercises_replaces_existing_and_flattens_steps(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
) -> None:
    fake_db.sync.exercises.insert_one({"slug": "stale"})
    await load_exercises_to_db.save_exercises_to_db()
    seed = load_seed_json("exercises")
    docs = list(fake_db.sync.exercises.find())
    assert len(docs) == len(seed)
    assert fake_db.sync.exercises.count_documents({"slug": "stale"}) == 0
    assert all(isinstance(step, str) for d in docs for step in d["setup"])
    assert stub_connection == ["connect", "close"]
    assert f"Inserted {len(seed)} exercises" in capsys.readouterr().out


def test_modify_exercises_flattens_and_drops_falsy_steps() -> None:
    exercises: list[dict[str, Any]] = [
        {"setup": [{"description": "a"}, None, {"description": "b"}]},
        {"execution": [{"description": "x"}]},
    ]
    load_exercises_to_db.modify_exercises(exercises)
    assert exercises == [
        {"setup": ["a", "b"], "execution": []},
        {"setup": [], "execution": ["x"]},
    ]


def test_convert_to_exercise_classes_validates_seed() -> None:
    raw = load_seed_json("exercises")
    load_exercises_to_db.modify_exercises(raw)
    models = load_exercises_to_db.convert_to_exercise_classes(raw)
    assert [m.slug for m in models] == [e["slug"] for e in raw]


def test_convert_to_workout_classes_validates_seed() -> None:
    raw = load_seed_json("phase-1")
    models = load_workouts_to_db.convert_to_workout_classes(raw)
    assert [m.slug for m in models] == [w["slug"] for w in raw]


def test_load_assessments_and_phases_parse_seed() -> None:
    assert len(add_assessments_to_db.load_assessments_data()) == len(
        load_seed_json("assessments")
    )
    assert len(add_phases_to_db.load_all_phase_data()) == len(load_seed_json("phases"))


@pytest.mark.parametrize(
    "loader",
    [add_assessments_to_db.load_json_data, add_phases_to_db.load_json_data],
)
def test_json_loaders_missing_file_returns_empty_list(
    loader: Callable[[str], list[dict[str, Any]]], tmp_path: Path
) -> None:
    assert loader(str(tmp_path / "missing.json")) == []


def test_json_loaders_read_existing_file(tmp_path: Path) -> None:
    path = tmp_path / "data.json"
    path.write_text('[{"a": 1}]')
    assert add_assessments_to_db.load_json_data(str(path)) == [{"a": 1}]
    assert add_phases_to_db.load_json_data(str(path)) == [{"a": 1}]
    assert load_workouts_to_db.load_workouts(str(path)) == [{"a": 1}]


def test_load_workouts_missing_file_returns_empty_list(tmp_path: Path) -> None:
    assert load_workouts_to_db.load_workouts(str(tmp_path / "missing.json")) == []


def test_load_all_workouts_concatenates_phases() -> None:
    slugs = [w["slug"] for w in load_workouts_to_db.load_all_workouts()]
    assert slugs == [
        w["slug"] for n in PHASE_NUMBERS for w in load_seed_json(f"phase-{n}")
    ]


def test_load_exercises_missing_file_returns_empty_list(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.chdir(tmp_path)  # relative app/data/exercises.json no longer exists
    assert load_exercises_to_db.load_exercises() == []


def test_load_exercises_reads_seed() -> None:
    assert len(load_exercises_to_db.load_exercises()) == len(
        load_seed_json("exercises")
    )


def test_all_loader_modules_are_covered() -> None:
    modules: list[ModuleType] = [
        add_assessments_to_db,
        add_phases_to_db,
        load_exercises_to_db,
        load_workouts_to_db,
    ]
    on_disk = {p.stem for p in (REPO_ROOT / "app" / "scripts").glob("*.py")}
    on_disk.discard("__init__")
    # One-off data migrations are tested in tests/test_migrate_row_modification.py.
    on_disk.discard("migrate_row_modification")
    # The dev -> production record copy is tested in tests/test_copy_records.py.
    on_disk.discard("copy_records")
    # Shared helper, exercised through every loader's upsert tests above.
    on_disk.discard("upsert")
    assert on_disk == {m.__name__.rsplit(".", 1)[1] for m in modules}
