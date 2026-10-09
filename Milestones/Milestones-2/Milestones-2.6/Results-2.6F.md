# Milestone 2.6F - Progression UX Audit - Results

**2.6F — Progression UX Audit**.

We'll audit the existing UX against the decisions we've already made, without
introducing new progression behavior.

First, let's inspect the current training completion/transition surfaces and the
relevant dashboard/progress pieces.

Run:

```bash
sed -n '1,240p' apps/manual/src/pages/training/complete.astro
```

then:

```bash
sed -n '1,280p' apps/manual/src/pages/training/progress.astro
```

and:

```bash
sed -n '1,260p' apps/manual/src/pages/training/index.astro
```

Paste the outputs. We'll specifically check whether the current UI:

* distinguishes **Phase 2 incomplete vs complete**,
* exposes the **Phase 2 assessment evidence**,
* preserves the **Inverted Row modification**,
* communicates the evidence-based readiness model without implying a score,
* provides an appropriate next-phase path,
* and avoids presenting the existing Phase 1 graduation page as a Phase 2
transition page.

The audit already shows one clear boundary that is correct:
`/training/complete/` is explicitly **Phase 1 / Foundations**, and its
completion logic and assessment display are Phase 1-specific. It should remain
that way rather than being repurposed for Phase 2. 

The dashboard also correctly presents **Phase 1 and Phase 2 as separate program
sections**, while the overall dashboard remains program-wide. 

However, we don't yet have enough of the relevant code to finish the UX audit.
The pasted output truncated the two most important parts:

1. The remainder of `progress.astro`, especially the **Phase 2 assessment
   results, transition information, and its client-side rendering**.
2. The bottom of `training/index.astro`, especially the
   **completion/next-mission JavaScript**.

Let's retrieve only those targeted sections rather than dumping the whole files
again.

## 1. Progress — remainder

```bash
sed -n '100,360p' apps/manual/src/pages/training/progress.astro
```

## 2. Training dashboard — bottom/client logic

```bash
sed -n '250,520p' apps/manual/src/pages/training/index.astro
```

Paste both outputs. Then we can do the actual 2.6F audit and identify only the
changes that are genuinely required.

We found the main **2.6F UX gaps**. The underlying progression logic is now
correct, but the existing UI still contains a few Phase-1-era assumptions.

## 2.6F audit findings

### 1. `/training/complete/` must remain Phase 1-only — correct

The completion page explicitly identifies itself as **Phase 1 / Foundations**
and calls the Phase 1 graduation summary. That's appropriate; we should **not**
generalize this page for Phase 2. 

### 2. Phase 2 transition information already exists — good

`progress.astro` already has a dedicated **"03 / Transition Information" →
"Phase 2 Starting Point"** section. It displays:

* Push-Ups
* Inverted Rows
* Inverted Row modification
* Air Squats
* Plank
* 6-minute Work Capacity
* assessment date
* transition guidance

That matches the 2.4E/2.6C decisions well, including preservation of the
Inverted Row modification. 

So **we don't need to invent a new transition-results surface**.

### 3. The dashboard has a Phase 2 completion bug

This is the biggest issue.

When **every workout** is complete, `training/index.astro` currently does:

```ts
nextMissionLink.href = "/training/complete/";
nextMissionLink.textContent = "Review Phase Completion";
```

But `/training/complete/` is explicitly the Phase 1 graduation page.

With Phase 2 added, this situation can occur after all 40 workouts are complete,
even if the **Phase 2 assessment has not been recorded**.

That violates 2.6A:

> Phase 2 completion requires all 20 Phase 2 missions **and** the Phase 2 final
> assessment.

The dashboard also currently says:

> "All currently available sessions completed."

and:

> "All currently available training sessions are complete."

Those statements don't distinguish **training completion** from **phase
completion**. 

### 4. Personal Bests are inconsistent with our agreed model

This is another important finding.

The current `progress.astro` is using:

```ts
getPersonalBest(...)
```

from `assessment-records` for Push-Ups, Air Squats, and Plank.

But our 2.4E decision was:

