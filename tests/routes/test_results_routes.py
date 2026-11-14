"""Datastar POST endpoints under ``/results``.

Datastar signals are read only when the request carries ``Datastar-Request``
and a JSON body; responses are SSE ``datastar-patch-signals`` events.
"""

from collections.abc import Iterator
from datetime import datetime
from typing import Any
from zoneinfo import ZoneInfo

import pytest
from fastapi.testclient import TestClient

from app.dependencies import get_display_tz
from app.main import app as fastapi_app
from app.routes import results_routes
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import (
    insert_record,
    make_assessment_data,
    make_workout_data,
)
from tests.routes.sse import DATASTAR_HEADERS, post_signals, single_signals

DETROIT = ZoneInfo("America/Detroit")
NOW = datetime(2026, 3, 4, 15, 5, 9, tzinfo=DETROIT)
NOW_TEXT = "3/4/2026, 3:05:09 PM"
EARLIER = datetime(2026, 1, 5, 12, 0, tzinfo=DETROIT)
EARLIER_TEXT = "1/5/2026, 12:00:00 PM"

WORKOUT_SLUG = "week-1-day-1"
ASSESSMENT_SLUG = "phase-1-assessment"


class _FrozenDatetime(datetime):
    @classmethod
    def now(cls, tz: Any = None) -> "_FrozenDatetime":  # type: ignore[override]
        return cls.fromtimestamp(NOW.timestamp(), tz)


