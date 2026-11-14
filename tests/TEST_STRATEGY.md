# Test Strategy

Scope: the FastAPI app in `app/`. Goals: **zero warnings, zero errors, ≥ 80 % branch coverage**,
no MongoDB server required (real-Mongo tests are a later, additive layer).

## 1. Principles

- **Don't change app code to make it testable.** The seam already exists: every route/service reaches
  Mongo through `app.database.get_database()`, which reads the module global `app.database._client`.
  Tests install a fake async client there. `connect_db()` returns early when `_client` is set, so the
  real lifespan runs unchanged under `with TestClient(app)`.
- **Fake the driver, not the services.** Services run their real queries against an in-memory engine
  (mongomock) behind a thin async adapter, so query semantics (`$in`, `$or`, `$lt`, sort, upsert)
  are exercised, not stubbed.
- **Real seed data.** Fixtures load `app/data/*.json` through the same `*Create` models the
  `app/scripts/` loaders use, so stored documents have production shape.
- **Bugs found while testing are reported, not fixed.** Test current behaviour; if behaviour is
  clearly wrong, add the test as `@pytest.mark.xfail(strict=True, reason="BUG: ...")` and list it.
- **Warnings are errors** (`filterwarnings = ["error"]`). A third-party warning may be ignored only
  with a narrowly scoped filter plus a comment explaining why it can't be fixed.
- Python 3.13-compatible test code (the Debian 13 deploy target; 3.12+ syntax is fine, 3.14-only
  features are not). Type hints everywhere.
  `ruff format` + `ruff check` clean, and `uvx ty check app tests` clean (no ignores except a
  rule-specific `# ty: ignore[rule]` with a reason, for deliberately invalid input).

## 2. Layout

```
tests/
  TEST_STRATEGY.md
  conftest.py              # shared fixtures (below)
  fakes/
    __init__.py
    mongo.py               # FakeAsyncMongoClient / Database / Collection / Cursor
    phase_pipeline.py      # pure-Python stand-in for get_phase_with_workouts' aggregation
  test_fakes.py            # tests for the fake itself (it's infrastructure; it must be right)
  models/                  # pure unit tests, no DB
    test_records.py  test_training.py  test_assessment.py  test_exercise.py  test_base.py
  services/                # async tests against fake_db / seeded_db
    test_exercise_services.py  test_assessment_services.py
    test_records_services.py   test_training_services.py
  routes/                  # integration: HTTP in → rendered HTML / SSE out
    test_main.py  test_exercise_routes.py  test_training_routes.py  test_results_routes.py
  test_database.py         # connect/close/get_database without a server (client is lazy)
  test_scripts.py          # app/scripts loaders against fake_db
```

## 3. The fake Mongo layer (`tests/fakes/mongo.py`)

Mirror only the pymongo async surface the app uses:

| pymongo async API                          | Fake behaviour                                                  |
|--------------------------------------------|-----------------------------------------------------------------|
| `client[name]`, `await client.close()`     | returns `FakeAsyncDatabase`; close is a no-op coroutine         |
| `db[name]`, `db.name`                      | cached `FakeAsyncCollection`                                    |
| `coll.find(filter, ...)` (sync call)       | returns `FakeAsyncCursor` (`async for`, `await .to_list(length)`) |
| `await coll.find_one(filter, sort=...)`    | delegates to mongomock                                          |
| `await coll.insert_one/insert_many/update_one/delete_one/count_documents` | delegates to mongomock         |
| `await coll.aggregate(pipeline)`           | returns `FakeAsyncCursor`; tries mongomock, and on `NotImplementedError` uses a registered override for that collection, else re-raises with a clear message |

- Backed by `mongomock.MongoClient(tz_aware=True)` (matches `AsyncMongoClient(..., tz_aware=True)`).
- Expose the underlying sync mongomock db (e.g. `fake_db.sync`) so tests can seed and assert directly.
- `phase_pipeline.py`: given the sync db and a phase number, return what the real pipeline returns:
  one phase doc with `weeks: [{week, workouts:[...]}]`, weeks ascending, workouts per week sorted by
  `day`, each workout carrying `workout_data` = first matching `records` doc with
  `record_type == "workout"` and same slug, or absent. Register it as the `phases` aggregate override.
  **Known gap:** this proves the Python post-processing, not the pipeline itself. That's the first
  thing the future real-Mongo suite must cover.

## 4. Shared fixtures (`tests/conftest.py`)

