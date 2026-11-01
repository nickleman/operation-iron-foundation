import asyncio
import json
import os

from app.database import close_db, connect_db, get_database
from app.models.assessment import Assessment


# Load json data
def load_json_data(data_path: str) -> list[dict]:
    """Load exercises data from JSON file"""
    if os.path.exists(data_path):
        with open(data_path, "r") as f:
            return json.load(f)
    return []


def load_assessments_data() -> list[Assessment]:
    return [Assessment(**p) for p in load_json_data("app/data/assessments.json")]


async def save_assessments_to_db():
    assessments = load_assessments_data()
    await connect_db()  # Ensure the database connection is established
    db = get_database()
    # Insert exercises into the database
    await db.assessments.insert_many([x.model_dump() for x in assessments])
    await close_db()  # Close the database connection
    print(f"Inserted {len(assessments)} assessments into the database.")


if __name__ == "__main__":
    asyncio.run(save_assessments_to_db())
