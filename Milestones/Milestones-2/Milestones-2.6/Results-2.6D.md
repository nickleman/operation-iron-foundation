# 2.6D Progression Logic Implementation - Results

## 2.6D — Progression Logic

Now we move from the design into the existing implementation.

Before changing anything, let's inspect the current progression model and its helper logic. We already know from 2.5F that `progression.ts` and `graduation.ts` contain intentional Phase-1-specific behavior, so I want to see the complete current implementation before deciding what needs to become phase-aware.

Run:

```bash
sed -n '1,220p' apps/manual/src/data/progression.ts
```

then:

```bash
sed -n '1,220p' apps/manual/src/lib/progression.ts
```

and:

```bash
sed -n '1,220p' apps/manual/src/lib/graduation.ts
```

Paste all three outputs. We'll then identify the **smallest targeted change**
needed for Phase 2 progression—without prematurely touching the Phase 1
graduation behavior that is already working.

This confirms exactly where the current Phase 1 limitation lives. More
importantly, we now have enough to make **2.6D phase-aware without changing the
readiness semantics we just defined**.

There are three current limitations:

1. `data/progression.ts` only defines `phase1`.
2. `lib/progression.ts` only recognizes `phase-1` assessment completion.
3. `getNextPhase()` cannot currently reach Phase 2 because `phase1.nextPhaseId`
   is absent.

The existing `getReadiness()` behavior also currently labels every completed
assessment `"needs-work"`. We should **not fix that as part of 2.6D** by
inventing a readiness threshold; 2.6B deliberately established that readiness is
evidence-based and non-composite.

### 2.6D implementation plan

I propose these targeted changes:

**`data/progression.ts`**

* Add the Phase 2 definition.
* Add its four weeks and 20 mission slugs.
* Add its Phase 2 assessment definition.
* Make `getPhase()`, `getWeek()`, `getAssessmentForPhase()`, and
`getNextPhase()` phase-aware.
* Set Phase 1's `nextPhaseId` to `"phase-2"`.
* Leave Phase 2 with no next phase yet.

**`lib/progression.ts`**

* Replace the Phase-1-only mission lookup with the phase-aware progression data.
* Make assessment completion use the assessment associated with the requested
phase.
* Keep `isPhaseComplete()` exactly aligned with 2.6A:

```text
all phase missions complete
AND
phase assessment exists
```

**`lib/graduation.ts`**

* We should **not generalize this blindly yet**. Its current `GraduationSummary`
is tied to the Phase 1 graduation UI and `phase1Assessment` from
`data/assessments`.
* Phase 2's transition UI belongs to 2.6C and was deliberately not implemented
there.
* Therefore, 2.6D should focus on the underlying progression model and
completion logic, not retrofit the Phase 1 graduation page.

### One thing I want to verify before editing

The mission slugs in `phase-2.ts` are important because `progression.ts`
currently hardcodes the Phase 1 sequence. We already verified the Phase 2
catalog, but I want to use the **actual data source** rather than manually
reconstructing those 20 slugs.

Run:

```bash
sed -n '1,90p' apps/manual/src/data/phase-2.ts
```

and:

```bash
sed -n '1,180p' apps/manual/src/data/progression-types.ts
```

Paste both. Then I'll give you the exact targeted edit for 2.6D.

Perfect. The types already support exactly what we need:
`ProgramPhase.nextPhaseId` exists, and `PhaseAssessment` is phase-neutral. We
also have the authoritative Phase 2 workout slugs in `phase-2.ts`, so I don't
want to manually duplicate 20 slugs into another file if we can avoid it.

Before making the edit, I need one remaining exact piece: the **Phase 2
assessment ID** from the assessment data. Run:

```bash
grep -n -A25 -B5 'phase2Assessment' apps/manual/src/data/assessments.ts
```

Paste that output.

Then we'll make the smallest 2.6D change, using the existing Phase 2 workout
data as the source for its mission list rather than creating another manually
maintained copy.

Good. We now have the exact Phase 2 assessment ID: `phase-2-assessment`.

For **2.6D**, the cleanest implementation is to make the progression data
phase-aware while keeping the existing Phase 1 definitions intact.

