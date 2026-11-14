"""Tests for ``app.scripts.migrate_row_modification`` against ``fake_db``."""

import sys
from collections.abc import Awaitable, Callable
from typing import Any

import pytest
from bson import ObjectId

from app.models.records import AssessmentData, RowModification
from app.scripts import migrate_row_modification as mig
from app.scripts.migrate_row_modification import UnknownValue, plan_update
from tests.fakes.mongo import FakeAsyncDatabase


def _doc(
    record: dict[str, Any] | None, slug: str = "a", **extra: Any
) -> dict[str, Any]:
    doc: dict[str, Any] = {"_id": ObjectId(), "record_type": "assessment", "slug": slug}
    if record is not None:
        doc["assessment_record"] = record
    return {**doc, **extra}


def _stored(db: FakeAsyncDatabase, slug: str) -> dict[str, Any]:
    doc = db.sync.records.find_one({"slug": slug})
    assert doc is not None
    return doc["assessment_record"]


# ------------------------------ plan_update ------------------------------ #


def test_plan_ignores_non_assessment_and_missing_record() -> None:
    assert plan_update({"record_type": "workout", "assessment_record": {}}) is None
    assert plan_update(_doc(None)) is None
    assert plan_update(_doc({"push_up": 3})) is None  # neither field


def test_plan_old_only_renames_and_normalises() -> None:
    update = plan_update(_doc({"row_modifiction": "standard"}))
    assert update is not None
    assert update.to_mongo() == {
        "$set": {"assessment_record.row_modification": "Standard"},
        "$unset": {"assessment_record.row_modifiction": ""},
    }
    assert not update.conflict


def test_plan_both_same_value_drops_old_without_conflict() -> None:
    update = plan_update(
        _doc({"row_modifiction": "standard", "row_modification": "Standard"})
    )
    assert update is not None
    assert update.action == "drop-old"
    assert not update.conflict


def test_plan_both_different_values_keeps_new_and_flags_conflict() -> None:
    update = plan_update(
        _doc(
            {
                "row_modifiction": "Standard",
                "row_modification": "more upright regression",
            }
        )
    )
    assert update is not None
    assert update.conflict
    assert update.to_mongo()["$set"] == {
        "assessment_record.row_modification": "More Upright Regression"
    }


def test_plan_both_with_unknown_old_value_is_conflict() -> None:
    update = plan_update(
        _doc({"row_modifiction": "weird", "row_modification": "Standard"})
    )
    assert update is not None
    assert update.conflict


def test_plan_new_only_normalises_or_noop() -> None:
    update = plan_update(_doc({"row_modification": "STANDARD"}))
    assert update is not None
    assert update.action == "normalise"
    assert update.to_mongo() == {
        "$set": {"assessment_record.row_modification": "Standard"}
    }
    assert plan_update(_doc({"row_modification": "Standard"})) is None


@pytest.mark.parametrize(
    "record",
    [
        {"row_modifiction": "incline"},
        {"row_modification": "incline"},
        {"row_modifiction": None},
        {"row_modifiction": "x", "row_modification": "incline"},
    ],
)
def test_plan_unknown_value_raises(record: dict[str, Any]) -> None:
    with pytest.raises(UnknownValue):
        plan_update(_doc(record))


# ------------------------------- migrate -------------------------------- #


def _seed(db: FakeAsyncDatabase) -> None:
    db.sync.records.insert_many(
        [
            # Real legacy shape, as saved by AssessmentData.db_dump() before the fix.
            {
                "record_type": "assessment",
                "slug": "legacy",
                "assessment_record": {
                    "push_up": 30,
                    "row_modifiction": "standard",
                    "notes": "",
                },
                "ui_data": {"data_saved": True},
            },
            {
                "record_type": "assessment",
                "slug": "upright",
                "assessment_record": {"row_modifiction": "More Upright Regression"},
            },
            {
                "record_type": "assessment",
                "slug": "both",
                "assessment_record": {
                    "row_modifiction": "Standard",
                    "row_modification": "More Upright Regression",
                },
            },
            {
                "record_type": "assessment",
                "slug": "lower",
                "assessment_record": {"row_modification": "standard"},
            },
            {
                "record_type": "assessment",
                "slug": "clean",
                "assessment_record": {"row_modification": "Standard"},
            },
            {
                "record_type": "assessment",
                "slug": "neither",
                "assessment_record": {"push_up": 1},
            },
            {
                "record_type": "assessment",
                "slug": "bad",
                "assessment_record": {"row_modifiction": "incline"},
            },
            {"record_type": "workout", "slug": "w", "mission": {}},
        ]
    )


