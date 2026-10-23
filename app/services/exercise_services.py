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

