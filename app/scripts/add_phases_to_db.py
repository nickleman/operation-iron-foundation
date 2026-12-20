import asyncio
import json
import os

from app.database import close_db, connect_db, get_database
from app.models.training import PhaseCreate


# Load json data
def load_json_data(data_path: str) -> list[dict]:
    """Load exercises data from JSON file"""
    if os.path.exists(data_path):
        with open(data_path, "r") as f:
            return json.load(f)
    return []


def load_all_phase_data() -> list[PhaseCreate]:
    return [PhaseCreate(**p) for p in load_json_data("app/data/phases.json")]


async def save_workouts_to_db():
    phases = load_all_phase_data()
    await connect_db()  # Ensure the database connection is established
    db = get_database()
    # Upsert by phase number so re-running updates phases instead of duplicating them
    created = 0
    for phase in phases:
        result = await db.phases.replace_one(
            {"phase": phase.phase}, phase.model_dump(), upsert=True
        )
        created += result.upserted_id is not None
    await close_db()  # Close the database connection
    print(
        f"Upserted {len(phases)} phases ({created} new, {len(phases) - created} updated)."
    )


if __name__ == "__main__":
    asyncio.run(save_workouts_to_db())
