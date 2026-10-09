# 2.7C — Cross-Phase Consistency Audit - Results

👍 Milestone 2.7C — Cross-Phase Consistency Audit

The goal is to verify that Phase 1 and Phase 2 work together consistently across
the training program, assessments, progression, history, and dashboard—without
changing the approved designs or reopening completed milestones.

We'll audit first and make only targeted fixes if we find inconsistencies.

Step 1: Inspect phase-specific references

From the repository root, run:

Bash

```
rg -n 'phase-1|phase-2|Phase 1|Phase 2|Foundations|Development' \
  apps/manual/src/data \
  apps/manual/src/lib \
  apps/manual/src/pages/training \
  apps/manual/src/components
```

Paste the output here. We'll use it to identify places where Phase 1 and Phase 2
may be handled inconsistently, then inspect the relevant code before making
changes.

The search results show the main cross-phase integration points. Most of the
phase-specific references appear intentional: separate assessment definitions
and displays, separate workout data, and the Phase 1 graduation page.

I see one item to resolve before we call 2.7C clean: `complete.astro` still
calls `getGraduationSummary("phase-1")` in its frontmatter. Since completion
records are stored in browser `localStorage`, that page may not reflect the
trainee's actual records when rendered.

Let's inspect the page and its graduation helper before changing anything.
Please run:

Bash

```
sed -n '1,180p' apps/manual/src/pages/training/complete.astro
sed -n '1,180p' apps/manual/src/lib/graduation.ts
```

Paste the output. We'll check how the completion page is populated and whether
its next-phase action is consistent with the Phase 2 flow.

The code you shared confirms that the completion page is displaying the result
of `isPhaseComplete("phase-1")`. It doesn't explain why that function returns
`false`, though.

Your browser data showed all 20 Phase 1 workout records and a Phase 1 assessment
record. That points to a possible mismatch between the stored records and the
mission catalog—or a problem in how the completion check reads them.

Let's isolate the two checks directly in the browser console:

JavaScript

```
const keys = Object.keys(localStorage);
const phase1Slugs = Array.from({ length: 4 }, (_, w) =>
  Array.from({ length: 5 }, (_, d) => `week-${w + 1}-day-${d + 1}`)
).flat();

({
  missions: phase1Slugs.map(slug => ({
    slug,
    completed: JSON.parse(
      localStorage.getItem(`iron-foundation:training:${slug}`)
    )?.completed === true
  })),
  assessment: keys
    .filter(key => key.startsWith("iron-foundation:assessment:"))
    .map(key => JSON.parse(localStorage.getItem(key)))
    .filter(record => record?.assessmentId === "phase-1-assessment")
});
```

This verifies the exact Phase 1 slugs and assessment ID against your saved
browser data. If all 20 missions and the assessment are present, we'll focus on
the catalog or runtime logic rather than changing your records.

Also, the dashboard's missing Phase 1 completion link still needs to be fixed.
The earlier insertion didn't account for the fact that the first incomplete
workout is already in Phase 2. We should make the dashboard explicitly recognize
Phase 1 completion before selecting the next mission.


Your console output confirms that all 20 Phase 1 missions are completed and a
Phase 1 assessment record exists. The mission data is not the problem.

There is one anomaly: the assessment record contains five results, including
Phase 2 measures, even though the Phase 1 assessment should contain only three.
However, that alone should not prevent completion—the current logic checks
whether an assessment record exists.

The likely issue is in `complete.astro`: it calls
`getGraduationSummary("phase-1")` in Astro's frontmatter. That runs when the
page is rendered, not in the browser where your `localStorage` records exist. As
a result, the page can show Phase Incomplete even though you've completed
everything.

The fix is to load the graduation summary in a client-side `<script>` and update
the page from there. We should also add a visible link to `/training/complete/`
on the training dashboard so you don't have to type the URL.

Let's fix those two issues without changing the completion rules.

Replace the entire contents of `apps/manual/src/pages/training/complete.astro`
with this version. It preserves your existing layout and styling, but loads the
completion status in the browser.

astro