- `fake_db` (function scope): fresh fake client installed via
  `monkeypatch.setattr(app.database, "_client", client)`; yields the `FakeAsyncDatabase`.
- `seeded_db`: `fake_db` + exercises, assessments, phases, phase-1..3 workouts from `app/data`.
- `client`: `with TestClient(app) as c` on top of `seeded_db` (runs lifespan → covers `main.lifespan`).
- Record helpers: build `WorkoutData` / `AssessmentData` from `create_default(slug)` with overrides,
  plus a helper to insert them the way `records_services.save_*` does.
- Prefer real slugs from seed data; look them up rather than hard-coding where practical.

## 5. What to test, per layer

**Models (unit).** `deep_dict_merge` (override, None-keeps-base, nested, inputs not mutated, None-only
key dropped); `date_from_str_or_dt` (valid, `""`→None, bad format raises, datetime passthrough);
`serialize_dt` with and without `{"db": True}` context; `PyObjectId` (ObjectId, valid str, invalid);
`WorkoutData`/`AssessmentData` `to_datastar`↔`from_datastar` round-trip, `create_default`,
`AssessmentData.merge` precedence, `AssessmentRecord.__getitem__`, empty-string→None validators;
`AssessmentExercise.minutes_from_seconds`/`label`, `Assessment.has_exercise/get_exercise`;
`ExercisePrescription.scaling_info` property; all seed JSON validates through the `*Create` models.

**Services (async, fake DB).** Every function, found + not-found branches.
`get_prev_and_next_workouts`: first/middle/last workout in a phase, week boundary crossing.
`get_phase_with_workouts`: missing phase → None; progress math (0 %, partial, 100 %); `next_workout`
= first incomplete; `last_workout` = last completed. `adjust_workout_from_basis`, branch by branch:
no basis; no assessment → `target = min`, `authored`; result `None` → authored; preferred only;
alternate only; both (merge); rounding (`.5` rounds up, `round` step); clamp to `min`/`max`;
`max` unset; zero result → authored type; cache hit (two exercises sharing assessment IDs → one
lookup). `get_assessment_by_workout`: non-assessment type, missing id, found.
`records_services`: save→get round-trip, upsert overwrites, clear, by-slugs, workout vs assessment
`record_type` isolation.

**Routes (integration, TestClient).** Assert status, key rendered content, and the right template
context, not whole-page snapshots.
- `/`, `/exercise/`, `/exercise/{slug}/` (first, middle, last → prev/next presence; unknown → 404 page),
  `/training/`, `/training/progress/`, `/training/history/`, `/training/phase/{n}` (valid, unknown),
  `/training/{slug}/` (regular workout, assessment workout with and without saved assessment data,
  with saved workout data, unknown slug).
- `/results/*` Datastar POSTs: send signals as JSON body; assert SSE `datastar-patch-signals` payload;
  missing-key → error signal; record → document persisted in `fake_db.sync.records`; clear → removed.
  Pin time by monkeypatching the route module's `datetime` where an exact string is asserted.
- Not-found pages currently return **HTTP 200** with the 404 template. Assert actual behaviour and
  note it; don't encode 404 status as a passing expectation.

**Infrastructure.** `get_database()` raises when unconnected; `connect_db()` idempotent and creates a
client (lazy, no network); `close_db()` resets `_client`. Scripts: run each loader's async entry point
against `fake_db` (monkeypatch its `connect_db`/`close_db` names to no-ops) and assert document counts.

## 6. Configuration (`pyproject.toml`)

```toml
[tool.pytest.ini_options]
testpaths = ["tests"]
asyncio_mode = "auto"
asyncio_default_fixture_loop_scope = "function"
addopts = "--strict-markers --strict-config"
filterwarnings = ["error"]

[tool.coverage.run]
source = ["app"]
branch = true

[tool.coverage.report]
show_missing = true
skip_covered = true
fail_under = 80
exclude_also = ['if __name__ == "__main__":']
```

Run: `uv run pytest --cov` (`--cov-report=term-missing`).
Standard checks: `uvx ruff format --check`, `uvx ruff check`, `uvx ty check app tests`, `uv run pytest --cov`.

## 7. Later: real-MongoDB layer

Add a `mongo` marker and a `real_db` fixture (unique DB per test session, dropped on teardown) that
yields an actual `AsyncDatabase`. Parametrize the service tests over `fake_db`/`real_db` so they run
against both engines. Priority targets: the `get_phase_with_workouts` aggregation and
`find_one(..., sort=...)` neighbour queries.
