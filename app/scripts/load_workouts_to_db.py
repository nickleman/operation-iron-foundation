import asyncio
import json
import os

from app.database import close_db, connect_db, get_database
from app.models.training import WorkoutCreate
from app.scripts.upsert import upsert_documents


# Load exercise data
def load_workouts(data_path: str) -> list[dict]:
    """Load exercises data from JSON file"""
    if os.path.exists(data_path):
        with open(data_path, "r") as f:
            return json.load(f)
    return []


PHASE_FILES = tuple(f"app/data/phase-{n}.json" for n in (1, 2, 3, 4))


def load_all_workouts() -> list[dict]:
    return [workout for path in PHASE_FILES for workout in load_workouts(path)]


def convert_to_workout_classes(workouts: list[dict]) -> list[WorkoutCreate]:
    """Convert the exercises to the exercise class to validate the data"""
    return [WorkoutCreate(**workout) for workout in workouts]


async def save_workouts_to_db():
    workouts = load_all_workouts()
    workouts = convert_to_workout_classes(workouts)
    await connect_db()  # Ensure the database connection is established
    db = get_database()
    created, updated = await upsert_documents(
        db.workouts, "slug", [x.model_dump() for x in workouts]
    )
    await close_db()  # Close the database connection
    print(f"Upserted {len(workouts)} workouts ({created} new, {updated} updated).")


if __name__ == "__main__":
    asyncio.run(save_workouts_to_db())
