# Operation Iron Foundation — Chat Handoff

## Project

I am building **Operation Iron Foundation**, a military-style physical training field manual and training program.

Repository:

`~/Projects/Operation-Iron-Foundation`

The project is a pnpm monorepo. The manual is the Astro app:

`apps/manual`

Primary stack:

- Astro
- TypeScript
- Tailwind CSS
- pnpm
- CachyOS/Linux development environment

The manual has two major areas:

1. **Exercise Encyclopedia**
2. **Training Program**

The work is being developed incrementally through numbered milestones.

---

## IMPORTANT: Milestone Continuity

We are currently at **Milestone 1.15**.

The previous chat contained a long, detailed milestone-by-milestone implementation plan. **Do not renumber milestones, restart the plan, or assume we are back at an earlier milestone.**

The next milestone to work on is:

**1.16**

If the exact 1.16 requirements are not available in the current context, **ask me for the 1.16 milestone instructions rather than inventing them.**

Likewise, if I provide an existing file before making a change, treat that file as authoritative. Do not replace large sections merely because your proposed markup looks different.

---

## Development Workflow

I generally make the edits locally and then run:

```bash
pnpm check
```

The relevant command ultimately runs:

```bash
pnpm --filter manual check
```

which runs:

```bash
astro check
```

I report the results back to you.

### Important workflow preference

Work incrementally.

For each milestone:

1. Tell me exactly what we are changing.
2. Identify the file(s).
3. Give me precise instructions or complete replacement content when appropriate.
4. Let me make the changes locally.
5. I run `pnpm check`.
6. I report the result.
7. Only after it is clean should we proceed to the next milestone.

If a file is small enough that replacing it entirely is safer, provide the **complete file**.

If only a small section needs changing, show me exactly where and what to replace.

Do not assume that my existing markup matches newly proposed markup.

---

## Current Project Structure

Important files include:

```text
apps/manual/src/
├── components/
│   ├── CoachNotes.astro
│   ├── CoachTips.astro
│   ├── CommonMistakes.astro
│   ├── ExerciseIllustration.astro
│   ├── ExerciseMeta.astro
│   ├── ExerciseNav.astro
│   ├── ExercisePage.astro
│   ├── FieldHeader.astro
│   ├── MissionBrief.astro
│   ├── MissionComplete.astro
│   ├── SectionHeader.astro
│   ├── SupplementalSession.astro
│   ├── TrainingNav.astro
│   ├── WorkoutBlock.astro
│   ├── WorkoutChecklist.astro
│   ├── WorkoutHeader.astro
│   ├── WorkoutNotes.astro
│   ├── WorkoutRecovery.astro
│   ├── WorkoutSection.astro
│   └── WorkoutWarmup.astro
│
├── data/
│   ├── exercises.*
│   ├── exercise-types.*
│   ├── phase-1.*
│   ├── training-types.*
│   └── workout-catalog.*
│
├── lib/
│   └── training-records.ts
│
├── layouts/
│   └── BaseLayout.astro
│
├── pages/
│   ├── exercise/
│   │   ├── [slug].astro
│   │   └── index.astro
│   │
│   └── training/
│       ├── [slug].astro
│       ├── history.astro
│       ├── index.astro
│       └── progress.astro
│
└── styles/
    └── global.css
```

The exact filenames/types may have changed, so inspect the repository before assuming details.

---

# Design / Visual Language

The manual is intended to look like an authentic military field manual.

General visual language:

- olive-drab / iron colors
- khaki/paper backgrounds
- strong uppercase headings
- field-label typography
- numbered sections
- restrained borders
- printable/manual-like appearance
- functional rather than flashy UI
- clear hierarchy
- strong contrast
- responsive layout

Existing CSS variables include:

```text
--iron-muted
--iron-olive
--iron-border
--iron-ink
--iron-paper
```

There are also Tailwind-style semantic colors/classes such as:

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

**Do not introduce a competing design system unnecessarily.**

---

# Training Program

The training program is Phase 1: **Foundations**.

The goal is to build:

- movement quality
- basic strength
- work capacity
- consistency

The workouts are data-driven from the Phase 1 workout data.

Training pages use:

```text
/training/
```

for the program dashboard/list, and:

```text
/training/<slug>/
```

for individual workouts.

---

# Training Program Dashboard

Current:

`apps/manual/src/pages/training/index.astro`

The page contains:

