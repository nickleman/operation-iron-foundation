"""Tests for ``app.scripts.copy_records`` (dev -> production record copy)."""

from typing import Any, cast

import pytest
from pymongo.asynchronous.database import AsyncDatabase

from app.scripts import copy_records as cr
from tests.fakes.mongo import FakeAsyncDatabase, FakeAsyncMongoClient

DEST_URI = "mongodb://oif_user:secret@prod.example:27017/oif_db?authSource=oif_db"


def _record(slug: str, record_type: str = "workout", **extra: Any) -> dict[str, Any]:
    return {"slug": slug, "record_type": record_type, **extra}


async def _copy_records(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase, *, apply: bool, overwrite: bool
) -> cr.CopyReport:
    """Call the real function with the fakes standing in for real databases."""
    return await cr.copy_records(
        cast(AsyncDatabase, source),
        cast(AsyncDatabase, dest),
        apply=apply,
        overwrite=overwrite,
    )


@pytest.fixture
def mongo() -> FakeAsyncMongoClient:
    return FakeAsyncMongoClient()


@pytest.fixture
def source(mongo: FakeAsyncMongoClient) -> FakeAsyncDatabase:
    db = mongo["oif_dev"]
    db.sync.records.insert_many(
        [
            _record("w1", notes="dev w1"),
            _record("w2", notes="dev w2"),
            _record("a1", "assessment", score=10),
        ]
    )
    return db


@pytest.fixture
def dest(mongo: FakeAsyncMongoClient) -> FakeAsyncDatabase:
    return mongo["oif_db"]


def _dest_records(dest: FakeAsyncDatabase) -> dict[tuple[str, str], dict[str, Any]]:
    return {(d["slug"], d["record_type"]): d for d in dest.sync.records.find()}


async def test_dry_run_reports_and_writes_nothing(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    report = await _copy_records(source, dest, apply=False, overwrite=False)
    assert (report.scanned, report.copied, report.replaced, report.skipped) == (
        3,
        3,
        0,
        0,
    )
    assert dest.sync.records.count_documents({}) == 0


async def test_apply_copies_whole_documents_keeping_ids(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    await _copy_records(source, dest, apply=True, overwrite=False)
    assert list(dest.sync.records.find(sort=[("_id", 1)])) == list(
        source.sync.records.find(sort=[("_id", 1)])
    )


async def test_existing_destination_records_are_kept_by_default(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    dest.sync.records.insert_one(_record("w1", notes="logged on the server"))
    report = await _copy_records(source, dest, apply=True, overwrite=False)
    assert (report.copied, report.replaced, report.skipped) == (2, 0, 1)
    assert report.skipped_keys == [("w1", "workout")]
    assert _dest_records(dest)[("w1", "workout")]["notes"] == "logged on the server"


async def test_overwrite_replaces_existing_in_place(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    old_id = dest.sync.records.insert_one(
        _record("w1", notes="server", stale=True)
    ).inserted_id
    report = await _copy_records(source, dest, apply=True, overwrite=True)
    assert (report.copied, report.replaced, report.skipped) == (2, 1, 0)
    w1 = _dest_records(dest)[("w1", "workout")]
    assert w1["_id"] == old_id
    assert w1["notes"] == "dev w1"
    assert "stale" not in w1


async def test_same_slug_different_record_type_are_distinct(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    dest.sync.records.insert_one(_record("a1", "workout"))
    report = await _copy_records(source, dest, apply=True, overwrite=False)
    assert report.skipped == 0
    assert ("a1", "assessment") in _dest_records(dest)


async def test_second_apply_is_a_noop(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    await _copy_records(source, dest, apply=True, overwrite=False)
    report = await _copy_records(source, dest, apply=True, overwrite=False)
    assert (report.copied, report.skipped) == (0, 3)
    assert dest.sync.records.count_documents({}) == 3


def test_format_report_dry_run_and_skips() -> None:
    report = cr.CopyReport(applied=False, scanned=2, copied=1, skipped=1)
    report.skipped_keys.append(("w1", "workout"))
    text = cr.format_report(report)
    assert text.splitlines()[0].startswith("DRY RUN")
    assert "skipped (already in destination): 1" in text
    assert "SKIPPED  workout w1" in text
    assert "--overwrite" in text


def test_redact_hides_password() -> None:
    assert cr.redact(DEST_URI) == (
        "mongodb://oif_user:****@prod.example:27017/oif_db?authSource=oif_db"
    )
    assert cr.redact("mongodb://localhost:27017") == "mongodb://localhost:27017"


@pytest.fixture
def patched_client(
    monkeypatch: pytest.MonkeyPatch, mongo: FakeAsyncMongoClient
) -> list[str]:
    """Every AsyncMongoClient(uri) the script opens shares one fake server."""
    opened: list[str] = []

    def factory(uri: str, **_: Any) -> FakeAsyncMongoClient:
        opened.append(uri)
        return mongo

    monkeypatch.setattr(cr, "AsyncMongoClient", factory)
    monkeypatch.setattr(cr.settings, "mongo_uri", "mongodb://dev.example:27017")
    monkeypatch.setattr(cr.settings, "mongo_db", "oif_dev")
    return opened


def test_main_reads_destination_from_env_and_applies(
    source: FakeAsyncDatabase,
    dest: FakeAsyncDatabase,
    patched_client: list[str],
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    monkeypatch.setenv("OIF_DEST_MONGO_URI", DEST_URI)
    assert cr.main(["--apply"]) == 0
    assert patched_client == ["mongodb://dev.example:27017", DEST_URI]
    assert dest.sync.records.count_documents({}) == 3
    out = capsys.readouterr().out
    assert "secret" not in out
    assert "oif_dev -> oif_db" in out


def test_main_dry_run_by_default(
    source: FakeAsyncDatabase,
    dest: FakeAsyncDatabase,
    patched_client: list[str],
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("OIF_DEST_MONGO_URI", DEST_URI)
    assert cr.main([]) == 0
    assert dest.sync.records.count_documents({}) == 0


def test_main_requires_destination_uri(
    patched_client: list[str], monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.delenv("OIF_DEST_MONGO_URI", raising=False)
    with pytest.raises(SystemExit) as exc:
        cr.main([])
    assert exc.value.code == 2
    assert patched_client == []


def test_main_refuses_same_source_and_destination(
    patched_client: list[str], monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setenv("OIF_DEST_MONGO_URI", "mongodb://dev.example:27017")
    with pytest.raises(SystemExit) as exc:
        cr.main(["--to-db", "oif_dev"])
    assert exc.value.code == 2
    assert patched_client == []


async def test_dry_run_overwrite_reports_but_keeps_destination(
    source: FakeAsyncDatabase, dest: FakeAsyncDatabase
) -> None:
    dest.sync.records.insert_one(_record("w1", notes="server"))
    report = await _copy_records(source, dest, apply=False, overwrite=True)
    assert (report.copied, report.replaced) == (2, 1)
    assert list(dest.sync.records.find({}, {"_id": 0})) == [
        _record("w1", notes="server")
    ]
