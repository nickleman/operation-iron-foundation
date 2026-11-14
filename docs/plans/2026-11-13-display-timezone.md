# Plan: per-request display timezone (fixes bug 2)

## Problem

`completed_on` is stored correctly (BSON = UTC) but displayed wrongly, and it drifts:

- `serialize_dt` formats the UTC datetime returned by Mongo (`tz_aware=True`) without converting it,
  so the page shows UTC time.
- The browser sends that string back. `date_from_str_or_dt` labels it `America/Detroit`
  (`.replace`, not a conversion), and the record routes keep a client-supplied `completed_on`, so
  every re-save moves the stored value by the UTC offset.
- `phase.jinja` formats `completed_on` as a date in UTC, so evening workouts show the next day.
- `"America/Detroit"` is hardcoded in `records.py` and `results_routes.py`.

## Goals

- The display timezone is decided in one place per request, so it can later come from a user setting.
- Datetimes are timezone-aware UTC in storage and in memory. They're converted only when text is
  produced (serialisation, templates) or parsed.
- The stored `completed_on` can't drift: the browser's string is display-only.

## Design

### 1. Settings + dependency

- `app/config.py`: `display_timezone: str = "America/Detroit"`, with a `field_validator` that
  rejects an invalid IANA name at startup (`ZoneInfo(value)` raising `ZoneInfoNotFoundError` →
  `ValueError`).
- New `app/dependencies.py`:
  ```python
  async def get_display_tz(request: Request) -> ZoneInfo:
      """Display timezone for this request. Later: the current user's preference."""
      return ZoneInfo(settings.display_timezone)

  DisplayTZ = Annotated[ZoneInfo, Depends(get_display_tz)]
  ```
  Tests override it with `app.dependency_overrides[get_display_tz]`.

### 2. Models (`app/models/records.py`)

- Module constants `DISPLAY_FMT = "%-m/%-d/%Y, %-I:%M:%S %p"`, `PARSE_FMT = "%m/%d/%Y, %I:%M:%S %p"`.
- `_tz(info)` helper: `(info.context or {}).get("tz", ZoneInfo("UTC"))`. The fallback is **UTC**,
  not Detroit, so a missing tz shows up as an obviously wrong time instead of being accidentally
  right. Models don't import `app.config`.
- `date_from_str_or_dt(value, info: ValidationInfo)`: parse with `PARSE_FMT`, `.replace(tzinfo=_tz(info))`.
  Error message is unchanged in meaning.
- `serialize_dt(value, info: SerializationInfo)`: `None` → `None`; `{"db": True}` → raw datetime;
  otherwise `value.astimezone(_tz(info)).strftime(DISPLAY_FMT)`.
- `WorkoutData.to_datastar(tz)` / `AssessmentData.to_datastar(tz)`: `model_dump(by_alias=True, context={"tz": tz})`.
- `from_datastar(signals, tz)`: `cls.model_validate(signals[...], context={"tz": tz})` (a plain
  `cls(**...)` call can't pass context).
- Anything else that builds these models from DB documents (services, `merge`, views) gets
  datetimes, not strings, so it needs no context. Leave it unchanged.

### 3. Routes

- `results_routes.py`, both record endpoints:
  - Add `tz: DisplayTZ`; pass `tz` to `from_datastar` / `to_datastar`.
  - `now = datetime.now(UTC)`. Drop the `ZoneInfo("America/Detroit")` import.
  - **Never trust the client's `completedOn`.** Load the existing record
    (`records_services.get_workout_data_by_slug` / `get_assessment_data_by_slug`). If it exists and has
    `completed_on`, keep that; otherwise stamp `now`. The incoming value is ignored either way.
  - "Last saved …" text uses `now.astimezone(tz).strftime(DISPLAY_FMT)` (import `DISPLAY_FMT` from
    the models module rather than duplicating it).
- Both clear endpoints: add `tz: DisplayTZ`, pass it to `from_datastar`.
- `training_routes.py` detail route: `tz: DisplayTZ`; `to_datastar(tz)` for both records. Phase route:
  `tz: DisplayTZ`, put `tz` into the template context.

### 4. Templates

- `app/resources.py`: register a Jinja filter
  `localtime(dt: datetime, tz: ZoneInfo, fmt: str) -> str` = `dt.astimezone(tz).strftime(fmt)`.
  Register it the same cast-free way ty accepts. Note `env.filters` may have the same unannotated-dict
  inference issue as `env.globals`. If so, reuse the existing cast pattern and keep `ty check app` clean.
- `phase.jinja:89`: `{{ phase.last_workout.workout_data.completed_on | localtime(tz, '%B %d, %Y') }}`.

## Out of scope

- Drifted records already in the DB can't be repaired automatically, because the number of
  re-saves per record is unknown. No migration.
- Actual per-user settings storage/UI. Only the seam (`get_display_tz`) is built.

## Tests (keep 100 % coverage, 0 warnings, ty + ruff clean)

- Config: valid tz accepted; invalid tz raises `ValidationError`.
- Dependency: returns `ZoneInfo(settings.display_timezone)` (monkeypatch the setting).
- Models, parametrised over `America/Detroit`, `UTC`, `Asia/Tokyo` (and a DST date for Detroit):
  - UTC datetime serialises as local wall-clock text in the given tz.
  - No context → UTC text.
  - `{"db": True}` → datetime untouched.
  - Parsing a string with tz context yields the right instant.
  - `to_datastar(tz)` → `from_datastar(..., tz)` round-trip preserves the instant exactly.
- Routes (use `app.dependency_overrides` for tz, clean up after):
  - The existing strict xfail `test_detail_saved_completed_on_is_shown_in_local_time` becomes a
    normal passing test (remove the marker).
  - The same stored instant renders differently under two overridden timezones.
  - Record endpoints: new record stamps `now` (pin `datetime` in the route module); existing record
    keeps its stored `completed_on` even when the client sends a different `completedOn`; repeated
    saves leave the stored value unchanged (regression test for the drift).
  - "Last saved" text is in the overridden tz.
  - Phase page: a workout completed at 9 PM Detroit (next day in UTC) shows the Detroit date.
- Update existing tests and helpers that call `to_datastar()` / `from_datastar()` without tz.
