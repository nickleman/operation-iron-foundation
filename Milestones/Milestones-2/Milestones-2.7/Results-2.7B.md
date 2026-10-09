# 2.7B — Phase 1 Regression Audit - Results

Absolutely. For **2.7B — Phase 1 Regression Audit**, we’ll verify that the Phase
2 work did not alter or break the established Phase 1 baseline.

I’ll audit these areas:

1. **Phase 1 workout data**

   * 20 workouts
   * 4 weeks × 5 primary sessions
   * recovery-day structure
   * Phase 1-specific prescriptions and progression

2. **Phase 1 assessment**

   * Push-Up repetitions
   * Air Squat repetitions
   * Plank timed hold
   * assessment record/storage behavior

3. **Phase 1 exercise catalog**

   * all 10 original exercises
   * slugs/routes
   * illustration references
   * no unintended Phase 2 substitutions

4. **Phase 1 navigation and routes**

   * workout pages
   * exercise pages
   * Phase 1 graduation endpoint
   * navigation/progression behavior

5. **Phase 1 dashboard/history/progress**

   * ordinary training records
   * Phase 1 history
   * Personal Bests
   * Phase 1 assessment results
   * Phase 1 completion behavior

6. **Cross-phase regression**

   * Phase 2 additions must not change Phase 1 semantics
   * combined catalog must still preserve Phase 1 ordering
   * Phase 1 → Phase 2 progression must remain intact

## First inspection

Since the Phase 1 baseline is the authoritative source, let's inspect the
current Phase 1 data and progression definitions together.

Run:

```bash
sed -n '1,240p' apps/manual/src/data/phase-1.ts
```

and:

```bash
sed -n '1,260p' apps/manual/src/data/progression.ts
```

Then we'll compare those against the Phase 1 baseline behavior rather than
making any changes prematurely.

Got it. I have the complete current `phase-1.ts`. 

### 2.7B — Phase 1 data audit so far

The Phase 1 workout data is structurally intact:

* **20 Phase 1 missions** — W1–W4, five days each.
* **All remain `phase: 1`**.
* **30-minute session duration** is preserved throughout.
* Wednesday remains the recovery day each week.
* Week 4 still contains the Phase 1 assessment on Day 4.
* Week 4 Day 5 remains the Phase 1 `Victory March`, rather than being converted
into a Phase 2 mission.  
* The Phase 1 assessment remains the original three measures:

  * Push-Up — maximum clean repetitions
  * Plank — maximum clean hold
  * Air Squat — fixed 20 controlled repetitions
* Nothing in the Phase 2 additions appears to have replaced or modified those
Phase 1 prescriptions. 

The final Phase 1 mission also still explicitly records Phase 1 highlights,
assessment results, and priorities for Phase 2. 

So **I don't see a Phase 1 content regression in `phase-1.ts`**.

## Next: progression behavior

To finish 2.7B, I need the current `progression.ts`, because the important
remaining regression check is whether the Phase 2 progression changes
accidentally altered **Phase 1 completion, assessment lookup, or Phase 1 → Phase
2 transition behavior**.

Please paste:

```bash
sed -n '1,300p' apps/manual/src/data/progression.ts
```

Then we'll audit that before touching anything.

The Phase 1 progression logic is intact, with **one regression in the
progression guidance wording**.

## 2.7B progression audit

**Phase 1 definition remains correct:**

```ts
id: "phase-1",
name: "Foundations",
weeks: [1, 2, 3, 4],
assessmentId: "phase-1-assessment",
nextPhaseId: "phase-2",
```

So Phase 1 still correctly points to Phase 2 as its next phase.

**Phase 1 mission definitions remain explicit and unchanged.** The four weeks
still reference the original 20 Phase 1 slugs, including `week-4-day-4` as the
assessment mission and `week-4-day-5` as the final training mission.

**Phase 1 assessment lookup remains correct:**

```ts
export const phase1Assessment: PhaseAssessment = {
    phaseId: "phase-1",
    assessmentId: "phase-1-assessment",
};
```