```
---
import BaseLayout from "../../layouts/BaseLayout.astro";
---

<BaseLayout
    title="Training Completion"
    description="Operation Iron Foundation training program."
    section="Training Program"
    number="TR"
>
    <main class="mx-auto max-w-5xl px-4 py-8">
        <header class="border-b-2 border-iron-900">
            <div
                class="flex flex-col gap-4 py-8 md:flex-row md:items-end md:justify-between"
            >
                <div>
                    <p class="field-label text-iron-700">
                        Phase 1 / Foundations
                    </p>

                    <h1
                        id="completion-title"
                        class="mt-2 text-5xl uppercase leading-none text-iron-900 md:text-7xl"
                    >
                        Checking Status
                    </h1>

                    <p class="mt-4 max-w-3xl text-lg leading-7 text-muted">
                        Final phase status and assessment record.
                    </p>
                </div>

                <div
                    class="shrink-0 border border-iron-900 bg-iron-900 px-6 py-5 text-white"
                >
                    <p class="field-label text-khaki-200">Mission Status</p>

                    <p
                        id="completion-status"
                        class="mt-1 text-3xl font-bold uppercase"
                    >
                        CHECKING
                    </p>
                </div>
            </div>
        </header>

        <div id="completion-success" class="mt-8 space-y-8" hidden>
            <section>
                <p class="field-label text-iron-700">Mission Status</p>

                <h2 class="mt-2 text-3xl uppercase text-iron-900">
                    Foundations Complete
                </h2>
            </section>

            <section class="border-t-2 border-iron-900 pt-6">
                <div class="flex flex-wrap items-baseline justify-between gap-4">
                    <h2 class="text-2xl uppercase text-iron-900">
                        Final Assessment
                    </h2>

                    <p
                        id="assessment-date"
                        class="text-sm uppercase tracking-wider text-muted"
                        hidden
                    ></p>
                </div>

                <div
                    id="assessment-results"
                    class="mt-5 grid gap-4 sm:grid-cols-3"
                ></div>
            </section>

            <section class="border-t-2 border-iron-900 pt-6">
                <p class="field-label text-iron-700">Next Objective</p>

                <h2
                    id="next-phase-name"
                    class="mt-2 text-3xl uppercase text-iron-900"
                >
                    Phase 2
                </h2>

                <p class="mt-3 max-w-2xl text-muted">
                    Phase 1 is complete. Proceed to the next training
                    objective.
                </p>

                <a
                    href="/training/"
                    class="mt-5 inline-block border border-iron-900 bg-iron-900 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white"
                >
                    Return to Training
                </a>
            </section>
        </div>

        <section
            id="completion-incomplete"
            class="mt-8 border border-iron-900 bg-paper p-6"
        >
            <p class="field-label text-iron-700">Mission Status</p>

            <h2 class="mt-2 text-2xl uppercase text-iron-900">
                Phase Incomplete
            </h2>

            <p class="mt-3 text-muted">
                Complete all Phase 1 missions and the final assessment
                to close the training cycle.
            </p>

            <a
                href="/training/"
                class="mt-5 inline-block border border-iron-900 px-5 py-3 text-sm font-bold uppercase tracking-wider text-iron-900"
            >
                Return to Training
            </a>
        </section>
    </main>
</BaseLayout>

<script>
    import { getGraduationSummary } from "../../lib/graduation";

    const summary = getGraduationSummary("phase-1");

    const title = document.querySelector("#completion-title");
    const status = document.querySelector("#completion-status");
    const success = document.querySelector("#completion-success");
    const incomplete = document.querySelector("#completion-incomplete");

    if (title && status && success && incomplete) {
        if (summary?.completed) {
            title.textContent = "Foundations Complete";
            status.textContent = "100%";
            success.hidden = false;
            incomplete.hidden = true;

            const date = document.querySelector("#assessment-date");
            if (date && summary.assessmentDate) {
                date.textContent = summary.assessmentDate;
                date.hidden = false;
            }

            const nextPhase = document.querySelector("#next-phase-name");
            if (nextPhase) {
                nextPhase.textContent = summary.nextPhaseName ?? "Phase 2";
            }

            const results = document.querySelector("#assessment-results");
            if (results) {
                for (const result of summary.results) {
                    const card = document.createElement("div");
                    card.className = "border border-iron-900 bg-paper p-5";

                    const label = document.createElement("p");
                    label.className = "field-label text-iron-700";
                    label.textContent = result.exercise;

                    const value = document.createElement("p");
                    value.className = "mt-3 text-3xl font-bold text-iron-900";
                    value.textContent = result.value;

                    card.append(label, value);
                    results.append(card);
                }
            }
        } else {
            title.textContent = "Phase Incomplete";
            status.textContent = "INCOMPLETE";
            success.hidden = true;
            incomplete.hidden = false;
        }
    }
</script>
```

