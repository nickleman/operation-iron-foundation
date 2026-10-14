# Phase 3 — Operational Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Phase 3 — Operational Readiness: 30 missions over 6 weeks whose prescriptions are derived from the trainee's recorded Phase 2 assessment rather than hardcoded.

**Architecture:** An optional `basis` field on `ExercisePrescription` names an assessment result, a percentage, and a floor. A new pure resolver in `lib/prescription.ts` turns that into a concrete number client-side, since the site is statically generated and records live in `localStorage`. Prescriptions without a `basis` take the existing code path untouched, which is what guarantees Phases 1 and 2 are preserved.

**Tech Stack:** Astro (static output), TypeScript, Tailwind CSS, pnpm workspace, vitest (added by Task 2), `localStorage` persistence.

**Spec:** `docs/superpowers/specs/2026-10-13-phase-3-operational-readiness-design.md`

## Status

**Tasks 1–8 are complete** on branch `phase-3-operational-readiness`. At that point:
`pnpm test` 36 passing, `pnpm check` 0 errors, `pnpm build` 71 pages, 5 Phase 3 routes.

Deviations from the plan as written, already applied — do not redo these:

- **Task 1 produced no commit.** `apps/print` held only empty directories, which git never
  tracked. The directory is deleted; there was nothing to version.
- **Task 2 / Task 3 test expectations corrected against real code,** as those tasks
  instructed. `getAssessmentResult` returns `null`, not `undefined`.
  `parseDuration("not a number")` returns **`NaN`**, not `0`, and it also parses `mm:ss`
  and `hh:mm:ss` — so a plank stored as `"1:15"` resolves to 75.
- **Task 8 absorbed page wiring the plan omitted.** `pages/training/[slug].astro` had
  `getStaticPaths` hardcoded to phases 1–2, and a binary assessment selector that could not
  express Phase 3's three measurement days. It now enumerates `phase3Workouts` and selects
  the assessment via `phase3AssessmentsBySlug`, keyed by mission slug.
  **Tasks 10 and 13 therefore need no route or assessment wiring — author content only.**
- **`pages/training/index.astro` now lists Phase 3** in its `phases` array. Without it the
  phase had routes but no navigation path.
- **`src/data/phase-3.test.ts` was added beyond the plan.** It feeds the real week 1 data
  through the resolver and asserts the spec §6.1 worked example (push-up 6, air-squat 11,
  inverted-row 3, plank 25 s), and pins the display regex. **Each week task should extend
  it** with that week's expected resolved values.
- **Task 13A was added** to display Phase 3 results on the progress page.

## Global Constraints

- **Session length is 30 minutes.** `Workout.duration` is the literal type `30`. Do not widen it. Every Phase 3 mission uses `duration: 30`.
- **Slug convention:** `phase-3-week-<N>-day-<M>`, N in 1–6, M in 1–5.
- **Never modify** Phase 1 or Phase 2 mission content, their assessment definitions, or any stored record.
- **Never introduce** a composite readiness score, a cross-phase aggregate, or a performance gate on advancement.
- **`TrainingRecord` keeps its current shape** — `completed`, `effort`, `pushUps`, `plank`, `airSquats`, `notes`, `updatedAt`. No per-exercise daily logging.
- **No new runtime dependencies.** Vitest is a devDependency only.
- **Indentation is 4 spaces** in `src/data/` and `src/lib/` files; match each file's existing style.
- **Validation:** `pnpm check` after every code change; `pnpm build` after content and display changes.
- Exercise slugs referenced by any mission **must already exist** in `src/data/exercises.ts`, or the generated page will contain a dead `/exercise/<slug>/` link.

---

## Week Mission Template

Tasks 8–13 each author one week. Every training week uses the identical five-day
composition below; only the numbers change, and each task states its own. Read this section
before starting any of those tasks — they reference it rather than repeating it.

Structural template to copy: `apps/manual/src/data/phase-2.ts:1-120` (a full Phase 2
training day). Match its field order, tone, and 4-space indentation.

Every mission: `phase: 3`, `duration: 30`, slug `phase-3-week-<N>-day-<M>`.

| Day | Title (numeral per week) | `type` | Block name | Exercises, in order |
|-----|--------------------------|--------|------------|---------------------|
| 1 | Strength-Endurance | `training` | Full Body Strength-Endurance | `push-up`, `air-squat`, `hip-hinge`, `inverted-row`, `plank` |
| 2 | Lower Body + Durability | `training` | Lower Body + Durability | `hip-hinge`, `split-squat`, `air-squat`, `calf-raise`, `wall-sit` |
| 3 | Recovery & Mobility | `recovery` | — | Mirror the Phase 2 recovery day at `phase-2.ts:227-298`. **No `basis` anywhere.** |
| 4 | Upper Body + Trunk Durability | `training` | Upper Body + Trunk Durability | `push-up`, `inverted-row`, `scapular-pull`, `plank`, `side-plank` |
| 5 | Work Capacity | `training` | Work Capacity | Continuous circuit, `rest: 0`: `push-up`, `air-squat`, `squat-thrust`, `mountain-climber` |

Week numerals: W1 = I, W2 = II, W3 = III, W4 = IV, W5 = V, W6 = VI.

Week 3 day 5 is the Checkpoint and week 6 days 4–5 are the two assessments; those three
missions replace the template day and are specified in full in Tasks 10 and 13.

**Scaled prescriptions.** On days 1, 2, and 4, these four movements carry a `basis`. Floors
and rounding never change across weeks; only `percent` does:

| Exercise | `min` | `round` | `unit` |
|----------|-------|---------|--------|
| `push-up` | 3 | default | reps |
| `inverted-row` | 3 | default | reps |
| `air-squat` | 8 | default | reps |
| `plank` | 20 | `5` | seconds |

Shape of a scaled prescription:

```ts
{
    exercise: "push-up",
    type: "fixed",
    sets: 1,
    target: 5,
    unit: "reps",
    rest: 30,
    basis: {
        source: "assessment",
        assessmentId: "phase-2-assessment",
        exercise: "push-up",
        percent: 40,
        min: 3,
    },
},
```

The authored `target` is the build-time fallback shown when no assessment is recorded. Use
push-up 5, inverted-row 3, air-squat 10, plank 25 in every week — the fallback represents a
modest baseline and does not track the weekly percentage.

**Weeks 4, 5, and 6 additionally set `preferAssessmentId: "phase-3-checkpoint"`** on every
`basis`, keeping `assessmentId: "phase-2-assessment"` as the fallback.

**Authored prescriptions.** `hip-hinge`, `split-squat` (per leg), `calf-raise`, `wall-sit`
(seconds), `scapular-pull`, and `squat-thrust` have no assessment basis and take the literal
values each task states, from spec §6.2.

---

### Task 1: Remove the abandoned print workspace

The print/PDF target is abandoned. `apps/print/` contains two empty directories and no files.

**Files:**
- Delete: `apps/print/` (contains `templates/`, `scripts/`, no files)

- [ ] **Step 1: Confirm the directory is genuinely empty**

```bash
find apps/print -type f
```

Expected: no output. If any file is listed, **stop** and report it rather than deleting.

- [ ] **Step 2: Check nothing references it**

```bash
grep -rn "apps/print\|print" --include=package.json --include=pnpm-workspace.yaml --include=turbo.json . | grep -v node_modules
```

Expected: no reference to `apps/print` as a workspace project. `pnpm-workspace.yaml` most likely uses a glob such as `apps/*`, which needs no edit.

- [ ] **Step 3: Delete it**

```bash
rm -rf apps/print
```

- [ ] **Step 4: Verify the workspace still resolves and builds**

```bash
pnpm install
pnpm check
pnpm build
```

Expected: all three succeed. The build emits a Node experimental warning about `localStorage` during static generation — this is pre-existing and expected, not a failure.

- [ ] **Step 5: Commit**

```bash
git add -A apps/print
git commit -m "Remove abandoned print workspace"
```

---

### Task 2: Add vitest for lib/ unit tests

The repo has no test runner. Phase 3 introduces pure computation whose bugs are silent, so `lib/` gets unit tests. Content is still verified by `astro check` and `pnpm build`.

