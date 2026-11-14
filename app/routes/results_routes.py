from datetime import UTC, datetime

from datastar_py.fastapi import DatastarResponse, ReadSignals, ServerSentEventGenerator
from fastapi import APIRouter, Request  # , Depends, HTTPException
from fastapi.responses import StreamingResponse

from app.database import get_database
from app.dependencies import DisplayTZ

from ..models.records import DISPLAY_FMT, AssessmentData, WorkoutData
from ..services import records_services

results_router = APIRouter(
    prefix="/results",
    tags=["results"],
)


@results_router.post("/record/training", response_class=StreamingResponse)
async def record_training_results(signals: ReadSignals, tz: DisplayTZ):
    if signals is None or "workoutData" not in signals:
        return DatastarResponse(
            ServerSentEventGenerator.patch_signals(
                {"error": "No workoutData found in the request signals."}
            )
        )

    workout_data = WorkoutData.from_datastar(signals, tz)

    now = datetime.now(UTC)
    db = get_database()
    # Never trust the client's completedOn: keep the stored value, else stamp now.
    existing = await records_services.get_workout_data_by_slug(db, workout_data.slug)
    workout_data.completed_on = (
        existing.completed_on if existing and existing.completed_on else now
    )
    current_time = now.astimezone(tz).strftime(DISPLAY_FMT)

    # Datastar routes require an SSE response, so yield an empty signal update or event
    workout_data.ui_data.data_saved = True
    workout_data.ui_data.completion_text = "Completed"
    workout_data.ui_data.record_saved_text = (
        f"Record saved · Session complete · Last saved {current_time}"
    )

    # Save the workout data to the database
    await records_services.save_workout_data(db, workout_data)

    return DatastarResponse(
        ServerSentEventGenerator.patch_signals(workout_data.to_datastar(tz))
    )


@results_router.post("/clear/training", response_class=StreamingResponse)
async def clear_training_results(signals: ReadSignals, tz: DisplayTZ):
    if signals is None or "workoutData" not in signals:
        return DatastarResponse(
            ServerSentEventGenerator.patch_signals(
                {"error": "No workoutData found in the request signals."}
            )
        )

    orig_workout_data = WorkoutData.from_datastar(signals, tz)

    slug = orig_workout_data.slug

    # generate a new workout data object with default values and set the
    # UI data to indicate that the record has been cleared
    workout_data = WorkoutData.create_default(slug)["workoutData"]
    workout_data["uiData"]["dataSaved"] = False
    workout_data["uiData"]["completionText"] = "Incomplete"
    workout_data["uiData"]["recordSavedText"] = "Record cleared"
    # Also need to set the currently checked check boxes to False to clear them
    workout_data["mission"]["checkBoxes"] = {
        box: False for box in orig_workout_data.mission_data.check_boxes
    }

    # Delete the workout data from the database
    db = get_database()
    await records_services.clear_workout_data(db, slug)

    return DatastarResponse(
        ServerSentEventGenerator.patch_signals({"workoutData": workout_data})
    )


@results_router.post("/record/assessment", response_class=StreamingResponse)
async def record_asessment_results(
    request: Request, signals: ReadSignals, tz: DisplayTZ
):
    if signals is None or "assessmentData" not in signals:
        return DatastarResponse(
            ServerSentEventGenerator.patch_signals(
                {"error": "AssessmentData found in the request signals."}
            )
        )

    assessment_data = AssessmentData.from_datastar(signals, tz)

    now = datetime.now(UTC)
    db = get_database()
    # Never trust the client's completedOn: keep the stored value, else stamp now.
    existing = await records_services.get_assessment_data_by_slug(
        db, assessment_data.slug
    )
    assessment_data.completed_on = (
        existing.completed_on if existing and existing.completed_on else now
    )
    current_time = now.astimezone(tz).strftime(DISPLAY_FMT)

    # Datastar routes require an SSE response, so yield an empty signal update or event
    assessment_data.ui_data.data_saved = True
    assessment_data.ui_data.completion_text = "Completed"
    assessment_data.ui_data.record_saved_text = f"Last saved {current_time}"

    # Save the workout data to the database
    await records_services.save_assessment_data(db, assessment_data)

    return DatastarResponse(
        ServerSentEventGenerator.patch_signals(assessment_data.to_datastar(tz))
    )


@results_router.post("/clear/assessment", response_class=StreamingResponse)
async def clear_asessment_results(signals: ReadSignals, tz: DisplayTZ):
    if signals is None or "assessmentData" not in signals:
        return DatastarResponse(
            ServerSentEventGenerator.patch_signals(
                {"error": "AssessmentData found in the request signals."}
            )
        )

    orig_assessment_data = AssessmentData.from_datastar(signals, tz)

    slug = orig_assessment_data.slug

    # generate a new assessment data object with default values and set the
    # UI data to indicate that the record has been cleared
    assessment_data = AssessmentData.create_default(slug)["assessmentData"]
    assessment_data["uiData"]["dataSaved"] = False
    assessment_data["uiData"]["completionText"] = ""
    assessment_data["uiData"]["recordSavedText"] = "Record cleared"

    # Delete the workout data from the database
    db = get_database()
    await records_services.clear_assessment_data(db, slug)

    return DatastarResponse(
        ServerSentEventGenerator.patch_signals({"assessmentData": assessment_data})
    )