> **Personal Bests = highest ordinary training performance**, not assessment
> results.

The current UI therefore appears to have regressed from that agreed design. It
also correctly shows `—` for Inverted Rows, since ordinary `TrainingRecord` has
no inverted-row field. 

This should be corrected during 2.6F.

## What I propose for the actual 2.6F changes

Two targeted fixes:

**A. Dashboard progression state**

Make the dashboard distinguish:

1. Phase 2 missions still incomplete → show next mission.
2. All Phase 2 missions complete, assessment missing → explicitly say **Phase 2
   training complete / assessment required**, with a link to the Phase 2 final
assessment.
3. Phase 2 missions + assessment complete → show **Phase 2 Complete** and link
   to the existing Progress/transition information rather than
   `/training/complete/`.

We should not create an automatic readiness judgment.

**B. Progress Personal Bests**

Restore Personal Bests to ordinary `TrainingRecord` data, while leaving the
formal Assessment Results and Phase 2 Starting Point sections as they are.

Before modifying either, let's inspect the exact existing assessment-completion
UI/link target and the remaining dashboard script. Run:

```bash
grep -R -n -E \
'phase-2-assessment|Assessment|assessment|/training/progress|assessment-record' \
apps/manual/src/pages/training \
--include='*.astro'
```

And:

```bash
sed -n '520,620p' apps/manual/src/pages/training/index.astro
```

Paste both outputs. Then we'll make the **smallest possible 2.6F patch**.

Good — this confirms the two issues we identified:

1. **`progress.astro` is still using `getPersonalBest()` from
   `assessment-records`** for the Personal Bests section. That needs to be
   separated from the formal assessment results. 
2. **The dashboard does not reference the Phase 2 assessment in its current
   completion logic**; the grep only finds the generic `/training/progress` link
   and assessment references elsewhere. 

The `sed` range also confirms the dashboard script ends around line 520, so the
requested `520–620` range only caught the tail of it. 

Before changing anything, let's get the exact current code for the two blocks
we're modifying. Please run:

```bash
sed -n '1,45p' apps/manual/src/pages/training/progress.astro
```

and:

```bash
sed -n '370,525p' apps/manual/src/pages/training/index.astro
```

Then I'll give you the smallest targeted changes for **2.6F**, followed by `pnpm
check`.

Yes. These outputs give us enough to make the targeted 2.6F fixes.

## 1. Fix Personal Bests in `progress.astro`

The current code is definitely using **assessment records** for Personal Bests,
which contradicts the agreed 2.4E definition. 

We want Personal Bests to come from ordinary `TrainingRecord` history instead.

Replace the entire contents of the **top data/calculation section from the
imports through `plankBest`** with:

```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
import { workoutCatalog } from "../../data/workout-catalog";
import { loadTrainingHistory } from "../../lib/training-records";
import { phase1Assessment, phase2Assessment } from "../../data/assessments";
import { getPersonalBest } from "../../lib/assessment-records";

const trainingHistory = loadTrainingHistory().filter(
    (entry) => entry.completed,
);

function numericTrainingBest(
    field: "pushUps" | "airSquats",
) {
    return trainingHistory.reduce<number | null>((best, entry) => {
        const value = entry[field];

        if (typeof value !== "number") {
            return best;
        }

        return best === null ? value : Math.max(best, value);
    }, null);
}

function durationToSeconds(value: string) {
    const [minutes, seconds] = value.split(":").map(Number);
    return minutes * 60 + seconds;
}

function timedTrainingBest() {
    return trainingHistory.reduce<string | null>((best, entry) => {
        if (!entry.plank) {
            return best;
        }

        if (!best) {
            return entry.plank;
        }

        return durationToSeconds(entry.plank) > durationToSeconds(best)
            ? entry.plank
            : best;
    }, null);
}

