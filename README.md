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

## Templates

Templates use Jinja2 syntax and extend from the base layout. All templates are located in `app/templates/`.

## Data

Exercise data is stored in `app/data/exercises.json` and is loaded into the
mongodb via the scripts in `app/scripts`

