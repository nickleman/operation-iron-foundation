from typing import Any, Literal

from pydantic import BaseModel as pydanticBaseModel
from pydantic import ConfigDict, Field, field_validator

from app.models.base import PyObjectId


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
