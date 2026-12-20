"""Route tests for the training router.

Regression: the catch-all ``/{slug}/`` route used to be registered before
``/progress/`` and ``/history/``, so those URLs were swallowed by the detail
handler and rendered the 404 page. A shadowed route would hit the detail
handler, which looks the slug up in the database and renders the 404 page.
"""

from fastapi.testclient import TestClient

from app.routes import training_routes


def test_progress_route_is_not_shadowed_by_slug(client: TestClient) -> None:
    response = client.get("/training/progress/")
    assert response.status_code == 200
    assert "Training Progress" in response.text
    assert "Page Not Found" not in response.text


def test_history_route_is_not_shadowed_by_slug(client: TestClient) -> None:
    response = client.get("/training/history/")
    assert response.status_code == 200
    assert "Training History" in response.text
    assert "Page Not Found" not in response.text


def test_slug_route_is_registered_after_static_routes() -> None:
    paths = [
        getattr(route, "path", "") for route in training_routes.training_router.routes
    ]
    slug_index = paths.index("/training/{slug}/")
    for static in ("/training/progress/", "/training/history/"):
        assert paths.index(static) < slug_index


# --- Added route integration tests -----------------------------------------

import copy
import math
import re
from collections.abc import Generator
from contextlib import contextmanager
from datetime import datetime
from typing import Any
from zoneinfo import ZoneInfo

import pytest
from markupsafe import escape

from app.dependencies import get_display_tz
from app.main import app as fastapi_app
from app.models.training import WorkoutCreate
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import (
    insert_record,
    load_seed_json,
    make_assessment_data,
    make_workout_data,
)

DETROIT = ZoneInfo("America/Detroit")


@contextmanager
def display_tz(tz: ZoneInfo) -> Generator[None]:
    """Override the display-timezone dependency for the duration of the block."""

    async def _override() -> ZoneInfo:
        return tz

    fastapi_app.dependency_overrides[get_display_tz] = _override
    try:
        yield
    finally:
        fastapi_app.dependency_overrides.pop(get_display_tz, None)


PHASE_1 = load_seed_json("phase-1")
PHASE_1_FIRST = PHASE_1[0]["slug"]
PHASE_1_ASSESSMENT = next(w for w in PHASE_1 if w["type"] == "assessment")
# Only assessments that include inverted rows render the row-modification select.
PHASE_2_ASSESSMENT = next(
    w for w in load_seed_json("phase-2") if w["type"] == "assessment"
)


def _training_links(html: str) -> list[str]:
    """Workout links (``/training/<slug>``) excluding section/static links."""
    static = {"", "history", "progress", "phase"}
    return [
        href
        for href in re.findall(r'href="(/training/[^"]*)"', html)
        if href.removeprefix("/training/").strip("/").split("/")[0] not in static
    ]


def test_training_index(client: TestClient) -> None:
    response = client.get("/training/")
    assert response.status_code == 200
    assert "Training Program | Operation Iron Foundation" in response.text


@pytest.mark.parametrize("phase", load_seed_json("phases"), ids=lambda p: p["phase"])
def test_training_index_lists_each_seed_phase(
    client: TestClient, phase: dict[str, Any]
) -> None:
    html = client.get("/training/").text
    n = phase["phase"]
    assert f'href="/training/phase/{n}"' in html
    assert f"Begin Phase {n}" in html
    for field in ("title", "summary", "description"):
        assert escape(phase[field]) in html


