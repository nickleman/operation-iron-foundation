from app.models.assessment import (
    Assessment,
    AssessmentExercise,
    AssessmentRecord,
    AssessmentResult,
    AssessmentResultType,
)


async def get_all_assessments(db):
    """
    Get all assessments from the database.
    Args:
        db: The database session.
    """
    assessments: list[Assessment] = []
    async for assessment in db["assessments"].find():
        assessments.append(Assessment(**assessment))
    return assessments


async def get_assessment_by_slug(db, slug: str) -> Assessment | None:
    """
    Get assessment from the database by name.
    Args:
        db: The database session.
        slug: The name/id of the assessment to retrieve.
    """
    assessment = await db["assessments"].find_one({"slug": slug})
    return Assessment(**assessment) if assessment else None

async def get_all_assessment_results(db) -> list[AssessmentResult]:
    """
    Get all assessment results from the database.
    Args:
        db: The database session.
    """
    assessments: list[AssessmentResult] = []
    async for assessment in db["assessment_results"].find():
        assessments.append(AssessmentResult(**assessment))
    return assessments


async def get_assessment_record_by_slug(db, slug: str) -> AssessmentRecord | None:
    """
    Get AssessmentResult from the database by name.
    Args:
        db: The database session.
        slug: The name/id of the assessment result to retrieve.
    """
    assessment = await db["assessment_records"].find_one({"slug": slug})
    return AssessmentRecord(**assessment) if assessment else None