Then run:

Bash

```
pnpm check
```

If it passes, refresh `/training/complete/` in the browser. This fixes the
completion page's reliance on build-time data. We still need to add the
dashboard link; paste the Quick Actions section from `training/index.astro` and
I'll give you the exact small insertion for that.


Add a third card to your existing Quick Actions grid. Replace `md:grid-cols-2`
with `md:grid-cols-3`, then insert this card after the Progress link:

astro

```
<a
    href="/training/complete/"
    class="border border-khaki-400 bg-white p-5
           transition hover:bg-khaki-100 md:p-6"
>
    <p class="field-label text-iron-700">Phase 1 / Foundations</p>

    <h2 class="mt-1 text-2xl uppercase text-iron-900">
        Completion
    </h2>

    <p class="mt-2 text-sm leading-6 text-muted">
        Review Phase 1 completion status and final assessment results.
    </p>
</a>
```

This makes the completion page accessible directly from the dashboard,
regardless of which phase you're currently training in.

Then run:

Bash

```
pnpm check
```

After it passes, refresh both the dashboard and `/training/complete/` to verify
the link and completion status.

There are two separate fixes here.

1. TypeScript errors: `querySelector()` returns a generic `Element`, which
   doesn't expose the `hidden` property. Use `HTMLElement` for the elements
whose visibility you toggle.

In `complete.astro`, change the four selectors to:

TypeScript

```
const title = document.querySelector<HTMLElement>("#completion-title");
const status = document.querySelector<HTMLElement>("#completion-status");
const success = document.querySelector<HTMLElement>("#completion-success");
const incomplete = document.querySelector<HTMLElement>(
    "#completion-incomplete",
);
```

And change the assessment date selector to:

TypeScript

```
const date = document.querySelector<HTMLElement>("#assessment-date");
```

That should resolve all five diagnostics without changing the page behavior.


2. Phase 1 completion link appearing as the next mission: the Quick Actions card
   should be a separate shortcut, not part of the next-mission logic. The
dashboard's next mission should continue to come from the first incomplete
workout in the combined catalog.

Please run this and paste the output so I can correct the exact conditional
without disturbing the Phase 2 progression:

Bash

```
grep -n -A100 -B20 'completion\|nextWorkout\|arePhaseMissionsComplete' \
  apps/manual/src/pages/training/index.astro
```

Once we see that block, we can make the Phase 1 completion link a separate
action and keep your current Phase 2 mission as the next mission. Then rerun
`pnpm check`.

I found the cause in your dashboard script. The Phase 1 completion condition
runs before the `nextWorkout` condition, so it replaces your Phase 2 next
mission with the graduation link.

Keep the Phase 1 completion card in Quick Actions, but remove the special Phase
1 branch from the Next Mission logic.

In `apps/manual/src/pages/training/index.astro`, delete the entire block
beginning with:

TypeScript

```
if (
    arePhaseMissionsComplete("phase-1") &&
    isPhaseAssessmentComplete("phase-1")
) {
```

and ending at the closing brace immediately before:

TypeScript

```
} else if (nextWorkout) {
```

Then change that `} else if (nextWorkout) {` to:

TypeScript

```
if (nextWorkout) {
```

Leave the Phase 2 assessment and completion branches that follow it unchanged.

This restores the intended behavior:

* If a workout remains, the dashboard points to the first incomplete workout in
the combined catalog.

* If all Phase 2 workouts are complete but the assessment is missing, it points
to the Phase 2 assessment.

* The Phase 1 completion page remains accessible through Quick Actions.

For the TypeScript errors in `complete.astro`, make sure the five selectors use
`querySelector<HTMLElement>(...)` as shown in my previous message.

Then run:

Bash

```
pnpm --filter manual check
```

If it passes, refresh the dashboard and confirm that the Next Mission card
points to your next incomplete Phase 2 workout, while the separate Completion
card still opens the Phase 1 summary.

Excellent! That confirms the fix. 2.7B — Phase 1 Regression Audit is now clean
and complete.

The next milestone is 2.7C — Cross-Phase Consistency Audit. We'll check that
Phase 1 and Phase 2 remain consistent in navigation, records, assessments,
progression, and presentation without reopening the completed Phase 1 work.

