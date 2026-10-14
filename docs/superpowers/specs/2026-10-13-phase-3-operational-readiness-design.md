# Phase 3 — Operational Readiness: Design

Volume III · Operation Iron Foundation
Date: 2026-10-13
Status: Approved design, not yet implemented

---

## 1. Purpose

Phase 3 develops **sustained work capacity and structural durability**: the ability to
produce quality work for longer, and to absorb rising weekly volume without breaking down.

It is the first phase whose prescriptions are **derived from the previous phase's measured
results** rather than authored as fixed constants. This is a direct response to the Phase 2
outcome, where hardcoded rep and duration targets were neither calibrated to the trainee's
capacity nor progressed week to week, forcing manual edits during training.

### Objectives

1. Extend continuous-effort tolerance from Phase 2's 6 minutes to **12 minutes**.
2. Raise work **density** — more quality work in the same 30 minutes, through compressed
   rest rather than longer sessions.
3. Close five movement-pattern gaps that make rising volume risky: hip hinge, unilateral
   squat, lower leg, scapular, sustained isometric.
4. Establish **load as a progression lever** where bodyweight repetitions have plateaued.

### Non-objectives

These are explicitly out of scope and must not be introduced:

- A composite readiness score, or any cross-phase aggregate metric.
- A performance gate on advancement.
- Any change to Phase 1 or Phase 2 content, assessment definitions, or stored records.
- Per-exercise daily logging (`TrainingRecord` keeps its current shape).
- Print or PDF output. The print target is abandoned.
- Server-side storage. Deferred to the FastAPI + MongoDB work that follows Phase 3.

---

## 2. Shape

**6 weeks × 5 days = 30 missions.** Every session is 30 minutes, matching the existing
`Workout.duration` literal type. No session-length change is required anywhere in Phase 3.

Slugs follow the Phase 2 convention: `phase-3-week-<N>-day-<M>`.

### Weekly frame

The five-day frame is unchanged from Phase 2 so that navigation, catalog, and display
components need no structural changes. Each day is re-aimed:

| Day | Phase 2 | Phase 3 |
|-----|---------|---------|
| 1 | Strength-Endurance | **Strength-Endurance** — full body, density-driven |
| 2 | Lower Body + Core | **Lower Body + Durability** — hinge, unilateral, lower leg |
| 3 | Recovery Movement | **Recovery & Mobility** — unchanged in role |
| 4 | Upper Body + Core | **Upper Body + Trunk Durability** — push/pull, scapular, anti-rotation |
| 5 | Conditioning | **Work Capacity** — intervals and continuous circuits |

### Six-week arc

| Week | Theme | Intent |
|------|-------|--------|
| 1 | Calibrate | Workloads derived from the Phase 2 assessment; new movements at low volume |
| 2 | Accumulate | Volume rises, density holds |
| 3 | Checkpoint | Slight volume dip; day 5 re-tests and re-bases weeks 4–6 |
| 4 | Build | Rebased workloads, highest repetition volume |
| 5 | Density | Rest compresses, volume holds; loaded variants become the better lever |
| 6 | Taper + Measure | Days 1–3 reduced; day 4 and day 5 are the two assessments |

### Mission titles

| Day | Week 1 | Week 2 | Week 3 | Week 4 | Week 5 | Week 6 |
|-----|--------|--------|--------|--------|--------|--------|
| 1 | Strength-Endurance I | II | III | IV | V | VI |
| 2 | Lower Body + Durability I | II | III | IV | V | VI |
| 3 | Recovery & Mobility I | II | III | IV | V | VI |
| 4 | Upper Body + Trunk Durability I | II | III | IV | V | **Phase 3 Assessment — Strength** |
| 5 | Work Capacity I | II | **Phase 3 Checkpoint** | III | IV | **Phase 3 Assessment — Capacity** |