**Files:**
- Modify: `apps/manual/package.json`
- Modify: `package.json` (repo root)
- Create: `apps/manual/vitest.config.ts`
- Create: `apps/manual/src/lib/assessment-records.test.ts`

**Interfaces:**
- Produces: a `pnpm test` script at the repo root and in the `manual` workspace; vitest resolves `src/**/*.test.ts` in a `node` environment.

- [ ] **Step 1: Install vitest as a devDependency**

```bash
pnpm --filter manual add -D vitest
```

- [ ] **Step 2: Create the vitest config**

Create `apps/manual/vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        include: ["src/**/*.test.ts"],
    },
});
```

The `node` environment is deliberate: no jsdom dependency. Modules under test must not require a DOM. `lib/` functions already guard with `typeof localStorage === "undefined"`, so they import safely under node.

- [ ] **Step 3: Add the test scripts**

In `apps/manual/package.json`, add to `scripts`:

```json
"test": "vitest run"
```

In the root `package.json`, add to `scripts`:

```json
"test": "pnpm --filter manual test"
```

- [ ] **Step 4: Write a failing test against existing pure code**

This proves the harness works before any Phase 3 code exists. `getAssessmentResult` is already exported from `assessment-records.ts` and is pure — it takes a record rather than reading storage.

Create `apps/manual/src/lib/assessment-records.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { getAssessmentResult } from "./assessment-records";
import type { AssessmentRecord } from "../data/assessment-types";

const record: AssessmentRecord = {
    id: "test-record",
    assessmentId: "phase-2-assessment",
    date: "2026-10-13T00:00:00.000Z",
    results: [
        { exercise: "push-up", resultType: "repetitions", value: "14" },
        { exercise: "plank", resultType: "timed", value: "75" },
    ],
};

describe("getAssessmentResult", () => {
    it("returns the result matching the exercise", () => {
        expect(getAssessmentResult(record, "push-up")?.value).toBe("14");
    });

    it("returns undefined or null for an exercise with no result", () => {
        expect(getAssessmentResult(record, "inverted-row") ?? null).toBeNull();
    });
});
```

- [ ] **Step 5: Run the tests**

```bash
pnpm test
```

Expected: PASS. If `getAssessmentResult` has a different signature than assumed, read `src/lib/assessment-records.ts:109` and correct the test to match the real signature — the existing code is authoritative, not this plan.

- [ ] **Step 6: Verify the Astro check still passes**

```bash
pnpm check
```

Expected: PASS. If `astro check` tries to typecheck `vitest.config.ts` or the test file and fails, add `"exclude": ["**/*.test.ts", "vitest.config.ts"]` to `apps/manual/tsconfig.json` and re-run.

- [ ] **Step 7: Commit**

```bash
git add apps/manual/package.json package.json apps/manual/vitest.config.ts apps/manual/src/lib/assessment-records.test.ts pnpm-lock.yaml
git commit -m "Add vitest for lib unit tests"
```

---

### Task 3: Add the PrescriptionBasis type and export parseDuration

**Files:**
- Modify: `apps/manual/src/data/training-types.ts`
- Modify: `apps/manual/src/lib/assessment-records.ts:195`
- Modify: `apps/manual/src/lib/assessment-records.test.ts`

**Interfaces:**
- Produces: `PrescriptionBasis` interface; `ExercisePrescription.basis?: PrescriptionBasis`; exported `parseDuration(value: string): number`.

- [ ] **Step 1: Write the failing test for the exported parseDuration**

Append to `apps/manual/src/lib/assessment-records.test.ts`:

```ts
import { parseDuration } from "./assessment-records";

describe("parseDuration", () => {
    it("parses a plain seconds value", () => {
        expect(parseDuration("75")).toBe(75);
    });

    it("returns 0 for an unparseable value", () => {
        expect(parseDuration("not a number")).toBe(0);
    });
});
```

- [ ] **Step 2: Run it to confirm it fails**

```bash
pnpm test
```

Expected: FAIL — `parseDuration` is not exported from the module.

- [ ] **Step 3: Export parseDuration**

In `apps/manual/src/lib/assessment-records.ts`, line 195, change:

```ts
function parseDuration(value: string): number {
```

to:

```ts
export function parseDuration(value: string): number {
```

This is the only change to this file. Do not alter the function body.

- [ ] **Step 4: Run the test**

```bash
pnpm test
```

Expected: PASS. If the "unparseable" case returns something other than `0`, read the actual body and **correct the test to match the real behavior** — this function is used by existing personal-best logic and its behavior must not change.

- [ ] **Step 5: Add PrescriptionBasis to training-types.ts**

In `apps/manual/src/data/training-types.ts`, insert above `export interface ExercisePrescription`:

```ts
export interface PrescriptionBasis {
  /** Only assessment-derived bases exist today. */
  source: "assessment";

  /** Assessment supplying the reference value, e.g. "phase-2-assessment". */
  assessmentId: string;

  /** Assessment exercise whose recorded result is the reference. */
  exercise: string;

  /** Share of the reference value, as a percentage. */
  percent: number;

  /** Floor. Also the value used when no assessment record exists. */
  min: number;

  /** Optional ceiling. */
  max?: number;

  /** Round the computed value to the nearest multiple. Defaults to 1. */
  round?: number;

  /** Consulted before `assessmentId`; falls back to it when absent. */
  preferAssessmentId?: string;
}
```

Then add this field to `ExercisePrescription`, after `instruction?: string;`:

```ts
  /**
   * When present, `target` is a build-time fallback and the displayed
   * value is derived from a recorded assessment result.
   */
  basis?: PrescriptionBasis;
```

- [ ] **Step 6: Verify types**

```bash
pnpm check
```

Expected: PASS with no new errors. The field is optional, so no existing Phase 1 or Phase 2 data needs changing.

- [ ] **Step 7: Commit**

```bash
git add apps/manual/src/data/training-types.ts apps/manual/src/lib/assessment-records.ts apps/manual/src/lib/assessment-records.test.ts
git commit -m "Add PrescriptionBasis type and export parseDuration"
```

---

### Task 4: Implement the prescription resolver

**Files:**
- Create: `apps/manual/src/lib/prescription.ts`
- Create: `apps/manual/src/lib/prescription.test.ts`

**Interfaces:**
- Consumes: `PrescriptionBasis` and `ExercisePrescription` from `data/training-types`; `parseDuration` from `lib/assessment-records`; `AssessmentRecord` from `data/assessment-types`.
- Produces:
  - `interface ResolvedPrescription { value: number; source: "authored" | "scaled"; reference?: { assessmentId: string; exercise: string; value: number } }`
  - `interface PrescriptionContext { loadLatest?: (assessmentId: string) => AssessmentRecord | null }`
  - `function resolvePrescription(prescription: ExercisePrescription, context?: PrescriptionContext): ResolvedPrescription`

The optional `context.loadLatest` exists so the resolver is testable under the `node` environment without a DOM or a storage shim. In production it defaults to reading the latest record via `loadAssessmentHistoryFor`.

- [ ] **Step 1: Write the failing tests**

