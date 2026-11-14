"""``app.config.Settings`` display-timezone validation and the tz dependency."""

import asyncio
from zoneinfo import ZoneInfo

import pytest
from pydantic import ValidationError
from starlette.requests import Request

from app import dependencies
from app.config import Settings, settings
from app.dependencies import get_display_tz


def test_default_display_timezone_is_valid() -> None:
    assert Settings().display_timezone == "America/Detroit"


@pytest.mark.parametrize("name", ["UTC", "Asia/Tokyo", "Europe/London"])
def test_valid_display_timezone_accepted(name: str) -> None:
    assert Settings(display_timezone=name).display_timezone == name


@pytest.mark.parametrize("name", ["Not/AZone", "", "../etc/passwd"])
def test_invalid_display_timezone_rejected(name: str) -> None:
    with pytest.raises(ValidationError, match="display_timezone"):
        Settings(display_timezone=name)


def test_get_display_tz_reads_setting(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(settings, "display_timezone", "Asia/Tokyo")
    request = Request({"type": "http"})
    assert asyncio.run(get_display_tz(request)) == ZoneInfo("Asia/Tokyo")
    assert dependencies.settings is settings