`TrainingDayType` already supports `"training" | "recovery" | "assessment"`. The checkpoint
and both assessments use `type: "assessment"`. No type change is needed.

---

## 3. Equipment assumptions

The 30-minute session is **floor-only and runnable in the trainee's usual training location**.
No mission requires equipment. No assessment item requires equipment.

The trainee owns a pull-up bar (in a different room), kettlebells (35, 25, 20, 15, 10, 5 lb),
and dumbbells (2 × 10 lb, 2 × 20 lb). These appear **exclusively** as documented alternatives
in the `progressions: string[]` field of exercise encyclopedia entries — text on an existing
page, requiring no new entry and no new illustration:

| Base movement | Loaded progression |
|---------------|--------------------|
| Hip Hinge | Kettlebell deadlift → kettlebell swing |
| Split Squat | Goblet split squat |
| Calf Raise | Single-leg → loaded single-leg |
| Air Squat | Goblet squat |
| Scapular Pull | Dead hang on the pull-up bar |
| Walking Lunge | Suitcase carry / farmer's carry |

The existing inverted-row support requirement is unchanged and carries forward.

---

## 4. Encyclopedia additions

Six essential entries plus two optional. Each requires one illustration in
`public/illustrations/exercises/`, supplied by the trainee.

| # | Exercise | Slug | Gap closed | Priority |
|---|----------|------|------------|----------|
| 1 | Hip Hinge | `hip-hinge` | Hinge — the largest gap | Essential |
| 2 | Split Squat | `split-squat` | Unilateral squat | Essential |
| 3 | Calf Raise | `calf-raise` | Lower leg | Essential |
| 4 | Scapular Pull | `scapular-pull` | Shoulder durability | Essential |
| 5 | Wall Sit | `wall-sit` | Sustained isometric | Essential |
| 6 | Squat Thrust | `squat-thrust` | Work-capacity staple | Essential |
| 7 | Prone Back Extension | `back-extension` | Posterior chain | Optional |
| 8 | Hollow Hold | `hollow-hold` | Anterior trunk | Optional |

Entries follow the existing `Exercise` interface exactly, continuing the `number` sequence
from the current 11 entries.

---

## 5. Scaling mechanism

### 5.1 The type

`ExercisePrescription` gains one optional field. Phase 1 and Phase 2 data omit it entirely
and therefore render byte-identically to today.

```ts
export interface PrescriptionBasis {
  /** Only assessment-derived bases exist today. */
  source: "assessment";

  /** Assessment supplying the reference value, e.g. "phase-2-assessment". */
  assessmentId: string;

  /** Assessment exercise whose recorded result is the reference, e.g. "push-up". */
  exercise: string;

  /** Share of the reference value, as a percentage. */
  percent: number;

  /** Floor. Also the value used when no assessment record exists. */
  min: number;

  /** Optional ceiling. */
  max?: number;

  /** Round the computed value to the nearest multiple. Defaults to 1. */
  round?: number;

  /** Consulted before `assessmentId`; falls back to it when absent or unrecorded. */
  preferAssessmentId?: string;
}

export interface ExercisePrescription {
  // ...existing fields unchanged...
  basis?: PrescriptionBasis;
}
```

**`weeklyIncrementPercent` is deliberately omitted.** All 30 missions are authored
individually, so each states its own `percent`. That is strictly more expressive than a
linear increment — it is the only way to express the week-3 dip and the week-6 taper, both
of which a linear increment gets wrong — and it keeps the resolver to a single expression.

### 5.2 Re-calibration

Weeks 4–6 set `preferAssessmentId: "phase-3-checkpoint"` with `assessmentId:
"phase-2-assessment"`. If the week-3 checkpoint was recorded, the back half of the phase is
based on current performance. If it was skipped, prescriptions degrade silently to the
Phase 2 basis. **The checkpoint is never required for phase completion.**

### 5.3 The resolver

New module `apps/manual/src/lib/prescription.ts`:

```ts
export interface ResolvedPrescription {
  /** Value to display. */
  value: number;
  /** "authored" when no basis applied or no record found; "scaled" otherwise. */
  source: "authored" | "scaled";
  /** Present only when source is "scaled" — used for the display note. */
  reference?: {
    assessmentId: string;
    exercise: string;
    value: number;
  };
}

export function resolvePrescription(
  prescription: ExercisePrescription,
): ResolvedPrescription;
```

Algorithm:

1. No `basis` → return the authored `target` with `source: "authored"`. This is the Phase 1
   and Phase 2 path and must not touch storage at all.
2. Load the latest record for `preferAssessmentId`; if absent, for `assessmentId`.
3. No record, or no result for `basis.exercise` → return `basis.min` with
   `source: "authored"`.
4. Parse the reference value. Repetition results parse as integers; timed results parse via
   `parseDuration`, which is currently private in `assessment-records.ts:195` and must be
   exported. Exporting it is the only change to that file and alters no behavior.
5. Compute `ref * percent / 100`, round to the nearest `round` (default 1), clamp into
   `[min, max]`.
6. Return with `source: "scaled"` and the reference detail.

A non-numeric or unparseable stored value is treated as "no result" and falls through to
step 3. Record values are user-entered strings, so this path is reachable in practice.

### 5.4 Display

The site is statically generated, so the authored `target` renders at build time and the
client substitutes the resolved value on load. To prevent a computed value from looking like
a defect, a scaled prescription displays a field note in the established style:

> **6 reps** · scaled from your recorded push-up result (14)

The note names the movement and the reference value but not the source assessment. Naming it
would require the resolver to import the assessment definitions, which inverts the build
order — the resolver is needed before the Phase 3 assessments are defined. The
`ResolvedPrescription.reference` carries `assessmentId` regardless, so a later change can
display the assessment name without touching the resolver's logic.

Authored prescriptions display exactly as they do today, with no note. The substitution
happens in the existing workout display component; both values occupy the same slot, so
there is no layout shift.

---

## 6. Calibration tables

### 6.1 Scaled movements

Only four movements can be scaled from the Phase 2 assessment, because those are the only
movements Phase 2 measured: **push-up, inverted-row, air-squat, plank**.

Percentages applied per round or per set:

| Movement | Basis | W1 | W2 | W3 | W4 | W5 | W6 | `min` |
|----------|-------|----|----|----|----|----|----|-------|
| Push-Up | push-up max | 40% | 44% | 42% | 50% | 55% | 30% | 3 |
| Inverted Row | inverted-row max | 40% | 44% | 42% | 50% | 55% | 30% | 3 |
| Air Squat | 120 s air squats | 25% | 28% | 26% | 32% | 36% | 20% | 8 |
| Plank | plank max (seconds) | 35% | 40% | 38% | 45% | 50% | 28% | 20 |

Plank uses `round: 5` so held durations land on readable five-second values. The others use
the default `round: 1`.

Week 3 dips below week 2 so the checkpoint is measured on fresh legs. Week 6 tapers so the
two assessments are not run on accumulated fatigue.

**Worked example.** With a Phase 2 assessment of push-up 14, inverted-row 8, air squats 45,
plank 75 s:

| | W1 | W2 | W3 | W5 |
|---|----|----|----|----|
| Push-Up | 6 | 6 | 6 | 8 |
| Inverted Row | 3 | 4 | 3 | 4 |
| Air Squat | 11 | 13 | 12 | 16 |
| Plank | 25 s | 30 s | 30 s | 40 s |

If the week-3 checkpoint then records a push-up max of 18, week 4's push-up prescription
rebases to 9 rather than the 7 it would have derived from the Phase 2 figure.

These percentages and floors are **initial values pending the trainee's actual Phase 2
assessment results**, which do not exist yet — Phase 2 is still in progress. Tuning the
constants will not change any structure described in this document.

