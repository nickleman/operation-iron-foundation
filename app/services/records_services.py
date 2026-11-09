from collections.abc import Iterable
from datetime import UTC, datetime

from pymongo.asynchronous.database import AsyncDatabase

from ..models.records import AssessmentData, WorkoutData

RECORDS_COLLECTION = "records"


async def get_workout_data_by_slug(db: AsyncDatabase, slug: str) -> WorkoutData | None:
    """
    Get workout record data from the database.
    Args:
        db: The database session.
        slug: The name/id of the workout record to retrieve.
    """
    data = await db[RECORDS_COLLECTION].find_one(
        {"slug": slug, "record_type": "workout"}
    )
    return WorkoutData(**data) if data else None


async def save_workout_data(db: AsyncDatabase, workout_data: WorkoutData) -> None:
    workout_data.completed_on = (
        datetime.now(tz=UTC)
        if workout_data.completed_on is None
        else workout_data.completed_on
    )
    filter_criteria = {"slug": workout_data.slug, "record_type": "workout"}
    await db[RECORDS_COLLECTION].update_one(
        filter_criteria, {"$set": workout_data.model_dump(context={"db": True})}, upsert=True
    )


async def clear_workout_data(db: AsyncDatabase, slug: str) -> None:
    filter_criteria = {"slug": slug, "record_type": "workout"}
    await db[RECORDS_COLLECTION].delete_one(filter_criteria)


async def get_workout_data_by_slugs(db, slugs: list[str]) -> dict[str, WorkoutData]:
    """
    Get all workout records from the database by slug values in a list.
    Args:
        db: The database session.
        slugs: The list of slugs to retrieve.
    """
    data: dict[str, WorkoutData] = {}
    async for datum in db[RECORDS_COLLECTION].find(
        {"slug": {"$in": slugs}, "record_type": "workout"}
    ):
        data[datum["slug"]] = WorkoutData(**datum)
    return data


async def get_assessment_data_by_slug(
    db: AsyncDatabase, slug: str
) -> AssessmentData | None:
    """
    Get workout record data from the database.
    Args:
        db: The database session.
        slug: The name/id of the workout record to retrieve.
    """
    data = await db.records.find_one({"slug": slug, "record_type": "assessment"})
    return AssessmentData(**data) if data else None


async def save_assessment_data(
    db: AsyncDatabase, assessment_data: AssessmentData
) -> None:
    filter_criteria = {"slug": assessment_data.slug, "record_type": "assessment"}
    await db.records.update_one(
        filter_criteria, {"$set": assessment_data.model_dump()}, upsert=True
    )


async def clear_assessment_data(db: AsyncDatabase, slug: str) -> None:
    filter_criteria = {"slug": slug, "record_type": "assessment"}
    await db.records.delete_one(filter_criteria)


async def get_assessment_data_by_slugs(
    db, slugs: Iterable[str]
) -> dict[str, AssessmentData]:
    """
    Get all assessment records from the database by slug values in a list.
    Args:
        db: The database session.
        slugs: The list of slugs to retrieve.
    """
    data: dict[str, AssessmentData] = {}
    async for datum in db[RECORDS_COLLECTION].find(
        {"slug": {"$in": slugs}, "record_type": "assessment"}
    ):
        data[datum["slug"]] = AssessmentData(**datum)
    return data
