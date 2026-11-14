# Plan: finish bug 1 (row modification) and close out bug 3

## Status going in

- Bug 1, part done (user): alias `rowModifiction` → `rowModification`, so the UI `<select>` value and
  `create_default` now reach the model.
- Bug 3, done (user): `get_workout_by_slug` returns `None` for an unknown slug. **Nothing remains**
  beyond this: the function has no callers in `app/` (the detail route uses
  `get_workout_by_slug_with_exercises`, which already handles a missing workout). It's kept as a tested
  service function; no further change in this plan.

## Remaining defects in bug 1

1. Field name is misspelled: `AssessmentRecord.row_modifiction`. Because records are stored by
   field name (`model_dump(context={"db": True})`, no `by_alias`), the typo is in every saved
   assessment document as `assessment_record.row_modifiction`.
2. Value vocabulary is inconsistent. Model default is `"standard"`, but the template options and
   `create_default` use `"Standard"` and `"More Upright Regression"`. A record built from the model
   default matches no `<option>`, so the select shows nothing selected.
3. The value is an unconstrained `str`, so any typo is stored silently.

## Design decisions

- **Canonical stored values are the template's option values**: `"Standard"` and
  `"More Upright Regression"`. Display strings as stored values are not ideal, but changing them
  would mean template and Datastar changes for no user-visible gain. One vocabulary, defined once.
- **`RowModification(StrEnum)`** in `app/models/records.py`: `STANDARD = "Standard"`,
  `MORE_UPRIGHT = "More Upright Regression"`. Field: `row_modification: RowModification =
  Field(RowModification.STANDARD, alias="rowModification", ...)`. Because it's a `StrEnum`, the
  model dumps plain strings to Mongo and to Datastar signals, so no serializer is needed. Confirm with tests.
- **Case-insensitive `mode="before"` validator** that maps e.g. `"standard"` → `"Standard"`. This is
  defence in depth for legacy data or hand-edited docs. Unknown values still fail validation.
- **No transitional alias for the old field name.** This is a single-user app; migrate the data in the
  same step as deploying the code. A permanent `AliasChoices(..., "row_modifiction")` would keep the
  typo alive forever.
- **`AssessmentData.merge` stays as-is.** "Self wins when it has a value" is the documented contract,
  and `row_modification`/`notes` don't affect workout scaling (the only caller). Not a bug.
- **Template derives its options from the enum** so the vocabulary can't drift. Expose the enum via
  `templates.env.globals` in `app/resources.py` (one line) and loop over it in
  `partials/assessment-records.jinja`, preserving the current labels ("Standard body position",
  "More upright regression") through a small label mapping on the enum (e.g. a `label` property).

## Migration script: `app/scripts/migrate_row_modification.py`

Run as `uv run python -m app.scripts.migrate_row_modification` (dry run) and
`... --apply` (writes). It follows the existing scripts' `connect_db`/`get_database`/`close_db` pattern.

For each `records` doc with `record_type == "assessment"`:

| State of `assessment_record`                         | Action                                               |
|------------------------------------------------------|------------------------------------------------------|
| has `row_modifiction`, no `row_modification`          | `$rename` old → new, then normalise value            |
| has both                                              | keep `row_modification`, `$unset` old, normalise; report as conflict if the values differ |
| has only `row_modification`                           | normalise value only (idempotent re-run is a no-op)  |
| has neither                                           | leave alone (model default applies on read)          |
| value doesn't match an enum value case-insensitively  | **don't touch**; report slug + value for manual fix  |

- Use per-document `update_one` filtered by `_id`. The data is small, and this gives a per-doc report
  and keeps the logic plain Python (testable against the fake DB).
- Output: counts per action, and the list of conflicts or unknown values. With no `--apply`, nothing is
  written and the output says "DRY RUN".
- Core logic lives in a pure function `plan_update(doc) -> Update | None` plus an async
  `migrate(db, apply: bool) -> MigrationReport`. `main()` handles args and the connection. This keeps
  everything but `main()` fully unit-testable.
- Exit code non-zero if any doc was left untouched because of an unknown value.

### Runbook (prod)

1. `mongodump --db oif_db --collection records --out <backup-dir>`
2. Dry run, review report.
3. Stop app (`supervisorctl stop ...`), deploy code, run with `--apply`, start app.
4. Re-run dry run: expect zero pending changes.

## Tests (keep 100 % coverage, zero warnings)

- Models: enum default; case-insensitive normalisation; unknown value raises; StrEnum dumps as plain
  str in both db dump and `to_datastar`; Datastar round-trip with each value; `create_default`
  produces `RowModification.STANDARD`.
- Rename every `row_modifiction` reference in tests to `row_modification`.
- Route: assessment detail page renders both options from the enum with the stored one selectable;
  posting `rowModification` persists `assessment_record.row_modification`.
- Script: every row of the table above, dry run writes nothing, `--apply` writes, second run is a
  no-op, report counts, conflict + unknown-value reporting, exit code. `main()` covered by
  monkeypatching `connect_db`/`close_db` (see `tests/test_scripts.py` pattern) and `sys.argv`.
- Seed one legacy-shaped doc directly via `fake_db.sync.records.insert_one(...)` to prove the real
  stored shape migrates.