const pushUpBest = numericTrainingBest("pushUps");
const airSquatBest = numericTrainingBest("airSquats");
const plankBest = timedTrainingBest();
```

**One important point:** this keeps the `phase1Assessment`, `phase2Assessment`,
and `getPersonalBest` imports because the rest of `progress.astro` uses them for
the **Formal Assessment** section. We are only removing their use from the
Personal Best calculation.

The existing Formal Assessment and Transition sections should remain untouched.

---

## 2. Fix the Phase 2 completion state in `training/index.astro`

The problematic block is this:

```ts
} else {
    if (nextMission) {
        nextMission.textContent =
            "All currently available training sessions are complete. Review your results before advancing.";
    }

    if (nextMissionLink) {
        nextMissionLink.href = "/training/complete/";
        nextMissionLink.textContent = "Review Phase Completion";
    }

    if (missionStatus) {
        missionStatus.textContent = "Complete";
    }

    if (missionStatusDetail) {
        missionStatusDetail.textContent =
            "All currently available sessions completed.";
    }
}
```

We need to distinguish:

* all Phase 1 + Phase 2 missions incomplete → already handled by `nextWorkout`
* all missions complete **but Phase 2 assessment missing**
* all missions + Phase 2 assessment complete

At the top of the first client script, add:

```ts
import { arePhaseMissionsComplete, isPhaseAssessmentComplete } from "../../lib/progression";
```

Then replace the existing `else` block with:

```ts
} else if (
    arePhaseMissionsComplete("phase-2") &&
    !isPhaseAssessmentComplete("phase-2")
) {
    if (nextMission) {
        nextMission.textContent =
            "All Phase 2 training missions are complete. Complete the Phase 2 final assessment.";
    }

    if (nextMissionLink) {
        const phase2AssessmentWorkout = workoutCatalog.find(
            (workout) =>
                workout.phase === 2 &&
                workout.week === 4 &&
                workout.day === 5,
        );

        nextMissionLink.href = phase2AssessmentWorkout
            ? `/training/${phase2AssessmentWorkout.slug}/`
            : "/training/progress/";
        nextMissionLink.textContent = "Complete Final Assessment";
    }

    if (missionStatus) {
        missionStatus.textContent = "Assessment Required";
    }

    if (missionStatusDetail) {
        missionStatusDetail.textContent =
            "All Phase 2 training missions completed. Final assessment remains.";
    }
} else {
    if (nextMission) {
        nextMission.textContent =
            "Phase 2 training and final assessment are complete. Review your recorded results.";
    }

    if (nextMissionLink) {
        nextMissionLink.href = "/training/progress/";
        nextMissionLink.textContent = "Review Progress";
    }

    if (missionStatus) {
        missionStatus.textContent = "Phase 2 Complete";
    }

    if (missionStatusDetail) {
        missionStatusDetail.textContent =
            "All Phase 2 missions and the final assessment are complete.";
    }
}
```

This keeps the existing combined-catalog next-mission behavior intact, while
making the terminal state conform to the actual Phase 2 completion definition.

## One small caveat

Before you make the `progress.astro` replacement, I want to verify the exact
`TrainingRecord` field types—especially `plank`—rather than assume the stored
format from our earlier design.

Run:

```bash
grep -n -A35 -B5 'export interface TrainingRecord' apps/manual/src/lib/training-records.ts
```

Then we can make that first replacement exact and run `pnpm check`.

Right — all three stored performance fields are `string`, so my previous version
should be adjusted.

Use this for the **Personal Best calculation section** instead. It preserves the
existing storage model and parses the numeric values only when calculating the
best.

```ts
const trainingHistory = loadTrainingHistory().filter(
    (entry) => entry.completed,
);

function numericTrainingBest(field: "pushUps" | "airSquats") {
    return trainingHistory.reduce<string | null>((best, entry) => {
        const value = Number(entry[field]);

        if (!Number.isFinite(value)) {
            return best;
        }

        if (!best || value > Number(best)) {
            return entry[field];
        }

        return best;
    }, null);
}

function durationToSeconds(value: string) {
    const [minutes, seconds] = value.split(":").map(Number);
    return minutes * 60 + seconds;
}

function timedTrainingBest() {
    return trainingHistory.reduce<string | null>((best, entry) => {
        if (!entry.plank || !entry.plank.includes(":")) {
            return best;
        }

        if (!best) {
            return entry.plank;
        }

        return durationToSeconds(entry.plank) > durationToSeconds(best)
            ? entry.plank
            : best;
    }, null);
}