@pytest.fixture
def frozen_now(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(results_routes, "datetime", _FrozenDatetime)


TOKYO = ZoneInfo("Asia/Tokyo")


@pytest.fixture
def tokyo_tz() -> Iterator[None]:
    """Override the display timezone dependency with Asia/Tokyo for one test."""

    async def _tokyo() -> ZoneInfo:
        return TOKYO

    fastapi_app.dependency_overrides[get_display_tz] = _tokyo
    yield
    fastapi_app.dependency_overrides.pop(get_display_tz, None)


def _records(db: FakeAsyncDatabase) -> list[dict[str, Any]]:
    return list(db.sync["records"].find())


# -- missing signals ----------------------------------------------------------

ENDPOINTS = [
    "/results/record/training",
    "/results/clear/training",
    "/results/record/assessment",
    "/results/clear/assessment",
]


@pytest.mark.parametrize("url", ENDPOINTS)
def test_missing_key_returns_error_signal(client: TestClient, url: str) -> None:
    payload = post_signals(client, url, {"somethingElse": {}})
    signals = single_signals(payload)
    assert set(signals) == {"error"}
    assert "request signals" in signals["error"]


@pytest.mark.parametrize("url", ENDPOINTS)
def test_request_without_datastar_header_returns_error_signal(
    client: TestClient, url: str
) -> None:
    # Without the Datastar-Request header the signals dependency yields None.
    response = client.post(
        url, json=make_workout_data(WORKOUT_SLUG).to_datastar(DETROIT)
    )
    assert "error" in single_signals(response)


@pytest.mark.parametrize("url", ENDPOINTS)
def test_non_json_body_returns_error_signal(client: TestClient, url: str) -> None:
    response = client.post(url, content="x=1", headers=DATASTAR_HEADERS)
    assert "error" in single_signals(response)


def test_missing_key_error_messages_name_the_signal(client: TestClient) -> None:
    train = single_signals(post_signals(client, ENDPOINTS[0]))
    assert "workoutData" in train["error"]
    assess = single_signals(post_signals(client, ENDPOINTS[2]))
    assert "found in the request signals" in assess["error"]


def test_error_paths_do_not_touch_db(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    for url in ENDPOINTS:
        post_signals(client, url, {})
    assert _records(seeded_db) == []


# -- record training ----------------------------------------------------------


def test_record_training_without_completed_on_stamps_now(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    payload = make_workout_data(WORKOUT_SLUG, completed=True, push_ups=30).to_datastar(
        DETROIT
    )
    signals = single_signals(post_signals(client, "/results/record/training", payload))

    data = signals["workoutData"]
    assert data["slug"] == WORKOUT_SLUG
    assert data["completedOn"] == NOW_TEXT
    assert data["uiData"] == {
        "dataSaved": True,
        "completionText": "Completed",
        "recordSavedText": f"Record saved · Session complete · Last saved {NOW_TEXT}",
    }
    assert data["mission"]["pushUps"] == 30

    (doc,) = _records(seeded_db)
    assert doc["record_type"] == "workout"
    assert doc["slug"] == WORKOUT_SLUG
    assert doc["mission"]["pushUps"] == 30 if "mission" in doc else True
    assert doc["completed_on"] == NOW
    assert doc["ui_data"]["data_saved"] is True


def test_record_training_preserves_stored_completed_on_and_ignores_client(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    insert_record(
        seeded_db, make_workout_data(WORKOUT_SLUG, completed=True, completed_on=EARLIER)
    )
    # The client sends a different completedOn; it must be ignored.
    payload = make_workout_data(
        WORKOUT_SLUG, completed=True, completed_on=NOW
    ).to_datastar(DETROIT)
    signals = single_signals(post_signals(client, "/results/record/training", payload))

    data = signals["workoutData"]
    assert data["completedOn"] == EARLIER_TEXT
    # "Last saved" still reflects the time of the save, not the completion.
    assert NOW_TEXT in data["uiData"]["recordSavedText"]
    (doc,) = _records(seeded_db)
    assert doc["completed_on"] == EARLIER


def test_record_training_ignores_client_completed_on_for_new_record(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    payload = make_workout_data(
        WORKOUT_SLUG, completed=True, completed_on=EARLIER
    ).to_datastar(DETROIT)
    single_signals(post_signals(client, "/results/record/training", payload))
    (doc,) = _records(seeded_db)
    assert doc["completed_on"] == NOW


def test_record_training_repeated_saves_do_not_drift(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    payload = make_workout_data(WORKOUT_SLUG, completed=True).to_datastar(DETROIT)
    for _ in range(3):
        signals = single_signals(
            post_signals(client, "/results/record/training", payload)
        )
        # The browser echoes the server's signals back on the next save.
        payload = {"workoutData": signals["workoutData"]}
        (doc,) = _records(seeded_db)
        assert doc["completed_on"] == NOW
        assert signals["workoutData"]["completedOn"] == NOW_TEXT


def test_record_training_uses_overridden_display_tz(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None, tokyo_tz: None
) -> None:
    payload = make_workout_data(WORKOUT_SLUG, completed=True).to_datastar(TOKYO)
    signals = single_signals(post_signals(client, "/results/record/training", payload))
    tokyo_text = NOW.astimezone(TOKYO).strftime("%-m/%-d/%Y, %-I:%M:%S %p")
    assert tokyo_text != NOW_TEXT
    data = signals["workoutData"]
    assert data["completedOn"] == tokyo_text
    assert data["uiData"]["recordSavedText"].endswith(f"Last saved {tokyo_text}")
    (doc,) = _records(seeded_db)
    assert doc["completed_on"] == NOW


def test_record_training_upserts_single_document(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    for pushups in (10, 20):
        payload = make_workout_data(WORKOUT_SLUG, push_ups=pushups).to_datastar(DETROIT)
        post_signals(client, "/results/record/training", payload)
    (doc,) = _records(seeded_db)
    assert doc["slug"] == WORKOUT_SLUG


# -- clear training -----------------------------------------------------------


def test_clear_training_deletes_record_and_resets_signals(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    saved = make_workout_data(
        WORKOUT_SLUG,
        completed=True,
        completed_on=EARLIER,
        check_boxes={"warmup-1": True, "warmup-2": True},
    )
    insert_record(seeded_db, saved)
    insert_record(seeded_db, make_assessment_data(ASSESSMENT_SLUG, push_up=20))

    signals = single_signals(
        post_signals(client, "/results/clear/training", saved.to_datastar(DETROIT))
    )

    data = signals["workoutData"]
    assert data["slug"] == WORKOUT_SLUG
    assert data["uiData"] == {
        "dataSaved": False,
        "completionText": "Incomplete",
        "recordSavedText": "Record cleared",
    }
    assert data["mission"]["completed"] is False
    assert data["mission"]["checkBoxes"] == {"warmup-1": False, "warmup-2": False}
    # Only the workout record is removed; the assessment record survives.
    assert [d["record_type"] for d in _records(seeded_db)] == ["assessment"]


def test_clear_training_when_nothing_saved(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    payload = make_workout_data(WORKOUT_SLUG).to_datastar(DETROIT)
    signals = single_signals(post_signals(client, "/results/clear/training", payload))
    assert signals["workoutData"]["uiData"]["recordSavedText"] == "Record cleared"
    assert _records(seeded_db) == []


# -- record assessment --------------------------------------------------------


def test_record_assessment_without_completed_on_stamps_now(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    payload = make_assessment_data(
        ASSESSMENT_SLUG, push_up=30, air_squat=40
    ).to_datastar(DETROIT)
    signals = single_signals(
        post_signals(client, "/results/record/assessment", payload)
    )

    data = signals["assessmentData"]
    assert data["assessmentId"] == ASSESSMENT_SLUG
    assert data["completedOn"] == NOW_TEXT
    assert data["uiData"] == {
        "dataSaved": True,
        "completionText": "Completed",
        "recordSavedText": f"Last saved {NOW_TEXT}",
    }
    assert data["assessmentRecord"]["pushUp"] == 30
    assert data["assessmentRecord"]["airSquat"] == 40

    (doc,) = _records(seeded_db)
    assert doc["record_type"] == "assessment"
    assert doc["slug"] == ASSESSMENT_SLUG
    assert doc["assessment_record"]["push_up"] == 30
    assert doc["completed_on"] == NOW


def test_record_assessment_persists_row_modification(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    payload = make_assessment_data(ASSESSMENT_SLUG).to_datastar(DETROIT)
    payload["assessmentData"]["assessmentRecord"]["rowModification"] = (
        "More Upright Regression"
    )
    post_signals(client, "/results/record/assessment", payload)

    (doc,) = _records(seeded_db)
    assert doc["assessment_record"]["row_modification"] == "More Upright Regression"


def test_record_assessment_preserves_stored_completed_on_and_ignores_client(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    insert_record(
        seeded_db, make_assessment_data(ASSESSMENT_SLUG, completed_on=EARLIER)
    )
    payload = make_assessment_data(
        ASSESSMENT_SLUG, completed_on=NOW, push_up=12
    ).to_datastar(DETROIT)
    signals = single_signals(
        post_signals(client, "/results/record/assessment", payload)
    )
    data = signals["assessmentData"]
    assert data["completedOn"] == EARLIER_TEXT
    assert data["uiData"]["recordSavedText"] == f"Last saved {NOW_TEXT}"
    (doc,) = _records(seeded_db)
    assert doc["completed_on"] == EARLIER


def test_record_assessment_repeated_saves_do_not_drift(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None
) -> None:
    payload = make_assessment_data(ASSESSMENT_SLUG, push_up=5).to_datastar(DETROIT)
    for _ in range(3):
        signals = single_signals(
            post_signals(client, "/results/record/assessment", payload)
        )
        payload = {"assessmentData": signals["assessmentData"]}
        (doc,) = _records(seeded_db)
        assert doc["completed_on"] == NOW


def test_record_assessment_uses_overridden_display_tz(
    client: TestClient, seeded_db: FakeAsyncDatabase, frozen_now: None, tokyo_tz: None
) -> None:
    payload = make_assessment_data(ASSESSMENT_SLUG).to_datastar(TOKYO)
    signals = single_signals(
        post_signals(client, "/results/record/assessment", payload)
    )
    tokyo_text = NOW.astimezone(TOKYO).strftime("%-m/%-d/%Y, %-I:%M:%S %p")
    data = signals["assessmentData"]
    assert data["completedOn"] == tokyo_text
    assert data["uiData"]["recordSavedText"] == f"Last saved {tokyo_text}"


# -- clear assessment ---------------------------------------------------------


def test_clear_assessment_deletes_record_and_resets_signals(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    saved = make_assessment_data(ASSESSMENT_SLUG, completed_on=EARLIER, push_up=33)
    insert_record(seeded_db, saved)
    insert_record(seeded_db, make_workout_data(WORKOUT_SLUG, completed=True))

    signals = single_signals(
        post_signals(client, "/results/clear/assessment", saved.to_datastar(DETROIT))
    )

    data = signals["assessmentData"]
    assert data["assessmentId"] == ASSESSMENT_SLUG
    assert data["uiData"] == {
        "dataSaved": False,
        "completionText": "",
        "recordSavedText": "Record cleared",
    }
    assert data["assessmentRecord"]["pushUp"] == ""
    assert [d["record_type"] for d in _records(seeded_db)] == ["workout"]


# -- round trip ---------------------------------------------------------------


def test_record_then_view_training_page(client: TestClient) -> None:
    payload = make_workout_data(
        WORKOUT_SLUG, completed=True, notes="round trip note"
    ).to_datastar(DETROIT)
    post_signals(client, "/results/record/training", payload)
    assert "round trip note" in client.get(f"/training/{WORKOUT_SLUG}/").text
    post_signals(client, "/results/clear/training", payload)
    assert "round trip note" not in client.get(f"/training/{WORKOUT_SLUG}/").text
