# Operation Iron Foundation - Jinja2 Conversion

### How to Run

1. Install dependencies:
   ```
   uv sync
   ```

2. Run the development server:
   ```
   uv run run_app.py
   ```

3. Visit `http://localhost:8008` to see the site

## Checks

Install the git hooks once per clone (they cover every worktree):

```
pnpm install
uv run pre-commit install --allow-missing-config
```

- **On commit:** ruff (lint and format), ty, lockfile and file checks, and a
  Tailwind rebuild. If a hook changes a file, `git add` it and commit again.
- **On push:** the full test suite with coverage.

Run everything by hand with `uv run pre-commit run --all-files` and
`uv run pytest --cov`. GitHub Actions runs the same checks on pull requests and
on pushes to `main`.

## Templates

Templates use Jinja2 syntax and extend from the base layout. All templates are located in `app/templates/`.

## Data

Exercise data is stored in `app/data/exercises.json` and is loaded into the
mongodb via the scripts in `app/scripts`

