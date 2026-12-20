"""Shared upsert logic for the seed loaders."""

from typing import Any

from pymongo.errors import DuplicateKeyError


async def upsert_documents(
    collection: Any, key: str, documents: list[dict[str, Any]]
) -> tuple[int, int]:
    """Replace each document whose ``key`` matches, inserting it if missing.

    Replacing (not ``$set``) keeps the existing ``_id`` while making the seed
    file the source of truth: fields dropped from the JSON are dropped from the
    database too. Afterwards a unique index on ``key`` is ensured so duplicates
    cannot creep back in; if documents from older insert-only loads already
    duplicate a key, the index can't be built and a warning is printed instead.

    Returns ``(created, updated)``.
    """
    created = 0
    for document in documents:
        result = await collection.replace_one(
            {key: document[key]}, document, upsert=True
        )
        created += result.upserted_id is not None
    try:
        await collection.create_index(key, unique=True)
    except DuplicateKeyError:
        print(
            f"Warning: {collection.name} has duplicate {key!r} values from earlier"
            " loads, so the unique index was not created. Only the first match for"
            " each key was updated: remove the duplicates and re-run."
        )
    return created, len(documents) - created
