"""Tests for ``app.services.assessment_services`` against the seeded fake DB."""

from app.models.assessment import Assessment
from app.services import assessment_services
from tests.fakes.mongo import FakeAsyncDatabase
from tests.helpers import load_seed_json


async def test_get_all_assessments_returns_every_seed_assessment(
    seeded_db: FakeAsyncDatabase,
) -> None:
    assessments = await assessment_services.get_all_assessments(seeded_db)
    assert {a.slug for a in assessments} == {
        a["id"] for a in load_seed_json("assessments")
    }
    assert all(isinstance(a, Assessment) for a in assessments)


async def test_get_all_assessments_empty_collection(fake_db: FakeAsyncDatabase) -> None:
    assert await assessment_services.get_all_assessments(fake_db) == []


async def test_get_assessment_by_slug_found(seeded_db: FakeAsyncDatabase) -> None:
    assessment = await assessment_services.get_assessment_by_slug(
        seeded_db, "phase-1-assessment"
    )
    assert assessment is not None
    assert assessment.slug == "phase-1-assessment"
    assert assessment.exercises


async def test_get_assessment_by_slug_missing_returns_none(
    seeded_db: FakeAsyncDatabase,
) -> None:
    assert await assessment_services.get_assessment_by_slug(seeded_db, "nope") is None
