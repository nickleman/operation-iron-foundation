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


async def get_exercise_by_slug(db, slug: str) -> Exercise | None:
    """
    Get the exercise from the database that matches the slug. If no match,
    then return None.
    Args:
        db: The database session.
        slug: The slug of the exercise to retrieve.
    """
    exercise = await db["exercises"].find_one({"slug": slug})
    return Exercise(**exercise) if exercise else None


async def get_exercise_by_number(db, index: int) -> Exercise | None:
    """
    Get the exercise from the database that matches the slug. If no match,
    then return None.
    Args:
        db: The database session.
        index: The number of the exercise to retrieve.
    """
    exercise = await db["exercises"].find_one({"number": index})
    return Exercise(**exercise) if exercise else None


async def get_exercises_by_slugs(db, slugs: list[str]) -> dict[str, Exercise]:
    """
    Get all exercises from the database that match a slug in the list of slugs.
    Args:
        db: The database session.
        slugs: The list of slugs to retrieve.
    """
    exercises: dict[str, Exercise] = {}
    async for exercise in db["exercises"].find({"slug": {"$in": slugs}}):
        exercises[exercise["slug"]] = Exercise(**exercise)
    return exercises
