"""Tests for ``app.models.records``."""

import copy
import json
from datetime import datetime
from typing import Annotated, Any
from zoneinfo import ZoneInfo

import bson
import pytest
from bson import ObjectId
from pydantic import BaseModel, BeforeValidator, PlainSerializer, ValidationError

from app.models.records import (
    AssessmentData,
    AssessmentRecord,
    MissionData,
    RowModification,
    UiData,
    WorkoutData,
    date_from_str_or_dt,
    deep_dict_merge,
    serialize_dt,
)

DETROIT = ZoneInfo("America/Detroit")


class _Stamped(BaseModel):
    """Tiny model wearing the same validator/serializer pair as ``WorkoutData``.

    Lets the tests drive ``serialize_dt`` / ``date_from_str_or_dt`` through real
    pydantic ``context`` plumbing instead of a hand-built info object.
    """

    # Same layout as the models: ``| None`` inside the Annotated, so the
    # validator's ``"" -> None`` result is accepted.
    at: Annotated[
        datetime | None,
        PlainSerializer(serialize_dt),
        BeforeValidator(date_from_str_or_dt),
    ] = None


def _dump(value: datetime | None, context: dict[str, Any] | None) -> Any:
    return _Stamped.model_construct(at=value).model_dump(context=context)["at"]


def _parse(value: Any, context: dict[str, Any] | None = None) -> datetime | None:
    return _Stamped.model_validate({"at": value}, context=context).at


# --------------------------------------------------------------------------- #
# deep_dict_merge
# --------------------------------------------------------------------------- #


def test_merge_override_and_new_keys() -> None:
    assert deep_dict_merge({"a": 1, "b": 2}, {"b": 3, "c": 4}) == {
        "a": 1,
        "b": 3,
        "c": 4,
    }


def test_merge_none_keeps_base() -> None:
    assert deep_dict_merge({"a": 1}, {"a": None}) == {"a": 1}


def test_merge_none_only_key_is_dropped() -> None:
    assert deep_dict_merge({"a": 1}, {"b": None}) == {"a": 1}


def test_merge_falsy_non_none_overrides() -> None:
    assert deep_dict_merge({"a": 1, "b": "x"}, {"a": 0, "b": ""}) == {"a": 0, "b": ""}


def test_merge_nested_recurses() -> None:
    base = {"n": {"x": 1, "y": {"z": 1}}, "k": 1}
    other = {"n": {"y": {"z": None, "w": 2}, "x": 5}}
    assert deep_dict_merge(base, other) == {
        "n": {"x": 5, "y": {"z": 1, "w": 2}},
        "k": 1,
    }


def test_merge_dict_replaces_non_dict_base() -> None:
    assert deep_dict_merge({"a": 1}, {"a": {"b": 2}}) == {"a": {"b": 2}}


def test_merge_scalar_replaces_dict_base() -> None:
    assert deep_dict_merge({"a": {"b": 2}}, {"a": 1}) == {"a": 1}


def test_merge_does_not_mutate_inputs() -> None:
    base = {"n": {"x": 1}}
    other = {"n": {"y": 2}}
    base_before, other_before = copy.deepcopy(base), copy.deepcopy(other)
    result = deep_dict_merge(base, other)
    assert base == base_before
    assert other == other_before
    assert result["n"] is not base["n"]


# --------------------------------------------------------------------------- #
# datetime helpers
# --------------------------------------------------------------------------- #


UTC_TZ = ZoneInfo("UTC")
TOKYO = ZoneInfo("Asia/Tokyo")
TZS = [
    pytest.param(DETROIT, id="detroit"),
    pytest.param(UTC_TZ, id="utc"),
    pytest.param(TOKYO, id="tokyo"),
]
# (instant in UTC, expected wall-clock text per zone name)
INSTANT = datetime(2025, 3, 5, 18, 2, 3, tzinfo=UTC_TZ)  # winter: Detroit is UTC-5
DST_INSTANT = datetime(2025, 7, 5, 18, 2, 3, tzinfo=UTC_TZ)  # summer: Detroit is UTC-4
EXPECTED_TEXT = {
    ("America/Detroit", INSTANT): "3/5/2025, 1:02:03 PM",
    ("America/Detroit", DST_INSTANT): "7/5/2025, 2:02:03 PM",
    ("UTC", INSTANT): "3/5/2025, 6:02:03 PM",
    ("UTC", DST_INSTANT): "7/5/2025, 6:02:03 PM",
    ("Asia/Tokyo", INSTANT): "3/6/2025, 3:02:03 AM",
    ("Asia/Tokyo", DST_INSTANT): "7/6/2025, 3:02:03 AM",
}


