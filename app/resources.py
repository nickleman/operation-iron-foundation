from collections.abc import MutableMapping
from typing import Any, cast

from fastapi.templating import Jinja2Templates

from app.models.records import RowModification

templates = Jinja2Templates(directory="app/templates")

# Jinja leaves Environment.globals unannotated, so type checkers infer its value
# type from the DEFAULT_NAMESPACE literal and reject anything else. It accepts Any.
template_globals = cast(MutableMapping[str, Any], templates.env.globals)
template_globals["RowModification"] = RowModification