### 6.2 Authored movements

New movements have no assessment basis, so they carry authored week-by-week progressions.
This addresses the second half of the Phase 2 complaint — targets rise by design, so they
are never hand-edited — even though the first half (individual calibration) cannot apply.

| Movement | W1 | W2 | W3 | W4 | W5 | W6 |
|----------|----|----|----|----|----|----|
| Hip Hinge (reps) | 8 | 10 | 10 | 12 | 14 | 8 |
| Split Squat (per leg) | 5 | 6 | 6 | 8 | 10 | 5 |
| Calf Raise (reps) | 12 | 15 | 15 | 18 | 22 | 12 |
| Wall Sit (seconds) | 20 | 25 | 25 | 35 | 45 | 20 |
| Scapular Pull (reps) | 6 | 8 | 8 | 10 | 12 | 6 |
| Squat Thrust (reps) | 6 | 8 | 8 | 10 | 12 | 6 |

Because the Phase 3 capacity assessment measures the wall sit, **Phase 4 will be able to
scale wall-sit prescriptions** from it. Each phase's assessment widens the set of movements
the next phase can calibrate.

### 6.3 Density

| | W1 | W2 | W3 | W4 | W5 | W6 |
|---|----|----|----|----|----|----|
| Rounds (days 1, 2, 4) | 3 | 3 | 3 | 4 | 4 | 2 |
| Rest between rounds (s) | 60 | 60 | 60 | 50 | 40 | 60 |
| Day 5 circuit (min) | 6 | 7 | — | 9 | 10 | — |

In week 6 the rounds and rest figures apply to days 1 and 2 only; day 4 is the strength
assessment. Week 3 day 5 and week 6 day 5 are the checkpoint and the capacity assessment
respectively. The circuit progression 6 → 7 → 9 → 10 builds toward the 12-minute assessment.

---

## 7. Assessments

Three new phase-specific definitions in `data/assessments.ts`. Phase 1 and Phase 2
definitions are untouched. There is no composite score; results are reported individually
and interpreted within their phase.

### `phase-3-checkpoint` — week 3, day 5

| Exercise | Result type | Duration |
|----------|-------------|----------|
| `push-up` | repetitions | — |
| `air-squat` | repetitions | 120 s |
| `plank` | timed | — |

Purpose is re-calibration, not evaluation. Not required for phase completion.

### `phase-3-assessment-strength` — week 6, day 4

| Exercise | Result type | Duration |
|----------|-------------|----------|
| `push-up` | repetitions | — |
| `inverted-row` | repetitions | — |
| `air-squat` | repetitions | 120 s |
| `plank` | timed | — |

All four carry over from Phase 2, keeping the trainee's figures comparable across phases.

### `phase-3-assessment-capacity` — week 6, day 5

| Exercise | Result type | Duration |
|----------|-------------|----------|
| `phase-3-work-capacity` | work-capacity | 720 s |
| `wall-sit` | timed | — |

The 12-minute circuit is the headline Phase 3 measurement. Its composition mirrors the
Phase 2 circuit structure with the Phase 3 movement vocabulary.

Splitting across two 30-minute days is required: the full battery plus 120-second rests does
not fit one session, and extending the session would mean widening the `Workout.duration`
literal type for a single mission.

---

## 8. Progression and completion

Completion semantics are **unchanged**: all 30 missions complete, plus the phase's
assessment records saved. No performance gate, no reference standards, no composite score.

One adjustment is required. `getAssessmentForPhase` returns a single `PhaseAssessment`, and
Phase 3 has two required assessments. The change:

- Add `getAssessmentsForPhase(phaseId): PhaseAssessment[]`. Phases 1 and 2 return a
  single-element array; Phase 3 returns both required assessments.
- Keep `getAssessmentForPhase` working, returning the first entry, so existing Phase 1 and
  Phase 2 callers are unaffected.