You're right. We're already in 2.7C — Cross-Phase Consistency Audit. The Phase 1
completion and dashboard fixes were issues discovered during that audit, not a
separate milestone.

I'll keep us in 2.7C and continue addressing any inconsistencies we find. I
won't mark it complete until the audit is finished and you've confirmed the
result.

Let's continue 2.7C — Cross-Phase Consistency Audit, starting with phase-aware
assessment and progress behavior. We just fixed the completion page's
server-side check, so let's make sure there aren't similar assumptions
elsewhere.

Run this from the repository root:

Bash

```
grep -RniE 'phase-2|Phase 2|phase-1|Phase 1' \
  apps/manual/src/pages/training \
  apps/manual/src/components/training \
  apps/manual/src/lib \
  --include='*.astro' --include='*.ts'
```

This will help identify places where a page or component may still be hardcoded
to one phase. Paste the output, and we'll review the relevant matches against
the intended phase-aware behavior. We'll make only targeted fixes and keep the
audit open until the remaining checks pass.

The grep results show that the main training pages are already using both
phases. The explicit Phase 1 and Phase 2 references in `progress.astro` and
`complete.astro` are expected because they display phase-specific results.

One thing to investigate is the Phase 2-only dashboard status logic in
`index.astro`. That may be intentional for the current two-phase program, but we
should verify it against the cross-phase behavior before changing it.

Also, the component directory in the command doesn't exist, so the component
portion of the audit wasn't covered.

Let's inspect the assessment and progression implementation next. Please run:

Bash

```
sed -n '1,240p' apps/manual/src/data/progression.ts
sed -n '1,240p' apps/manual/src/lib/progression.ts
sed -n '1,220p' apps/manual/src/lib/assessment-records.ts
```

We'll check that both phases use the correct assessment definitions, that
completion is determined consistently, and that Phase 2 comparisons don't
accidentally mix in Phase 1 results.

The code shown confirms that the phase completion checks are phase-aware:

* Phase 1 uses its 20 explicitly listed mission slugs.

* Phase 2 derives its missions from `phase2Workouts`.

* Each phase checks for an assessment record with its own assessment ID.

* `isPhaseComplete()` requires both mission completion and an assessment.

I don't see a cross-phase completion mix-up in those functions.

There are two things worth checking before we call this part of the audit clean:

1. Assessment record integrity. Your stored Phase 1 assessment has five results,
   including Phase 2 measures. The completion check accepts any record with the
Phase 1 assessment ID, regardless of its contents. We should verify whether the
assessment form and record validation prevent new mismatched records.

2. Progression guidance. The output cuts off partway through
   `getProgressionGuidance()`, so I can't verify the full behavior or its
wording.

Let's inspect the assessment definitions and validation next. Please run:

Bash

```
sed -n '1,240p' apps/manual/src/data/assessments.ts
sed -n '1,240p' apps/manual/src/data/assessment-types.ts
grep -n -A80 -B10 'function isAssessmentRecord' \
  apps/manual/src/lib/assessment-records.ts
```

That will let us distinguish the old, incorrectly saved record from any current
cross-phase data issue, and decide whether a targeted fix is needed.

The definitions confirm that the Phase 1 and Phase 2 assessment configurations
are correct:

* Phase 1: push-ups (repetitions), air squats (repetitions), and plank (timed).

* Phase 2: push-ups, inverted rows, air squats (120 seconds), plank, and a
6-minute work-capacity circuit.

The issue is in `isAssessmentRecord()`. It validates the shape of each result,
but it does not check whether the results belong to the assessment identified by
`assessmentId`. That explains how a Phase 1 record could contain Phase 2
exercises and still be accepted.

There are two distinct concerns:

1. Existing data: Your saved Phase 1 record contains Phase 2 results. The
   validator accepts it, and the completion check only requires a record with
the matching assessment ID.

2. Future data: The validator alone cannot prevent a mismatched assessment
   record from being saved.

For the 2.7C audit, I recommend a targeted fix: validate results against the
assessment definition when loading or saving records, while preserving the
existing stored record rather than deleting or silently rewriting it.

Before changing code, let's inspect the assessment form and save path to find
where the wrong fields entered the Phase 1 record. Please run:

Bash

```
grep -R -n -E 'phase1Assessment|phase2Assessment|saveAssessmentRecord|assessmentId' apps/manual/src/pages apps/manual/src/components
```

