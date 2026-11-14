"""Helpers for driving and reading Datastar endpoints in route tests."""

import json
from typing import Any

from fastapi.testclient import TestClient
from httpx2 import Response

DATASTAR_HEADERS = {"Datastar-Request": "true"}
PATCH_SIGNALS = "datastar-patch-signals"


def post_signals(
    client: TestClient, url: str, signals: dict[str, Any] | None = None
) -> Response:
    """POST ``signals`` as a JSON body with the ``Datastar-Request`` header."""
    return client.post(url, json=signals or {}, headers=DATASTAR_HEADERS)


def parse_sse(text: str) -> list[tuple[str, dict[str, Any]]]:
    """Parse an SSE body into ``(event_name, signals_dict)`` pairs.

    Only ``datastar-patch-signals`` events are expected: their ``data:`` line is
    ``signals <json>``.
    """
    events: list[tuple[str, dict[str, Any]]] = []
    for chunk in text.strip().split("\n\n"):
        name = ""
        payload: dict[str, Any] = {}
        for line in chunk.splitlines():
            if line.startswith("event: "):
                name = line.removeprefix("event: ")
            elif line.startswith("data: signals "):
                payload = json.loads(line.removeprefix("data: signals "))
        events.append((name, payload))
    return events


def single_signals(response: Response) -> dict[str, Any]:
    """Assert ``response`` is one ``datastar-patch-signals`` SSE event; return its signals."""
    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    events = parse_sse(response.text)
    assert len(events) == 1
    name, payload = events[0]
    assert name == PATCH_SIGNALS
    return payload