- Training Program heading
- Mission Status dashboard
- Sessions Completed
- Program Progress
- Current Status
- Last Mission
- Training History quick action
- Progress quick action
- Next Mission / Mission Brief
- Phase 1 workout cards

Workout cards have:

```html
data-workout-slug
data-workout-status
data-workout-badge
```

The dashboard uses `loadTrainingHistory()` to determine completion state.

We previously fixed an issue where only the first completed workout was being shown. The underlying storage/history implementation is:

`apps/manual/src/lib/training-records.ts`

---

# Training Records

Current record model:

```ts
export interface TrainingRecord {
  completed: boolean;
  effort: string;
  pushUps: string;
  plank: string;
  airSquats: string;
  notes: string;
  updatedAt: string;
}

export interface TrainingHistoryEntry extends TrainingRecord {
  workoutSlug: string;
}
```

Storage uses:

```text
iron-foundation:training:<workoutSlug>
```

`loadTrainingHistory()` scans localStorage for all keys with that prefix and returns them sorted by `updatedAt`.

This is intentional.

Do not replace this with a single global training record unless a future milestone explicitly calls for that.

---

# Individual Workout Pages

Individual workout pages use components such as:

- `WorkoutHeader`
- `WorkoutSection`
- `WorkoutWarmup`
- `WorkoutBlock`
- `WorkoutChecklist`
- `WorkoutRecovery`
- `SupplementalSession`
- `CoachTips`
- `MissionComplete`
- `TrainingNav`

The workout page currently contains:

1. Mission Brief
2. Section navigation
3. Warm-Up
4. Main Training
5. Recovery
6. Optional Supplemental Training
7. Coach's Tips
8. Mission Completion / After Action
9. Return-to-top link
10. Training Navigation

The page's main wrapper currently resembles:

```html
<main id="top">
    <div class="mx-auto max-w-6xl px-6 md:px-10">
        <WorkoutHeader workout={workout} />
    </div>

    <div class="border-y border-khaki-400 bg-khaki-100 mx-auto max-w-6xl space-y-10 px-6 py-8 md:space-y-12 md:px-10 md:py-12">
        ...
    </div>
</main>
```

That outer div intentionally contains the rest of the workout content.

Do not tell me to move its closing tag unless the milestone actually requires structural changes.

---

# Mission Completion

Current component:

`apps/manual/src/components/MissionComplete.astro`

This handles:

- marking a workout complete
- training effort
- assessment/result fields
- notes
- saving/loading training records
- clearing training records

The workout page currently invokes it as:

```astro
<section id="mission-complete" class="pt-2">
    <div class="mb-5 border-l-4 border-iron-700 pl-4">
        <p class="field-label text-iron-700">After Action</p>

        <h2 class="mt-1 text-2xl uppercase text-iron-900">
            Mission Completion
        </h2>

        <p class="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Record your results and close out the training session.
        </p>
    </div>

    <MissionComplete workoutSlug={workout.slug} />
</section>
```

This replaced an older duplicated "Training Notes / Session Notes" presentation.

---

# Training Navigation

Current component:

`apps/manual/src/components/TrainingNav.astro`

It provides:

- Previous Mission
- Training Program / All Missions
- Next Mission

It determines the current workout's position from:

```ts
phase1Workouts
```

The current navigation was last updated around milestone 1.15.

It includes language such as:

- Training Sequence
- Previous Mission
- Training Program
- All Missions
- Next Mission
- Continue Training
- Review all Phase 1 missions

There is currently an unused:

```ts
const currentCompleted = currentRecord?.completed ?? false;
```

which produced a TypeScript hint.

At the time, `pnpm check` reported:

```text
0 errors
0 warnings
1 hint
```

The hint was accepted because the value may be used by a later milestone.

Do not "fix" intentional future-use code unless the milestone requires it.

---

# WorkoutChecklist

Current component:

`apps/manual/src/components/WorkoutChecklist.astro`

Current props:

```ts
interface Props {
    label: string;
    detail?: string;
    prescriptionType?: "fixed" | "maximum" | "timed" | "optional";
    index?: number;
}
```

It uses:

```text
MAX
TIMED
OPTIONAL
```

badges.

Important existing markup includes:

```html
class="workout-checklist ..."
```

**Do not remove the `workout-checklist` class when modifying this component.**

This was previously an issue when proposed replacement markup omitted that class.

---