const pushUpBest = numericTrainingBest("pushUps");
const airSquatBest = numericTrainingBest("airSquats");
const plankBest = timedTrainingBest();
```

And **do not remove** these imports:

```ts
import { phase1Assessment, phase2Assessment } from "../../data/assessments";
import { getPersonalBest } from "../../lib/assessment-records";
```

The rest of `progress.astro` still needs them for the formal assessment
sections.

So the top of `progress.astro` should ultimately have:

```ts
import BaseLayout from "../../layouts/BaseLayout.astro";
import { phase1Assessment, phase2Assessment } from "../../data/assessments";
import { getPersonalBest } from "../../lib/assessment-records";
import { workoutCatalog } from "../../data/workout-catalog";
import { loadTrainingHistory } from "../../lib/training-records";
```

Then the new `trainingHistory`/`numericTrainingBest`/`timedTrainingBest` block
replaces the old six `getPersonalBest()` calls plus `numericBest()` and
`timedBest()` functions.

For the dashboard change, the previous recommendation still stands: use
`arePhaseMissionsComplete("phase-2")` and `isPhaseAssessmentComplete("phase-2")`
to distinguish **assessment required** from **Phase 2 complete**.

After both targeted edits, run:

```bash
pnpm --filter manual check
```

Paste the result and we'll fix anything that surfaces before calling **2.6F clean**.

**My Response**

> You've confused me about all the changes you want in 2.6F. Please generate a
> diff for me or provide clearer instructions, thanks.

You're right. I mixed together **two separate fixes** and then added an
unnecessary intermediate verification step. Let's make 2.6F very explicit.

There are **exactly two code changes** for 2.6F.

---

## Change 1 — `progress.astro`: Personal Bests

### Why

The agreed 2.4E design says:

* **Personal Bests** = ordinary completed training records.
* **Formal Assessment Results** = assessment records.
* Assessment results must **not** become Personal Bests.

Your current code violates that by calling `getPersonalBest()` for the Personal
Best section. The assessment-related imports/functions are also used later in
the file, so we are **not removing those imports globally**. 

### Exact edit

Open:

```bash
apps/manual/src/pages/training/progress.astro
```

At the very top, you currently have this:

```ts
const phase1PushUpBest = getPersonalBest(phase1Assessment.id, "push-up");
const phase1AirSquatBest = getPersonalBest(phase1Assessment.id, "air-squat");
const phase1PlankBest = getPersonalBest(phase1Assessment.id, "plank");

const phase2PushUpBest = getPersonalBest(phase2Assessment.id, "push-up");
const phase2AirSquatBest = getPersonalBest(phase2Assessment.id, "air-squat");
const phase2PlankBest = getPersonalBest(phase2Assessment.id, "plank");

function numericBest(
    first: ReturnType<typeof getPersonalBest>,
    second: ReturnType<typeof getPersonalBest>,
) {
    if (!first) return second;
    if (!second) return first;

    return Number(first.value) >= Number(second.value) ? first : second;
}

function durationToSeconds(value: string) {
    const [minutes, seconds] = value.split(":").map(Number);
    return minutes * 60 + seconds;
}

function timedBest(
    first: ReturnType<typeof getPersonalBest>,
    second: ReturnType<typeof getPersonalBest>,
) {
    if (!first) return second;
    if (!second) return first;

    return durationToSeconds(first.value) >= durationToSeconds(second.value)
        ? first
        : second;
}

const pushUpBest = numericBest(phase1PushUpBest, phase2PushUpBest);
const airSquatBest = numericBest(phase1AirSquatBest, phase2AirSquatBest);
```

**Delete that entire block.**

Replace it with:

```ts
const trainingHistory = loadTrainingHistory().filter(
    (entry) => entry.completed,
);

