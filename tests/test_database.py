"""``app.database`` lifecycle. ``AsyncMongoClient`` is lazy, so no server is needed."""

import socket
from typing import Any

import pytest
from pymongo import AsyncMongoClient

from app import database
from app.config import settings


@pytest.fixture(autouse=True)
def _reset_client(monkeypatch: pytest.MonkeyPatch) -> None:
    """Start each test unconnected; monkeypatch restores the original state."""
    monkeypatch.setattr(database, "_client", None)


def test_get_database_raises_when_not_connected() -> None:
    with pytest.raises(RuntimeError, match="not connected"):
        database.get_database()


async def test_connect_creates_lazy_client_without_network(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def no_network(*args: Any, **kwargs: Any) -> None:
        raise AssertionError("connect_db() must not touch the network")

    monkeypatch.setattr(socket.socket, "connect", no_network)
    monkeypatch.setattr(socket, "create_connection", no_network)
    monkeypatch.setattr(socket, "getaddrinfo", no_network)

    await database.connect_db()

    assert isinstance(database._client, AsyncMongoClient)
    assert database._client.options.pool_options  # constructed, but never used
    await database.close_db()


async def test_connect_is_tz_aware_and_get_database_uses_settings() -> None:
    await database.connect_db()
    try:
        assert database._client is not None
        assert database._client.options.codec_options.tz_aware is True
        assert database.get_database().name == settings.mongo_db
    finally:
        await database.close_db()


async def test_connect_is_idempotent() -> None:
    await database.connect_db()
    first = database._client
    await database.connect_db()
    assert database._client is first
    await database.close_db()


async def test_close_resets_client() -> None:
    await database.connect_db()
    await database.close_db()
    assert database._client is None
    with pytest.raises(RuntimeError):
        database.get_database()


async def test_close_without_client_is_noop() -> None:
    await database.close_db()
    assert database._client is None


async def test_close_closes_underlying_client(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    closed: list[bool] = []

    class _Client:
        async def close(self) -> None:
            closed.append(True)

    # a bare stub is enough: close_db() only awaits ``close()``
    monkeypatch.setattr(database, "_client", _Client())
    await database.close_db()
    assert closed == [True]
    assert database._client is None
