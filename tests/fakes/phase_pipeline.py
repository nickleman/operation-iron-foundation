"""Pure-Python stand-in for the aggregation in ``get_phase_with_workouts``.

mongomock cannot execute ``$lookup`` with ``let``/``pipeline``, which the real
pipeline relies on. This module reproduces the pipeline's *output shape* by
querying the sync mongomock database directly.

Known gap: this proves the Python post-processing in the service, not the
Mongo pipeline itself. That is the first thing a real-MongoDB suite must cover.
"""

from typing import Any

from mongomock.database import Database

PhaseDoc = dict[str, Any]


def phase_with_workouts(db: Database, phase_number: int) -> list[PhaseDoc]:
    """Return what ``db.phases.aggregate(pipeline)`` returns for ``phase_number``.

    The result is a list holding zero or one phase document. The phase document
    carries a ``weeks`` list (ascending by ``week``); each week is
    ``{"week": int, "workouts": [...]}`` with workouts sorted by ``day``. Every
    workout is a copy of the stored workout document plus ``workout_data``: the
    first ``records`` document with ``record_type == "workout"`` and the same
    slug, or ``None`` when there is none (mirrors ``$first`` on an empty array,
    which leaves the field null/absent; both validate as ``None``).

    A phase without any workouts yields ``weeks == []`` (the real ``$lookup``
    returns an empty array in that case).
    """
    phase = db["phases"].find_one({"phase": phase_number})
    if phase is None:
        return []

    workouts = sorted(
        db["workouts"].find({"phase": phase_number}), key=lambda w: w["day"]
    )
    by_week: dict[int, list[dict[str, Any]]] = {}
    for workout in workouts:
        # ``$group`` with ``$push: "$$ROOT"`` keeps the (day-sorted) input order.
        record = db["records"].find_one(
            {"record_type": "workout", "slug": workout["slug"]}
        )
        by_week.setdefault(workout["week"], []).append(
            {**workout, "workout_data": record}
        )

    phase["weeks"] = [
        {"week": week, "workouts": by_week[week]} for week in sorted(by_week)
    ]
    return [phase]


def phases_aggregate_override(
    db: Database, pipeline: list[dict[str, Any]]
) -> list[PhaseDoc]:
    """Aggregate override for the ``phases`` collection.

    Reads the phase number from the leading ``{"$match": {"phase": n}}`` stage
    and delegates to :func:`phase_with_workouts`.
    """
    first = pipeline[0].get("$match", {}) if pipeline else {}
    if "phase" not in first:
        raise NotImplementedError(
            "phases aggregate override only supports a leading $match on 'phase'"
        )
    return phase_with_workouts(db, first["phase"])