Create `apps/manual/src/lib/prescription.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { resolvePrescription } from "./prescription";
import type { ExercisePrescription } from "../data/training-types";
import type { AssessmentRecord } from "../data/assessment-types";

function recordWith(
    assessmentId: string,
    exercise: string,
    value: string,
): AssessmentRecord {
    return {
        id: `${assessmentId}-record`,
        assessmentId,
        date: "2026-10-13T00:00:00.000Z",
        results: [
            { exercise, resultType: "repetitions", value },
        ],
    };
}

const scaledPushUp: ExercisePrescription = {
    exercise: "push-up",
    type: "fixed",
    sets: 1,
    target: 5,
    unit: "reps",
    basis: {
        source: "assessment",
        assessmentId: "phase-2-assessment",
        exercise: "push-up",
        percent: 40,
        min: 3,
    },
};

describe("resolvePrescription", () => {
    it("returns the authored target when there is no basis", () => {
        const plain: ExercisePrescription = {
            exercise: "air-squat",
            type: "fixed",
            sets: 1,
            target: 12,
            unit: "reps",
        };

        const result = resolvePrescription(plain, {
            loadLatest: () => {
                throw new Error("storage must not be consulted");
            },
        });

        expect(result).toEqual({ value: 12, source: "authored" });
    });

    it("scales from a recorded assessment result", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "14"),
        });

        // 14 * 40% = 5.6 -> 6
        expect(result.value).toBe(6);
        expect(result.source).toBe("scaled");
        expect(result.reference).toEqual({
            assessmentId: "phase-2-assessment",
            exercise: "push-up",
            value: 14,
        });
    });

    it("falls back to min when no record exists", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () => null,
        });

        expect(result).toEqual({ value: 3, source: "authored" });
    });

    it("falls back to min when the record lacks the exercise", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "inverted-row", "8"),
        });

        expect(result).toEqual({ value: 3, source: "authored" });
    });

    it("falls back to min when the stored value is unparseable", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "lots"),
        });

        expect(result).toEqual({ value: 3, source: "authored" });
    });

    it("clamps to min", () => {
        const result = resolvePrescription(scaledPushUp, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "2"),
        });

        // 2 * 40% = 0.8 -> clamped up to 3
        expect(result.value).toBe(3);
        expect(result.source).toBe("scaled");
    });

    it("clamps to max", () => {
        const capped: ExercisePrescription = {
            ...scaledPushUp,
            basis: { ...scaledPushUp.basis!, max: 10 },
        };

        const result = resolvePrescription(capped, {
            loadLatest: () =>
                recordWith("phase-2-assessment", "push-up", "100"),
        });

        expect(result.value).toBe(10);
    });

    it("rounds to the nearest multiple", () => {
        const plank: ExercisePrescription = {
            exercise: "plank",
            type: "fixed",
            sets: 1,
            target: 30,
            unit: "seconds",
            basis: {
                source: "assessment",
                assessmentId: "phase-2-assessment",
                exercise: "plank",
                percent: 35,
                min: 20,
                round: 5,
            },
        };

        const result = resolvePrescription(plank, {
            loadLatest: () => recordWith("phase-2-assessment", "plank", "75"),
        });

        // 75 * 35% = 26.25 -> nearest 5 -> 25
        expect(result.value).toBe(25);
    });

    it("prefers preferAssessmentId when that record exists", () => {
        const rebased: ExercisePrescription = {
            ...scaledPushUp,
            basis: {
                ...scaledPushUp.basis!,
                percent: 50,
                preferAssessmentId: "phase-3-checkpoint",
            },
        };

        const result = resolvePrescription(rebased, {
            loadLatest: (id) =>
                id === "phase-3-checkpoint"
                    ? recordWith("phase-3-checkpoint", "push-up", "18")
                    : recordWith("phase-2-assessment", "push-up", "14"),
        });

        // 18 * 50% = 9
        expect(result.value).toBe(9);
        expect(result.reference?.assessmentId).toBe("phase-3-checkpoint");
    });

    it("falls back to assessmentId when the preferred record is absent", () => {
        const rebased: ExercisePrescription = {
            ...scaledPushUp,
            basis: {
                ...scaledPushUp.basis!,
                percent: 50,
                preferAssessmentId: "phase-3-checkpoint",
            },
        };

        const result = resolvePrescription(rebased, {
            loadLatest: (id) =>
                id === "phase-2-assessment"
                    ? recordWith("phase-2-assessment", "push-up", "14")
                    : null,
        });

        // 14 * 50% = 7
        expect(result.value).toBe(7);
        expect(result.reference?.assessmentId).toBe("phase-2-assessment");
    });
});
```

- [ ] **Step 2: Run to confirm they fail**

```bash
pnpm test
```

Expected: FAIL — cannot resolve `./prescription`.

- [ ] **Step 3: Implement the resolver**

Create `apps/manual/src/lib/prescription.ts`:

```ts
import type {
    ExercisePrescription,
    PrescriptionBasis,
} from "../data/training-types";
import type { AssessmentRecord } from "../data/assessment-types";
import {
    getAssessmentResult,
    loadAssessmentHistoryFor,
    parseDuration,
} from "./assessment-records";

export interface ResolvedPrescription {
    /** Value to display. */
    value: number;

    /** "scaled" only when an assessment result was actually applied. */
    source: "authored" | "scaled";

    /** Present only when `source` is "scaled". */
    reference?: {
        assessmentId: string;
        exercise: string;
        value: number;
    };
}

export interface PrescriptionContext {
    /**
     * Returns the most recent record for an assessment, or null.
     * Injectable so the resolver is testable without storage.
     */
    loadLatest?: (assessmentId: string) => AssessmentRecord | null;
}

function defaultLoadLatest(
    assessmentId: string,
): AssessmentRecord | null {
    return loadAssessmentHistoryFor(assessmentId)[0] ?? null;
}

function referenceValue(
    basis: PrescriptionBasis,
    loadLatest: (assessmentId: string) => AssessmentRecord | null,
): { assessmentId: string; value: number } | null {
    const candidates = basis.preferAssessmentId
        ? [basis.preferAssessmentId, basis.assessmentId]
        : [basis.assessmentId];

    for (const assessmentId of candidates) {
        const record = loadLatest(assessmentId);

        if (!record) {
            continue;
        }

        const result = getAssessmentResult(record, basis.exercise);

        if (!result) {
            continue;
        }

        const value =
            result.resultType === "timed"
                ? parseDuration(result.value)
                : Number.parseInt(result.value, 10);

        if (!Number.isFinite(value) || value <= 0) {
            continue;
        }

        return { assessmentId, value };
    }

    return null;
}

export function resolvePrescription(
    prescription: ExercisePrescription,
    context: PrescriptionContext = {},
): ResolvedPrescription {
    const { basis } = prescription;

    if (!basis) {
        return {
            value: prescription.target ?? 0,
            source: "authored",
        };
    }

    const loadLatest = context.loadLatest ?? defaultLoadLatest;
    const reference = referenceValue(basis, loadLatest);

    if (!reference) {
        return { value: basis.min, source: "authored" };
    }

    const step = basis.round ?? 1;
    const raw = (reference.value * basis.percent) / 100;
    const rounded = Math.round(raw / step) * step;

    const clamped = Math.min(
        basis.max ?? Number.POSITIVE_INFINITY,
        Math.max(basis.min, rounded),
    );

    return {
        value: clamped,
        source: "scaled",
        reference: {
            assessmentId: reference.assessmentId,
            exercise: basis.exercise,
            value: reference.value,
        },
    };
}
```

- [ ] **Step 4: Run the tests**

```bash
pnpm test
```

Expected: all pass. If `getAssessmentResult` returns `undefined` rather than `null`, the `if (!result)` guard still works — no change needed.

- [ ] **Step 5: Typecheck**

```bash
pnpm check
```

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add apps/manual/src/lib/prescription.ts apps/manual/src/lib/prescription.test.ts
git commit -m "Add assessment-derived prescription resolver"
```

---

### Task 5: Render resolved prescriptions

Prescriptions **without** a `basis` must render byte-identically to today. Only prescriptions carrying a `basis` take the new path.

**Files:**
- Modify: `apps/manual/src/components/WorkoutBlock.astro`
- Modify: `apps/manual/src/components/WorkoutChecklist.astro`

**Interfaces:**
- Consumes: `resolvePrescription` from `lib/prescription`.
- Produces: `WorkoutChecklist` props `targetText?: string` and `basis?: PrescriptionBasis`.

- [ ] **Step 1: Add the new props to WorkoutChecklist**

In `apps/manual/src/components/WorkoutChecklist.astro`, extend `Props`:

```ts
import type { PrescriptionBasis } from "../data/training-types";