@pytest.mark.parametrize("instant", [INSTANT, DST_INSTANT], ids=["winter", "dst"])
@pytest.mark.parametrize("tz", TZS)
def test_serialize_utc_datetime_as_local_wall_clock(
    tz: ZoneInfo, instant: datetime
) -> None:
    text = _dump(instant, {"tz": tz})
    assert text == EXPECTED_TEXT[(tz.key, instant)]


@pytest.mark.parametrize("tz", TZS)
def test_parse_string_with_tz_context_yields_right_instant(tz: ZoneInfo) -> None:
    parsed = _parse("3/5/2025, 1:02:03 PM", {"tz": tz})
    assert parsed is not None
    assert parsed == datetime(2025, 3, 5, 13, 2, 3, tzinfo=tz)
    assert parsed.utcoffset() == datetime(2025, 3, 5, 13, 2, 3, tzinfo=tz).utcoffset()


def test_date_parses_string_as_context_tz() -> None:
    parsed = _parse("3/5/2025, 1:02:03 PM", {"tz": DETROIT})
    assert parsed == datetime(2025, 3, 5, 18, 2, 3, tzinfo=UTC_TZ)


def test_date_empty_string_is_none() -> None:
    assert _parse("") is None


def test_date_bad_format_raises_with_hint() -> None:
    with pytest.raises(ValueError, match="Invalid date format: 2025-03-05"):
        _parse("2025-03-05")


@pytest.mark.parametrize("value", [datetime(2025, 1, 1), None])
def test_date_non_string_passthrough(value: datetime | None) -> None:
    assert _parse(value) == value


def test_serialize_none() -> None:
    assert _dump(None, {"db": True}) is None


def test_serialize_db_context_keeps_datetime() -> None:
    value = datetime(2025, 3, 5, 13, 2, 3, tzinfo=UTC_TZ)
    assert _dump(value, {"db": True, "tz": TOKYO}) == value


@pytest.mark.parametrize("context", [None, {}, {"db": False}, {"other": 1}])
def test_serialize_without_tz_context_falls_back_to_utc(
    context: dict[str, Any] | None,
) -> None:
    assert _dump(INSTANT, context) == "3/5/2025, 6:02:03 PM"


@pytest.mark.parametrize("tz", TZS)
def test_workout_datastar_round_trip_preserves_instant(tz: ZoneInfo) -> None:
    data = WorkoutData(**WorkoutData.create_default("s")["workoutData"])
    data.completed_on = INSTANT
    restored = WorkoutData.from_datastar(data.to_datastar(tz), tz)
    assert restored.completed_on == INSTANT


@pytest.mark.parametrize("tz", TZS)
def test_assessment_datastar_round_trip_preserves_instant(tz: ZoneInfo) -> None:
    data = AssessmentData(**AssessmentData.create_default("a")["assessmentData"])
    data.completed_on = DST_INSTANT
    restored = AssessmentData.from_datastar(data.to_datastar(tz), tz)
    assert restored.completed_on == DST_INSTANT


@pytest.mark.parametrize(
    ("model", "key"),
    [(WorkoutData, "workoutData"), (AssessmentData, "assessmentData")],
)
@pytest.mark.parametrize("value", ["", None])
def test_from_datastar_blank_completed_on_is_none(
    model: type[WorkoutData] | type[AssessmentData], key: str, value: str | None
) -> None:
    # Regression: ``| None`` used to sit outside the Annotated, so the parser's
    # ``"" -> None`` result was re-checked as a datetime and rejected.
    signals = model.create_default("s")
    signals[key]["completedOn"] = value
    assert model.from_datastar(signals, DETROIT).completed_on is None


