# 2.6C — Phase Transition UX - Results

Now we define **how the trainee experiences the transition from Phase 2 into the
next phase**.

The key constraint from 2.6A–2.6B is that the UI should communicate **completion
and readiness evidence**, without inventing a composite readiness score or
pretending the system can make a fitness judgment from a few measurements.

## Proposed transition experience

When Phase 2 is complete, the trainee should see a dedicated **Phase 2
Completion / Transition** state containing:

**1. Completion status**

A clear statement that Phase 2 is complete, based on:

* all 20 Phase 2 missions completed
* Phase 2 assessment completed

**2. Assessment summary**

Show the final Phase 2 assessment results, preserving the existing result types:

* Push-Ups
* Inverted Rows
* Air Squats — 2-minute result
* Plank
* Work Capacity — rounds + additional reps

For Inverted Rows, preserve the recorded modification/body-position information.

**3. Readiness evidence**

Rather than displaying something like `READINESS: 87%`, present the evidence as
separate items:

* Training sequence completed
* Assessment completed
* Movement modifications recorded where applicable
* Work-capacity result recorded

This is consistent with the 2.6B readiness model.

**4. Next Phase**

If a subsequent phase exists, provide a clear transition action such as:

> **Proceed to Phase 3**

with the next phase identified by name.

The transition should be informational/action-oriented rather than a "you
passed" judgment.

**5. No premature transition**

If Phase 2 is incomplete, the same destination should instead explain what
remains:

* incomplete Phase 2 missions
* missing Phase 2 assessment

The trainee should remain in Phase 2 until the 2.6A completion definition is
satisfied.

## Important architectural point

I **would not repurpose `/training/complete/` yet**.

We already discovered that it is specifically the Phase 1 graduation page and is
backed by the Phase 1-only graduation model. Phase 2 transition UX should be
designed around the progression architecture rather than forcing Phase 2 into
that existing Phase 1 endpoint.

That also keeps the milestone boundaries clean:

* **2.6A:** Defines when Phase 2 is complete.
* **2.6B:** Defines what readiness evidence means.
* **2.6C:** Defines how completion/readiness/next phase are presented.
* **2.6D:** Implements the progression logic.
* **2.6E:** Tests it across the full program.
* **2.6F:** Audits the resulting UX.

## Proposed 2.6C definition

> **Phase 2 transition UX will clearly communicate completion of the Phase 2
> training sequence and assessment, present the resulting assessment evidence
> without a composite readiness score or arbitrary performance judgment,
> preserve relevant assessment modifications and conditions, and provide an
> explicit path toward the next training phase when one exists. Incomplete Phase
> 2 training or assessment requirements will remain visible and will prevent the
> Phase 2 transition state from being presented as complete.**

If you agree with that definition, **2.6C is complete**, and we'll move to
**2.6D — Progression Logic**, where we can inspect the existing progression
implementation and determine the smallest change needed to support Phase 2.

