import asyncio
import json
import os

from app.database import close_db, connect_db, get_database
from app.models.exercise import ExerciseCreate


# Load exercise data
def load_exercises():
    """Load exercises data from JSON file"""
    data_path = "app/data/exercises.json"
    if os.path.exists(data_path):
        with open(data_path, "r") as f:
            return json.load(f)
    return []


# Modify the loaded exercises to remove pointless dictionary
def modify_exercises(exercises: list[dict]):
    """Flatten the setup and execution arrays"""
    for exercise in exercises:
        exercise["setup"] = [
            step["description"] for step in exercise.get("setup", []) if step
        ]
        exercise["execution"] = [
            step["description"] for step in exercise.get("execution", []) if step
        ]


def convert_to_exercise_classes(exercises: list[dict]) -> list[ExerciseCreate]:
    """Convert the exercises to the exercise class to validate the data"""
    return [ExerciseCreate(**exercise) for exercise in exercises]


async def save_exercises_to_db():
    exercises = load_exercises()
    modify_exercises(exercises)
    exercises = convert_to_exercise_classes(exercises)
    await connect_db()  # Ensure the database connection is established
    db = get_database()
    # Drop the existing exercises
    await db.exercises.drop()
    # Insert exercises into the database
    await db.exercises.insert_many([x.model_dump() for x in exercises])
    await close_db()  # Close the database connection
    print(f"Inserted {len(exercises)} exercises into the database.")


if __name__ == "__main__":
    asyncio.run(save_exercises_to_db())
