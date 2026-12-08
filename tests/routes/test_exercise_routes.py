"""Route tests for ``/exercise/``."""

import copy
import re

import pytest
from fastapi.testclient import TestClient

from app.models.exercise import ExerciseCreate
from app.scripts.load_exercises_to_db import modify_exercises
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import load_seed_json

EXERCISES = load_seed_json("exercises")
FIRST = EXERCISES[0]
MIDDLE = EXERCISES[1]
LAST = EXERCISES[-1]


def _exercise_links(html: str) -> list[str]:
    return re.findall(r'href="(/exercise/[^"]+/)"', html)


def test_index_lists_all_exercises(client: TestClient) -> None:
    response = client.get("/exercise/")
    assert response.status_code == 200
    assert "Exercise Encyclopedia" in response.text
    links = set(_exercise_links(response.text))
    assert {f"/exercise/{e['slug']}/" for e in EXERCISES} <= links
    assert FIRST["name"] in response.text
    assert LAST["name"] in response.text


def test_detail_first_has_next_but_no_previous(client: TestClient) -> None:
    response = client.get(f"/exercise/{FIRST['slug']}/")
    assert response.status_code == 200
    assert FIRST["name"] in response.text
    links = _exercise_links(response.text)
    assert f"/exercise/{MIDDLE['slug']}/" in links
    assert len(links) == 1  # next only; the index link has no slug


def test_detail_middle_has_previous_and_next(client: TestClient) -> None:
    response = client.get(f"/exercise/{MIDDLE['slug']}/")
    assert response.status_code == 200
    assert MIDDLE["name"] in response.text
    links = _exercise_links(response.text)
    assert f"/exercise/{FIRST['slug']}/" in links
    assert f"/exercise/{EXERCISES[2]['slug']}/" in links
    assert len(links) == 2


def test_detail_last_has_previous_but_no_next(client: TestClient) -> None:
    response = client.get(f"/exercise/{LAST['slug']}/")
    assert response.status_code == 200
    assert LAST["name"] in response.text
    links = _exercise_links(response.text)
    assert links == [f"/exercise/{EXERCISES[-2]['slug']}/"]


def test_detail_unknown_slug_renders_404_page_with_status_200(
    client: TestClient,
) -> None:
    response = client.get("/exercise/not-a-real-exercise/")
    # Current behaviour: the 404 template is returned with HTTP 200.
    assert response.status_code == 200
    assert "Page Not Found" in response.text


def test_exercise_without_illustration_renders(
    client: TestClient, seeded_db: FakeAsyncDatabase
) -> None:
    raw = copy.deepcopy(FIRST)
    raw.pop("illustration", None)
    raw.update(slug="no-picture", number=999, name="No Picture Exercise")
    modify_exercises([raw])
    seeded_db.sync["exercises"].insert_one(ExerciseCreate(**raw).model_dump())
    response = client.get("/exercise/no-picture/")
    assert response.status_code == 200
    assert "No Picture Exercise" in response.text
    assert "exercise-illustration" not in response.text


def test_exercise_illustration_attributes_are_quoted(client: TestClient) -> None:
    html = client.get(f"/exercise/{FIRST['slug']}/").text
    img = re.search(r"<img[^>]*>", html)
    assert img is not None
    assert 'src="' in img.group(0)
    assert 'alt="' in img.group(0)


@pytest.mark.parametrize("slug", [e["slug"] for e in EXERCISES])
def test_every_exercise_page_renders(client: TestClient, slug: str) -> None:
    response = client.get(f"/exercise/{slug}/")
    assert response.status_code == 200