interface Props {
    label: string;
    detail?: string;
    targetText?: string;
    basis?: PrescriptionBasis;
    prescriptionType?: "fixed" | "maximum" | "timed" | "optional";
    index?: number;
    slug?: string;
    workoutSlug?: string;
}
```

and destructure `targetText` and `basis` alongside the existing props.

- [ ] **Step 2: Render the scalable target in its own element**

Inside the existing detail `<div class="mt-1 text-sm text-(--iron-muted)">`, change the condition to `(typeLabel || detail || targetText)` and render `targetText` before `{detail}`:

```astro
{
    targetText && (
        <>
            <span
                data-prescription-target
                data-basis={basis ? JSON.stringify(basis) : undefined}
                data-authored={targetText}
            >
                {targetText}
            </span>
            <span class="text-xs italic opacity-0" data-prescription-note />
            {detail && <span> · </span>}
        </>
    )
}
{detail}
```

The note starts at `opacity-0` with no text so there is no layout shift when the client fills it in.

- [ ] **Step 3: Add the client resolution script**

Append a second `<script>` block to `WorkoutChecklist.astro`:

```astro
<script>
    import { resolvePrescription } from "../lib/prescription";
    import type { PrescriptionBasis } from "../data/training-types";

    document
        .querySelectorAll<HTMLElement>("[data-prescription-target]")
        .forEach((element) => {
            const raw = element.dataset.basis;
            const authored = element.dataset.authored;

            if (!raw || !authored) {
                return;
            }

            let basis: PrescriptionBasis;

            try {
                basis = JSON.parse(raw) as PrescriptionBasis;
            } catch {
                return;
            }

            const resolved = resolvePrescription({
                exercise: basis.exercise,
                type: "fixed",
                basis,
            });

            if (resolved.source !== "scaled" || !resolved.reference) {
                return;
            }

            // authored looks like "3 × 6 reps"; replace only the number.
            element.textContent = authored.replace(
                /(\d+)(?!.*\d)/,
                String(resolved.value),
            );

            const note = element.parentElement?.querySelector<HTMLElement>(
                "[data-prescription-note]",
            );

            if (note) {
                note.textContent = ` · scaled from your ${resolved.reference.exercise} result (${resolved.reference.value})`;
                note.classList.remove("opacity-0");
            }
        });
</script>
```

- [ ] **Step 4: Pass the new props from WorkoutBlock**

In `apps/manual/src/components/WorkoutBlock.astro`, inside the `block.exercises.map` callback, **keep the existing `target` computation exactly as it is**, then add below it:

```ts
const scalable =
    prescription.basis !== undefined &&
    prescription.type !== "maximum" &&
    prescription.type !== "timed" &&
    prescription.target !== undefined;

const targetText = scalable ? target : undefined;

const note = [scalable ? undefined : target, rest, prescription.note]
    .filter(Boolean)
    .join(" · ");
```

and pass to `WorkoutChecklist`:

```astro
<WorkoutChecklist
    label={exerciseName}
    detail={note}
    targetText={targetText}
    basis={scalable ? prescription.basis : undefined}
    prescriptionType={prescription.type}
    index={exerciseIndex + 1}
    slug={exercise?.slug}
    workoutSlug={workoutSlug}
/>
```

When `basis` is undefined, `scalable` is false, `targetText` is undefined, and `note` is the exact string produced today — the Phase 1 and Phase 2 output is unchanged.

- [ ] **Step 5: Verify Phase 1 and Phase 2 output is unchanged**

```bash
pnpm build
```

Then confirm a Phase 1 and a Phase 2 page still contain their prescription text:

```bash
grep -o "1 × 12 reps" apps/manual/dist/training/phase-2-week-1-day-1/index.html | head -1
grep -c "workout-checklist" apps/manual/dist/training/week-1-day-1/index.html
```

Expected: the Phase 2 target string is present, and the Phase 1 page has its usual checklist count. If the route paths differ, list `apps/manual/dist/training/` to find the real ones.

- [ ] **Step 6: Typecheck**

```bash
pnpm check
```

Expected: PASS.

- [ ] **Step 7: Commit**

```bash
git add apps/manual/src/components/WorkoutBlock.astro apps/manual/src/components/WorkoutChecklist.astro
git commit -m "Render assessment-scaled prescription targets"
```

---

### Task 6: Add the Phase 3 encyclopedia entries

Missions reference these slugs, so the entries must exist before any mission is authored. `Exercise.illustration` is **optional** — omit it. The trainee supplies PNGs later.

**Files:**
- Modify: `apps/manual/src/data/exercises.ts`

**Interfaces:**
- Produces: exercise slugs `hip-hinge`, `split-squat`, `calf-raise`, `scapular-pull`, `wall-sit`, `squat-thrust`, `back-extension`, `hollow-hold`.

- [ ] **Step 1: Read an existing entry as the template**

```bash
sed -n '735,812p' apps/manual/src/data/exercises.ts
```

This is the `incline-push-up` entry. Match its field order, tone, and indentation exactly. Note the `number` field format and continue the sequence from the current last entry (`inverted-row`).

- [ ] **Step 2: Add the six essential entries**

Append to the exercises array, before the closing `];`, one entry per row below. Each needs all required `Exercise` fields: `number`, `slug`, `name`, `subtitle`, `difficulty`, `equipment`, `primary`, `secondary`, `mission`, `setup`, `execution`, `commonMistakes`, `coachTips`, `regressions`, `progressions`. Omit `illustration`.

| slug | name | equipment | primary | `progressions` must include |
|------|------|-----------|---------|------------------------------|
| `hip-hinge` | Hip Hinge | None | Hamstrings, glutes | "Kettlebell deadlift", "Kettlebell swing" |
| `split-squat` | Split Squat | None | Quadriceps, glutes | "Goblet split squat" |
| `calf-raise` | Calf Raise | None | Calves | "Single-leg calf raise", "Loaded single-leg calf raise" |
| `scapular-pull` | Scapular Pull | Stable load-bearing support | Scapular retractors, mid-back | "Dead hang on a pull-up bar" |
| `wall-sit` | Wall Sit | Flat wall | Quadriceps | "Single-leg wall sit" |
| `squat-thrust` | Squat Thrust | None | Full body | "Add a push-up at the bottom" |

For `scapular-pull`, the `mission` and `coachTips` must carry the same safety language used by `inverted-row` about using only a stable load-bearing support and not improvising with unstable furniture.

- [ ] **Step 3: Add the two optional entries**

Same structure, `back-extension` (Prone Back Extension, posterior chain) and `hollow-hold` (Hollow Hold, anterior trunk). If the trainee has said to cut these, skip this step and remove them from any mission that references them.

- [ ] **Step 4: Add loaded progressions to existing entries**

Append to the `progressions` array of these existing entries without altering any other field:

- `air-squat`: `"Goblet squat"`
- `walking-lunge`: `"Suitcase carry"`, `"Farmer's carry"`

- [ ] **Step 5: Typecheck and build**

```bash
pnpm check && pnpm build
```

Expected: PASS, and 6–8 new routes under `apps/manual/dist/exercise/`.

```bash
ls apps/manual/dist/exercise/
```

- [ ] **Step 6: Commit**

```bash
git add apps/manual/src/data/exercises.ts
git commit -m "Add Phase 3 exercise encyclopedia entries"
```

---

### Task 7: Add the Phase 3 assessment definitions

**Files:**
- Modify: `apps/manual/src/data/assessments.ts`
- Create: `apps/manual/src/data/assessments.test.ts`

**Interfaces:**
- Produces: `phase3Checkpoint`, `phase3AssessmentStrength`, `phase3AssessmentCapacity`, each typed `Assessment`, with ids `phase-3-checkpoint`, `phase-3-assessment-strength`, `phase-3-assessment-capacity`.

- [ ] **Step 1: Write the failing test**

Create `apps/manual/src/data/assessments.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
    phase1Assessment,
    phase2Assessment,
    phase3Checkpoint,
    phase3AssessmentStrength,
    phase3AssessmentCapacity,
} from "./assessments";

describe("phase 1 and 2 assessments are preserved", () => {
    it("phase 1 keeps exactly its three exercises", () => {
        expect(phase1Assessment.exercises.map((e) => e.exercise)).toEqual([
            "push-up",
            "air-squat",
            "plank",
        ]);
    });

    it("phase 2 keeps exactly its five exercises", () => {
        expect(phase2Assessment.exercises.map((e) => e.exercise)).toEqual([
            "push-up",
            "inverted-row",
            "air-squat",
            "plank",
            "phase-2-work-capacity",
        ]);
    });
});