@pytest.mark.parametrize("tz", TZS)
def test_serialize_string_round_trips_through_parser(tz: ZoneInfo) -> None:
    original = datetime(2025, 11, 20, 0, 5, 9, tzinfo=tz)
    context = {"tz": tz}
    text = _dump(original, context)
    assert isinstance(text, str)
    assert _parse(text, context) == original


# --------------------------------------------------------------------------- #
# UiData / MissionData
# --------------------------------------------------------------------------- #


def test_ui_data_defaults() -> None:
    ui = UiData()
    assert (ui.data_saved, ui.completion_text, ui.record_saved_text) == (
        False,
        "Incomplete",
        "No record saved",
    )


def test_mission_data_defaults_and_aliases() -> None:
    m = MissionData(pushUps=5, airSquats=6, checkBoxes={"a": True})
    assert (m.push_ups, m.air_squats, m.plank) == (5, 6, None)
    assert m.check_boxes == {"a": True}
    assert m.completed is False


@pytest.mark.parametrize("field", ["pushUps", "airSquats", "plank"])
def test_mission_empty_string_becomes_none(field: str) -> None:
    m = MissionData.model_validate({field: ""})
    assert m.push_ups is None
    assert m.air_squats is None
    assert m.plank is None


def test_mission_non_numeric_string_rejected() -> None:
    with pytest.raises(ValidationError):
        MissionData(pushUps="lots")


# --------------------------------------------------------------------------- #
# WorkoutData
# --------------------------------------------------------------------------- #


def test_workout_create_default_shape() -> None:
    default = WorkoutData.create_default("p1-w1-d1")
    data = WorkoutData(**default["workoutData"])
    assert data.slug == "p1-w1-d1"
    assert data.record_type == "workout"
    assert data.completed_on is None
    assert data.ui_data.completion_text == "Incomplete"
    assert data.mission_data.push_ups is None  # "" coerced
    assert data.mission_data.completed is False


def test_workout_to_datastar_renames_id_and_uses_aliases() -> None:
    data = WorkoutData(**WorkoutData.create_default("s")["workoutData"])
    out = data.to_datastar(DETROIT)
    inner = out["workoutData"]
    assert list(out) == ["workoutData"]
    assert "_id" not in inner
    assert inner["id"] is None
    assert inner["uiData"]["recordSavedText"] == "No record saved"
    assert inner["mission"]["pushUps"] is None
    assert inner["completedOn"] is None


def test_workout_datastar_round_trip_preserves_values() -> None:
    data = WorkoutData.model_validate(
        WorkoutData.create_default("s")["workoutData"]
        | {"completedOn": "3/5/2025, 1:02:03 PM"},
        context={"tz": DETROIT},
    )
    data.mission_data.push_ups = 12
    data.mission_data.check_boxes = {"warmup": True}
    signals = data.to_datastar(DETROIT)
    assert signals["workoutData"]["completedOn"] == "3/5/2025, 1:02:03 PM"

    # to_datastar emits "id" (not "_id"); extra keys are ignored, so id is lost.
    restored = WorkoutData.from_datastar(signals, DETROIT)
    assert restored.slug == "s"
    assert restored.completed_on == data.completed_on
    assert restored.mission_data == data.mission_data
    assert restored.ui_data == data.ui_data


def test_workout_from_datastar_missing_key() -> None:
    with pytest.raises(ValueError, match="No workoutData"):
        WorkoutData.from_datastar({"assessmentData": {}}, DETROIT)


def test_workout_db_dump_keeps_datetime_and_display_dump_is_string() -> None:
    data = WorkoutData.model_validate(
        WorkoutData.create_default("s")["workoutData"]
        | {"completedOn": "3/5/2025, 1:02:03 PM"},
        context={"tz": DETROIT},
    )
    assert isinstance(data.model_dump(context={"db": True})["completed_on"], datetime)
    assert data.model_dump(context={"tz": DETROIT})["completed_on"] == (
        "3/5/2025, 1:02:03 PM"
    )
    assert data.model_dump()["completed_on"] == "3/5/2025, 6:02:03 PM"  # UTC fallback


def test_workout_id_accepts_objectid() -> None:
    oid = ObjectId()
    data = WorkoutData(**WorkoutData.create_default("s")["workoutData"] | {"_id": oid})
    assert data.id == str(oid)