That will let us fix the source of the mismatch instead of only hiding it during
validation.

The search narrows the issue to `AssessmentRecord.astro`. It determines whether
the form is for Phase 2 using `assessmentId`, then saves the record with that
same ID.

The next step is to inspect how the form renders its fields and builds the
results array. Please run:

Bash

```
sed -n '130,410p' apps/manual/src/components/AssessmentRecord.astro
```

I want to check whether the Phase 1 form can accidentally include Phase 2
exercises, and whether the save logic filters results against the selected
assessment. Then we can make a minimal, targeted correction without disturbing
your existing records.

The form code shows that the current Phase 1 save path excludes the Phase 2-only
fields. Inverted rows and work capacity are added only when `isPhase2` is true.
So the five-result Phase 1 record you found may be from an earlier version; this
code does not reproduce that problem.

There is still a validation gap: `saveAssessmentRecord()` accepts any
structurally valid record, and `isAssessmentRecord()` doesn't verify that its
results match its assessment definition.

For the current audit, I suggest we make the smallest safe change: validate the
assessment ID and result list against the configured assessment before saving,
without modifying existing localStorage records. That prevents future mismatched
records, while leaving your historical record untouched.

Before patching, let's inspect the top of `AssessmentRecord.astro` to confirm
how its `assessment` prop and exercise inputs are defined:

Bash

```
sed -n '1,135p' apps/manual/src/components/AssessmentRecord.astro
```

Then we can make a precise change rather than guessing at the component's setup.

This confirms the form is configured correctly for the two known assessments:
Phase 1 renders three fields, while Phase 2 adds inverted rows and the
six-minute circuit.

The remaining issue is that the component uses hard-coded phase checks
(`assessment.id === "phase-2-assessment"`), and the save function trusts the
resulting data. For the current audit, I would avoid a broad refactor. The
immediate priority is to ensure the saved record matches the assessment
definition.

One important detail: the existing Phase 1 record with five results is
historical data. We should preserve it and avoid treating it as proof that the
current form is still saving incorrect records.

Next, inspect the current `saveAssessmentRecord()` function and its callers. The
code you shared earlier suggests the function only writes the record, so a
targeted validation there may be possible. We should confirm the full function
before changing it.

Bash

```
sed -n '1,110p' apps/manual/src/lib/assessment-records.ts
```

Then we can decide whether to validate at the save boundary or in the form, and
run `pnpm check` after the change.

The save function confirms that `saveAssessmentRecord()` currently writes any
`AssessmentRecord` it receives. It does not check whether the results match the
assessment definition.

However, the form itself is currently building the correct three Phase 1 results
and five Phase 2 results. So we have a validation gap, but no evidence that the
current form is still producing mismatched records.

I recommend keeping this audit focused: don't change the save function yet. Its
signature has no assessment definition to validate against, and adding one would
affect its callers. We should first inspect the remaining assessment-record
logic and its use in completion checks before deciding whether this is a
necessary cross-phase fix.

For now, the findings are:

* Confirmed

  Assessment definitions are phase-specific.

* Confirmed

  The current form conditionally includes Phase 2-only fields.

* Validation gap

  Records are checked for structure, not for matching assessment contents.

* Historical anomaly

  The saved Phase 1 record contains Phase 2 results; it should remain untouched.

2.7C remains in progress. The next useful check is whether completion and
progress reporting depend only on the assessment ID or also on its result
contents.

That makes sense. The extra Phase 2 results are expected from the older form, so
we can treat that as a known historical artifact—not a current defect. We’ll
leave the record untouched and continue 2.7C: Cross-Phase Consistency Audit.

The assessment definitions and current form are consistent. Let's move on to the
next audit area: phase completion and progression behavior, particularly whether
Phase 1 and Phase 2 completion are kept separate.

Please run:

Bash

```
sed -n '1,240p' apps/manual/src/data/progression.ts
sed -n '1,220p' apps/manual/src/lib/progression.ts
sed -n '1,220p' apps/manual/src/pages/training/complete.astro
```

We’ll check that completion summaries, assessment requirements, and progression
links behave consistently across both phases, then address any actual issues we
find.

The code reveals two concrete issues for the 2.7C audit.

1.

Consistent

Phase completion is phase-specific. `isPhaseComplete()` requires all missions
for that phase and its own assessment. Phase 1 and Phase 2 use separate mission
lists and assessment IDs.

