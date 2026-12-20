import asyncio
import json
import os

from app.database import close_db, connect_db, get_database
from app.models.training import PhaseCreate
from app.scripts.upsert import upsert_documents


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
    created, updated = await upsert_documents(
        db.phases, "phase", [x.model_dump() for x in phases]
    )
    await close_db()  # Close the database connection
    print(f"Upserted {len(phases)} phases ({created} new, {updated} updated).")


if __name__ == "__main__":
    asyncio.run(save_workouts_to_db())