async def test_dry_run_reports_and_writes_nothing(fake_db: FakeAsyncDatabase) -> None:
    _seed(fake_db)
    before = list(fake_db.sync.records.find())
    report = await mig.migrate(fake_db, apply=False)  # type: ignore[arg-type]
    assert list(fake_db.sync.records.find()) == before
    assert not report.applied
    assert report.scanned == 7
    assert report.renamed == 2
    assert report.merged_conflicts_resolved == 1
    assert report.normalised == 1
    assert report.unchanged == 2
    assert report.pending == 4
    assert report.unknown == [("bad", "incline")]
    assert report.conflicts == [("both", "More Upright Regression", "Standard")]
    out = mig.format_report(report)
    assert out.startswith("DRY RUN")
    assert "CONFLICT both" in out
    assert "UNKNOWN  bad: 'incline'" in out


async def test_apply_writes_and_second_run_is_noop(fake_db: FakeAsyncDatabase) -> None:
    _seed(fake_db)
    report = await mig.migrate(fake_db, apply=True)  # type: ignore[arg-type]
    assert report.applied
    assert mig.format_report(report).startswith("APPLIED")

    assert _stored(fake_db, "legacy") == {
        "push_up": 30,
        "row_modification": "Standard",
        "notes": "",
    }
    assert _stored(fake_db, "upright") == {
        "row_modification": "More Upright Regression"
    }
    assert _stored(fake_db, "both") == {"row_modification": "More Upright Regression"}
    assert _stored(fake_db, "lower") == {"row_modification": "Standard"}
    assert _stored(fake_db, "clean") == {"row_modification": "Standard"}
    assert _stored(fake_db, "neither") == {"push_up": 1}
    assert _stored(fake_db, "bad") == {"row_modifiction": "incline"}
    legacy = fake_db.sync.records.find_one({"slug": "legacy"})
    assert legacy is not None
    assert legacy["ui_data"] == {"data_saved": True}

    again = await mig.migrate(fake_db, apply=True)  # type: ignore[arg-type]
    assert again.pending == 0
    assert again.unknown == [("bad", "incline")]
    assert again.conflicts == []


async def test_migrated_legacy_doc_validates_as_model(
    fake_db: FakeAsyncDatabase,
) -> None:
    fake_db.sync.records.insert_one(
        {
            "record_type": "assessment",
            "slug": "legacy",
            "assessment_record": {"row_modifiction": "standard", "push_up": 5},
            "ui_data": {},
        }
    )
    await mig.migrate(fake_db, apply=True)  # type: ignore[arg-type]
    doc = fake_db.sync.records.find_one({"slug": "legacy"})
    assert doc is not None
    record = AssessmentData.model_validate(
        {
            "assessmentId": doc["slug"],
            "uiData": {},
            "assessmentRecord": doc["assessment_record"],
        }
    ).assessment_record
    # Stored field names are snake_case; the model accepts them via by-name population.
    assert record.row_modification is RowModification.STANDARD


# -------------------------------- main() -------------------------------- #


@pytest.fixture
def stub_connection(monkeypatch: pytest.MonkeyPatch) -> list[str]:
    calls: list[str] = []

    def make(name: str) -> Callable[[], Awaitable[None]]:
        async def noop() -> None:
            calls.append(name)

        return noop

    monkeypatch.setattr(mig, "connect_db", make("connect"))
    monkeypatch.setattr(mig, "close_db", make("close"))
    return calls


def test_main_dry_run_default(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    monkeypatch: pytest.MonkeyPatch,
    capsys: pytest.CaptureFixture[str],
) -> None:
    _seed(fake_db)
    monkeypatch.setattr(sys, "argv", ["migrate_row_modification"])
    assert mig.main() == 1  # unknown value left behind
    assert "DRY RUN" in capsys.readouterr().out
    assert _stored(fake_db, "legacy")["row_modifiction"] == "standard"
    assert stub_connection == ["connect", "close"]


def test_main_apply_exit_zero_when_clean(
    fake_db: FakeAsyncDatabase,
    stub_connection: list[str],
    capsys: pytest.CaptureFixture[str],
) -> None:
    fake_db.sync.records.insert_one(
        {
            "record_type": "assessment",
            "slug": "legacy",
            "assessment_record": {"row_modifiction": "standard"},
        }
    )
    assert mig.main(["--apply"]) == 0
    assert "APPLIED" in capsys.readouterr().out
    assert _stored(fake_db, "legacy") == {"row_modification": "Standard"}