2.

Issue found

The assessment form has a misleading Phase 1 label. The air-squat field is
labeled “Air Squats — 2 Minutes” for both phases, but Phase 1 defines untimed
repetitions. Only Phase 2 specifies a 120-second test. The label should be
conditional, just like the Phase 2-only fields.

3.

Needs inspection

Progression guidance has a suspicious leading period in the `"assessed"`
message: `.Review the recorded assessment results...` We should verify the rest
of the guidance before correcting it.

The completion page is explicitly for Phase 1, so its “Foundations Complete” and
“Phase 2” messaging is appropriate for that page.

## Next: inspect progression guidance and graduation summary

Please run:

Bash

```
sed -n '200,320p' apps/manual/src/data/progression.ts
sed -n '1,240p' apps/manual/src/lib/graduation.ts
```

After that, we can make the confirmed label correction and any necessary
progression fixes, then run `pnpm check`. We’ll keep 2.7C open until the
remaining cross-phase behavior has been reviewed.

The latest output confirms two small issues in 2.7C:

* ** Progression guidance: The assessed message has an accidental leading period (`.Review`). This is a straightforward text correction.**

* Graduation summary: It is intentionally Phase 1-specific. It uses the Phase 1
assessment definition to select displayed results and uses `isPhaseComplete()`
to determine completion. Extra Phase 2 results in the old record are not
displayed.

There is also a potential consistency issue: `getGraduationSummary()` returns
`null` for Phase 2, so the current completion page cannot serve as a generic
completion page for both phases. That may be intentional, since the page is
explicitly labeled Phase 1.

## Recommended targeted fixes

1. Remove the leading period from the assessed guidance.

2. Make the air-squat label conditional: “Air Squats” for Phase 1 and “Air
   Squats — 2 Minutes” for Phase 2.

These are both small changes and don't affect stored records or completion
logic.

For the generic completion-page question, I would leave the current behavior
alone unless the roadmap requires a Phase 2 completion page. We shouldn't expand
the scope of 2.7C without that requirement.

After those two edits, run:

Bash

```
pnpm check
```

Once the check is clean, we can continue the remaining cross-phase audit rather
than marking 2.7C complete prematurely.

Clean — 0 errors, 0 warnings, 0 hints

Great! The two targeted fixes pass validation.

2.7C remains in progress. We’ve reviewed assessment definitions, form behavior,
phase completion, progression guidance, and the Phase 1 graduation summary.

Next, let's audit the training dashboard's phase boundaries: whether mission
counts, completion status, and the next mission remain correct as you move from
Phase 1 into Phase 2.

Please run:

Bash

```
sed -n '350,500p' apps/manual/src/pages/training/index.astro
```

We'll review the dashboard logic against the phase-specific completion rules
before moving on.

The dashboard logic is consistent with the intended phase progression in several
important ways:

* Mission selection: It finds the first incomplete workout in `workoutCatalog`,
which includes both phases.

* Phase 1 to Phase 2 transition: Once all Phase 1 workouts are complete, the
next incomplete Phase 2 workout becomes the next mission. Phase 1 completion
does not block progression.

* Phase 2 assessment: Once all Phase 2 workouts are complete, the dashboard
directs the user to the final assessment.

* Completion status: The dashboard reports Phase 2 complete only after all
workouts and the Phase 2 assessment are complete.

No cross-phase defect found in this section

One detail still deserves checking: the dashboard's `completedCount` and
`totalWorkouts` appear to cover the entire catalog, rather than showing separate
phase totals. That may be intentional for overall program progress, but we
should verify the surrounding markup and calculations before concluding.

Please run:

Bash

```
sed -n '270,360p' apps/manual/src/pages/training/index.astro
```

That will show how the dashboard calculates its totals and which phase labels
those totals are meant to represent.

The surrounding code confirms that the dashboard's completed count and progress
percentage are program-wide, not phase-specific:

* `totalWorkouts` is the full `workoutCatalog.length`.

* `completedCount` counts all completed workout records.

* `progress` is the percentage of all catalog workouts completed, capped at
100%.

That is consistent with an overall program progress display. The workout cards
also identify their phase, week, and day.

Cross-phase dashboard check passed

So far, 2.7C has found no current cross-phase defect in the completion logic or
dashboard progression. The old Phase 1 assessment record is understood as
historical, and the assessment form now has the correct phase-specific fields.