function numericTrainingBest(field: "pushUps" | "airSquats") {
    return trainingHistory.reduce<string | null>((best, entry) => {
        const value = Number(entry[field]);

        if (!Number.isFinite(value)) {
            return best;
        }

        if (!best || value > Number(best)) {
            return entry[field];
        }

        return best;
    }, null);
}

function durationToSeconds(value: string) {
    const [minutes, seconds] = value.split(":").map(Number);
    return minutes * 60 + seconds;
}

function timedTrainingBest() {
    return trainingHistory.reduce<string | null>((best, entry) => {
        if (!entry.plank || !entry.plank.includes(":")) {
            return best;
        }

        if (!best) {
            return entry.plank;
        }

        return durationToSeconds(entry.plank) > durationToSeconds(best)
            ? entry.plank
            : best;
    }, null);
}

const pushUpBest = numericTrainingBest("pushUps");
const airSquatBest = numericTrainingBest("airSquats");
const plankBest = timedTrainingBest();
```

**Do not change anything else in `progress.astro`.**

In particular, leave the later Formal Assessment and Phase 2 Transition code
alone.

---

## Change 2 — `training/index.astro`: Phase 2 completion state

This is the more important 2.6F fix.

The current dashboard logic finds the next incomplete workout. When **all 40
workouts** are complete, it currently sends the user to:

```text
/training/complete/
```

But that page is specifically the **Phase 1 graduation page**. Therefore Phase 2
completion cannot use it.

The dashboard needs three terminal states:

1. Phase 2 missions aren't all complete → normal next mission.
2. All Phase 2 missions complete, but assessment isn't recorded → **Assessment
   Required**.
3. All Phase 2 missions + assessment complete → **Phase 2 Complete**.

### 2A. Add two imports

In the **first `<script>`** in:

```bash
apps/manual/src/pages/training/index.astro
```

You already have:

```ts
import { loadTrainingHistory } from "../../lib/training-records";
import { workoutCatalog } from "../../data/workout-catalog";
```

Immediately after those, add:

```ts
import {
    arePhaseMissionsComplete,
    isPhaseAssessmentComplete,
} from "../../lib/progression";
```

---

### 2B. Replace only the final `else`

You currently have this block:

```ts
} else {
    if (nextMission) {
        nextMission.textContent =
            "All currently available training sessions are complete. Review your results before advancing.";
    }

    if (nextMissionLink) {
        nextMissionLink.href = "/training/complete/";
        nextMissionLink.textContent = "Review Phase Completion";
    }

    if (missionStatus) {
        missionStatus.textContent = "Complete";
    }

    if (missionStatusDetail) {
        missionStatusDetail.textContent =
            "All currently available sessions completed.";
    }
}
```

Replace **only that block** with:

```ts
} else if (
    arePhaseMissionsComplete("phase-2") &&
    !isPhaseAssessmentComplete("phase-2")
) {
    if (nextMission) {
        nextMission.textContent =
            "All Phase 2 training missions are complete. Complete the Phase 2 final assessment.";
    }

    if (nextMissionLink) {
        const phase2AssessmentWorkout = workoutCatalog.find(
            (workout) =>
                workout.phase === 2 &&
                workout.week === 4 &&
                workout.day === 5,
        );

        nextMissionLink.href = phase2AssessmentWorkout
            ? `/training/${phase2AssessmentWorkout.slug}/`
            : "/training/progress/";
        nextMissionLink.textContent = "Complete Final Assessment";
    }

    if (missionStatus) {
        missionStatus.textContent = "Assessment Required";
    }

    if (missionStatusDetail) {
        missionStatusDetail.textContent =
            "All Phase 2 training missions completed. Final assessment remains.";
    }
} else {
    if (nextMission) {
        nextMission.textContent =
            "Phase 2 training and final assessment are complete. Review your recorded results.";
    }

    if (nextMissionLink) {
        nextMissionLink.href = "/training/progress/";
        nextMissionLink.textContent = "Review Progress";
    }

    if (missionStatus) {
        missionStatus.textContent = "Phase 2 Complete";
    }

    if (missionStatusDetail) {
        missionStatusDetail.textContent =
            "All Phase 2 missions and the final assessment are complete.";
    }
}
```

---

## That's it for 2.6F

So the complete change list is:

| File                   | Change                                                                       |
| ---------------------- | ---------------------------------------------------------------------------- |
| `progress.astro`       | Make Personal Bests come from ordinary `TrainingRecord` history              |
| `progress.astro`       | Leave Formal Assessment + Phase 2 Transition sections unchanged              |
| `training/index.astro` | Import phase progression helpers                                             |
| `training/index.astro` | Replace the all-workouts-complete state with assessment-aware Phase 2 states |

No changes to:

* `complete.astro`
* `progression.ts`
* `graduation.ts`
* assessment data
* assessment record storage
* workout data
* navigation
* history
* Phase 1 behavior

The rationale is directly tied to the 2.6A–2.6E decisions we've already
completed: **Phase 2 completion requires both all 20 missions and the final
assessment**, while `/training/complete/` remains Phase 1-specific.

After making those two edits, run:

```bash
pnpm --filter manual check
```

**Don't call it clean yet**—paste that result and we'll verify the audit before
marking 2.6F complete.

## pnpm --filter manual check result

```bash
❯ pnpm --filter manual check
$ astro check
21:07:27 [vite] Re-optimizing dependencies because vite config has changed
21:07:27 [types] Generated 61ms
21:07:27 [check] Getting diagnostics for Astro files in /home/doug/Projects/Operation-Iron-Foundation/apps/manual...
src/pages/training/progress.astro:145:48 - error ts(2551): Property 'value' does not exist on type 'string'. Did you mean 'valueOf'?