One important improvement from what I proposed earlier: **don't manually
duplicate the 20 Phase 2 slugs into `progression.ts`**. `phase-2.ts` is already
the authoritative workout data, so we can derive the Phase 2 mission list from
it.

### Change 1 — `data/progression.ts`

At the top, change the imports to include the Phase 2 workouts and assessment:

```ts
import { phase2Workouts } from "./phase-2";
import { phase2Assessment } from "./assessments";
```

Keep the existing `phase1Assessment` import if it is currently there
indirectly/elsewhere; specifically, the file currently gets its Phase 1
assessment through the local declaration, so we'll use both assessment
definitions explicitly.

Then change the Phase 1 definition:

```ts
export const phase1: ProgramPhase = {
    id: "phase-1",
    name: "Foundations",
    weeks: [1, 2, 3, 4],
    assessmentId: "phase-1-assessment",
    nextPhaseId: "phase-2",
};
```

Add immediately after it:

```ts
export const phase2: ProgramPhase = {
    id: "phase-2",
    name: "Development",
    weeks: [1, 2, 3, 4],
    assessmentId: "phase-2-assessment",
};
```

Then, after the existing `phase1Missions` definition, add:

```ts
export const phase2Missions: ProgramMission[] =
    phase2Workouts.map((workout) => ({
        phaseId: "phase-2",
        week: workout.week,
        workoutSlug: workout.slug,
    }));
```

For the lookup functions, replace the **Phase-1-only conditionals** with
phase-aware versions.

`getPhase()`:

```ts
export function getPhase(
    phaseId: string,
): ProgramPhase | null {
    if (phaseId === phase1.id) {
        return phase1;
    }

    if (phaseId === phase2.id) {
        return phase2;
    }

    return null;
}
```

`getWeek()`:

```ts
export function getWeek(
    phaseId: string,
    weekNumber: number,
): ProgramWeek | null {
    if (phaseId === phase1.id) {
        return (
            phase1Weeks.find(
                (week) => week.week === weekNumber,
            ) ?? null
        );
    }

    if (phaseId === phase2.id) {
        const missionSlugs = phase2Missions
            .filter((mission) => mission.week === weekNumber)
            .map((mission) => mission.workoutSlug);

        if (missionSlugs.length === 0) {
            return null;
        }

        return {
            phaseId,
            week: weekNumber,
            missionSlugs,
        };
    }

    return null;
}
```

`getMission()` should search both phases:

```ts
export function getMission(
    workoutSlug: string,
): ProgramMission | null {
    return (
        [...phase1Missions, ...phase2Missions].find(
            (mission) => mission.workoutSlug === workoutSlug,
        ) ?? null
    );
}
```

`getAssessmentForPhase()`:

```ts
export function getAssessmentForPhase(
    phaseId: string,
): PhaseAssessment | null {
    if (phaseId === phase1.id) {
        return phase1Assessment;
    }

    if (phaseId === phase2.id) {
        return {
            phaseId: phase2.id,
            assessmentId: phase2Assessment.id,
        };
    }

    return null;
}
```

`getNextPhase()` can remain exactly as it is once `phase1.nextPhaseId` and
`phase2` exist:

```ts
export function getNextPhase(
    phaseId: string,
): ProgramPhase | null {
    const phase = getPhase(phaseId);

    if (!phase?.nextPhaseId) {
        return null;
    }

    return getPhase(phase.nextPhaseId);
}
```

### Change 2 — `lib/progression.ts`

Replace the Phase-1-specific imports:

```ts
import { phase1Assessment } from "../data/assessments";
import { phase1Missions } from "../data/progression";
```

with:

```ts
import {
    getAssessmentForPhase,
    getMission,
} from "../data/progression";
```

Actually, because `arePhaseMissionsComplete()` needs all missions for a phase,
we should expose a phase mission lookup rather than reconstructing it there. Add
this function to `data/progression.ts`:

```ts
export function getMissionsForPhase(
    phaseId: string,
): ProgramMission[] {
    return [...phase1Missions, ...phase2Missions].filter(
        (mission) => mission.phaseId === phaseId,
    );
}
```

Then `lib/progression.ts` becomes much cleaner.

Replace the imports with:

```ts
import { getAssessmentForPhase, getMissionsForPhase } from "../data/progression";
import {
    loadAssessmentHistoryFor,
} from "./assessment-records";
import {
    loadTrainingRecord,
} from "./training-records";
```

Replace `arePhaseMissionsComplete()` with:

```ts
export function arePhaseMissionsComplete(
    phaseId: string,
): boolean {
    const missions = getMissionsForPhase(phaseId);

    if (missions.length === 0) {
        return false;
    }

    return missions.every((mission) => {
        const record = loadTrainingRecord(
            mission.workoutSlug,
        );

        return record?.completed === true;
    });
}
```

Replace `isPhaseAssessmentComplete()` with:

```ts
export function isPhaseAssessmentComplete(
    phaseId: string,
): boolean {
    const assessment = getAssessmentForPhase(phaseId);

    if (!assessment) {
        return false;
    }

    const history = loadAssessmentHistoryFor(
        assessment.assessmentId,
    );

    return history.length > 0;
}
```

Leave `isPhaseComplete()` unchanged:

```ts
export function isPhaseComplete(
    phaseId: string,
): boolean {
    return (
        arePhaseMissionsComplete(phaseId) &&
        isPhaseAssessmentComplete(phaseId)
    );
}
```

### One cleanup

`getMission` isn't actually needed by `lib/progression.ts`, so **don't import it
there**. The import should be exactly:

```ts
import {
    getAssessmentForPhase,
    getMissionsForPhase,
} from "../data/progression";
```

That gives us a genuinely phase-aware completion engine without changing the
readiness model or the Phase 1 graduation UI.

After making those changes, run:

```bash
pnpm check
```

Paste the result. If it's clean, we'll verify the actual progression behavior
before declaring **2.6D** complete.

Excellent. **2.6D is type-clean: 46 files, 0 errors, 0 warnings, 0 hints.**

Before we mark it complete, though, we need the behavioral verification
specified by 2.6D. A successful type check only proves the new phase-aware
functions compile; it doesn't prove they return the correct results.

Let's verify the progression data directly.

Run:

```bash
grep -n -A20 -B5 \
  'export const phase2\|export const phase2Missions\|getMissionsForPhase\|nextPhaseId' \
  apps/manual/src/data/progression.ts
```

Then:

```bash
grep -n -A45 -B5 \
  'arePhaseMissionsComplete\|isPhaseAssessmentComplete\|isPhaseComplete' \
  apps/manual/src/lib/progression.ts
```

Paste both outputs.

We're looking specifically for:

* Phase 1 → Phase 2 linkage.
* Phase 2 has exactly four weeks.
* Phase 2 missions are derived from the 20 Phase 2 workouts.
* Phase 2 assessment ID is `phase-2-assessment`.
* Completion requires **both** all phase missions and an assessment record.
* Unknown/unsupported phases still return incomplete rather than accidentally
completing.


That looks correct for **2.6D Progression Logic**.

Verified:

* Phase 1 declares `nextPhaseId: "phase-2"`.
* Phase 2 is defined with weeks 1–4 and `phase-2-assessment`.
* Phase 2's 20 missions are derived directly from `phase2Workouts`.
* `getPhase()` recognizes both phases.
* `getMissionsForPhase()` correctly filters the combined mission set.
* Mission completion requires **every mission** in the phase to have a completed
training record.
* Assessment completion is phase-aware and requires an assessment history
record.
* `isPhaseComplete()` requires **both** mission completion **and** assessment
completion.
* A phase with no missions or no recognized assessment safely evaluates
incomplete.

And the previous `pnpm check` was clean: **46 files, 0 errors, 0 warnings, 0
hints**.

**2.6D is complete.**

Next milestone, exactly one step forward: **2.6E — Cross-Phase Progression
Testing**.

For 2.6E, we'll verify the actual progression behavior rather than change the
model:

1. Phase 1 incomplete → not complete.
2. Phase 1 missions complete but assessment missing → not complete.
3. Phase 2 missions complete but assessment missing → not complete.
4. Phase 2 missions + assessment complete → complete.
5. Phase 1 → Phase 2 transition resolves correctly.
6. Unknown phase IDs remain safely incomplete.
7. Existing Phase 1 behavior has not regressed.

We can start with the relevant call sites and existing tests before touching
anything.