describe("phase 3 assessments", () => {
    it("the checkpoint measures three re-calibration items", () => {
        expect(phase3Checkpoint.id).toBe("phase-3-checkpoint");
        expect(phase3Checkpoint.exercises.map((e) => e.exercise)).toEqual([
            "push-up",
            "air-squat",
            "plank",
        ]);
    });

    it("the strength assessment carries over all four phase 2 items", () => {
        expect(phase3AssessmentStrength.id).toBe(
            "phase-3-assessment-strength",
        );
        expect(
            phase3AssessmentStrength.exercises.map((e) => e.exercise),
        ).toEqual(["push-up", "inverted-row", "air-squat", "plank"]);
    });

    it("the capacity assessment uses a 12 minute circuit", () => {
        expect(phase3AssessmentCapacity.id).toBe(
            "phase-3-assessment-capacity",
        );

        const circuit = phase3AssessmentCapacity.exercises[0];

        expect(circuit.exercise).toBe("phase-3-work-capacity");
        expect(circuit.resultType).toBe("work-capacity");
        expect(circuit.durationSeconds).toBe(720);

        expect(
            phase3AssessmentCapacity.exercises.map((e) => e.exercise),
        ).toContain("wall-sit");
    });
});
```

- [ ] **Step 2: Run to confirm failure**

```bash
pnpm test
```

Expected: FAIL — the Phase 3 exports do not exist.

- [ ] **Step 3: Add the three definitions**

Append to `apps/manual/src/data/assessments.ts`, matching the existing 4-space indentation:

```ts
export const phase3Checkpoint: Assessment = {
    id: "phase-3-checkpoint",
    name: "Phase 3 Checkpoint",
    exercises: [
        { exercise: "push-up", resultType: "repetitions" },
        {
            exercise: "air-squat",
            resultType: "repetitions",
            durationSeconds: 120,
        },
        { exercise: "plank", resultType: "timed" },
    ],
};

export const phase3AssessmentStrength: Assessment = {
    id: "phase-3-assessment-strength",
    name: "Phase 3 Assessment — Strength",
    exercises: [
        { exercise: "push-up", resultType: "repetitions" },
        { exercise: "inverted-row", resultType: "repetitions" },
        {
            exercise: "air-squat",
            resultType: "repetitions",
            durationSeconds: 120,
        },
        { exercise: "plank", resultType: "timed" },
    ],
};

export const phase3AssessmentCapacity: Assessment = {
    id: "phase-3-assessment-capacity",
    name: "Phase 3 Assessment — Capacity",
    exercises: [
        {
            exercise: "phase-3-work-capacity",
            resultType: "work-capacity",
            durationSeconds: 720,
        },
        { exercise: "wall-sit", resultType: "timed" },
    ],
};
```

Do not modify `phase1Assessment` or `phase2Assessment`.

- [ ] **Step 4: Run tests and typecheck**

```bash
pnpm test && pnpm check
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add apps/manual/src/data/assessments.ts apps/manual/src/data/assessments.test.ts
git commit -m "Add Phase 3 assessment definitions"
```

---

### Task 8: Create Phase 3 week 1 and wire the phase into the app

This task makes Phase 3 exist: five missions plus every registration point. Weeks 2–6 then only add missions.

**Files:**
- Create: `apps/manual/src/data/phase-3.ts`
- Modify: `apps/manual/src/data/workout-catalog.ts`
- Modify: `apps/manual/src/data/progression.ts`
- Modify: `apps/manual/src/lib/progression.ts`
- Create: `apps/manual/src/data/progression.test.ts`

**Interfaces:**
- Produces: `phase3Workouts: Workout[]`, `getPhase3Workout(slug: string): Workout | undefined`, `phase3: ProgramPhase`, `getAssessmentsForPhase(phaseId: string): PhaseAssessment[]`.

- [ ] **Step 1: Author the week 1 missions**

Create `apps/manual/src/data/phase-3.ts` with five `Workout` objects, `week: 1`, slugs `phase-3-week-1-day-1` … `phase-3-week-1-day-5`, following the **Week Mission Template** section above. Titles use numeral **I**.

Week 1 values, from spec §6.1, §6.2, §6.3:

- Rounds 3, `restBetweenRounds: 60`; day 5 circuit `duration: 6`.
- `basis.percent`: push-up 40, inverted-row 40, air-squat 25, plank 35. **No `preferAssessmentId`** in weeks 1–3.
- Authored: `hip-hinge` 8, `split-squat` 5 per leg, `calf-raise` 12, `wall-sit` 20 s, `scapular-pull` 6, `squat-thrust` 6.

End the file with:

```ts
export function getPhase3Workout(
    slug: string
): Workout | undefined {
    return phase3Workouts.find(
        (workout) => workout.slug === slug
    );
}
```

- [ ] **Step 2: Write the failing wiring test**

Create `apps/manual/src/data/progression.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
    getAssessmentForPhase,
    getAssessmentsForPhase,
    getMission,
    getMissionsForPhase,
    getNextPhase,
    getPhase,
    getWeek,
} from "./progression";

describe("phase 1 and 2 progression is preserved", () => {
    it("still resolves phase 1 and its 20 missions", () => {
        expect(getPhase("phase-1")?.name).toBe("Foundations");
        expect(getMissionsForPhase("phase-1")).toHaveLength(20);
    });

    it("still resolves phase 2 and its 20 missions", () => {
        expect(getPhase("phase-2")?.name).toBe("Development");
        expect(getMissionsForPhase("phase-2")).toHaveLength(20);
    });

    it("keeps a single assessment for phases 1 and 2", () => {
        expect(getAssessmentsForPhase("phase-1")).toHaveLength(1);
        expect(getAssessmentsForPhase("phase-2")).toHaveLength(1);
        expect(getAssessmentForPhase("phase-1")?.assessmentId).toBe(
            "phase-1-assessment",
        );
    });
});

describe("phase 3 is registered", () => {
    it("resolves the phase", () => {
        expect(getPhase("phase-3")?.name).toBe("Operational Readiness");
        expect(getPhase("phase-3")?.weeks).toEqual([1, 2, 3, 4, 5, 6]);
    });

    it("links phase 2 to phase 3", () => {
        expect(getNextPhase("phase-2")?.id).toBe("phase-3");
    });

    it("resolves week 1 missions", () => {
        expect(getWeek("phase-3", 1)?.missionSlugs).toEqual([
            "phase-3-week-1-day-1",
            "phase-3-week-1-day-2",
            "phase-3-week-1-day-3",
            "phase-3-week-1-day-4",
            "phase-3-week-1-day-5",
        ]);
    });

    it("resolves an individual mission", () => {
        expect(getMission("phase-3-week-1-day-1")?.phaseId).toBe("phase-3");
    });

    it("requires both phase 3 assessments, not the checkpoint", () => {
        const ids = getAssessmentsForPhase("phase-3").map(
            (a) => a.assessmentId,
        );

        expect(ids).toEqual([
            "phase-3-assessment-strength",
            "phase-3-assessment-capacity",
        ]);
        expect(ids).not.toContain("phase-3-checkpoint");
    });
});
```

- [ ] **Step 3: Run to confirm failure**

```bash
pnpm test
```

Expected: FAIL on every Phase 3 case.

- [ ] **Step 4: Wire the catalog**

In `apps/manual/src/data/workout-catalog.ts`, import `phase3Workouts` and add a third spread to `workoutCatalog`, matching the existing mapping exactly.

- [ ] **Step 5: Wire progression.ts**

In `apps/manual/src/data/progression.ts`:

Import `phase3Workouts` from `./phase-3` and the three Phase 3 assessments from `./assessments`.

Add `nextPhaseId: "phase-3"` to the existing `phase2` object. Add:

```ts
export const phase3: ProgramPhase = {
    id: "phase-3",
    name: "Operational Readiness",
    weeks: [1, 2, 3, 4, 5, 6],
    assessmentId: "phase-3-assessment-strength",
};

export const phase3Missions: ProgramMission[] =
    phase3Workouts.map((workout) => ({
        phaseId: "phase-3",
        week: workout.week,
        workoutSlug: workout.slug,
    }));
