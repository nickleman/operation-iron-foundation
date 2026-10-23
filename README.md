# Operation Iron Foundation - Jinja2 Conversion

This branch contains the conversion of the Astro-based pages to Jinja2 templates for the Operation Iron Foundation manual.

## Project Structure

- `app/` - FastAPI application with Jinja2 templates
- `apps/manual/src/templates/` - Jinja2 HTML templates
- `apps/manual/src/static/` - Static assets (CSS, JS, images)
- `apps/manual/src/data/` - Data files for templates

## Conversion Status

### Pages Converted

1. **Home Page** (`/`) - Converted to Jinja2
2. **Exercise Encyclopedia Index** (`/exercise/`) - Converted to Jinja2
3. **Exercise Detail Pages** (`/exercise/{slug}/`) - Converted to Jinja2
4. **Training Program Index** (`/training/`) - Converted to Jinja2
5. **Training Progress** (`/training/progress/`) - Converted to Jinja2
6. **Training History** (`/training/history/`) - Converted to Jinja2
7. **404 Page** - Added

### How to Run

1. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

2. Run the development server:
   ```
   python run_app.py
   ```

3. Visit `http://localhost:8000` to see the site

## Templates

Templates use Jinja2 syntax and extend from the base layout. All templates are located in `apps/manual/src/templates/`.

## Data

Exercise data is stored in `apps/manual/src/templates/data/exercises.json` and is loaded by the FastAPI application to populate the templates.

## Note

This is a conversion from the Astro-based site to a Jinja2-based site using FastAPI. The original Astro site had:
- Dynamic components with TypeScript
- Astro-specific syntax for layouts and data binding
- Built-in routing

This version now uses:
- FastAPI for routing and request handling
- Jinja2 for templating
- Static file serving
- Python-based data loading

The site will function as a static-like site with the dynamic capabilities of FastAPI.