def test_workout_record_type_is_literal() -> None:
    with pytest.raises(ValidationError):
        WorkoutData(
            **WorkoutData.create_default("s")["workoutData"] | {"record_type": "x"}
        )


def test_workout_bad_completed_on_rejected() -> None:
    with pytest.raises(ValidationError, match="Invalid date format"):
        WorkoutData(
            **WorkoutData.create_default("s")["workoutData"] | {"completedOn": "nope"}
        )


# --------------------------------------------------------------------------- #
# AssessmentRecord
# --------------------------------------------------------------------------- #


@pytest.mark.parametrize(
    "field",
    [
        "pushUp",
        "airSquat",
        "wallSit",
        "plank",
        "invertedRow",
        "capacityRounds",
        "capacityReps",
    ],
)
def test_assessment_record_empty_string_to_none(field: str) -> None:
    rec = AssessmentRecord(**{field: ""})
    assert rec.model_dump(exclude={"row_modification", "notes"}) == dict.fromkeys(
        ["push_up", "air_squat", "wall_sit", "plank", "inverted_row",
         "capacity_rounds", "capacity_reps"],
        None,
    )  # fmt: skip


def test_assessment_record_numeric_strings_coerced() -> None:
    assert AssessmentRecord(pushUp="30").push_up == 30


def test_assessment_record_defaults() -> None:
    rec = AssessmentRecord()
    assert rec.row_modification is RowModification.STANDARD
    assert rec.notes == ""


@pytest.mark.parametrize(
    ("key", "expected"),
    [
        ("push_up", 30),
        ("push-up", 30),
        ("air-squat", None),
        ("wall-sit", None),
        ("no-such-field", None),
    ],
)
def test_assessment_record_getitem(key: str, expected: int | None) -> None:
    assert AssessmentRecord(pushUp=30)[key] == expected


# --------------------------------------------------------------------------- #
# AssessmentData
# --------------------------------------------------------------------------- #


def _assessment(slug: str = "baseline", **record: Any) -> AssessmentData:
    data = AssessmentData(**AssessmentData.create_default(slug)["assessmentData"])
    data.assessment_record = AssessmentRecord(**record)
    return data


def test_assessment_create_default_shape() -> None:
    data = AssessmentData(**AssessmentData.create_default("baseline")["assessmentData"])
    assert data.slug == "baseline"
    assert data.record_type == "assessment"
    assert data.assessment_record.push_up is None
    assert data.ui_data.record_saved_text == "No assessment record saved"
    assert data.ui_data.completion_text == ""


def test_assessment_create_default_row_modification_is_applied() -> None:
    data = AssessmentData(**AssessmentData.create_default("baseline")["assessmentData"])
    assert data.assessment_record.row_modification is RowModification.STANDARD


def test_assessment_row_modification_alias_round_trips() -> None:
    data = _assessment(rowModification="More Upright Regression")
    signals = data.to_datastar(DETROIT)
    assert (
        signals["assessmentData"]["assessmentRecord"]["rowModification"]
        == "More Upright Regression"
    )
    restored = AssessmentData.from_datastar(signals, DETROIT)
    assert restored.assessment_record.row_modification == "More Upright Regression"


@pytest.mark.parametrize("member", list(RowModification))
def test_assessment_row_modification_datastar_round_trip_each_value(
    member: RowModification,
) -> None:
    signals = _assessment(rowModification=member.value).to_datastar(DETROIT)
    value = signals["assessmentData"]["assessmentRecord"]["rowModification"]
    assert type(value) is str or type(value) is RowModification
    assert value == member.value
    restored = AssessmentData.from_datastar(signals, DETROIT)
    assert restored.assessment_record.row_modification is member


def test_row_modification_values_and_labels() -> None:
    assert [(m.value, m.label) for m in RowModification] == [
        ("Standard", "Standard body position"),
        ("More Upright Regression", "More upright regression"),
    ]


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ("standard", RowModification.STANDARD),
        ("STANDARD", RowModification.STANDARD),
        (" more upright regression ", RowModification.MORE_UPRIGHT),
        ("More Upright Regression", RowModification.MORE_UPRIGHT),
        (RowModification.MORE_UPRIGHT, RowModification.MORE_UPRIGHT),
    ],
)
def test_row_modification_is_case_insensitive(
    raw: str, expected: RowModification
) -> None:
    rec = AssessmentRecord(rowModification=raw)
    assert rec.row_modification is expected