```

Extend `getPhase` with a `phase-3` branch. Extend `getWeek` with a `phase-3` branch that derives `missionSlugs` from `phase3Missions`, mirroring the existing `phase-2` branch exactly. Add `...phase3Missions` to the arrays in `getMission` and `getMissionsForPhase`.

Add the new plural accessor and keep the singular one working:

```ts
export function getAssessmentsForPhase(
    phaseId: string,
): PhaseAssessment[] {
    if (phaseId === phase1.id) {
        return [phase1Assessment];
    }

    if (phaseId === phase2.id) {
        return [
            {
                phaseId: phase2.id,
                assessmentId: phase2Assessment.id,
            },
        ];
    }

    if (phaseId === phase3.id) {
        return [
            {
                phaseId: phase3.id,
                assessmentId: phase3AssessmentStrength.id,
            },
            {
                phaseId: phase3.id,
                assessmentId: phase3AssessmentCapacity.id,
            },
        ];
    }

    return [];
}

export function getAssessmentForPhase(
    phaseId: string,
): PhaseAssessment | null {
    return getAssessmentsForPhase(phaseId)[0] ?? null;
}
```

Replacing the body of `getAssessmentForPhase` this way preserves its behavior for Phases 1 and 2 — the test in Step 2 pins that.

- [ ] **Step 6: Require every phase assessment for completion**

In `apps/manual/src/lib/progression.ts`, change `isPhaseAssessmentComplete` to use the plural accessor:

```ts
export function isPhaseAssessmentComplete(
    phaseId: string,
): boolean {
    const assessments = getAssessmentsForPhase(phaseId);

    if (assessments.length === 0) {
        return false;
    }

    return assessments.every(
        (assessment) =>
            loadAssessmentHistoryFor(assessment.assessmentId).length > 0,
    );
}
```

Update the import on line 1 to pull `getAssessmentsForPhase` instead of `getAssessmentForPhase`. For Phases 1 and 2 this is behaviorally identical to the current code.

- [ ] **Step 7: Run tests, typecheck, and build**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: all pass. Five new routes:

```bash
ls apps/manual/dist/training/ | grep phase-3
```

- [ ] **Step 8: Commit**

```bash
git add apps/manual/src/data/phase-3.ts apps/manual/src/data/workout-catalog.ts apps/manual/src/data/progression.ts apps/manual/src/lib/progression.ts apps/manual/src/data/progression.test.ts
git commit -m "Add Phase 3 week 1 and register the phase"
```

---

### Task 9: Phase 3 week 2 — Accumulate

**Files:**
- Modify: `apps/manual/src/data/phase-3.ts`

- [ ] **Step 1: Author the five week 2 missions**

Five missions per the **Week Mission Template**, `week: 2`, slugs `phase-3-week-2-day-1` … `-day-5`, titles using numeral **II**.

Week 2 values, from spec §6.1, §6.2, §6.3:

- Rounds 3, `restBetweenRounds: 60`; day 5 circuit `duration: 7`.
- `basis.percent`: push-up 44, inverted-row 44, air-squat 28, plank 40. Floors and `round` unchanged from week 1.
- Authored: `hip-hinge` 10, `split-squat` 6 per leg, `calf-raise` 15, `wall-sit` 25 s, `scapular-pull` 8, `squat-thrust` 8.

- [ ] **Step 2: Verify**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: pass; `ls apps/manual/dist/training/ | grep -c phase-3` returns 10.

- [ ] **Step 3: Commit**

```bash
git add apps/manual/src/data/phase-3.ts
git commit -m "Add Phase 3 week 2 missions"
```

---

### Task 10: Phase 3 week 3 — Checkpoint

Week 3 dips slightly below week 2 so the checkpoint is measured on fresh legs. **Day 5 is the checkpoint, not a work-capacity session.**

**Files:**
- Modify: `apps/manual/src/data/phase-3.ts`

- [ ] **Step 1: Author days 1–4**

Days 1–4 per the **Week Mission Template**, `week: 3`, numeral **III**.

Week 3 values: rounds 3, `restBetweenRounds: 60`. `basis.percent`: push-up 42, inverted-row 42, air-squat 26, plank 38. Authored: `hip-hinge` 10, `split-squat` 6, `calf-raise` 15, `wall-sit` 25 s, `scapular-pull` 8.

- [ ] **Step 2: Author day 5 as the checkpoint**

`slug: "phase-3-week-3-day-5"`, `title: "Phase 3 Checkpoint"`, `type: "assessment"`, `duration: 30`.

Model the blocks on the Phase 2 assessment day at `phase-2.ts:1712-1855`. Three blocks matching `phase3Checkpoint` from Task 7, in order:

1. "Push-Up Checkpoint" — `push-up`, `type: "maximum"`, `instruction: "Maximum clean repetitions"`, `rest: 120`.
2. "Air Squat Checkpoint" — `air-squat`, `type: "maximum"`, `duration: 2`, `instruction: "Maximum clean repetitions in 2 minutes"`, `rest: 120`.
3. "Plank Checkpoint" — `plank`, `type: "maximum"`, `instruction: "Maximum clean hold"`, `rest: 120`.

No prescription on this day carries a `basis` — it is a measurement session.

`coachTips` must state that this is a re-calibration measurement, that recording it rebases weeks 4–6, and that **skipping it is allowed** and simply leaves prescriptions based on the Phase 2 assessment.

- [ ] **Step 3: Verify**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: pass; 15 Phase 3 routes.

- [ ] **Step 4: Commit**

```bash
git add apps/manual/src/data/phase-3.ts
git commit -m "Add Phase 3 week 3 missions and checkpoint"
```

---

### Task 11: Phase 3 week 4 — Build

The first week that rebases off the checkpoint. Every `basis` from here on carries `preferAssessmentId`.

**Files:**
- Modify: `apps/manual/src/data/phase-3.ts`

- [ ] **Step 1: Author the five week 4 missions**

Five missions per the **Week Mission Template**, `week: 4`, numeral **IV**. Day 5 is "Work Capacity III" (the third work-capacity session; week 3 day 5 was the checkpoint).

Week 4 values: rounds **4**, `restBetweenRounds: 50`, day 5 circuit `duration: 9`.

`basis.percent`: push-up 50, inverted-row 50, air-squat 32, plank 45.

**Every `basis` in weeks 4, 5, and 6 adds `preferAssessmentId: "phase-3-checkpoint"`**, keeping `assessmentId: "phase-2-assessment"` as the fallback:

```ts
basis: {
    source: "assessment",
    assessmentId: "phase-2-assessment",
    preferAssessmentId: "phase-3-checkpoint",
    exercise: "push-up",
    percent: 50,
    min: 3,
},
```

Note the checkpoint does not measure `inverted-row`. Its `basis` still carries `preferAssessmentId`; the resolver falls through to `phase-2-assessment` automatically because no `inverted-row` result exists in the checkpoint record. This is the intended behavior and is covered by the Task 4 test "falls back to assessmentId when the preferred record is absent."

Authored: `hip-hinge` 12, `split-squat` 8 per leg, `calf-raise` 18, `wall-sit` 35 s, `scapular-pull` 10, `squat-thrust` 10.

- [ ] **Step 2: Verify**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: pass; 20 Phase 3 routes.

- [ ] **Step 3: Commit**

```bash
git add apps/manual/src/data/phase-3.ts
git commit -m "Add Phase 3 week 4 missions"
```

---

### Task 12: Phase 3 week 5 — Density

**Files:**
- Modify: `apps/manual/src/data/phase-3.ts`

- [ ] **Step 1: Author the five week 5 missions**

Five missions per the **Week Mission Template**, `week: 5`, numeral **V**. Day 5 is "Work Capacity IV".

Week 5 values: rounds 4, `restBetweenRounds: **40**`, day 5 circuit `duration: 10`.

`basis.percent`: push-up 55, inverted-row 55, air-squat 36, plank 50. All carry `preferAssessmentId: "phase-3-checkpoint"`.

Authored: `hip-hinge` 14, `split-squat` 10 per leg, `calf-raise` 22, `wall-sit` 45 s, `scapular-pull` 12, `squat-thrust` 12.

- [ ] **Step 2: Add the loaded-progression coaching note**

Week 5 is where load becomes the better lever than reps. Each week 5 training day's `coachTips` must include a line pointing the trainee to the loaded variants documented on the exercise pages — for example: *"Repetitions are high enough now that added load progresses better than added volume. See the loaded variants on each exercise page."*

- [ ] **Step 3: Verify**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: pass; 25 Phase 3 routes.

- [ ] **Step 4: Commit**

```bash
git add apps/manual/src/data/phase-3.ts
git commit -m "Add Phase 3 week 5 missions"
```

---

### Task 13: Phase 3 week 6 — Taper and the two assessments

**Files:**
- Modify: `apps/manual/src/data/phase-3.ts`

- [ ] **Step 1: Author days 1–3 as the taper**

`week: 6`, numeral **VI**. Day 1 "Strength-Endurance VI", day 2 "Lower Body + Durability VI", day 3 "Recovery & Mobility VI" (`type: "recovery"`).

Week 6 values: rounds **2**, `restBetweenRounds: 60`.

`basis.percent`: push-up 30, inverted-row 30, air-squat 20, plank 28, all with `preferAssessmentId: "phase-3-checkpoint"`.

Authored: `hip-hinge` 8, `split-squat` 5 per leg, `calf-raise` 12, `wall-sit` 20 s, `scapular-pull` 6.

`coachTips` must state these sessions are deliberately reduced so the two assessments are not run on accumulated fatigue.

- [ ] **Step 2: Author day 4 — the strength assessment**

`slug: "phase-3-week-6-day-4"`, `title: "Phase 3 Assessment — Strength"`, `type: "assessment"`, `duration: 30`. No `basis` anywhere.

Four blocks matching `phase3AssessmentStrength`, modeled on `phase-2.ts:1732-1790`:

1. "Push-Up Assessment" — `push-up`, `maximum`, `instruction: "Maximum clean repetitions"`, `rest: 120`.
2. "Inverted Row Assessment" — `inverted-row`, `maximum`, `rest: 120`, carrying the same support-safety note used in the Phase 2 assessment.
3. "Air Squat Assessment" — `air-squat`, `maximum`, `duration: 2`, `instruction: "Maximum clean repetitions in 2 minutes"`, `rest: 120`.
4. "Plank Assessment" — `plank`, `maximum`, `instruction: "Maximum clean hold"`, `rest: 120`.

- [ ] **Step 3: Author day 5 — the capacity assessment**

`slug: "phase-3-week-6-day-5"`, `title: "Phase 3 Assessment — Capacity"`, `type: "assessment"`, `duration: 30`. No `basis` anywhere.

Two blocks matching `phase3AssessmentCapacity`:

1. "Work-Capacity Assessment" — `duration: 12`, a continuous circuit of `push-up` 5, `air-squat` 10, `squat-thrust` 5, `mountain-climber` 10, all `type: "fixed"`, `rest: 0`. The block `note` must state the 12-minute format and instruct pacing for sustainable quality rather than sprinting, matching the Phase 2 circuit's tone.
2. "Wall Sit Assessment" — `wall-sit`, `maximum`, `instruction: "Maximum clean hold"`, `rest: 120`.

`coachTips` must note this is the second of two measurement days and that results feed the next phase's prescriptions.

- [ ] **Step 4: Verify the full phase**

```bash
pnpm test && pnpm check && pnpm build
ls apps/manual/dist/training/ | grep -c phase-3
```

Expected: tests and build pass; **30** Phase 3 routes.

- [ ] **Step 5: Commit**

```bash
git add apps/manual/src/data/phase-3.ts
git commit -m "Add Phase 3 week 6 missions and assessments"
```

---

### Task 13A: Show Phase 3 assessments on the progress page

Phase 3 results are recorded correctly but never displayed — `progress.astro` has hardcoded
Phase 1 and Phase 2 panels only. Run this after Task 13, so all three Phase 3 assessment
definitions exist.

**Files:**
- Modify: `apps/manual/src/pages/training/progress.astro`

**Interfaces:**
- Consumes: `phase3Checkpoint`, `phase3AssessmentStrength`, `phase3AssessmentCapacity` from
  `data/assessments`; `loadAssessmentHistoryFor` and `getAssessmentResult` from
  `lib/assessment-records`.

- [ ] **Step 1: Read the existing panels**

```bash
sed -n '155,215p' apps/manual/src/pages/training/progress.astro
sed -n '720,800p' apps/manual/src/pages/training/progress.astro
```

The Phase 1 panel is an `<article>` with `#phase-1-assessment-date` and
`#phase-1-assessment-results`, filled by `appendResultCard`. The Phase 2 panel uses a
current/previous/change table. Match the existing markup conventions exactly — bordered
`article`, `iron-label`, `bg-khaki-100` header, uppercase heading.

