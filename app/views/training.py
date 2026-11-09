from pydantic import Field

from app.models.records import WorkoutData
from app.models.training import BaseModel, Phase, Workout


class WorkoutWithStatus(Workout):
    workout_data: WorkoutData | None = Field(
        None, description="Workout record data for the workout"
    )


class WeekWorkouts(BaseModel):
    week: int = Field(..., gt=0, description="Phase week number")
    workouts: list[WorkoutWithStatus] = Field(
        ..., min_length=1, description="Workouts for the week"
    )


class PhaseWithWorkouts(Phase):
    weeks: list[WeekWorkouts] = Field(
        ..., min_length=1, description="Weeks with workouts for the phase"
    )
    total_workouts: int = Field(
        0, ge=0, description="Total number of workouts in the phase"
    )
    completed_workouts: int = Field(
        0, ge=0, description="Total number of completed workouts in the phase"
    )
    progress: int = Field(
        0, ge=0, le=100, description="Percentage of completed workouts"
    )
    next_workout: WorkoutWithStatus | None = Field(
        None, description="Next workout in the phase"
    )
    last_workout: WorkoutWithStatus | None = Field(
        None, description="Last completed workout in the phase"
    )
