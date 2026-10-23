import asyncio
import json
import os

from app.database import close_db, connect_db, get_database
from app.models.training import WorkoutCreate


# Load exercise data
def load_workouts(data_path: str) -> list[dict]:
    """Load exercises data from JSON file"""
    if os.path.exists(data_path):
        with open(data_path, "r") as f:
            return json.load(f)
    return []


def load_all_workouts() -> list[dict]:
    workouts = load_workouts("app/data/phase-1.json")
    workouts.extend(load_workouts("app/data/phase-2.json"))
    workouts.extend(load_workouts("app/data/phase-3.json"))
    return workouts


def convert_to_workout_classes(workouts: list[dict]) -> list[WorkoutCreate]:
    """Convert the exercises to the exercise class to validate the data"""
    return [WorkoutCreate(**workout) for workout in workouts]


async def save_workouts_to_db():
    workouts = load_all_workouts()
    workouts = convert_to_workout_classes(workouts)
    await connect_db()  # Ensure the database connection is established
    db = get_database()
    # Insert exercises into the database
    await db.workouts.insert_many([x.model_dump() for x in workouts])
    await close_db()  # Close the database connection
    print(f"Inserted {len(workouts)} workouts into the database.")


if __name__ == "__main__":
    asyncio.run(save_workouts_to_db())
