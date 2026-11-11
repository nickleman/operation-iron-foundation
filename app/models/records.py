from datetime import datetime
from typing import Annotated, Any, Literal
from zoneinfo import ZoneInfo

from pydantic import BaseModel as pydanticBaseModel
from pydantic import (
    BeforeValidator,
    ConfigDict,
    Field,
    PlainSerializer,
    field_validator,
)

from app.models.base import PyObjectId


# Create validators and serializers for datetime classes
def date_from_str_or_dt(value):
    if isinstance(value, str):
        if value == "":
            return None
        try:
            return datetime.strptime(value, "%m/%d/%Y, %I:%M:%S %p").replace(
                tzinfo=ZoneInfo("America/Detroit")
            )
        except ValueError:
            raise ValueError(
                f"Invalid date format: {value}. Expected format: 'MM/DD/YYYY, HH:MM:SS AM/PM'"
            )
    return value


def serialize_dt(value: datetime | None, info) -> datetime | str | None:
    if value is None:
        return None
    if info.context and info.context.get("db"):
        return value
    return value.strftime("%-m/%-d/%Y, %-I:%M:%S %p")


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
    completed_on: (
        Annotated[
            datetime,
            PlainSerializer(serialize_dt),
            BeforeValidator(date_from_str_or_dt),
        ]
        | None
    ) = Field(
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

    def to_datastar(self) -> dict[str, Any]:
        results_data = self.model_dump(by_alias=True)
        results_data["id"] = results_data.pop("_id")
        return {"workoutData": results_data}

    @classmethod
    def from_datastar(cls, signals: dict[str, Any]) -> "WorkoutData":
        if "workoutData" not in signals:
            raise ValueError("No workoutData found in the request signals.")
        return WorkoutData(**signals["workoutData"])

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
    row_modifiction: str = Field(
        "standard",
        alias="rowModifiction",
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
    completed_on: (
        Annotated[
            datetime,
            PlainSerializer(serialize_dt),
            BeforeValidator(date_from_str_or_dt),
        ]
        | None
    ) = Field(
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

    def to_datastar(self) -> dict[str, Any]:
        results_data = self.model_dump(by_alias=True)
        results_data["id"] = results_data.pop("_id")
        return {"assessmentData": results_data}

    @classmethod
    def from_datastar(cls, signals: dict[str, Any]) -> "AssessmentData":
        if "assessmentData" not in signals:
            raise ValueError("No assessmentData found in the request signals.")
        return AssessmentData(**signals["assessmentData"])

    @classmethod
    def create_default(cls, slug: str) -> dict[str, Any]:
        return {
            "assessmentData": {
                "assessmentId": slug,
                "assessmentRecord": {
                    "pushUp": "",
                    "invertedRow": "",
                    "rowModification": "Standard",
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
