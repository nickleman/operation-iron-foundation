# Operation Iron Foundation
## Project + Chat Handoff

**Repository:** `~/Projects/Operation-Iron-Foundation`  
**Application:** `app`  
**Framework:** FastAPI / jinja2  
**Testing Framework:** pytest
**Package manager:** uv / pnpm  
**Language:** python with type hints / TypeScript  
**Styling:** Tailwind CSS / project-specific field-manual styles  

---

# 1. Project Purpose

Operation Iron Foundation is a military-style physical training field manual and training program.

The project combines:

- A printable/reference-style Exercise Encyclopedia
- A structured Phase 1 training program
- Workout execution pages
- Exercise instructions
- Training completion records
- Training history
- Progress tracking
- Navigation between missions and exercises

The visual design should feel like an authentic military field manual rather than a generic modern fitness application.

Design characteristics:

- olive / iron / khaki palette
- strong uppercase typography
- field labels
- numbered sections
- restrained borders
- paper/manual aesthetic
- functional controls
- strong readability
- responsive layouts
- no unnecessary visual decoration

---

# 2. Development Rules

The project is developed incrementally through numbered milestones.

## Critical milestone rule

**Never renumber, reorder, or invent milestones.**

If the requirements for a future milestone are not available in the current conversation, ask for the milestone specification instead of inventing one.

The milestone roadmap is authoritative.

---

# 3. Normal Workflow

For every milestone:

1. Identify the exact goal.
2. Identify affected files.
3. Inspect the existing implementation.
4. Make the smallest appropriate change.
5. Run:

```bash
uv run pytest
```

6. Report the result.
7. Fix any errors/warnings that are actually part of the change.
8. Proceed only after the milestone is verified.

The user normally performs the edits locally and reports the command output.

---

# 4. Important Implementation Preference

When the user provides existing code, **that code is authoritative**.

Do not assume it matches a previously proposed implementation.

Before proposing changes:

- inspect the supplied code
- preserve existing structure
- preserve existing classes
- make targeted replacements where possible

If a component genuinely needs to be replaced, provide the complete file and explicitly say:

> Replace the entire contents of this file with the following.

Do not make the user replace an entire component when only a few lines need changing.

---

# 5. Validation

Primary validation command:

```bash
uv run pytest
```

Hints may exist when they represent intentionally unused/future functionality.

Do not automatically "fix" intentional future-use variables simply to eliminate a hint.

---

# 6. Styling

Existing semantic variables include:

```text
--iron-muted
--iron-olive
--iron-border
--iron-ink
--iron-paper
```

Existing utility/style vocabulary includes:

```text
iron-700
iron-900
khaki-100
khaki-200
khaki-300
khaki-400
paper
muted
field-red
field-blue
field-gold
field-green
```

Use the existing visual system.

Do not introduce a second competing palette or styling convention.

