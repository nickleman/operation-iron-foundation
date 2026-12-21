"""Tests for ``app.main``: the home page and the lifespan."""

import re

import pytest
from fastapi.testclient import TestClient

from app.main import app as fastapi_app
from tests.helpers import load_seed_json


def test_home_page_renders(client: TestClient) -> None:
    response = client.get("/")
    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/html")
    assert "Home | Operation Iron Foundation" in response.text
    assert "Command Headquarters" in response.text


def test_lifespan_connects_and_closes(seeded_db: object) -> None:
    # ``seeded_db`` installs the fake client; startup must keep it usable and
    # shutdown (leaving the ``with``) must not raise.
    with TestClient(fastapi_app) as c:
        assert c.get("/exercise/").status_code == 200
    with TestClient(fastapi_app) as c:
        assert c.get("/").status_code == 200


def test_static_files_mounted(client: TestClient) -> None:
    assert client.get("/static/does-not-exist.css").status_code == 404


def test_page_icons_are_linked_and_served(client: TestClient) -> None:
    html = client.get("/").text
    links = re.findall(r'<link rel="(icon|apple-touch-icon)" href="([^"]+)"', html)
    assert [rel for rel, _ in links] == ["icon", "icon", "apple-touch-icon"]

    types = []
    for _, href in links:
        response = client.get(href)
        assert response.status_code == 200, href
        types.append(response.headers["content-type"])
    assert types[0] in {"image/x-icon", "image/vnd.microsoft.icon"}
    assert types[1:] == ["image/svg+xml", "image/png"]


def test_unknown_path_is_framework_404(client: TestClient) -> None:
    response = client.get("/no/such/page")
    assert response.status_code == 404


def test_jinja_templates_autoescape() -> None:
    # Starlette only autoescapes .html/.htm/.xml by default; ours are .jinja.
    from app.resources import templates

    autoescape = templates.env.autoescape
    assert callable(autoescape) and autoescape("page.jinja") is True


@pytest.mark.parametrize(
    "url",
    [
        "/",
        "/exercise/",
        f"/exercise/{load_seed_json('exercises')[0]['slug']}/",
        "/training/",
        "/training/phase/1",
        "/training/history/",
        "/training/progress/",
        f"/training/{load_seed_json('phase-1')[0]['slug']}/",
    ],
)
def test_pages_have_no_double_escaped_markup(client: TestClient, url: str) -> None:
    # Template markup (partials, mission-brief content) must not be escaped.
    response = client.get(url)
    assert response.status_code == 200
    assert "&lt;" not in response.text
