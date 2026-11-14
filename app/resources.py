from collections.abc import Callable, MutableMapping
from datetime import datetime
from typing import Any, cast
from zoneinfo import ZoneInfo

from fastapi.templating import Jinja2Templates

from app.models.records import RowModification

templates = Jinja2Templates(directory="app/templates")

# Jinja leaves Environment.globals unannotated, so type checkers infer its value
# type from the DEFAULT_NAMESPACE literal and reject anything else. It accepts Any.
template_globals = cast(MutableMapping[str, Any], templates.env.globals)
template_globals["RowModification"] = RowModification


def localtime(dt: datetime, tz: ZoneInfo, fmt: str) -> str:
    """Format an aware datetime in ``tz``."""
    return dt.astimezone(tz).strftime(fmt)


# Same unannotated-dict issue as ``globals`` above.
template_filters = cast(MutableMapping[str, Callable[..., Any]], templates.env.filters)
template_filters["localtime"] = localtime
