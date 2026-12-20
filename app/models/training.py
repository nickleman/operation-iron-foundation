from enum import StrEnum
from typing import Self

from pydantic import BaseModel as pydanticBaseModel
from pydantic import ConfigDict, Field, model_validator

from app.models.base import PyObjectId


class BaseModel(pydanticBaseModel):
    model_config = ConfigDict(validate_by_name=True, validate_by_alias=True)


class TrainingDayType(StrEnum):
    training = "training"
    recovery = "recovery"
    assessment = "assessment"


class ExerciseUnit(StrEnum):
    reps = "reps"
    seconds = "seconds"
    minutes = "minutes"


class PrescriptionType(StrEnum):
    fixed = "fixed"
    maximum = "maximum"
    timed = "timed"
    optional = "optional"
    scaled = "scaled"
    authored = "authored"


class PrescriptionBasis(BaseModel):
    source: str = Field(..., min_length=1, max_length=100, description="Basis source")

    assessment_id: str | None = Field(
        None,
        min_length=1,
        max_length=100,
        description="Assessment ID",
        alias="assessmentId",
    )

    exercise: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Assessment exercise whose recorded result is used as basis",
    )

    percent: float = Field(
        ..., gt=0, description="Percentage of the basis result to use as target"
    )

    min: int = Field(
        ...,
        gt=0,
        description="Minimum scaled value, but target is used when no basis value exists.",
    )

    max: int | None = Field(
        None,
        gt=0,
        description="iOptional maximum scaled value, but target is used when no basis value exists.",
    )

    round: int | None = Field(
        1, gt=0, description="Optional rounding value for the scaled target"
    )

    prefer_assessment_id: str | None = Field(
        None,
        min_length=1,
        max_length=100,
        description="Consulted before assessment_id; falls back to it when absent.",
        alias="preferAssessmentId",
    )


class LoadImplement(StrEnum):
    kettlebell = "kettlebell"
    dumbbell = "dumbbell"


class PrescriptionLoad(BaseModel):
    """External load for a prescription: which implement, how heavy, how many."""

    implement: LoadImplement = Field(..., description="Kettlebell or dumbbell")
    weight: int = Field(..., gt=0, description="Weight of one implement in lb")
    count: int = Field(1, gt=0, description="How many of the implement are used")

    @property
    def label(self) -> str:
        """``"15 lb kettlebell"`` or ``"2 × 10 lb dumbbells"``."""
        if self.count == 1:
            return f"{self.weight} lb {self.implement}"
        return f"{self.count} × {self.weight} lb {self.implement}s"


class ExercisePrescription(BaseModel):
    exercise: str = Field(
        ..., min_length=1, max_length=100, description="Exercise slug"
    )

    type: PrescriptionType = Field(..., description="Type of exercise prescription")

    sets: int | None = Field(None, gt=0, description="Number of sets")
    target: int | None = Field(
        None, gt=0, description="Target, used when no basis exists"
    )
    target_max: int | None = Field(
        None,
        gt=0,
        alias="targetMax",
        description="Top of a target range; target is then the bottom",
    )
    unit: ExerciseUnit | None = Field(None, description="Units of activity")

    rest: int | None = Field(None, ge=0, description="Rest duration between sets")

    note: str | None = Field(
        None, min_length=1, max_length=500, description="Activity notes"
    )

    instruction: str | None = Field(
        None,
        min_length=1,
        max_length=500,
        description="Additional instructions when needed",
    )

    basis: PrescriptionBasis | None = Field(
        None, description="Information for deriveing the target"
    )

    load: PrescriptionLoad | None = Field(
        None, description="External load (implement and weight), if any"
    )

    _scaling_info: str | None = None

    @model_validator(mode="after")
    def _check_target_range(self) -> Self:
        if self.target_max is not None:
            if self.target is None:
                raise ValueError("targetMax requires target")
            if self.target_max <= self.target:
                raise ValueError("targetMax must be greater than target")
        return self

    @property
    def scaling_info(self) -> str | None:
        return self._scaling_info

    @scaling_info.setter
    def scaling_info(self, value: str | None) -> None:
        self._scaling_info = value


