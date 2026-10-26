from app.models.exercise import Exercise


async def get_all_exercises(db):
    """
    Get all exercises from the database.
    Args:
        db: The database session.
    """
    exercises: list[Exercise] = []
    async for exercise in db["exercises"].find():
        exercises.append(Exercise(**exercise))
    return exercises


async def get_exercises_by_slugs(db, slugs: list[str]) -> dict[str, Exercise]:
    """
    Get all exercises from the database.
    Args:
        db: The database session.
    """
    exercises: dict[str, Exercise] = {}
    async for exercise in db["exercises"].find({"slug": {"$in": slugs}}):
        exercises[exercise["slug"]] = Exercise(**exercise)
    return exercises