and:

```ts
if (phaseId === phase1.id) {
    return phase1Assessment;
}
```

**Phase completion remains phase-aware.** `getMissionsForPhase("phase-1")`
filters the combined mission list by `phaseId`, so adding Phase 2 missions does
not change which missions constitute Phase 1.

## One issue

The current `getProgressionGuidance()` says:

```ts
guidance:
    "Review assessment results and proceed to the next phase.",
```

That is stronger than the **2.6E approved progression model**. We deliberately
removed automatic readiness/progression judgment. The agreed wording was
factual:

> “Review the recorded assessment results and training-completion evidence when
> determining progression.”

The current wording effectively tells the user to proceed after merely having an
assessment record, without incorporating the required training-completion
evidence.

**I recommend correcting only that string.** This isn't a Phase 1 data
regression, but it is a regression in the cross-phase progression behavior that
2.7B is supposed to catch.

Change:

```diff
- "Review assessment results and proceed to the next phase.",
+ "Review the recorded assessment results and training-completion evidence when determining progression.",
```

Then run:

```bash
pnpm --filter manual check
```

If clean, we'll continue the Phase 1 regression audit with the
assessment/data-storage side.

Clean. **2.7B remains on track.** The progression guidance correction passes:

* 0 errors
* 0 warnings
* 0 hints
* 46 files

The Phase 1 regression audit has no remaining issue identified in `phase-1.ts`
or `progression.ts`.

**Next audit area:** Phase 1 assessment/data storage and results behavior.


Absolutely. For the next part of **2.7B**, let's audit the Phase 1 assessment
implementation and storage for regressions introduced by Phase 2.

Please run these so I can inspect the current source rather than infer from the
earlier state:

```bash
sed -n '1,320p' apps/manual/src/data/assessments.ts
sed -n '1,360p' apps/manual/src/lib/assessment-records.ts
sed -n '1,360p' apps/manual/src/components/AssessmentRecord.astro
```

Then we'll specifically verify:

* Phase 1 assessment definition is unchanged.
* Phase 1 results still use **Push-Ups, Air Squats, and Plank** with the correct
result types.
* Phase 1 assessment storage/history remains compatible.
* Phase 2 additions haven't changed Phase 1 result interpretation.
* Phase 1 assessment modifications/conditions are still preserved.
* No Phase 2-specific logic has accidentally leaked into Phase 1 behavior.

We'll make only targeted changes if the audit finds an actual regression.


I found a **real Phase 1 regression** in this audit.

`assessments.ts` itself is correct: Phase 1 still consists of Push-Up
repetitions, Air Squat repetitions, and Plank timed results. 

However, `AssessmentRecord.astro` is **not actually phase-neutral**. It
currently hardcodes the Phase 2 assessment fields:

* Inverted Rows
* Inverted Row modification
* 2-minute Air Squats
* 6-minute Work-Capacity Circuit
* Phase 2 wording

It also says:

> “Use the same movement standards practiced throughout Phase 2.”

and its save logic requires **all five Phase 2 results**.

That means if this component is still rendered for the Phase 1 assessment, Phase
1 recording has regressed: the user would be forced to enter Phase 2-only
results instead of the original three Phase 1 measures.

The underlying storage code is appropriately generalized: it accepts
`repetitions`, `timed`, and `work-capacity`, and filters records by
`assessmentId`, so I don't see a storage-level Phase 1 regression in the
supplied code. 

## Before changing anything

Let's verify exactly where `AssessmentRecord` is rendered. Please run:

```bash
grep -R -n "AssessmentRecord" apps/manual/src
```

and:

```bash
grep -R -n "phase-1-assessment\|phase-2-assessment" apps/manual/src/pages apps/manual/src/components
```

Paste both outputs. Then we can make the **smallest targeted fix** rather than
rewriting the component.


That confirms the issue is isolated to the shared `AssessmentRecord` component:
it is rendered from the workout page, while the progress page only displays
stored results.