class WarmupActivity(BaseModel):
    name: str = Field(
        ..., min_length=1, max_length=100, description="Warmup activity name"
    )
    duration: int | None = Field(None, gt=0, description="Duration of activity")
    unit: ExerciseUnit | None = Field(None, description="Units of activity duration")
    reps: int | None = Field(None, gt=0, description="Number of repetitions")
    note: str | None = Field(
        None, min_length=1, max_length=500, description="Activity notes"
    )


class WorkoutBlock(BaseModel):
    name: str = Field(
        ..., min_length=1, max_length=100, description="Workout block name"
    )
    duration: int | None = Field(None, gt=0, description="Duration of workout block")
    exercises: list[ExercisePrescription] = Field(
        ..., min_length=1, description="Exercise setup instructions"
    )
    rounds: int | None = Field(None, gt=0, description="Number of rounds")
    rest_between_rounds: int | None = Field(
        None,
        gt=0,
        description="Number of seconds between rounds",
        alias="restBetweenRounds",
    )
    note: str | None = Field(
        None, min_length=1, max_length=500, description="Activity notes"
    )


class RecoveryActivity(BaseModel):
    name: str = Field(
        ..., min_length=1, max_length=100, description="Warmup activity name"
    )
    duration: int | None = Field(None, gt=0, description="Duration of activity")
    unit: ExerciseUnit | None = Field(None, description="Units of activity duration")
    note: str | None = Field(
        None, min_length=1, max_length=500, description="Activity notes"
    )


class SupplementalSession(BaseModel):
    name: str = Field(
        ..., min_length=1, max_length=100, description="Workout block name"
    )
    duration: int = Field(..., gt=0, description="Duration of workout block")
    description: str = Field(
        ..., min_length=1, max_length=500, description="Session description"
    )
    exercises: list[ExercisePrescription] = Field(
        ..., description="Exercise setup instructions"
    )


class WorkoutBase(BaseModel):
    slug: str = Field(
        ..., min_length=1, max_length=100, description="Workout name for urls"
    )

    phase: int = Field(..., gt=0, description="Program phase number")
    week: int = Field(..., gt=0, description="Phase week number")
    day: int = Field(..., gt=0, description="Week day number")

    title: str = Field(..., min_length=1, max_length=100, description="Exercise title")
    mission: str = Field(
        ..., min_length=1, max_length=500, description="Workout mission statement"
    )

    type: TrainingDayType = Field(..., description="Workout type")
    assessment_id: str | None = Field(
        None,
        min_length=1,
        max_length=100,
        alias="assessmentId",
        description="Assessment name for assessment type workouts.",
    )

    duration: int = Field(..., gt=0, description="Primary session duration in minutes")

    warmup: list[WarmupActivity] = Field(
        ..., min_length=1, description="Warmup activities"
    )

    blocks: list[WorkoutBlock] = Field(..., min_length=1, description="Workout blocks")

    recovery: list[RecoveryActivity] = Field(
        ..., min_length=1, description="Recovery activities"
    )

    supplemental: SupplementalSession | None = Field(
        None, description="Recovery activities"
    )

    coaching_tips: list[str] = Field(
        ...,
        min_length=1,
        description="Coaching tips for the exercise",
        alias="coachTips",
    )

    notes: str | None = Field(
        None, min_length=1, max_length=500, description="Workout notes"
    )


class WorkoutCreate(WorkoutBase):
    pass


class WorkoutUpdate(BaseModel):
    pass


class Workout(WorkoutBase):
    id: PyObjectId = Field(alias="_id")


class PhaseBase(BaseModel):
    phase: int = Field(..., gt=0, description="Program phase number")
    title: str = Field(..., min_length=1, max_length=100, description="Phase title")
    description: str = Field(
        ..., min_length=1, max_length=500, description="Phase description"
    )
    summary: str | None = Field(
        None,
        min_length=1,
        max_length=150,
        description="One-line blurb for the training index (falls back to description)",
    )


class PhaseCreate(PhaseBase):
    pass


class PhaseUpdate(BaseModel):
    pass


class Phase(PhaseBase):
    id: PyObjectId = Field(alias="_id")