- [ ] **Step 2: Add three Phase 3 panels**

After the Phase 2 `<article>`, add three more in this order, each following the **Phase 1
panel's simpler `appendResultCard` shape**:

| Heading | `iron-label` | Date id | Results id | Empty text |
|---------|--------------|---------|------------|------------|
| Operational Readiness — Checkpoint | Phase 3 | `phase-3-checkpoint-date` | `phase-3-checkpoint-results` | No Phase 3 checkpoint has been recorded. |
| Operational Readiness — Strength | Phase 3 | `phase-3-strength-date` | `phase-3-strength-results` | No Phase 3 strength assessment has been recorded. |
| Operational Readiness — Capacity | Phase 3 | `phase-3-capacity-date` | `phase-3-capacity-results` | No Phase 3 capacity assessment has been recorded. |

- [ ] **Step 3: Extend the client script**

Import the three Phase 3 assessments alongside the existing
`import { phase1Assessment, phase2Assessment } from "../../data/assessments";`.

For each of the three, mirror the existing Phase 1 block exactly: load history, take `[0]`,
and if a container and a record both exist, `replaceChildren()` then `appendResultCard` once
per measure, and set the date element via `formatDate`.

Measures per panel, matching the assessment definitions from Task 7:

- Checkpoint: Push-Ups (`push-up`), Air Squats (`air-squat`), Plank (`plank`)
- Strength: Push-Ups (`push-up`), Inverted Rows (`inverted-row`), Air Squats (`air-squat`),
  Plank (`plank`)
- Capacity: Work Capacity (`phase-3-work-capacity`), Wall Sit (`wall-sit`)

**Do not touch the Phase 1 or Phase 2 blocks.** Do not add a composite score, a cross-phase
comparison, or any aggregate across phases.

- [ ] **Step 4: Verify**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: pass. Then confirm the page still renders the Phase 1 and Phase 2 panels and adds
three Phase 3 panels showing their empty-state text:

```bash
grep -c 'assessment-results' apps/manual/dist/training/progress/index.html
grep -o 'No Phase 3 [a-z ]*has been recorded' apps/manual/dist/training/progress/index.html
```

Expected: 5 result containers, and the three Phase 3 empty-state strings.

- [ ] **Step 5: Commit**

```bash
git add apps/manual/src/pages/training/progress.astro
git commit -m "Show Phase 3 assessment results on the progress page"
```

---

### Task 14: Record export and import

A safeguard for the Phase 2 assessment that every Phase 3 prescription depends on, and the migration path to the future MongoDB backend.

**Files:**
- Create: `apps/manual/src/lib/records-transfer.ts`
- Create: `apps/manual/src/lib/records-transfer.test.ts`
- Modify: `apps/manual/src/pages/training/history.astro`

**Interfaces:**
- Produces:
  - `interface RecordsExport { version: 1; exportedAt: string; entries: Record<string, string> }`
  - `function serializeRecords(entries: Record<string, string>): string`
  - `function parseRecordsExport(json: string): RecordsExport | null`
  - `function collectRecords(): Record<string, string>` — reads all `iron-foundation:` keys
  - `function restoreRecords(data: RecordsExport): number` — writes them back, returns the count

- [ ] **Step 1: Write the failing tests**

