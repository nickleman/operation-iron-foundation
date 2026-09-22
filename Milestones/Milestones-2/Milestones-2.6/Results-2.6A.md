# 2.6A — Phase Completion Definition - Results

**2.6A is a design milestone**, so we'll define the completion rule
first and leave implementation for 2.6B–2.6D.

The important constraint is that Phase 2 should use the **existing progression
architecture**, not introduce a second completion mechanism. Phase 1 completion
already follows the model:

> **Required training missions complete + required phase assessment complete =
> phase complete.**

## 2.6A — Phase 2 Completion Definition

For Phase 2, I recommend defining completion as:

### Phase 2 is complete when both conditions are satisfied

**1. All required Phase 2 training missions are complete**

That means all **20 Phase 2 workouts** must have a completed training record:

* Week 1: 5/5
* Week 2: 5/5
* Week 3: 5/5
* Week 4: 5/5

This includes the recovery sessions because they are part of the defined Phase 2
training sequence.

**2. The Phase 2 final assessment has been completed**

The required Phase 2 assessment is the Week 4 Day 5 assessment containing:

1. Push-Up maximum clean reps
2. Inverted Row maximum clean reps
3. Air Squat maximum clean reps in 2 minutes
4. Plank maximum clean hold
5. 6-minute Phase 2 Work-Capacity Circuit

The assessment record must exist and contain the required results.

### Therefore

Conceptually:

```text
Phase 2 Complete
    =
    All 20 Phase 2 missions complete
    AND
    Phase 2 assessment recorded
```

### What does NOT determine completion

The following should **not** be prerequisites:

* A particular Personal Best
* Improvement by a particular percentage
* Passing a minimum repetition threshold
* A composite score
* A readiness score
* Completing supplemental sessions
* Achieving a particular work-capacity result
* Comparing favorably against Phase 1

That preserves the assessment philosophy established in 2.4: the assessment
records capability and provides transition information; it does not produce a
pass/fail fitness score.

### Important distinction for 2.6B

**Completion and readiness should remain separate concepts.**

2.6A answers:

> **"Did the trainee complete Phase 2?"**

2.6B will answer the different question:

> **"What information should determine whether the trainee is ready to
> transition onward?"**

That lets us preserve the raw assessment results and avoid turning Phase 2
completion into an arbitrary fitness threshold.

## Proposed 2.6A definition

I'd record the milestone specification as:

> **Phase 2 completion requires completion of all required Phase 2 training
> missions and completion of the Phase 2 final assessment. Completion does not
> depend on Personal Bests, minimum performance thresholds, composite scores,
> supplemental sessions, or readiness judgments. The Phase 2 assessment records
> the trainee's end-of-phase capabilities and provides information for
> subsequent progression decisions.**

This gives us a clean contract for the remaining 2.6 milestones:

* **2.6A:** What constitutes completion → defined above
* **2.6B:** What constitutes readiness → next
* **2.6C:** How completion/transition is presented
* **2.6D:** How the logic is implemented
* **2.6E:** Test the complete progression behavior
* **2.6F:** UX audit

If you agree with that definition, we can mark **2.6A complete** and move
directly to **2.6B — Readiness Model**.
