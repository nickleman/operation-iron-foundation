"""Tests for ``app.models.base.PyObjectId``."""

from typing import Any

import pytest
from bson import ObjectId
from pydantic import BaseModel, ValidationError

from app.models.base import PyObjectId


class _Holder(BaseModel):
    oid: PyObjectId


def test_objectid_is_coerced_to_str() -> None:
    oid = ObjectId()
    assert _Holder(oid=oid).oid == str(oid)  # type: ignore[arg-type]


def test_valid_hex_string_passes_through() -> None:
    value = "507f1f77bcf86cd799439011"
    assert _Holder(oid=PyObjectId(value)).oid == value


@pytest.mark.parametrize("value", ["not-an-id", "", "123", 42, None, b"x" * 12])
def test_invalid_values_rejected(value: Any) -> None:
    with pytest.raises(ValidationError, match="Invalid ObjectId"):
        _Holder(oid=value)