Let's inspect the workout-page decision that determines when the component is
shown. Please run:

```bash
sed -n '120,175p' apps/manual/src/pages/training/[slug].astro
```

And also:

```bash
sed -n '1,80p' apps/manual/src/pages/training/[slug].astro
```

I want to verify whether `[slug].astro` passes the actual assessment
definition/phase into `AssessmentRecord`. If it doesn't, the smallest fix will
likely be to make the component render from the `Assessment` prop rather than
hardcoding Phase 2 fields.

That confirms the root cause.

`[slug].astro` **already passes the correct assessment object**:

```astro
assessment={
    workout.phase === 1
        ? phase1Assessment
        : phase2Assessment
}
```

So the regression is entirely inside `AssessmentRecord.astro`: the component
receives the Phase 1 assessment correctly but ignores its `assessment.exercises`
definition and hardcodes the Phase 2 form.

That means **we do not need to change `[slug].astro` or the assessment data**.

The smallest clean fix is to make `AssessmentRecord` actually honor the
assessment it receives:

* Phase 1 → Push-Ups, Air Squats, Plank
* Phase 2 → Push-Ups, Inverted Rows + modification, 2-minute Air Squats, Plank,
work-capacity circuit
* Shared storage remains unchanged.
* Phase 1 remains compatible with the existing `AssessmentRecord` data model.
* Phase 2 behavior remains as currently designed.

The current component's Phase 2-specific fields and save requirements are the
regression. 

## Targeted fix

I would **not** change the assessment definitions or storage layer. Instead,
change `AssessmentRecord.astro` so its UI and save logic branch on the supplied
`assessment.id`.

Before we edit it, let's preserve the exact current component as our baseline
and inspect the remainder of the script cleanly. Run:

```bash
sed -n '175,390p' apps/manual/src/components/AssessmentRecord.astro
```

Then I'll give you the smallest exact patch for the component.

Yep — the remainder confirms it. The regression is entirely in the component's
form/save script, not the data or routing.

The current save handler requires `row`, `rounds`, and `additionalReps` even
when the supplied assessment is Phase 1. 

I recommend a **targeted phase-aware patch**, not a rewrite.

### 1. Add a Phase 2 flag

Immediately after:

```ts
const assessmentId = container.dataset.assessmentId;
```

add:

```ts
const isPhase2 = assessmentId === "phase-2-assessment";
```

### 2. Hide the Phase 2-only UI for Phase 1

After the existing `const indicator = ...` block, add:

```ts
if (!isPhase2) {
    container
        .querySelector("#assessment-inverted-rows")
        ?.closest("label")
        ?.classList.add("hidden");

    container
        .querySelector("#assessment-row-modification")
        ?.classList.add("hidden");

    container
        .querySelector("#assessment-capacity-rounds")
        ?.closest(".mt-4")
        ?.parentElement
        ?.classList.add("hidden");
}
```

However, there's a cleaner approach for the markup: **don't render those Phase 2
sections at all**. Since Astro already has `assessment` available, I would
actually make the markup conditional instead.

So for the markup, wrap the Inverted Row `<label>` with:

```astro
{
    assessment.id === "phase-2-assessment" && (
        // existing Inverted Rows label
    )
}
```

and similarly wrap the entire 6-minute work-capacity `<div>`.

That avoids putting Phase 2 controls into the DOM for Phase 1.

### 3. Fix `restore()`

Replace:

```ts
const row = result("inverted-row");
const squat = result("air-squat");
const plankResult = result("plank");
const capacity = result("phase-2-work-capacity");
```

with:

```ts
const row = isPhase2 ? result("inverted-row") : null;
const squat = result("air-squat");
const plankResult = result("plank");
const capacity = isPhase2
    ? result("phase-2-work-capacity")
    : null;
```

The existing assignments can then remain.

### 4. Replace the validation block

Replace:

```ts
if (
    push === null ||
    row === null ||
    squats === null ||
    rounds === null ||
    additionalReps === null ||
    plankValue === ""
) {
    setStatus(
        "Enter all five assessment results before saving.",
    );
    return;
}
```

with:

```ts
if (
    push === null ||
    squats === null ||
    plankValue === ""
) {
    setStatus(
        isPhase2
            ? "Enter all five assessment results before saving."
            : "Enter all three assessment results before saving.",
    );
    return;
}

if (
    isPhase2 &&
    (row === null ||
        rounds === null ||
        additionalReps === null)
) {
    setStatus(
        "Enter all five assessment results before saving.",
    );
    return;
}
```

### 5. Make the results array phase-aware

Replace:

```ts
results: [
    {
        exercise: "push-up",
        resultType: "repetitions" as const,
        value: String(push),
    },
    {
        exercise: "inverted-row",
        resultType: "repetitions" as const,
        value: String(row),
        modification: rowModification?.value ?? "Standard",
    },
    {
        exercise: "air-squat",
        resultType: "repetitions" as const,
        value: String(squats),
    },
    {
        exercise: "plank",
        resultType: "timed" as const,
        value: plankValue,
    },
    {
        exercise: "phase-2-work-capacity",
        resultType: "work-capacity" as const,
        value: String(rounds),
        rounds,
        additionalReps,
    },
],
```

with:

```ts
results: [
    {
        exercise: "push-up",
        resultType: "repetitions" as const,
        value: String(push),
    },
    ...(isPhase2
        ? [
              {
                  exercise: "inverted-row",
                  resultType: "repetitions" as const,
                  value: String(row),
                  modification:
                      rowModification?.value ?? "Standard",
              },
          ]
        : []),
    {
        exercise: "air-squat",
        resultType: "repetitions" as const,
        value: String(squats),
    },
    {
        exercise: "plank",
        resultType: "timed" as const,
        value: plankValue,
    },
    ...(isPhase2
        ? [
              {
                  exercise: "phase-2-work-capacity",
                  resultType: "work-capacity" as const,
                  value: String(rounds),
                  rounds,
                  additionalReps,
              },
          ]
        : []),
],
```

### One important markup point

The component currently also contains Phase 2-specific introductory text:

> “Use the same movement standards practiced throughout Phase 2.” 

That should become:

```astro
<p class="text-sm leading-6 text-(--iron-muted)">
    Record clean performance only. Use the movement standards practiced
    throughout the current training phase.
</p>
```

That keeps the shared component accurate for both phases.

After these changes:

```bash
pnpm --filter manual check
```

Then we should verify the Phase 1 and Phase 2 forms structurally. This is the
last substantive piece I'd expect in this particular assessment regression
audit.

Good — this is a **TypeScript narrowing issue from the new conditional Phase 2
results**, not a logic problem.

The validation correctly establishes that `rounds` and `additionalReps` are
non-null when `isPhase2`, but TypeScript doesn't carry that narrowing into the
separately constructed conditional array.

At the two Phase 2 fields in the results array, change:

```ts
rounds,
additionalReps,
```

to:

```ts
rounds: rounds ?? 0,
additionalReps: additionalReps ?? 0,
```

That is safe here because the preceding validation rejects `null` whenever
`isPhase2` is true. The `?? 0` is simply satisfying the static type system.

Then rerun:

```bash
pnpm --filter manual check
```

We should expect the same **46 files, 0 errors, 0 warnings, 0 hints** result.

Excellent. **2.7B Phase 1 Regression Audit is complete.**

The final check is clean:

* **46 files**
* **0 errors**
* **0 warnings**
* **0 hints**

The Phase 1 regression audit confirmed that the Phase 1 workout data,
progression definitions, assessment model, and assessment-recording UI remain
compatible with Phase 1 while supporting the new Phase 2 assessment
requirements.

**2.7B: COMPLETE.**

The next official milestone is **2.7C — Cross-Phase Consistency Audit**.
[](2026-09-25_.md)
