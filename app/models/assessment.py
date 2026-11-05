from enum import StrEnum

from pydantic import BaseModel as pydanticBaseModel
from pydantic import ConfigDict, Field


class BaseModel(pydanticBaseModel):
    model_config = ConfigDict(validate_by_name=True, validate_by_alias=True)


class AssessmentResultType(StrEnum):
    repetitions = "repetitions"
    timed = "timed"
    work_capacity = "work-capacity"


class AssessmentExercise(BaseModel):
    exercise: str = Field(
        ..., min_length=1, max_length=100, description="Assessment exercise name"
    )
    result_type: AssessmentResultType = Field(
        ...,
        alias="resultType",
        description="Type of result for the assessment exercise",
    )
    duration_seconds: int | None = Field(
        None,
        gt=0,
        alias="durationSeconds",
        description="Duration in seconds for timed assessments",
    )
    description: str | None = Field(
        None,
        min_length=1,
        max_length=500,
        description="Description of the assessment exercise",
    )

    def minutes_from_seconds(self) -> int:
        if self.duration_seconds is None:
            return 0
        return round(self.duration_seconds / 60)

    def label(self) -> str:
        """Generate a label for the assessment exercise."""
        if (
            self.result_type == AssessmentResultType.work_capacity
            and self.duration_seconds
        ):
            return f"{self.minutes_from_seconds()}-Minute Work-Capacity Circuit"

        if self.duration_seconds:
            return f"{self.exercise} - {self.minutes_from_seconds()} Minutes"

        return self.exercise


class AssessmentResult(BaseModel):
    exercise: str = Field(
        ..., min_length=1, max_length=100, description="Assessment exercise name"
    )
    result_type: AssessmentResultType = Field(
        ...,
        alias="resultType",
        description="Type of result for the assessment exercise",
    )
    value: float = Field(..., gt=0, description="Recorded result value")
    modification: str | None = Field(
        None,
        min_length=1,
        max_length=100,
        description="Modification used in the assessment",
    )
    rounds: int | None = Field(
        None,
        gt=0,
        description="Number of rounds completed for work-capacity assessments",
    )
    additional_reps: int | None = Field(
        None,
        gt=0,
        description="Additional repetitions completed for work-capacity assessments",
    )


class Assessment(BaseModel):
    slug: str = Field(..., alias="id", description="Assessment ID")
    name: str = Field(..., min_length=1, max_length=100, description="Assessment name")
    exercises: list[AssessmentExercise] = Field(
        ..., description="List of exercises in the assessment"
    )

    def has_exercise(self, exercise_name: str) -> bool:
        """Check if the assessment contains a specific exercise."""
        return any(
            exercise.exercise.lower().endswith(exercise_name.lower())
            for exercise in self.exercises
        )

    def get_exercise(self, exercise_name: str) -> AssessmentExercise | None:
        """Retrieve a specific exercise from the assessment by name."""
        return next(
            (
                ex
                for ex in self.exercises
                if ex.exercise.lower().endswith(exercise_name)
            ),
            None,
        )


class AssessmentRecord(BaseModel):
    slug: str = Field(..., alias="id", description="Assessment record ID")
    assessment_id: str = Field(..., description="Assessment ID")
    date: str = Field(..., description="Date of the assessment record")
    results: list[AssessmentResult] = Field(
        ..., description="List of results for the assessment exercises"
    )
    notes: str | None = Field(
        None,
        min_length=1,
        max_length=500,
        description="Additional notes for the assessment record",
    )

    def has_result(self, exercise_name: str) -> bool:
        """Check if the assessment contains a specific exercise result."""
        return any(
            exercise.exercise.lower().endswith(exercise_name.lower())
            for exercise in self.results
        )

    def get_result(self, exercise_name: str) -> AssessmentResult | None:
        """Retrieve a specific exercise result from the assessment by name."""
        return next(
            (
                ex
                for ex in self.results
                if ex.exercise.lower().endswith(exercise_name)
            ),
            None,
        )


class AssessmentResultHistoryEntry(BaseModel):
    date: str = Field(..., description="Date of the assessment result")
    result: AssessmentResult = Field(
        ..., description="Assessment result for the exercise"
    )
