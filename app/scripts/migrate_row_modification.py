"""Migrate stored assessment records to the corrected ``row_modification`` field.

Legacy documents store ``assessment_record.row_modifiction`` (typo) with a
free-form value. This renames it to ``row_modification`` and normalises the
value to a canonical ``RowModification`` value.

Dry run (default):  uv run python -m app.scripts.migrate_row_modification
Write changes:      uv run python -m app.scripts.migrate_row_modification --apply

Exits non-zero if any document was left untouched because of an unknown value.
"""

import argparse
import asyncio
import sys
from collections.abc import Sequence
from dataclasses import dataclass, field
from typing import Any

from pymongo.asynchronous.database import AsyncDatabase

from app.database import close_db, connect_db, get_database
from app.models.records import RowModification

OLD = "row_modifiction"
NEW = "row_modification"
PREFIX = "assessment_record."


@dataclass
class Update:
    """A planned change to one document, expressed as a Mongo update."""

    set_fields: dict[str, Any] = field(default_factory=dict)
    unset: list[str] = field(default_factory=list)
    action: str = ""
    conflict: bool = False

    def to_mongo(self) -> dict[str, Any]:
        ops: dict[str, Any] = {
            "$set": {PREFIX + k: v for k, v in self.set_fields.items()}
        }
        if self.unset:
            ops["$unset"] = {PREFIX + k: "" for k in self.unset}
        return ops


@dataclass
class MigrationReport:
    applied: bool = False
    scanned: int = 0
    renamed: int = 0
    merged_conflicts_resolved: int = 0  # both fields present; old one dropped
    normalised: int = 0
    unchanged: int = 0
    unknown: list[tuple[str, Any]] = field(default_factory=list)
    conflicts: list[tuple[str, Any, Any]] = field(default_factory=list)

    @property
    def pending(self) -> int:
        return self.renamed + self.merged_conflicts_resolved + self.normalised


def canonical(value: Any) -> RowModification | None:
    """Return the enum member matching ``value`` case-insensitively, if any."""
    if isinstance(value, str):
        for member in RowModification:
            if member.value.lower() == value.strip().lower():
                return member
    return None


class UnknownValue(Exception):
    """Raised by ``plan_update`` when a stored value matches no enum value."""

    def __init__(self, value: Any) -> None:
        super().__init__(f"unknown row modification value: {value!r}")
        self.value = value


def plan_update(doc: dict[str, Any]) -> Update | None:
    """Decide what to do for one ``records`` document.

    Returns ``None`` when nothing needs to change. Raises ``UnknownValue`` when
    the stored value can't be mapped to the enum (the document must be left alone).
    """
    if doc.get("record_type") != "assessment":
        return None
    record = doc.get("assessment_record")
    if not isinstance(record, dict):
        return None
    has_old, has_new = OLD in record, NEW in record
    if not has_old and not has_new:
        return None

    if has_old and not has_new:
        member = canonical(record[OLD])
        if member is None:
            raise UnknownValue(record[OLD])
        # $set + $unset rather than $rename: Mongo rejects $rename and $set on
        # the same path in one update, and we need to normalise the value too.
        return Update(set_fields={NEW: member.value}, unset=[OLD], action="rename")

    member = canonical(record[NEW])
    if member is None:
        raise UnknownValue(record[NEW])
    if has_old:
        old_member = canonical(record[OLD])
        return Update(
            set_fields={NEW: member.value},
            unset=[OLD],
            action="drop-old",
            conflict=old_member != member,
        )
    if record[NEW] == member.value:
        return None
    return Update(set_fields={NEW: member.value}, action="normalise")


async def migrate(db: AsyncDatabase, apply: bool) -> MigrationReport:
    """Plan (and, when ``apply``, perform) the migration for every assessment record."""
    report = MigrationReport(applied=apply)
    docs = await db.records.find({"record_type": "assessment"}).to_list(None)
    for doc in docs:
        report.scanned += 1
        slug = str(doc.get("slug"))
        try:
            update = plan_update(doc)
        except UnknownValue as exc:
            report.unknown.append((slug, exc.value))
            continue
        if update is None:
            report.unchanged += 1
            continue
        if update.action == "rename":
            report.renamed += 1
        elif update.action == "drop-old":
            report.merged_conflicts_resolved += 1
        else:
            report.normalised += 1
        if update.conflict:
            record = doc["assessment_record"]
            report.conflicts.append((slug, record[NEW], record[OLD]))
        if apply:
            await db.records.update_one({"_id": doc["_id"]}, update.to_mongo())
    return report


def format_report(report: MigrationReport) -> str:
    lines = [
        "APPLIED" if report.applied else "DRY RUN (no changes written; use --apply)",
        f"scanned:                 {report.scanned}",
        f"renamed + normalised:    {report.renamed}",
        f"old field dropped:       {report.merged_conflicts_resolved}",
        f"value normalised only:   {report.normalised}",
        f"unchanged:               {report.unchanged}",
        f"unknown values (skipped): {len(report.unknown)}",
    ]
    for slug, new, old in report.conflicts:
        lines.append(f"CONFLICT {slug}: kept {NEW}={new!r}, dropped {OLD}={old!r}")
    for slug, value in report.unknown:
        lines.append(f"UNKNOWN  {slug}: {value!r} (fix manually)")
    return "\n".join(lines)


async def run(apply: bool) -> MigrationReport:
    await connect_db()
    try:
        return await migrate(get_database(), apply)
    finally:
        await close_db()


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument(
        "--apply", action="store_true", help="write changes (default is a dry run)"
    )
    args = parser.parse_args(argv)
    report = asyncio.run(run(args.apply))
    print(format_report(report))
    return 1 if report.unknown else 0


if __name__ == "__main__":
    sys.exit(main())