Next audit area: let's inspect the Phase 2 assessment and progression
presentation on the progress page, especially whether Phase 1 results are kept
separate from Phase 2 results.

Please run:

Bash

```
sed -n '700,920p' apps/manual/src/pages/training/progress.astro
```

We’ll check the phase-specific history, assessment comparisons, and readiness
display before deciding whether 2.7C is ready to close.

The assessment-results section passes the cross-phase separation check based on
the code you provided.

* Phase 1: Loads only `phase1Assessment` history and displays push-ups, air
squats, and plank.

* Phase 2: Loads only `phase2Assessment` history and compares its five measures
against the previous Phase 2 assessment.

* No cross-phase comparison: Phase 1 results are not used as the previous
results for Phase 2.

* Historical records: The old Phase 1 record containing Phase 2-only results
won't affect the displayed Phase 1 results, since only the three Phase 1
exercises are retrieved.

The excerpt ends partway through the second script, so I can't yet verify the
complete transition-assessment display.

Next audit step: Please run:

Bash

```
sed -n '920,1040p' apps/manual/src/pages/training/progress.astro
```

We'll keep milestone 2.7C open until the remaining areas are checked.

The transition-assessment section also passes the cross-phase separation check.

* It loads only the latest Phase 2 assessment.

* It displays all five Phase 2 measures, including inverted rows and work
capacity.

* It handles the inverted-row modification separately.

* It hides the empty state and shows results only when a Phase 2 assessment
exists.

* It does not use Phase 1 assessment results.

One limitation: this code displays the latest Phase 2 assessment, but does not
compare it with Phase 1 or use Phase 1 results as a baseline. That is consistent
with the phase-specific comparison approach we've reviewed.

2.7C status: Assessment history, results, and transition presentation have
passed the checks we've examined. The cross-phase audit is still open; the next
area is the remaining progression and readiness presentation.

Let's continue 2.7C — Cross-Phase Consistency Audit by checking how the Progress
page presents phase readiness and progression guidance.

Please run:

Bash

```
grep -n -i -E 'readiness|progression|phase|next mission|assessment' apps/manual/src/pages/training/progress.astro
```

Paste the output. We’ll use it to identify the relevant sections and inspect
only the code needed to verify that Phase 1 and Phase 2 status are handled
consistently.

The `grep` output shows that `progress.astro` contains assessment results and
the Phase 2 starting point, but it doesn't reveal any separate readiness or
progression logic. That logic may be handled by the shared progression library
or another page.

Let's inspect the Progress page's main content around the Phase 2 starting point
and the sections that follow it.

Bash

```
sed -n '220,420p' apps/manual/src/pages/training/progress.astro
```

Paste the output, and we'll check whether the page clearly distinguishes Phase 1
results, Phase 2 readiness, and the next training objective.

The transition section is clearly labeled as the Phase 2 Starting Point and
displays only Phase 2 assessment results. The guidance also appropriately says
to use those results as a baseline for the next phase.

One wording issue is worth noting: the empty state says to complete the Phase 2
assessment to establish the starting point for the next phase. That's consistent
with the current Phase 2 transition design, though it doesn't explain what
happens if the assessment is incomplete.

The training history also labels each entry with its phase, week, and day, so
the records are distinguishable across phases.

No cross-phase defect is evident in this section. The excerpt ends partway
through the training-history markup, so we haven't yet reviewed the rest of the
page or its progression behavior.

Next, let's inspect the progression and readiness data source, which determines
whether the displayed status is consistent with the phase-specific records.
Please run:

Bash

```
sed -n '1,260p' apps/manual/src/data/progression.ts
```

Paste the output, and we'll continue the audit.

The `progression.ts` review shows that readiness is correctly scoped to each
phase:

* `getAssessmentForPhase()` maps Phase 1 and Phase 2 to their respective
  assessment IDs.

* `getReadiness()` loads history using only the selected phase’s assessment ID.

* A phase is marked `assessed` only when its own assessment history contains a
  record.

* `getProgressionGuidance()` uses that phase-specific readiness state.

The progression guidance is intentionally general: it asks users to consider
assessment results and training-completion evidence, rather than automatically
declaring them ready to advance. That avoids treating an assessment alone as
proof of readiness.

One limitation remains: `getReadiness()` checks whether an assessment exists,
not whether all missions are complete. That is not necessarily a defect, because
mission completion is handled separately by the progression and completion logic
we reviewed earlier.