Create `apps/manual/src/lib/records-transfer.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import {
    parseRecordsExport,
    serializeRecords,
} from "./records-transfer";

describe("serializeRecords", () => {
    it("produces a versioned payload containing the entries", () => {
        const json = serializeRecords({
            "iron-foundation:assessment:abc": '{"id":"abc"}',
        });

        const parsed = JSON.parse(json);

        expect(parsed.version).toBe(1);
        expect(parsed.entries["iron-foundation:assessment:abc"]).toBe(
            '{"id":"abc"}',
        );
        expect(typeof parsed.exportedAt).toBe("string");
    });
});

describe("parseRecordsExport", () => {
    it("round-trips a serialized payload", () => {
        const entries = { "iron-foundation:training:week-1-day-1": "{}" };

        expect(parseRecordsExport(serializeRecords(entries))?.entries).toEqual(
            entries,
        );
    });

    it("returns null for malformed json", () => {
        expect(parseRecordsExport("{not json")).toBeNull();
    });

    it("returns null for an unknown version", () => {
        expect(
            parseRecordsExport(
                JSON.stringify({ version: 99, exportedAt: "", entries: {} }),
            ),
        ).toBeNull();
    });

    it("returns null when entries is not an object of strings", () => {
        expect(
            parseRecordsExport(
                JSON.stringify({
                    version: 1,
                    exportedAt: "",
                    entries: { key: 42 },
                }),
            ),
        ).toBeNull();
    });
});
```

- [ ] **Step 2: Run to confirm failure**

```bash
pnpm test
```

Expected: FAIL — module not found.

- [ ] **Step 3: Implement the module**

Create `apps/manual/src/lib/records-transfer.ts`:

```ts
const STORAGE_PREFIX = "iron-foundation:";

export interface RecordsExport {
    version: 1;
    exportedAt: string;
    entries: Record<string, string>;
}

export function serializeRecords(
    entries: Record<string, string>,
): string {
    const payload: RecordsExport = {
        version: 1,
        exportedAt: new Date().toISOString(),
        entries,
    };

    return JSON.stringify(payload, null, 2);
}

export function parseRecordsExport(
    json: string,
): RecordsExport | null {
    try {
        const parsed: unknown = JSON.parse(json);

        if (typeof parsed !== "object" || parsed === null) {
            return null;
        }

        const candidate = parsed as Record<string, unknown>;

        if (candidate.version !== 1) {
            return null;
        }

        const entries = candidate.entries;

        if (typeof entries !== "object" || entries === null) {
            return null;
        }

        for (const value of Object.values(entries)) {
            if (typeof value !== "string") {
                return null;
            }
        }

        return {
            version: 1,
            exportedAt:
                typeof candidate.exportedAt === "string"
                    ? candidate.exportedAt
                    : "",
            entries: entries as Record<string, string>,
        };
    } catch {
        return null;
    }
}

export function collectRecords(): Record<string, string> {
    if (typeof localStorage === "undefined") {
        return {};
    }

    const entries: Record<string, string> = {};

    for (let index = 0; index < localStorage.length; index += 1) {
        const key = localStorage.key(index);

        if (!key || !key.startsWith(STORAGE_PREFIX)) {
            continue;
        }

        const value = localStorage.getItem(key);

        if (value !== null) {
            entries[key] = value;
        }
    }

    return entries;
}

export function restoreRecords(data: RecordsExport): number {
    if (typeof localStorage === "undefined") {
        return 0;
    }

    let restored = 0;

    for (const [key, value] of Object.entries(data.entries)) {
        if (!key.startsWith(STORAGE_PREFIX)) {
            continue;
        }

        try {
            localStorage.setItem(key, value);
            restored += 1;
        } catch {
            // Storage may be unavailable, blocked, or full.
        }
    }

    return restored;
}
```

- [ ] **Step 4: Run the tests**

```bash
pnpm test
```

Expected: PASS.

- [ ] **Step 5: Add the UI to the history page**

In `apps/manual/src/pages/training/history.astro`, add a section at the end of the page content, matching the existing field-manual styling (bordered panel, `field-label`, uppercase heading — copy the conventions already used on that page):

- Heading: "Training Records"
- An Export button (`data-export-records`) that downloads a JSON file named `iron-foundation-records-<ISO date>.json`.
- A file input (`data-import-records`) that reads a file and restores it.
- A status line (`data-transfer-status`) reporting the count exported or restored, or an error for a malformed file.

Add a `<script>` block wiring the three elements to `collectRecords`, `serializeRecords`, `parseRecordsExport`, and `restoreRecords`. Download via a `Blob` and an object URL. **Import must ask for confirmation before overwriting**, since `restoreRecords` overwrites existing keys:

```ts
if (!window.confirm("Restoring will overwrite existing records with the same keys. Continue?")) {
    return;
}
```

- [ ] **Step 6: Verify**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: PASS.

- [ ] **Step 7: Manual verification in the browser**

```bash
pnpm dev
```

Visit `/training/history/`, click Export, confirm a JSON file downloads containing your existing records. Re-import it and confirm the status line reports the restored count.

- [ ] **Step 8: Commit**

```bash
git add apps/manual/src/lib/records-transfer.ts apps/manual/src/lib/records-transfer.test.ts apps/manual/src/pages/training/history.astro
git commit -m "Add training record export and import"
```

---

### Task 15: Full verification

**Files:** none modified.

- [ ] **Step 1: Run the full validation suite**

```bash
pnpm test && pnpm check && pnpm build
```

Expected: all pass. The Node experimental warning about `localStorage` during static generation is pre-existing.

- [ ] **Step 2: Verify route counts**

```bash
find apps/manual/dist -name index.html | wc -l
ls apps/manual/dist/training/ | grep -c phase-3
ls apps/manual/dist/exercise/ | wc -l
```

Expected: 30 Phase 3 training routes; exercise routes up from 11 to 17–19; total `index.html` count up from 57 to roughly 93–95.

- [ ] **Step 3: Verify no empty or broken output**

```bash
find apps/manual/dist -type f -empty
```

Expected: no output.

- [ ] **Step 4: Check for dead internal references**

```bash
grep -rho 'href="/exercise/[^"]*"' apps/manual/dist --include=index.html \
  | sort -u | sed 's|href="/exercise/||; s|/"||' \
  | while read -r slug; do
      [ -f "apps/manual/dist/exercise/$slug/index.html" ] || echo "MISSING: $slug"
    done
```

Expected: no `MISSING` lines. Any missing slug means a mission references an exercise that was never added in Task 6.

- [ ] **Step 5: Regression-check Phases 1 and 2 in the browser**

```bash
pnpm dev
```

Confirm, per spec §10:

- A Phase 1 workout page renders its prescriptions exactly as before, with no scaling note.
- A Phase 2 workout page renders its prescriptions exactly as before, with no scaling note.
- The existing Phase 1 assessment record still displays filtered to the Phase 1 definition — the historical record containing extra Phase 2 fields must not show those fields.
- Phase 1 graduation still works at `/training/complete/`.

- [ ] **Step 6: Verify the fallback path**

In a private browsing window with no saved records, open a Phase 3 week 1 workout. Every prescription must display its authored fallback value with **no** scaling note, and nothing may error in the console.

- [ ] **Step 7: Verify the scaled path**

Record a Phase 2 assessment (or import one via Task 14), then reload the same Phase 3 page. Prescriptions must now show computed values with the scaling note. Cross-check at least one against spec §6.1's worked example.

- [ ] **Step 8: Commit any fixes**

If steps 1–7 surfaced problems, fix them and commit. If everything passed, there is nothing to commit — report the verification results.

---

## Deferred, not in scope

- **Phase 2 and Phase 3 graduation summaries.** `graduation.ts:44` and `complete.astro:128` resolve Phase 1 only. Pre-existing; see spec §9.
- **Illustration optimization.** 11 PNGs at ~2 MB each, growing to 17–19. See spec §9.
- **Illustrations for the new exercises.** Supplied by the trainee; `Exercise.illustration` is optional, so entries render without them.
- **Tuning §6.1 percentages** against the trainee's real Phase 2 results, which do not exist yet. See spec §12.
- **Naming the source assessment in the scaling note.** The note reads "scaled from your
  recorded push-up result (14)" rather than naming the Phase 2 assessment. The resolver
  would have to import the assessment definitions to do that, which inverts the build order
  — it is built in Task 4, before the Phase 3 definitions exist in Task 7.
  `ResolvedPrescription.reference.assessmentId` carries the id regardless, so adding the
  name later touches only the display layer. See spec §5.4.
- **FastAPI + MongoDB backend.** Follows Phase 3. See spec §11.
