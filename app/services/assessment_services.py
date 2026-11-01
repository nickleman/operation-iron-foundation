from app.models.assessment import (
    Assessment,
    AssessmentExercise,
    AssessmentResult,
    AssessmentResultType,
)


async def get_all_assessments(db):
    """
    Get all exercises from the database.
    Args:
        db: The database session.
    """
    assessments: list[Assessment] = []
    async for assessment in db["assessments"].find():
        assessments.append(Assessment(**assessment))
    return assessments


async def get_assessment_by_slug(db, slug: str) -> Assessment | None:
    """
    Get all exercises from the database.
    Args:
        db: The database session.
        slug: The name/id of the assessment to retrieve.
    """
    assessment = await db["assessments"].find_one({"slug": slug})
    return Assessment(**assessment) if assessment else None
