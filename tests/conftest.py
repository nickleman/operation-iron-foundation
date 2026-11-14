"""Shared fixtures.

* ``fake_db``   - empty in-memory database installed behind ``app.database``.
* ``seeded_db`` - ``fake_db`` plus the production seed data.
* ``client``    - ``TestClient`` (lifespan running) on top of ``seeded_db``.

Record/seed helpers live in :mod:`tests.helpers`.
"""

from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient

from app import database
from app.config import settings
from app.main import app as fastapi_app
from tests.fakes.mongo import FakeAsyncDatabase, FakeAsyncMongoClient
from tests.fakes.phase_pipeline import phases_aggregate_override
from tests.helpers import seed_database


@pytest.fixture
def fake_db(monkeypatch: pytest.MonkeyPatch) -> FakeAsyncDatabase:
    """Fresh empty fake database, installed as ``app.database._client``.

    ``get_database()`` (and so every route/service) returns this database.
    Use ``fake_db["coll"]`` / ``fake_db.coll`` in async service tests, and
    ``fake_db.sync`` (the mongomock database) to seed or assert synchronously.
    The ``phases`` aggregate override (see ``tests/fakes/phase_pipeline.py``) is
    pre-registered. The client is reachable as ``app.database._client``.
    """
    client = FakeAsyncMongoClient()
    monkeypatch.setattr(database, "_client", client)
    db = client[settings.mongo_db]
    db.register_aggregate_override("phases", phases_aggregate_override)
    return db


@pytest.fixture
def seeded_db(fake_db: FakeAsyncDatabase) -> FakeAsyncDatabase:
    """``fake_db`` loaded with exercises, assessments, phases and all workouts."""
    seed_database(fake_db)
    return fake_db


@pytest.fixture
def client(seeded_db: FakeAsyncDatabase) -> Iterator[TestClient]:
    """``TestClient`` on the real app with the lifespan running, DB seeded.

    ``connect_db()`` sees the installed fake client and returns early;
    ``close_db()`` on exit resets ``_client`` to ``None`` (monkeypatch restores
    the original afterwards). Depend on ``seeded_db`` too if you need the DB.
    """
    with TestClient(fastapi_app) as c:
        yield c
