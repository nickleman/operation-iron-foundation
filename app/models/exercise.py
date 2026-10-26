from enum import StrEnum

from pydantic import BaseModel as pydanticBaseModel
from pydantic import ConfigDict, Field

from app.models.base import PyObjectId


class BaseModel(pydanticBaseModel):
    model_config = ConfigDict(validate_by_name=True, validate_by_alias=True)


class DifficultyLevel(StrEnum):
    recruit = "Recruit"


class ExerciseIllustration(BaseModel):
    src: str = Field(..., min_length=1, max_length=500, description="Illustration path")
    alt: str = Field(
        ..., min_length=1, max_length=100, description="Illustration alt text"
    )
    caption: str = Field(
        ..., min_length=1, max_length=200, description="Illustration caption"
    )
    credit: str | None = Field(
        None,
        min_length=1,
        max_length=200,
        description="Illustration credit if applicable",
    )


class ExerciseBase(BaseModel):
    number: int = Field(..., gt=0, description="Exercise number")
    slug: str = Field(
        ..., min_length=1, max_length=100, description="Exercise name for urls"
    )
    name: str = Field(..., min_length=1, max_length=100, description="Exercise name")
    subtitle: str = Field(
        ..., min_length=1, max_length=500, description="Exercise short description"
    )
    difficulty: DifficultyLevel = Field(..., description="Exercise difficulty level")
    equipment: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Equipment needed for the exercise",
    )
    primary: str = Field(
        ...,
        min_length=1,
        max_length=100,
        description="Primary muscle worked by the exercise",
    )
    secondary: str = Field(..., description="Secondary muscles worked by the exercise")
    mission: str = Field(
        ..., min_length=1, max_length=500, description="Exercise mission statement"
    )
    setup: list[str] = Field(
        ..., min_length=1, description="Exercise setup instructions"
    )
    execution: list[str] = Field(
        ..., min_length=1, description="Exercise execution instructions"
    )
    common_mistakes: list[str] = Field(
        ...,
        min_length=1,
        description="Common mistakes to avoid during the exercise",
        alias="commonMistakes",
    )
    coaching_tips: list[str] = Field(
        ...,
        min_length=1,
        description="Coaching tips for the exercise",
        alias="coachTips",
    )
    regressions: list[str] = Field(
        ..., min_length=1, description="Exercise regressions"
    )
    progressions: list[str] = Field(
        ..., min_length=1, description="Exercise progressions"
    )
    illustration: ExerciseIllustration | None = Field(
        None, description="Exercise illustration"
    )


class ExerciseCreate(ExerciseBase):
    pass


class ExerciseUpdate(BaseModel):
    number: int | None = Field(None, gt=0)
    slug: str | None = Field(None, min_length=1, max_length=100)
    name: str | None = Field(None, min_length=1, max_length=100)
    subtitle: str | None = None
    difficulty: DifficultyLevel | None = None
    equipment: str | None = None
    primary: str | None = None
    secondary: str | None = None
    mission: str | None = None
    setup: list[str] | None = None
    execution: list[str] | None = None
    common_mistakes: list[str] | None = None
    coaching_tips: list[str] | None = None
    regressions: list[str] | None = None
    progressions: list[str] | None = None
    illustration: ExerciseIllustration | None = None


class Exercise(ExerciseBase):
    id: PyObjectId = Field(alias="_id")

    model_config = {"populate_by_name": True}
