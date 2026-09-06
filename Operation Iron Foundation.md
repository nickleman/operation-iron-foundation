# Operation Iron Foundation
## Project + Chat Handoff

**Repository:** `~/Projects/Operation-Iron-Foundation`  
**Application:** `apps/manual`  
**Framework:** Astro  
**Package manager:** pnpm  
**Language:** TypeScript  
**Styling:** Tailwind CSS / project-specific field-manual styles  
**Current milestone:** **1.15 complete**  
**Next milestone:** **1.16**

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

The current known state is:

```text
1.15 COMPLETE
1.16 NEXT
```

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
pnpm check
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
pnpm check
```

This runs Astro's type checking through the manual package.

A typical successful result is:

```text
0 errors
0 warnings
```

Hints may exist when they represent intentionally unused/future functionality.

Do not automatically "fix" intentional future-use variables simply to eliminate a hint.

---

# 6. Important Project Files

## Training

```text
apps/manual/src/pages/training/index.astro
apps/manual/src/pages/training/[slug].astro
apps/manual/src/pages/training/history.astro
apps/manual/src/pages/training/progress.astro
```

## Training components

```text
apps/manual/src/components/WorkoutHeader.astro
apps/manual/src/components/WorkoutSection.astro
apps/manual/src/components/WorkoutWarmup.astro
apps/manual/src/components/WorkoutBlock.astro
apps/manual/src/components/WorkoutChecklist.astro
apps/manual/src/components/WorkoutRecovery.astro
apps/manual/src/components/SupplementalSession.astro
apps/manual/src/components/CoachTips.astro
apps/manual/src/components/MissionComplete.astro
apps/manual/src/components/TrainingNav.astro
apps/manual/src/components/WorkoutNotes.astro
```

## Training data/storage

```text
apps/manual/src/data/phase-1.*
apps/manual/src/data/training-types.*
apps/manual/src/data/workout-catalog.*
apps/manual/src/lib/training-records.ts
```

## Exercise Encyclopedia

```text
apps/manual/src/pages/exercise/index.astro
apps/manual/src/pages/exercise/[slug].astro
apps/manual/src/components/ExercisePage.astro
apps/manual/src/components/ExerciseNav.astro
apps/manual/src/components/ExerciseMeta.astro
apps/manual/src/components/ExerciseIllustration.astro
apps/manual/src/components/MissionBrief.astro
apps/manual/src/components/CommonMistakes.astro
apps/manual/src/components/CoachNotes.astro
```

## Global/layout components

```text
apps/manual/src/layouts/BaseLayout.astro
apps/manual/src/components/FieldHeader.astro
```

---

# 7. Training Record Architecture

Training records are stored individually in localStorage.

Storage prefix:

```text
iron-foundation:training:
```

A record key is:

```text
iron-foundation:training:<workoutSlug>
```

Current interfaces:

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

`loadTrainingHistory()` scans localStorage for all keys using the training prefix and returns the records sorted by `updatedAt`.

Do not replace this architecture with a single global record unless a future milestone explicitly requires it.

---

# 8. Current Training Dashboard

`apps/manual/src/pages/training/index.astro`

The dashboard currently provides:

- Training Program heading
- Mission Status
- Sessions Completed
- Program Progress
- Current Status
- Last Mission
- Training History
- Progress
- Next Mission
- Phase 1 workout list

Workout cards use:

```text
data-workout-slug
data-workout-status
data-workout-badge
```

Completion status is determined from training history.

Multiple completed workouts must remain independently represented.

---

# 9. Individual Workout Pages

Workout pages contain:

1. Workout Header
2. Mission Brief
3. Workout section navigation
4. Warm-Up
5. Main Training
6. Recovery
7. Optional Supplemental Training
8. Coach's Tips
9. After Action / Mission Completion
10. Return-to-Mission-Brief link
11. Training Navigation

The main workout content is intentionally contained inside the established wrapper structure.

Do not restructure the page merely to accommodate a small milestone change.

---

# 10. Mission Completion

Current invocation:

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

The old duplicated Training Notes / Session Notes presentation has been replaced by this After Action structure.

---

# 11. Workout Checklist

`WorkoutChecklist.astro`

Current props include:

```ts
interface Props {
    label: string;
    detail?: string;
    prescriptionType?: "fixed" | "maximum" | "timed" | "optional";
    index?: number;
}
```

Prescription labels include:

```text
MAX
TIMED
OPTIONAL
```

### Critical

The component contains the class:

```text
workout-checklist
```

**Do not remove this class during future modifications.**

A previous proposed replacement accidentally omitted it.

---

# 12. WorkoutBlock

`WorkoutBlock.astro` converts exercise prescriptions into `WorkoutChecklist` components.

It currently supports:

```text
fixed
maximum
timed
optional
```

and generates the displayed target/rest/note information.

Do not duplicate this logic elsewhere without a milestone specifically requiring it.

---

# 13. Training Navigation

`TrainingNav.astro` provides:

- Previous Mission
- Training Program / All Missions
- Next Mission

It uses `phase1Workouts` to determine sequence.

Milestone 1.15 established the current navigation language/behavior.

Current concepts include:

```text
Training Sequence
Previous Mission
Training Program
All Missions
Next Mission
Continue Training
Review all Phase 1 missions
```

There may currently be an intentionally unused:

```ts
const currentCompleted = currentRecord?.completed ?? false;
```

Do not remove it merely because TypeScript reports it as an unused hint if it is intended for a future milestone.

---

# 14. Exercise Encyclopedia

Exercise pages are data-driven from the exercise catalog.

The encyclopedia contains:

- standardized exercise names
- difficulty
- equipment
- movement categories
- mission briefs
- illustrations where available
- setup instructions
- standards/common mistakes
- execution instructions
- coach notes
- regressions
- progressions
- exercise navigation

Exercise routes:

```text
/exercise/
/exercise/<slug>/
```

---

# 15. Exercise Page Structure

`ExercisePage.astro` currently contains:

1. Exercise title
2. Illustration
3. Metadata
4. Mission Brief
5. Setup
6. Standards / Common Mistakes
7. Execution
8. Coach's Notes
9. Regressions
10. Progressions

`[slug].astro` wraps the page and supplies previous/next exercise navigation.

---

# 16. Styling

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

---

# 17. Known UI Issues Already Addressed

The following issues have already been encountered and resolved during development:

### Maximum badge

A maximum badge previously had white text against a white background.

The badge now uses the existing iron/olive styling appropriately.

### After Action header

The After Action/Mission Completion header previously had white text against a pale background.

It was adjusted so the heading uses appropriate dark text and remains readable.

### Workout checklist markup

A previous implementation error removed the:

```text
workout-checklist
```

class.

This must remain present.

### Training completion

A previous implementation caused only the first completed workout to appear completed on the Training Program page.

The dashboard now builds its completed set from the full training history.

---

# 18. Milestone Ledger

This section is the authoritative record of milestone completion.

## Completed

```text
1.1    COMPLETE
1.2    COMPLETE
1.2a   COMPLETE
1.3    COMPLETE
1.3a   COMPLETE
1.3b   COMPLETE
1.4    COMPLETE
1.5    COMPLETE
1.5a   COMPLETE
1.5b   COMPLETE
1.5c   COMPLETE
1.5d   COMPLETE
1.5E   COMPLETE
1.6    COMPLETE
1.6a   COMPLETE
1.6b   COMPLETE
1.7a   COMPLETE
1.7b   COMPLETE
1.8a   COMPLETE
1.8b   COMPLETE
1.9    COMPLETE
1.10   COMPLETE
1.11   COMPLETE
1.12   COMPLETE
1.13   COMPLETE
1.14   COMPLETE
1.15   COMPLETE
```

**NOTE:** The exact descriptions/objectives of these milestones should be copied from the original milestone roadmap when that roadmap is available. Do not infer their descriptions from this ledger.

## Current

```text
1.16   NEXT
```

## Future

```text
1.17   TBD — use the authoritative roadmap
1.18   TBD — use the authoritative roadmap
...
```

Do not invent future milestone objectives.

---

# 19. Recovering the Exact Roadmap

The milestone descriptions themselves are more important than the numbering.

If the original roadmap is available from the previous chat, copy it into this document under:

```text
## Authoritative Milestone Roadmap
```

Format it like:

```text
### 1.1 — <exact original title>
Goal:
- ...

Changes:
- ...

Validation:
- ...

### 1.2 — <exact original title>
...
```

Continue through all planned milestones.

**This section should contain the original roadmap verbatim or as faithfully as possible.**

Do not reconstruct missing milestone descriptions from memory.

---

# 20. Starting a New Chat

Paste this entire file into the new conversation.

Then say:

> We are continuing Operation Iron Foundation. The project is currently at Milestone 1.15 complete. Please use the handoff below as the authoritative project state. I want to proceed with Milestone 1.16. Do not invent or renumber milestones.

If the exact 1.16 specification is included in the roadmap, proceed with it.

If it is not included, ask me to provide the 1.16 specification.

---

# 21. Working Agreement

When I provide command output, interpret it as the current state of the local repository.

When I provide a file with `sed`, `cat`, or similar output, use that exact content as the starting point.

When I say:

> clean

or:

> that's clean

it means the current milestone has passed validation and we can proceed.

When I say:

> next milestone

move forward exactly one milestone according to the roadmap.

Do not skip milestones.

Do not go backward.

Do not renumber milestones.

Do not invent missing milestone requirements.

When uncertain, ask rather than guessing.