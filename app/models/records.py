from collections.abc import Mapping
from datetime import datetime
from enum import StrEnum
from typing import Annotated, Any, Literal, TypeVar
from zoneinfo import ZoneInfo

from pydantic import BaseModel as pydanticBaseModel
from pydantic import (
    BeforeValidator,
    ConfigDict,
    Field,
    PlainSerializer,
    SerializationInfo,
    ValidationInfo,
    field_validator,
)

from app.models.base import PyObjectId

# Create a helper funciton for nested dictionary merging
K = TypeVar("K")


def deep_dict_merge[K](base: Mapping[K, Any], other: Mapping[K, Any]) -> dict[K, Any]:
    """Recursively merge two dicts, letting ``other`` override ``base``.

    A value in ``other`` replaces the value in ``base`` for the same key,
    unless it is ``None``. Then the value from ``base`` is kept. When both
    values for a key are dicts, they are merged recursively by the same
    rule. Neither input is modified.

    Args:
        base: The starting dictionary.
        other: The dictionary whose non-None values take precedence.

    Returns:
        A new dict containing the merged result.

    Notes:
        A key that exists only in ``other`` and is set to ``None`` is
        left out of the result.
    """

    merged: dict[K, Any] = dict(base)
    for k, v in other.items():
        if v is None:
            continue
        if isinstance(v, dict) and isinstance(merged.get(k), dict):
            merged[k] = deep_dict_merge(merged[k], v)
        else:
            merged[k] = v
    return merged


# Create validators and serializers for datetime classes
DISPLAY_FMT = "%-m/%-d/%Y, %-I:%M:%S %p"
PARSE_FMT = "%m/%d/%Y, %I:%M:%S %p"


def _tz(info: ValidationInfo | SerializationInfo) -> ZoneInfo:
    """Display timezone from the validation/serialization context.

    Falls back to UTC (not the app's display zone) so a missing tz shows up as an
    obviously wrong time instead of being accidentally right.
    """
    return (info.context or {}).get("tz", ZoneInfo("UTC"))


def date_from_str_or_dt(value: Any, info: ValidationInfo) -> Any:
    if isinstance(value, str):
        if value == "":
            return None
        try:
            return datetime.strptime(value, PARSE_FMT).replace(tzinfo=_tz(info))
        except ValueError:
            raise ValueError(
                f"Invalid date format: {value}. Expected format: 'MM/DD/YYYY, HH:MM:SS AM/PM'"
            )
    return value


def serialize_dt(
    value: datetime | None, info: SerializationInfo
) -> datetime | str | None:
    if value is None:
        return None
    if info.context and info.context.get("db"):
        return value
    return value.astimezone(_tz(info)).strftime(DISPLAY_FMT)


class BaseModel(pydanticBaseModel):
    model_config = ConfigDict(validate_by_name=True, validate_by_alias=True)


class UiData(BaseModel):
    data_saved: bool = Field(default=False, alias="dataSaved")
    completion_text: str = Field(default="Incomplete", alias="completionText")
    record_saved_text: str = Field(default="No record saved", alias="recordSavedText")


class MissionData(BaseModel):
    push_ups: int | None = Field(
        None, alias="pushUps", description="Number of push-ups completed"
    )
    air_squats: int | None = Field(
        None, alias="airSquats", description="Number of air squats completed"
    )
    plank: int | None = Field(
        None, alias="plank", description="Plank duration in seconds"
    )
    completed: bool = Field(
        False, alias="completed", description="Indicates if the mission is completed"
    )
    effort: str = Field("", alias="effort", description="Effort level for the mission")
    notes: str = Field(
        "", alias="notes", description="Additional notes for the mission"
    )
    check_boxes: dict[str, bool] = Field(
        {}, alias="checkBoxes", description="Checkboxes for the mission"
    )

    @field_validator("push_ups", "air_squats", "plank", mode="before")
    @classmethod
    def empty_string_to_none(cls, value):
        return None if value == "" else value


class WorkoutData(BaseModel):
    id: PyObjectId | None = Field(None, alias="_id")
    slug: str = Field(..., description="Slug for the workout")
    completed_on: Annotated[
        datetime | None,
        PlainSerializer(serialize_dt),
        BeforeValidator(date_from_str_or_dt),
    ] = Field(
        None,
        alias="completedOn",
        description="Date and time when the workout was completed",
    )
    record_type: Literal["workout"] = Field(
        "workout", description="Type of record, should be 'workout'"
    )
    ui_data: UiData = Field(..., alias="uiData", description="UI data for the workout")
    mission_data: MissionData = Field(
        ..., alias="mission", description="Mission data for the workout"
    )

    def to_datastar(self, tz: ZoneInfo) -> dict[str, Any]:
        results_data = self.model_dump(by_alias=True, context={"tz": tz})
        results_data["id"] = results_data.pop("_id")
        return {"workoutData": results_data}

    @classmethod
    def from_datastar(cls, signals: dict[str, Any], tz: ZoneInfo) -> "WorkoutData":
        if "workoutData" not in signals:
            raise ValueError("No workoutData found in the request signals.")
        return cls.model_validate(signals["workoutData"], context={"tz": tz})

    @classmethod
    def create_default(cls, slug: str) -> dict[str, Any]:
        return {
            "workoutData": {
                "slug": slug,
                "recordType": "workout",
                "uiData": {
                    "completionText": "Incomplete",
                    "recordSavedText": "No record saved",
                    "dataSaved": False,
                },
                "mission": {
                    "completed": False,
                    "effort": "",
                    "pushUps": "",
                    "plank": "",
                    "airSquats": "",
                    "notes": "",
                    "checkBoxes": {},
                },
            }
        }


