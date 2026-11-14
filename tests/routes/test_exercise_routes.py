"""Route tests for ``/exercise/``."""

import re

from fastapi.testclient import TestClient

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
