"""Tests for ``app.main``: the home page and the lifespan."""

from fastapi.testclient import TestClient

from app.main import app as fastapi_app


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


def test_unknown_path_is_framework_404(client: TestClient) -> None:
    response = client.get("/no/such/page")
    assert response.status_code == 404