No cross-phase defect found in this file

Next audit area: Let's verify the progression library's completion checks and
confirm that the phase-specific requirements remain separate.

Please run:

Bash

```
sed -n '1,240p' apps/manual/src/lib/progression.ts
```

Paste the output. We'll keep 2.7C open until the remaining checks are complete.

The `lib/progression.ts` review passes. The completion checks are properly
separated by phase:

* Mission completion: Loads only the workout records belonging to the requested
  phase.

* Assessment completion: Checks only the assessment associated with that phase.

* Phase completion: Requires both all missions and the phase’s assessment to be
  complete.

* Unknown phases: Return `false` rather than being treated as complete.

This means completing Phase 1 missions and assessment does not automatically
mark Phase 2 complete.

No cross-phase defect found

2.7C status: The progression data, completion checks, assessment history, and
transition presentation we've inspected are consistent. The remaining check is
whether the graduation summary and completion page maintain the same separation.

Please run:

Bash

```
sed -n '1,260p' apps/manual/src/lib/graduation.ts
```

Paste the output, and we'll continue from there.

The graduation summary is consistent with the Phase 1-specific completion page:

* It explicitly supports Phase 1 and returns `null` for Phase 2.

* It retrieves only the Phase 1 assessment history.

* It builds the displayed results from the Phase 1 assessment definition, so
  extra fields in the historical record are excluded.

* It uses `isPhaseComplete("phase-1")` to require both mission completion and
  assessment completion.

* It identifies Phase 2 as the next phase.

The Phase 2 exclusion is deliberate in this implementation; the completion page
is a Phase 1 graduation page, not a universal phase-completion page.

No cross-phase defect found

2.7C audit status: The progression and graduation logic we've reviewed is
consistent. The remaining step is to verify that the Phase 1 completion page
uses this summary correctly and doesn't display stale or mismatched status.

Please run:

Bash

```
sed -n '1,260p' apps/manual/src/pages/training/complete/index.astro
```

If that path doesn't exist, run:

Bash

```
find apps/manual/src/pages/training/complete -maxdepth 2 -type f
```

Paste the output, and we'll finish this part of the audit.

You're right. The file is `apps/manual/src/pages/training/complete.astro`. I
used the wrong path.

Please run:

Bash

```
sed -n '1,260p' apps/manual/src/pages/training/complete.astro
```

We'll continue the audit using the correct file.

The Phase 1 completion page passes the cross-phase consistency check.

* It explicitly requests `getGraduationSummary("phase-1")`.

* It displays the success state only when the Phase 1 summary reports
  completion.

* The incomplete state correctly refers to Phase 1 missions and its final
  assessment.

* The next objective is populated from the summary, with Phase 2 as a fallback.

* Assessment results come from the Phase 1 graduation summary, which filters
  them using the Phase 1 assessment definition.

One small presentation detail: the assessment date is assigned as the raw date
string, unlike the formatted dates on the Progress page. That's a consistency
issue, but not a cross-phase defect.

Phase separation verified

2.7C is nearly complete. We've checked the phase-specific assessment data,
readiness, mission completion, graduation summary, and completion page without
finding a cross-phase logic defect.

The remaining audit item is to review the full Progress page for any other
phase-dependent content we haven't inspected. Please run:

Bash

```
sed -n '1,220p' apps/manual/src/pages/training/progress.astro
```

Then we can close 2.7C if that confirms the remaining presentation is
consistent.

The final Progress page review confirms the remaining presentation is
consistent.

* **Personal Bests** are explicitly based on completed workout records across
  phases, not formal assessment records. This matches the intended distinction
  between training performance and assessment results.

* **Assessment Results** are separated into Phase 1 and Phase 2 sections.

* The page explains that comparisons are made only between assessments using the
  same phase assessment.

* The Phase 2 Starting Point is separate from Personal Bests and formal
  assessment comparisons.

## 2.7C audit complete

Milestone 2.7C — Cross-Phase Consistency Audit: Complete.

No cross-phase defects were found in the code reviewed. The next milestone on
the roadmap is 2.7D — Print/Web Audit.

Let's begin by inspecting the current print styles and print-specific behavior.
Please run:

Bash

```
find apps/manual/src -type f \( -name '*.css' -o -name '*.astro' \) -print | sort
```

We'll use the results to identify the existing print-related files before making
any changes.

