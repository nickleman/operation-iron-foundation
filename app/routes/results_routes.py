from datetime import datetime
from zoneinfo import ZoneInfo

from datastar_py.fastapi import DatastarResponse, ReadSignals, ServerSentEventGenerator
from fastapi import APIRouter, Request  # , Depends, HTTPException
from fastapi.responses import StreamingResponse

from app.database import get_database

from ..models.records import WorkoutData
from ..services import records_services

results_router = APIRouter(
    prefix="/results",
    tags=["results"],
)


@results_router.post("/record/training", response_class=StreamingResponse)
async def record_training_results(signals: ReadSignals):
    if signals is None or "workoutData" not in signals:
        return DatastarResponse(
            ServerSentEventGenerator.patch_signals(
                {"error": "No workoutData found in the request signals."}
            )
        )

    print(signals)

    workout_data = WorkoutData.from_datastar(signals)

    current_time = datetime.now(ZoneInfo("America/Detroit")).strftime(
        "%-m/%-d/%Y, %-I:%M:%S %p"
    )

    # Datastar routes require an SSE response, so yield an empty signal update or event
    workout_data.ui_data.data_saved = True
    workout_data.ui_data.completion_text = "Completed"
    workout_data.ui_data.record_saved_text = (
        f"Record saved · Session complete · Last saved {current_time}"
    )

    # Save the workout data to the database
    db = get_database()
    await records_services.save_workout_data(db, workout_data)

    print(workout_data.to_datastar())

    return DatastarResponse(
        ServerSentEventGenerator.patch_signals(workout_data.to_datastar())
    )


@results_router.post("/clear/training", response_class=StreamingResponse)
async def clear_training_results(signals: ReadSignals):
    if signals is None or "workoutData" not in signals:
        return DatastarResponse(
            ServerSentEventGenerator.patch_signals(
                {"error": "No workoutData found in the request signals."}
            )
        )

    orig_workout_data = WorkoutData.from_datastar(signals)
    print(orig_workout_data)

    slug = orig_workout_data.slug
    print(slug)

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

    print(workout_data)
    # Delete the workout data from the database
    db = get_database()
    await records_services.clear_workout_data(db, slug)

    return DatastarResponse(
        ServerSentEventGenerator.patch_signals({"workoutData": workout_data})
    )


@results_router.post("/record/assessment", response_class=StreamingResponse)
async def record_asessment_results(request: Request, signals: ReadSignals):
    print("Recording assessment results...")

    # 2. Print the raw data directly to your terminal
    print("\n--- Incoming Datastar Data ---")
    print(signals)
    print("------------------------------\n")

    current_time = datetime.now(ZoneInfo("America/Detroit")).strftime(
        "%-m/%-d/%Y, %-I:%M:%S %p"
    )

    # Datastar routes require an SSE response, so yield an empty signal update or event
    return DatastarResponse(
        ServerSentEventGenerator.patch_signals(
            {
                "assessmentData": {
                    "recordStatus": f"Last saved {current_time}",
                    "dataSaved": True,
                }
            }
        )
    )