- `isPhaseAssessmentComplete` iterates `getAssessmentsForPhase` and requires a record for
  every entry. For Phases 1 and 2 this is behaviorally identical to today.
- `phase-3-checkpoint` is **not** in `getAssessmentsForPhase`, so skipping it never blocks
  completion.

---

## 9. Code impact

| File | Change |
|------|--------|
| `src/data/phase-3.ts` | **New.** 30 missions and `getPhase3Workout` |
| `src/data/training-types.ts` | Add `PrescriptionBasis`; add optional `basis` to `ExercisePrescription` |
| `src/data/assessments.ts` | Add the three Phase 3 assessment definitions |
| `src/data/progression.ts` | Add `phase3`; set `phase2.nextPhaseId`; extend `getPhase`, `getWeek`, `getMission`, `getMissionsForPhase`; add `getAssessmentsForPhase` |
| `src/data/workout-catalog.ts` | Spread in `phase3Workouts` |
| `src/data/exercises.ts` | Add 6–8 entries; add loaded variants to existing `progressions` arrays |
| `src/lib/prescription.ts` | **New.** `resolvePrescription` |
| `src/lib/assessment-records.ts` | Export `parseDuration` (no behavior change) |
| `src/lib/progression.ts` | `isPhaseAssessmentComplete` requires all phase assessments |
| Workout display component | Render the resolved target and the scaling note |
| `apps/print/` | **Delete.** Empty stub; print abandoned |
| `public/illustrations/exercises/` | 6–8 new PNGs, supplied by the trainee |

### Explicitly unchanged

- `src/lib/training-records.ts` — the daily log keeps `pushUps`, `plank`, `airSquats`.
- All Phase 1 and Phase 2 mission content and assessment definitions.
- All stored records, including the historical Phase 1 record containing Phase 2 fields.
- `src/lib/graduation.ts` and `src/pages/training/complete.astro`.

### Known pre-existing gap, out of scope

`complete.astro:128` calls `getGraduationSummary("phase-1")` with the phase hardcoded, and
`graduation.ts:44` resolves Phase 1 only. **Phase 2 has no graduation summary today, and
Phase 3 will not either.** This predates Phase 3 and is recorded here so it is not mistaken
for a Phase 3 regression. Fixing it is a separate decision.

### Noted, not in scope

Exercise illustrations are unoptimized PNGs averaging ~2 MB (11 files, ~22 MB). Adding eight
takes the directory past 35 MB. Optimization is worth doing and is not part of this work.

---

## 10. Validation

- `pnpm check` after each code change.
- `pnpm build` once content and display changes are in place.
- Expected route count rises from 58 to 94–96: 30 new Phase 3 workout routes plus 6–8 new
  exercise detail routes.
- Regression checks that must pass before Phase 3 is considered done:
  - Phase 1 and Phase 2 workout pages render identical prescriptions to the current build.
  - A Phase 1 assessment record still displays filtered to the Phase 1 definition.
  - Phase 1 graduation still works.
  - With no Phase 2 assessment recorded, every Phase 3 prescription falls back to its
    authored value and displays no scaling note.

---

## 11. Sequencing

Phase 3 content ships first, on the existing localStorage persistence, so training can begin
as soon as Phase 2 ends. JSON export/import of all `iron-foundation:*` records is a small
safeguard worth adding alongside it, protecting the Phase 2 assessment that every Phase 3
prescription depends on.

The FastAPI + MongoDB backend follows Phase 3, built as the service the eventual
FastAPI/Jinja2 rewrite will keep — not as a throwaway integration inside the Astro app. The
seam already exists: all record access routes through `lib/assessment-records.ts` and
`lib/training-records.ts`.

---

## 12. Open item

The trainee's actual Phase 2 assessment results do not exist yet; Phase 2 is still being
trained. The percentages and floors in section 6.1 are initial values and will be tuned once
real figures are available. No structure in this document depends on those numbers.
