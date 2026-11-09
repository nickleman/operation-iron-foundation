import logging

from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase

from app.config import settings

_client: AsyncMongoClient | None = None

logger = logging.getLogger("uvicorn.error")


def get_database() -> AsyncDatabase:
    if _client is None:
        raise RuntimeError(
            "Database not connected. Ensure the app lifespan has started."
        )
    return _client[settings.mongo_db]


async def connect_db() -> None:
    global _client
    if _client is not None:
        return
    _client = AsyncMongoClient(settings.mongo_uri, tz_aware=True)
    logger.info(f"Connected to MongoDB, using database '{settings.mongo_db}'")
    # db = _client[settings.mongo_db]
    # await db.bills.create_index("due_date")
    # await db.bills.create_index("status")
    # await db.payments.create_index("bill_id")
    # await db.payments.create_index("paid_date")


async def close_db() -> None:
    global _client
    if _client is not None:
        await _client.close()
        _client = None
