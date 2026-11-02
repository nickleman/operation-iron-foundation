from pymongo.asynchronous.database import AsyncDatabase

from ..models.records import WorkoutData


async def get_workout_data_by_slug(db: AsyncDatabase, slug: str) -> WorkoutData | None:
    """
    Get workout record data from the database.
    Args:
        db: The database session.
        slug: The name/id of the workout record to retrieve.
    """
    data = await db.records.find_one({"slug": slug})
    return WorkoutData(**data) if data else None


async def save_workout_data(db: AsyncDatabase, workout_data: WorkoutData) -> None:
    filter_criteria = {"slug": workout_data.slug}
    await db.records.update_one(
        filter_criteria, {"$set": workout_data.model_dump()}, upsert=True
    )


async def clear_workout_data(db: AsyncDatabase, slug: str) -> None:
    filter_criteria = {"slug": slug}
    await db.records.delete_one(filter_criteria)
