"""Copy workout and assessment records from one database to another.

Built to seed production (``oif_db``) with the history logged against the dev
database. The source is the app's configured database (``MONGO_URI`` and
``MONGO_DB`` from ``.env``); the destination URI comes from ``--to-uri`` or the
``OIF_DEST_MONGO_URI`` environment variable (preferred: keeps the password out
of shell history and ``ps``).

Records match on ``(slug, record_type)``, the key the app itself saves by.
Records already in the destination are left alone unless ``--overwrite`` is
given, so a re-run never clobbers results logged on the server. New records
keep their ``_id``; overwritten ones keep the destination's ``_id``.

Dry run (default):
    OIF_DEST_MONGO_URI='mongodb://...' uv run python -m app.scripts.copy_records
Write changes:
    OIF_DEST_MONGO_URI='mongodb://...' uv run python -m app.scripts.copy_records --apply
"""

import argparse
import asyncio
import os
import re
import sys
from collections.abc import Sequence
from dataclasses import dataclass, field
from typing import Any

from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase

from app.config import settings

RECORDS = "records"
DEST_URI_ENV = "OIF_DEST_MONGO_URI"
DEFAULT_DEST_DB = "oif_db"


@dataclass
class CopyReport:
    applied: bool
    scanned: int = 0
    copied: int = 0
    replaced: int = 0
    skipped: int = 0
    skipped_keys: list[tuple[str, str]] = field(default_factory=list)


async def copy_records(
    source: AsyncDatabase, dest: AsyncDatabase, *, apply: bool, overwrite: bool
) -> CopyReport:
    """Copy every record in ``source`` into ``dest``; see the module docstring."""
    report = CopyReport(applied=apply)
    async for doc in source[RECORDS].find(sort=[("_id", 1)]):
        report.scanned += 1
        key = {"slug": doc["slug"], "record_type": doc["record_type"]}
        existing = await dest[RECORDS].find_one(key)
        if existing is None:
            report.copied += 1
            if apply:
                await dest[RECORDS].insert_one(doc)
        elif overwrite:
            report.replaced += 1
            if apply:
                body = {k: v for k, v in doc.items() if k != "_id"}
                await dest[RECORDS].replace_one({"_id": existing["_id"]}, body)
        else:
            report.skipped += 1
            report.skipped_keys.append((doc["slug"], doc["record_type"]))
    return report


def redact(uri: str) -> str:
    """Hide the password in a MongoDB URI for printing."""
    return re.sub(r"^(mongodb(?:\+srv)?://[^:/@]+:)[^@]*@", r"\1****@", uri)


def format_report(report: CopyReport) -> str:
    lines = [
        "APPLIED" if report.applied else "DRY RUN (no changes written; use --apply)",
        f"scanned:                          {report.scanned}",
        f"copied (new):                     {report.copied}",
        f"replaced (--overwrite):           {report.replaced}",
        f"skipped (already in destination): {report.skipped}",
    ]
    lines += [f"SKIPPED  {rtype} {slug}" for slug, rtype in report.skipped_keys]
    if report.skipped:
        lines.append("Re-run with --overwrite to replace skipped records.")
    return "\n".join(lines)


async def run(
    source_uri: str,
    source_db: str,
    dest_uri: str,
    dest_db: str,
    *,
    apply: bool,
    overwrite: bool,
) -> CopyReport:
    source_client: Any = AsyncMongoClient(source_uri, tz_aware=True)
    dest_client: Any = AsyncMongoClient(dest_uri, tz_aware=True)
    try:
        return await copy_records(
            source_client[source_db],
            dest_client[dest_db],
            apply=apply,
            overwrite=overwrite,
        )
    finally:
        await source_client.close()
        await dest_client.close()


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=(__doc__ or "").splitlines()[0])
    parser.add_argument(
        "--to-uri",
        default=os.environ.get(DEST_URI_ENV),
        help=f"destination MongoDB URI (default: ${DEST_URI_ENV})",
    )
    parser.add_argument(
        "--to-db",
        default=DEFAULT_DEST_DB,
        help=f"destination database (default: {DEFAULT_DEST_DB})",
    )
    parser.add_argument(
        "--apply", action="store_true", help="write changes (default is a dry run)"
    )
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="replace records that already exist in the destination",
    )
    args = parser.parse_args(argv)
    if not args.to_uri:
        parser.error(f"set {DEST_URI_ENV} or pass --to-uri")
    if (args.to_uri, args.to_db) == (settings.mongo_uri, settings.mongo_db):
        parser.error("source and destination are the same database")

    print(f"{settings.mongo_db} -> {args.to_db}")
    print(f"  from {redact(settings.mongo_uri)}")
    print(f"  to   {redact(args.to_uri)}")
    report = asyncio.run(
        run(
            settings.mongo_uri,
            settings.mongo_db,
            args.to_uri,
            args.to_db,
            apply=args.apply,
            overwrite=args.overwrite,
        )
    )
    print(format_report(report))
    return 0


if __name__ == "__main__":
    sys.exit(main())