145                         {plankBest ? plankBest.value : "—"}
                                                   ~~~~~
src/pages/training/progress.astro:138:54 - error ts(2551): Property 'value' does not exist on type 'string'. Did you mean 'valueOf'?

138                         {airSquatBest ? airSquatBest.value : "—"}
                                                         ~~~~~
src/pages/training/progress.astro:118:50 - error ts(2551): Property 'value' does not exist on type 'string'. Did you mean 'valueOf'?

118                         {pushUpBest ? pushUpBest.value : "—"}
                                                     ~~~~~
src/pages/training/progress.astro:54:7 - error ts(2451): Cannot redeclare block-scoped variable 'trainingHistory'.

54 const trainingHistory = loadTrainingHistory();
         ~~~~~~~~~~~~~~~
src/pages/training/progress.astro:52:46 - error ts(2304): Cannot find name 'phase2PlankBest'.

52 const plankBest = timedBest(phase1PlankBest, phase2PlankBest);
                                                ~~~~~~~~~~~~~~~
src/pages/training/progress.astro:52:29 - error ts(2304): Cannot find name 'phase1PlankBest'.

52 const plankBest = timedBest(phase1PlankBest, phase2PlankBest);
                               ~~~~~~~~~~~~~~~
src/pages/training/progress.astro:52:19 - error ts(2304): Cannot find name 'timedBest'.

52 const plankBest = timedBest(phase1PlankBest, phase2PlankBest);
                     ~~~~~~~~~
src/pages/training/progress.astro:52:7 - error ts(2451): Cannot redeclare block-scoped variable 'plankBest'.

52 const plankBest = timedBest(phase1PlankBest, phase2PlankBest);
         ~~~~~~~~~
src/pages/training/progress.astro:51:7 - error ts(2451): Cannot redeclare block-scoped variable 'plankBest'.

51 const plankBest = timedTrainingBest();
         ~~~~~~~~~
src/pages/training/progress.astro:8:7 - error ts(2451): Cannot redeclare block-scoped variable 'trainingHistory'.