@pytest.mark.parametrize("raw", ["incline", "", None, 3])
def test_row_modification_unknown_value_raises(raw: Any) -> None:
    with pytest.raises(ValidationError):
        AssessmentRecord(rowModification=raw)


def test_row_modification_dumps_plain_str_to_db_and_datastar() -> None:
    data = _assessment(rowModification="More Upright Regression")
    db_value = data.model_dump(context={"db": True})["assessment_record"][
        "row_modification"
    ]
    datastar_value = data.to_datastar(DETROIT)["assessmentData"]["assessmentRecord"][
        "rowModification"
    ]
    for value in (db_value, datastar_value):
        assert value == "More Upright Regression"
    # Must be BSON/JSON friendly: encodes as a plain string.
    assert bson.encode({"v": db_value}) == bson.encode({"v": "More Upright Regression"})
    assert json.dumps(datastar_value) == '"More Upright Regression"'


def test_assessment_slug_alias_is_assessment_id() -> None:
    data = _assessment("retest")
    assert data.to_datastar(DETROIT)["assessmentData"]["assessmentId"] == "retest"


def test_assessment_to_datastar_shape() -> None:
    out = _assessment(pushUp=30).to_datastar(DETROIT)
    inner = out["assessmentData"]
    assert list(out) == ["assessmentData"]
    assert inner["id"] is None
    assert "_id" not in inner
    assert inner["assessmentRecord"]["pushUp"] == 30


def test_assessment_datastar_round_trip() -> None:
    data = _assessment(pushUp=30, plank=90, notes="ok")
    data.completed_on = datetime(2025, 3, 5, 13, 2, 3, tzinfo=DETROIT)
    restored = AssessmentData.from_datastar(data.to_datastar(DETROIT), DETROIT)
    assert restored.slug == data.slug
    assert restored.completed_on == data.completed_on
    assert restored.assessment_record == data.assessment_record
    assert restored.ui_data == data.ui_data


def test_assessment_from_datastar_missing_key() -> None:
    with pytest.raises(ValueError, match="No assessmentData"):
        AssessmentData.from_datastar({"workoutData": {}}, DETROIT)


def test_assessment_db_dump_excludes_none_and_keeps_datetime() -> None:
    data = _assessment(pushUp=30)
    data.completed_on = datetime(2025, 3, 5, 13, 2, 3, tzinfo=DETROIT)
    dumped = data.db_dump()
    assert "id" not in dumped
    assert dumped["assessment_record"]["push_up"] == 30
    assert "air_squat" not in dumped["assessment_record"]
    assert isinstance(dumped["completed_on"], datetime)


def test_assessment_merge_prefers_self_and_fills_from_other() -> None:
    mine = _assessment(pushUp=30)
    other = _assessment(pushUp=10, airSquat=40, plank=60)
    merged = mine.merge(other)
    rec = merged.assessment_record
    assert rec.push_up == 30
    assert rec.air_squat == 40
    assert rec.plank == 60


def test_assessment_merge_is_not_symmetric() -> None:
    mine = _assessment(pushUp=30)
    other = _assessment(pushUp=10)
    assert other.merge(mine).assessment_record.push_up == 10


def test_assessment_merge_returns_new_instance_and_keeps_inputs() -> None:
    mine = _assessment(pushUp=30)
    other = _assessment(airSquat=40)
    merged = mine.merge(other)
    assert merged is not mine
    assert mine.assessment_record.air_squat is None
    assert other.assessment_record.push_up is None


def test_assessment_merge_non_none_defaults_override_other() -> None:
    # row_modification/notes default to non-None values, so self always wins them.
    mine = _assessment()
    other = _assessment(rowModification="More Upright Regression", notes="hi")
    merged = mine.merge(other)
    assert merged.assessment_record.row_modification is RowModification.STANDARD
    assert merged.assessment_record.notes == ""


def test_assessment_merge_takes_completed_on_from_other_when_missing() -> None:
    mine = _assessment()
    other = _assessment()
    other.completed_on = datetime(2025, 1, 2, 3, 4, 5, tzinfo=DETROIT)
    assert mine.merge(other).completed_on == other.completed_on