class TrainingHistory(WorkoutData):
    """A workout record plus fields joined from its workout (None if unmatched)."""

    title: str | None = None
    phase: int | None = None
    week: int | None = None
    day: int | None = None


class RowModification(StrEnum):
    """Body-position variation used for inverted rows (stored as the value)."""

    STANDARD = "Standard"
    MORE_UPRIGHT = "More Upright Regression"

    @property
    def label(self) -> str:
        """Human-readable text for the assessment form's ``<option>``."""
        return _ROW_MODIFICATION_LABELS[self]


_ROW_MODIFICATION_LABELS: dict[RowModification, str] = {
    RowModification.STANDARD: "Standard body position",
    RowModification.MORE_UPRIGHT: "More upright regression",
}


class AssessmentRecord(BaseModel):
    push_up: int | None = Field(
        None, alias="pushUp", description="Number of push-ups completed"
    )
    air_squat: int | None = Field(
        None, alias="airSquat", description="Number of air squats completed"
    )
    wall_sit: int | None = Field(
        None, alias="wallSit", description="Number of wall sits completed"
    )
    plank: int | None = Field(
        None, alias="plank", description="Plank duration in seconds"
    )
    inverted_row: int | None = Field(
        None, alias="invertedRow", description="Number of inverted rows completed"
    )
    row_modification: RowModification = Field(
        RowModification.STANDARD,
        alias="rowModification",
        description="Type of modification used for inverted rows",
    )
    capacity_rounds: int | None = Field(
        None,
        alias="capacityRounds",
        description="Number of rounds completed for work-capacity assessments",
    )
    capacity_reps: int | None = Field(
        None,
        alias="capacityReps",
        description="Additional repetitions completed for work-capacity assessments",
    )
    notes: str = Field(
        "", alias="notes", description="Additional notes for the mission"
    )

    @field_validator("row_modification", mode="before")
    @classmethod
    def normalise_row_modification(cls, value: Any) -> Any:
        """Match enum values case-insensitively; unknown values fail validation."""
        if isinstance(value, str):
            for member in RowModification:
                if member.value.lower() == value.strip().lower():
                    return member
        return value

    @field_validator(
        "push_up",
        "air_squat",
        "wall_sit",
        "plank",
        "inverted_row",
        "capacity_rounds",
        "capacity_reps",
        mode="before",
    )
    @classmethod
    def empty_string_to_none(cls, value):
        return None if value == "" else value

    def __getitem__(self, key: str) -> Any | None:
        key = key.replace("-", "_")
        return getattr(self, key, None)


class AssessmentData(BaseModel):
    id: PyObjectId | None = Field(None, alias="_id")
    slug: str = Field(..., alias="assessmentId", description="Slug for the assessment")
    record_type: Literal["assessment"] = Field(
        "assessment", description="Type of record, should be 'assessment'"
    )
    completed_on: Annotated[
        datetime | None,
        PlainSerializer(serialize_dt),
        BeforeValidator(date_from_str_or_dt),
    ] = Field(
        None,
        alias="completedOn",
        description="Date and time when the assessment was completed",
    )
    ui_data: UiData = Field(
        ..., alias="uiData", description="UI data for the assessment"
    )
    assessment_record: AssessmentRecord = Field(
        ...,
        alias="assessmentRecord",
        description="Assessment record data for the assessment",
    )

    def to_datastar(self, tz: ZoneInfo) -> dict[str, Any]:
        results_data = self.model_dump(by_alias=True, context={"tz": tz})
        results_data["id"] = results_data.pop("_id")
        return {"assessmentData": results_data}

    @classmethod
    def from_datastar(cls, signals: dict[str, Any], tz: ZoneInfo) -> "AssessmentData":
        if "assessmentData" not in signals:
            raise ValueError("No assessmentData found in the request signals.")
        return cls.model_validate(signals["assessmentData"], context={"tz": tz})

    @classmethod
    def create_default(cls, slug: str) -> dict[str, Any]:
        return {
            "assessmentData": {
                "assessmentId": slug,
                "assessmentRecord": {
                    "pushUp": "",
                    "invertedRow": "",
                    "rowModification": RowModification.STANDARD.value,
                    "airSquat": "",
                    "plank": "",
                    "wallSit": "",
                    "capacityRounds": "",
                    "capacityReps": "",
                    "notes": "",
                },
                "uiData": {
                    "recordSavedText": "No assessment record saved",
                    "completionText": "",
                    "dataSaved": False,
                },
            }
        }

    def db_dump(self) -> dict[str, Any]:
        """Dump the model data for database storage, excluding None values."""
        return self.model_dump(exclude_none=True, context={"db": True})

    def merge(self, other: "AssessmentData") -> "AssessmentData":
        """Merge another AssessmentData into this one, preferring non-None values from this one."""

        this_data = self.db_dump()
        other_data = other.db_dump()

        merged_data = deep_dict_merge(other_data, this_data)

        return AssessmentData(**merged_data)
