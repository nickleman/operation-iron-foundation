from typing import Annotated
from zoneinfo import ZoneInfo

from fastapi import Depends, Request

from app.config import settings


async def get_display_tz(request: Request) -> ZoneInfo:
    """Display timezone for this request. Later: the current user's preference."""
    return ZoneInfo(settings.display_timezone)


DisplayTZ = Annotated[ZoneInfo, Depends(get_display_tz)]