def test_training_index_reads_phases_from_database(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    seeded_db.sync["phases"].insert_one(
        {"phase": 5, "title": "Test <Phase>", "description": "Long text only."}
    )
    html = client.get("/training/").text
    assert 'href="/training/phase/5"' in html
    assert "Test &lt;Phase&gt;" in html
    # Without a summary the card falls back to the description.
    assert html.count("Long text only.") == 2
    assert html.index("Begin Phase 4") < html.index("Begin Phase 5")


def test_training_index_without_phases(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    seeded_db.sync["phases"].delete_many({})
    response = client.get("/training/")
    assert response.status_code == 200
    assert "Begin Phase" not in response.text
    assert "No training phases are loaded yet." in response.text


def test_progress_shows_bests(client: TestClient) -> None:
    response = client.get("/training/progress/")
    # Values come from the (mock) training_services.load_training_bests.
    assert "50" in response.text
    assert "2:45" in response.text


def test_history_renders_with_empty_history(client: TestClient) -> None:
    response = client.get("/training/history/")
    assert response.status_code == 200


def test_history_shows_workout_details_and_local_date(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    workout = PHASE_1[0]
    insert_record(
        seeded_db,
        make_workout_data(
            workout["slug"],
            completed=True,
            completed_on=datetime(2026, 1, 5, 22, 0, tzinfo=DETROIT),
        ),
    )
    with display_tz(DETROIT):
        detroit = client.get("/training/history/").text
    with display_tz(ZoneInfo("UTC")):
        utc = client.get("/training/history/").text
    assert workout["title"] in detroit
    assert (
        f"Phase {workout['phase']} · Week {workout['week']} ·\n"
        f"                            Day {workout['day']}"
    ) in detroit
    assert "1/5/2026" in detroit
    assert "1/6/2026" in utc
    assert "1 Recorded Session" in detroit


def test_history_never_completed_record_renders(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(seeded_db, make_workout_data(PHASE_1_FIRST))
    response = client.get("/training/history/")
    assert response.status_code == 200
    assert "Not completed" in response.text


def test_history_escapes_user_entered_text(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(
        seeded_db,
        make_workout_data(
            PHASE_1_FIRST,
            notes="<script>alert('x')</script>",
            effort="<b>hard</b>",
        ),
    )
    response = client.get("/training/history/")
    assert "<script>alert" not in response.text
    assert "&lt;script&gt;alert(&#39;x&#39;)&lt;/script&gt;" in response.text
    assert "<b>hard</b>" not in response.text
    assert "&lt;b&gt;hard&lt;/b&gt;" in response.text


def test_history_record_without_workout_falls_back_to_slug(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(seeded_db, make_workout_data("retired-workout"))
    response = client.get("/training/history/")
    assert response.status_code == 200
    assert "retired-workout" in response.text
    assert "None" not in response.text
    assert "Phase " not in response.text


# -- /training/{slug}/ --------------------------------------------------------


def test_detail_regular_workout_first_in_phase(client: TestClient) -> None:
    response = client.get(f"/training/{PHASE_1_FIRST}/")
    assert response.status_code == 200
    assert f"{PHASE_1[0]['title']} | Operation Iron Foundation" in response.text
    assert "W1D1" in response.text
    # No saved record: default (incomplete) results signals.
    assert "No record saved" in response.text
    # First workout: only a next link.
    assert _training_links(response.text) == [f"/training/{PHASE_1[1]['slug']}/"]


def test_detail_middle_workout_has_prev_and_next(client: TestClient) -> None:
    response = client.get(f"/training/{PHASE_1[1]['slug']}/")
    assert response.status_code == 200
    links = _training_links(response.text)
    assert f"/training/{PHASE_1[0]['slug']}" in links
    assert f"/training/{PHASE_1[2]['slug']}/" in links
    assert len(links) == 2


def test_detail_last_workout_in_phase_crosses_to_next_phase(
    client: TestClient,
) -> None:
    last = PHASE_1[-1]
    response = client.get(f"/training/{last['slug']}/")
    assert response.status_code == 200
    assert f"/training/{PHASE_1[-2]['slug']}" in _training_links(response.text)
    # The template links to the following phase page instead of a workout.
    assert "/training/phase/2/" in response.text


def test_detail_with_saved_workout_data(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(
        seeded_db,
        make_workout_data(
            PHASE_1_FIRST,
            completed=True,
            completed_on=datetime(2026, 1, 5, 12, 0, tzinfo=DETROIT),
            notes="felt strong today",
            push_ups=27,
        ),
    )
    response = client.get(f"/training/{PHASE_1_FIRST}/")
    assert response.status_code == 200
    assert "felt strong today" in response.text
    assert '"pushUps": 27' in response.text
    assert '"completed": true' in response.text


def test_detail_saved_completed_on_is_shown_in_local_time(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(
        seeded_db,
        make_workout_data(
            PHASE_1_FIRST,
            completed=True,
            completed_on=datetime(2026, 1, 5, 12, 0, tzinfo=DETROIT),
        ),
    )
    response = client.get(f"/training/{PHASE_1_FIRST}/")
    assert "1/5/2026, 12:00:00 PM" in response.text


def test_detail_same_instant_renders_per_display_tz(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(
        seeded_db,
        make_workout_data(
            PHASE_1_FIRST,
            completed=True,
            completed_on=datetime(2026, 1, 5, 12, 0, tzinfo=DETROIT),
        ),
    )
    url = f"/training/{PHASE_1_FIRST}/"
    with display_tz(ZoneInfo("Asia/Tokyo")):
        tokyo = client.get(url).text
    with display_tz(ZoneInfo("UTC")):
        utc = client.get(url).text
    assert "1/6/2026, 2:00:00 AM" in tokyo
    assert "1/5/2026, 5:00:00 PM" in utc
    assert "1/5/2026, 12:00:00 PM" not in tokyo + utc


def test_detail_assessment_workout_without_saved_assessment(
    client: TestClient,
) -> None:
    response = client.get(f"/training/{PHASE_1_ASSESSMENT['slug']}/")
    assert response.status_code == 200
    assert f"{PHASE_1_ASSESSMENT['title']} | Operation Iron Foundation" in response.text
    assert "No assessment record saved" in response.text


def test_detail_assessment_workout_with_saved_assessment(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    insert_record(
        seeded_db,
        make_assessment_data(
            PHASE_1_ASSESSMENT["assessmentId"], push_up=33, notes="assessment note"
        ),
    )
    response = client.get(f"/training/{PHASE_1_ASSESSMENT['slug']}/")
    assert response.status_code == 200
    assert "assessment note" in response.text
    assert '"pushUp": 33' in response.text


def test_detail_assessment_renders_row_modification_options_from_enum(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    from app.models.records import RowModification

    response = client.get(f"/training/{PHASE_2_ASSESSMENT['slug']}/")
    html = response.text
    assert 'data-bind="assessmentData.assessmentRecord.rowModification"' in html
    for member in RowModification:
        assert re.search(
            rf'<option value="{member.value}">\s*{member.label}\s*</option>', html
        )


def test_detail_assessment_with_saved_row_modification(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    from app.models.records import RowModification

    insert_record(
        seeded_db,
        make_assessment_data(
            PHASE_2_ASSESSMENT["assessmentId"],
            row_modification=RowModification.MORE_UPRIGHT,
        ),
    )
    response = client.get(f"/training/{PHASE_2_ASSESSMENT['slug']}/")
    assert '"rowModification": "More Upright Regression"' in response.text


def test_detail_regular_workout_has_no_assessment_data(client: TestClient) -> None:
    response = client.get(f"/training/{PHASE_1_FIRST}/")
    assert "No assessment record saved" not in response.text


def _first_basis_workout() -> tuple[str, str, int]:
    """(slug, assessment id, percent) of the first push-up exercise with a plain basis."""
    for raw in load_seed_json("phase-3"):
        for block in raw.get("blocks", []):
            for ex in block["exercises"]:
                basis = ex.get("basis")
                if (
                    basis
                    and "preferAssessmentId" not in basis
                    and basis["exercise"] == "push-up"
                ):
                    return raw["slug"], basis["assessmentId"], basis["percent"]
    raise AssertionError("no basis workout in seed data")


def test_detail_scales_target_from_saved_assessment(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    slug, assessment_id, percent = _first_basis_workout()
    insert_record(seeded_db, make_assessment_data(assessment_id, push_up=50))
    response = client.get(f"/training/{slug}/")
    assert response.status_code == 200
    assert "scaled from your push-up result (50)" in response.text
    assert f"1 × {round(50 * percent / 100)} reps" in response.text


def test_detail_basis_without_assessment_uses_authored_minimum(
    client: TestClient,
) -> None:
    slug, _, _ = _first_basis_workout()
    response = client.get(f"/training/{slug}/")
    assert response.status_code == 200
    assert "scaled from your push-up result" not in response.text
    assert "1 × 3 reps" in response.text  # basis.min for this seed workout


def test_detail_unknown_slug_renders_404_page_with_status_200(
    client: TestClient,
) -> None:
    response = client.get("/training/not-a-workout/")
    # Current behaviour: the 404 template is returned with HTTP 200.
    assert response.status_code == 200
    assert "Page Not Found" in response.text


# -- /training/phase/{n} ------------------------------------------------------


def test_phase_without_records(client: TestClient) -> None:
    response = client.get("/training/phase/1")
    assert response.status_code == 200
    assert "0%" in response.text
    assert "Ready" in response.text
    assert "None recorded" in response.text
    assert f"/training/{PHASE_1_FIRST}/" in response.text  # next mission link
    assert PHASE_1[0]["title"] in response.text


def test_phase_with_completed_records_shows_progress(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    for raw in PHASE_1[:5]:
        insert_record(
            seeded_db,
            make_workout_data(
                raw["slug"],
                completed=True,
                completed_on=datetime(2026, 1, 5, 12, 0, tzinfo=DETROIT),
            ),
        )
    response = client.get("/training/phase/1")
    assert response.status_code == 200
    assert "25%" in response.text  # 5 of 20
    assert "In Progress" in response.text
    assert "5 of 20 sessions completed." in response.text
    assert PHASE_1[4]["title"] in response.text  # last mission
    assert "January 05, 2026" in response.text
    assert f'href="/training/{PHASE_1[5]["slug"]}/"' in response.text  # next mission


def test_phase_last_mission_date_uses_display_tz(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    # 9 PM Detroit on Jan 5 is already Jan 6 in UTC.
    insert_record(
        seeded_db,
        make_workout_data(
            PHASE_1_FIRST,
            completed=True,
            completed_on=datetime(2026, 1, 5, 21, 0, tzinfo=DETROIT),
        ),
    )
    response = client.get("/training/phase/1")
    assert "January 05, 2026" in response.text
    assert "January 06, 2026" not in response.text
    with display_tz(ZoneInfo("UTC")):
        assert "January 06, 2026" in client.get("/training/phase/1").text


def test_phase_fully_complete_has_no_next_mission_slug(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    for raw in PHASE_1:
        insert_record(
            seeded_db,
            make_workout_data(
                raw["slug"],
                completed=True,
                completed_on=datetime(2026, 1, 5, 12, 0, tzinfo=DETROIT),
            ),
        )
    response = client.get("/training/phase/1")
    assert response.status_code == 200
    assert "100%" in response.text
    assert "20 of 20 sessions completed." in response.text


def test_phase_unknown_renders_404_page_with_status_200(client: TestClient) -> None:
    response = client.get("/training/phase/99")
    # Current behaviour: the 404 template is returned with HTTP 200.
    assert response.status_code == 200
    assert "Page Not Found" in response.text


def test_phase_non_integer_is_validation_error(client: TestClient) -> None:
    assert client.get("/training/phase/abc").status_code == 422


# -- rep ranges and loads -----------------------------------------------------


def _insert_custom_workout(
    db: FakeAsyncDatabase,
    block_exercises: list[dict[str, Any]],
    supplemental_exercises: list[dict[str, Any]] | None = None,
) -> str:
    """Insert a Phase 3-shaped workout with the given prescriptions; return its slug."""
    raw = copy.deepcopy(load_seed_json("phase-3")[0])
    raw.update(slug="custom-load-test", week=9, day=1)
    raw["blocks"] = [{"name": "Test Block", "exercises": block_exercises}]
    if supplemental_exercises is not None:
        raw["supplemental"]["exercises"] = supplemental_exercises
    db.sync["workouts"].insert_one(WorkoutCreate(**raw).model_dump())
    return raw["slug"]


def _fixed(**fields: Any) -> dict[str, Any]:
    return {"exercise": "push-up", "type": "fixed", "unit": "reps", **fields}


def test_block_renders_unchanged_target_without_range_or_load(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    slug = _insert_custom_workout(seeded_db, [_fixed(sets=3, target=10)])
    html = client.get(f"/training/{slug}/").text
    assert "3 × 10 reps" in html
    assert "3 × 10–" not in html
    assert " lb " not in html


def test_block_renders_range_and_load(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    load = {"implement": "dumbbell", "weight": 10, "count": 2}
    slug = _insert_custom_workout(
        seeded_db, [_fixed(sets=3, target=8, targetMax=12, load=load)]
    )
    html = client.get(f"/training/{slug}/").text
    assert "3 × 8–12 reps · 2 × 10 lb dumbbells" in html


def test_block_renders_range_without_load(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    slug = _insert_custom_workout(seeded_db, [_fixed(sets=3, target=8, targetMax=12)])
    html = client.get(f"/training/{slug}/").text
    assert "3 × 8–12 reps" in html
    assert " lb " not in html


def test_block_renders_load_without_range(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    load = {"implement": "kettlebell", "weight": 10}
    slug = _insert_custom_workout(seeded_db, [_fixed(sets=1, target=3, load=load)])
    html = client.get(f"/training/{slug}/").text
    assert "1 × 3 reps · 10 lb kettlebell" in html


def test_supplemental_renders_range_and_load(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    load = {"implement": "dumbbell", "weight": 10, "count": 2}
    slug = _insert_custom_workout(
        seeded_db,
        [_fixed(sets=1, target=5)],
        [{**_fixed(sets=3, target=8, targetMax=12, load=load), "type": "optional"}],
    )
    html = client.get(f"/training/{slug}/").text
    assert "3 × 8–12 reps · 2 × 10 lb dumbbells" in html


# -- Phase 4 --------------------------------------------------------------------

PHASE_4_FIRST = "phase-4-week-1-day-1"


def _phase_4_first_push_up() -> dict[str, Any]:
    raw = next(w for w in load_seed_json("phase-4") if w["slug"] == PHASE_4_FIRST)
    return next(
        ex
        for block in raw["blocks"]
        for ex in block["exercises"]
        if ex["exercise"] == "push-up" and ex.get("basis")
    )


def test_phase_4_page_lists_weeks(client: TestClient) -> None:
    first = next(w for w in load_seed_json("phase-4") if w["slug"] == PHASE_4_FIRST)
    response = client.get("/training/phase/4")
    assert response.status_code == 200
    assert first["title"] in response.text
    assert f"/training/{PHASE_4_FIRST}/" in response.text


def test_phase_4_workout_falls_back_to_min_without_assessment(
    client: TestClient,
) -> None:
    push_up = _phase_4_first_push_up()
    response = client.get(f"/training/{PHASE_4_FIRST}/")
    assert response.status_code == 200
    assert "scaled from your push-up result" not in response.text
    expected = f"{push_up.get('sets') or 1} × {push_up['basis']['min']} reps"
    assert f'data-authored="{expected}"' in response.text


def test_phase_4_workout_scales_from_phase_3_assessment(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    push_up = _phase_4_first_push_up()
    basis = push_up["basis"]
    insert_record(seeded_db, make_assessment_data(basis["assessmentId"], push_up=40))
    response = client.get(f"/training/{PHASE_4_FIRST}/")
    assert response.status_code == 200
    target = max(math.floor(40 * basis["percent"] / 100 + 0.5), basis["min"])
    assert "scaled from your push-up result (40)" in response.text
    assert f"{push_up.get('sets') or 1} × {target} reps" in response.text
