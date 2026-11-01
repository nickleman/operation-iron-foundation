from datetime import datetime
from zoneinfo import ZoneInfo

from datastar_py.fastapi import DatastarResponse, ReadSignals, ServerSentEventGenerator
from fastapi import APIRouter, Request  # , Depends, HTTPException
from fastapi.responses import StreamingResponse

results_router = APIRouter(
    prefix="/results",
    tags=["results"],
)


@results_router.post("/record/training", response_class=StreamingResponse)
async def record_training_results(request: Request, signals: ReadSignals):
    print("Recording training results...")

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
                "workoutData": {
                    "dataSaved": True,
                    "missionCompletionText": "Completed",
                    "recordSavedText": f"Record saved · Session complete · Last saved {current_time}",
                }
            }
        )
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