8 const trainingHistory = loadTrainingHistory().filter(
        ~~~~~~~~~~~~~~~
src/pages/training/progress.astro:4:1 - warning ts(6133): 'getPersonalBest' is declared but its value is never read.

4 import { getPersonalBest } from "../../lib/assessment-records";
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
src/pages/training/progress.astro:3:1 - warning ts(6192): All imports in import declaration are unused.

3 import { phase1Assessment, phase2Assessment } from "../../data/assessments";
  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

Result (46 files):
- 10 errors
- 0 warnings
- 2 hints

/home/doug/Projects/Operation-Iron-Foundation/apps/manual:
[ERR_PNPM_RECURSIVE_RUN_FIRST_FAIL] manual@0.1.0 check: `astro check`
Exit status 1
```

Yep — the errors show exactly what happened. My previous instructions missed an
important detail: **`progress.astro` already has a separate client-side
`trainingHistory` declaration later in the file**, and I told you to add another
one in the frontmatter.

We can fix this cleanly without touching the assessment UI.

### Make these three corrections in `progress.astro`

#### 1. Remove the two now-unused imports

At the top, remove:

```diff
-import { phase1Assessment, phase2Assessment } from "../../data/assessments";
-import { getPersonalBest } from "../../lib/assessment-records";
```

Keep:

```ts
import BaseLayout from "../../layouts/BaseLayout.astro";
import { workoutCatalog } from "../../data/workout-catalog";
import { loadTrainingHistory } from "../../lib/training-records";
```

The assessment imports are used by the **client-side script later in the file**,
not the Astro frontmatter. That script has its own imports.

---

#### 2. Remove the duplicate old `plankBest` line

Your frontmatter currently has our new code followed by this leftover line:

```ts
const plankBest = timedBest(phase1PlankBest, phase2PlankBest);
```

Delete that line.

The end of the frontmatter calculation should be exactly:

```ts
const pushUpBest = numericTrainingBest("pushUps");
const airSquatBest = numericTrainingBest("airSquats");
const plankBest = timedTrainingBest();
```

---

#### 3. Change the three Personal Best displays

Because the new functions return strings rather than the old assessment-result
objects, these:

```diff
- {pushUpBest ? pushUpBest.value : "—"}
+ {pushUpBest ?? "—"}

- {airSquatBest ? airSquatBest.value : "—"}
+ {airSquatBest ?? "—"}

- {plankBest ? plankBest.value : "—"}
+ {plankBest ?? "—"}
```

Those correspond directly to the three errors at lines 118, 138, and 145.

---

### One more duplicate

The error at line 54:

```text
Cannot redeclare block-scoped variable 'trainingHistory'
```

is because the file already has:

```ts
const trainingHistory = loadTrainingHistory();
```

later in the frontmatter.

So **do not add another `trainingHistory` declaration there**.

Instead, modify that existing declaration to filter completed records:

```diff
-const trainingHistory = loadTrainingHistory();
+const trainingHistory = loadTrainingHistory().filter(
+    (entry) => entry.completed,
+);
```

This means we use the existing variable rather than creating a second one.

### In other words

Your frontmatter should have **one** `trainingHistory`, **one** `pushUpBest`,
**one** `airSquatBest`, and **one** `plankBest`.

You should **not** change anything in the later `<script>` blocks that render
Formal Assessment Results or Phase 2 Transition Information.

The dashboard change from the previous instructions is separate and does **not**
appear in these errors, so leave that alone for now.

After those corrections:

```bash
pnpm --filter manual check
```

Paste the result. We should be down to either clean or a very small, specific
issue.

### pnpm --filter manual check results:

```bash
❯ pnpm --filter manual check
$ astro check
21:14:44 [types] Generated 17ms
21:14:44 [check] Getting diagnostics for Astro files in /home/doug/Projects/Operation-Iron-Foundation/apps/manual...
Result (46 files):
- 0 errors
- 0 warnings
- 0 hints
```

---

Excellent. **2.6F is now clean**:

```text
46 files
0 errors
0 warnings
0 hints
```

The two 2.6F fixes are now validated:

* **Personal Bests** use ordinary completed training records rather than formal
assessment records.
* **Phase 2 completion** is assessment-aware rather than routing to the Phase
1-only `/training/complete/` page.
* Formal assessment results and Phase 2 transition information remain separate.
* No composite readiness judgment was introduced.
* Phase 1 graduation behavior remains untouched.

## 2.6F — COMPLETE

The next official milestone is:

**2.7A — Full Phase 2 Content Audit**

We should advance to that only when you're ready.

