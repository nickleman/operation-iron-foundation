"""Thin async adapter over mongomock mirroring the pymongo async API the app uses.

Only the surface the app touches is implemented. Everything is delegated to a
sync ``mongomock`` database (exposed as ``.sync`` for seeding and assertions).
Pipelines mongomock cannot run (``NotImplementedError``) fall back to a
per-collection override registered with
:meth:`FakeAsyncDatabase.register_aggregate_override`.
"""

import warnings
from collections.abc import Callable, Iterable, Iterator, Sequence
from typing import TYPE_CHECKING, Any, cast

import mongomock
from mongomock.collection import Collection
from mongomock.database import Database

if TYPE_CHECKING:
    from pymongo.asynchronous.database import AsyncDatabase

Document = dict[str, Any]
Pipeline = list[dict[str, Any]]
AggregateOverride = Callable[[Database, Pipeline], list[Document]]


class FakeAsyncCursor:
    """Async cursor: supports ``async for`` and ``await to_list(length)``."""

    def __init__(self, documents: Iterable[Document]) -> None:
        self._iter: Iterator[Document] = iter(documents)

    def __aiter__(self) -> "FakeAsyncCursor":
        return self

    async def __anext__(self) -> Document:
        try:
            return next(self._iter)
        except StopIteration:
            raise StopAsyncIteration from None

    async def to_list(self, length: int | None = None) -> list[Document]:
        """Drain up to ``length`` remaining documents (all when ``None``)."""
        if length is None:
            return list(self._iter)
        result: list[Document] = []
        for doc in self._iter:
            result.append(doc)
            if len(result) >= length:
                break
        return result


class FakeAsyncCollection:
    """Async wrapper around a mongomock collection."""

    def __init__(
        self, sync: Collection, db: Database, overrides: dict[str, AggregateOverride]
    ) -> None:
        self.sync = sync
        self._db = db
        self._overrides = overrides

    @property
    def name(self) -> str:
        return self.sync.name

    def find(self, *args: Any, **kwargs: Any) -> FakeAsyncCursor:
        """Sync call returning an async cursor (like pymongo async)."""
        return FakeAsyncCursor(self.sync.find(*args, **kwargs))

    async def find_one(self, *args: Any, **kwargs: Any) -> Document | None:
        return self.sync.find_one(*args, **kwargs)

    async def insert_one(self, *args: Any, **kwargs: Any) -> Any:
        return self.sync.insert_one(*args, **kwargs)

    async def insert_many(self, *args: Any, **kwargs: Any) -> Any:
        return self.sync.insert_many(*args, **kwargs)

    async def update_one(self, *args: Any, **kwargs: Any) -> Any:
        return self.sync.update_one(*args, **kwargs)

    async def create_index(self, *args: Any, **kwargs: Any) -> str:
        # mongomock raises DuplicateKeyError via the deprecated 3-arg
        # generator.throw(); keep that library warning out of our results.
        with warnings.catch_warnings():
            warnings.filterwarnings(
                "ignore", "the \\(type, exc, tb\\) signature", DeprecationWarning
            )
            return self.sync.create_index(*args, **kwargs)

    async def replace_one(self, *args: Any, **kwargs: Any) -> Any:
        return self.sync.replace_one(*args, **kwargs)

    async def delete_one(self, *args: Any, **kwargs: Any) -> Any:
        return self.sync.delete_one(*args, **kwargs)

    async def count_documents(self, *args: Any, **kwargs: Any) -> int:
        return self.sync.count_documents(*args, **kwargs)

    async def drop(self) -> None:
        self.sync.drop()

    async def aggregate(
        self, pipeline: Pipeline, *args: Any, **kwargs: Any
    ) -> FakeAsyncCursor:
        """Run via mongomock; on ``NotImplementedError`` use the registered override.

        Raises ``NotImplementedError`` with a clear message when mongomock cannot
        run the pipeline and no override is registered for this collection.
        """
        try:
            return FakeAsyncCursor(list(self.sync.aggregate(pipeline, *args, **kwargs)))
        except NotImplementedError as exc:
            override = self._overrides.get(self.name)
            if override is None:
                raise NotImplementedError(
                    f"mongomock cannot run this pipeline on '{self.name}' and no "
                    f"aggregate override is registered: {exc}"
                ) from exc
            return FakeAsyncCursor(override(self._db, pipeline))


class FakeAsyncDatabase:
    """Async wrapper around a mongomock database; collections are cached."""

    def __init__(self, sync: Database) -> None:
        self.sync = sync
        self._collections: dict[str, FakeAsyncCollection] = {}
        self._overrides: dict[str, AggregateOverride] = {}

    def register_aggregate_override(
        self, collection: str, override: AggregateOverride
    ) -> None:
        """Register ``override(sync_db, pipeline) -> list[doc]`` for a collection.

        Used only when mongomock raises ``NotImplementedError`` for a pipeline.
        """
        self._overrides[collection] = override

    @property
    def as_async(self) -> "AsyncDatabase[Any]":
        """This fake typed as ``AsyncDatabase`` for passing to app code.

        The fake mirrors the async API surface the app uses (see module docstring)
        but is not an ``AsyncDatabase`` subclass, so the one cast lives here
        rather than at every call site. ``.sync`` stays available on the fake.
        """
        return cast("AsyncDatabase[Any]", self)

    def __getitem__(self, name: str) -> FakeAsyncCollection:
        if name not in self._collections:
            self._collections[name] = FakeAsyncCollection(
                self.sync[name], self.sync, self._overrides
            )
        return self._collections[name]

    def __getattr__(self, name: str) -> FakeAsyncCollection:
        if name.startswith("_"):
            raise AttributeError(name)
        return self[name]


class FakeAsyncMongoClient:
    """Stand-in for ``AsyncMongoClient``; install on ``app.database._client``.

    ``client[name]`` returns one cached :class:`FakeAsyncDatabase` per name, all
    backed by a single ``mongomock.MongoClient(tz_aware=True)``.
    """

    def __init__(self) -> None:
        self.sync = mongomock.MongoClient(tz_aware=True)
        self._databases: dict[str, FakeAsyncDatabase] = {}
        self.closed = False

    def __getitem__(self, name: str) -> FakeAsyncDatabase:
        if name not in self._databases:
            self._databases[name] = FakeAsyncDatabase(
                # mongomock's client is typed as returning a pymongo Database
                cast(Database, self.sync[name])
            )
        return self._databases[name]

    async def close(self) -> None:
        self.closed = True


__all__: Sequence[str] = (
    "FakeAsyncCollection",
    "FakeAsyncCursor",
    "FakeAsyncDatabase",
    "FakeAsyncMongoClient",
)