# WorkoutBlock

Current component:

`apps/manual/src/components/WorkoutBlock.astro`

It imports:

```ts
import type { WorkoutBlock as Block } from "../data/training-types";
import { getExercise } from "../data/exercises";
import WorkoutChecklist from "./WorkoutChecklist.astro";
```

It converts exercise prescriptions into `WorkoutChecklist` components.

Current behavior distinguishes:

- fixed
- maximum
- timed
- optional

prescription types.

Do not duplicate that logic elsewhere unless a milestone specifically calls for it.

---

# Exercise Encyclopedia

Exercise pages live under:

```text
apps/manual/src/pages/exercise/
```

There are:

```text
index.astro
[slug].astro
```

The encyclopedia provides standardized exercise references.

The exercise index currently displays:

- exercise number
- difficulty
- exercise name
- subtitle
- primary movement/category
- equipment

Individual exercise pages use:

`ExercisePage.astro`

and include:

1. Exercise title
2. Illustration when available
3. Metadata
4. Mission Brief
5. Setup
6. Standards / Common Mistakes
7. Execution
8. Coach's Notes
9. Regressions
10. Progressions

Exercise navigation uses:

`ExerciseNav.astro`

---

# Existing Exercise Page

Current `apps/manual/src/pages/exercise/[slug].astro` structure:

```astro
<BaseLayout
  title={exercise.name}
  description={exercise.subtitle}
  section="Exercise Encyclopedia"
  number={exercise.number}
>
  <ExercisePage exercise={exercise} />

  <ExerciseNav
    previous={previous}
    next={next}
  />
</BaseLayout>
```

The exercise index is:

`apps/manual/src/pages/exercise/index.astro`

---

# Field Header

Current:

`apps/manual/src/components/FieldHeader.astro`

It contains:

- Operation Iron Foundation
- OIF insignia
- section label
- document/section number

Current section link is:

```html
<a href="/exercise/">{section}</a>
```

Do not assume this is wrong simply because it points to the exercise encyclopedia. Any navigation changes should be deliberate and tied to a milestone.

---

# Important Lessons From Previous Work

### 1. Inspect existing code first

I often paste the exact existing file or relevant section.

When I do, work from that version.

Do not respond with generic replacement markup that assumes a different starting point.

### 2. Don't make me replace markup unnecessarily

If a change can be made by changing 5 lines, don't give me a replacement for a 100-line component.

If a complete replacement is genuinely safer, clearly say:

> Replace the entire contents of this file with the following.

### 3. Preserve existing classes

Especially important:

```text
workout-checklist
```

and existing design-system classes.

### 4. Verify before proceeding

I want to run:

```bash
pnpm check
```

after each milestone.

A clean result is the signal to continue.

### 5. Don't invent missing milestone requirements

The previous chat had a detailed milestone roadmap.

If you don't know what 1.16 specifically requires, ask me rather than making up a new milestone.

### 6. Keep changes scoped

Do not refactor unrelated components while implementing a milestone.

### 7. Watch Astro/TypeScript syntax carefully

This project uses Astro templates, and incorrect JSX-like conditional markup has caused errors before.

If there is any ambiguity, provide a complete known-good component.

---

# User's Working Style

I prefer:

- concise but clear instructions
- exact file paths
- exact replacement sections
- complete file contents when appropriate
- incremental milestones
- validation with `pnpm check`
- no unnecessary refactoring
- no vague "you could do X" instructions when an exact implementation is expected

When I say:

> "next milestone"

I mean continue the established milestone roadmap.

When I say:

> "that's clean"

it means the latest `pnpm check` passed and we can proceed.

---

# Current Status

Milestone:

**1.15 complete**

Validation:

```text
pnpm check
0 errors
0 warnings
1 hint
```

The remaining hint is the currently unused `currentCompleted` variable in `TrainingNav.astro`, which was intentionally left for future use.

### Next task

**Proceed to Milestone 1.16.**

Before making changes, state what 1.16 is intended to accomplish.

If the exact 1.16 requirements are not known from the available context, **ask me to provide the 1.16 milestone specification. Do not invent it.**

---

# How We Should Start This New Chat

I will paste this handoff first.

Then I will say something like:

> "I'm ready to continue with milestone 1.16."

You should acknowledge the handoff, confirm that we are at 1.15 and moving to 1.16, and then proceed only if you have the actual 1.16 requirements.