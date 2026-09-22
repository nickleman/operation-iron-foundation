# 2.2 Phase 2 Workout Data

<!--toc:start-->
- [2.2 Phase 2 Workout Data](#22-phase-2-workout-data)
  - [2.2A — Phase 2 Data Model Review](#22a-phase-2-data-model-review)
  - [2.2A - Results](#22a-results)
  - [2.2B — Phase 2 Workout Catalog](#22b-phase-2-workout-catalog)
  - [2.2B - Results](#22b-results)
  - [2.2C — Phase 2 Workout Pages](#22c-phase-2-workout-pages)
  - [2.2C - Results](#22c-results)
  - [2.2D — Phase 2 Workout Content Audit](#22d-phase-2-workout-content-audit)
  - [2.2D - Results](#22d-results)
  - [2.2E — Phase 2 Workout Verification](#22e-phase-2-workout-verification)
  - [2.2E - Results](#22e-results)
<!--toc:end-->

Once 2.1 is locked, actually encode the program.

## 2.2A — Phase 2 Data Model Review

Compare the Phase 2 design against the existing workout types.

Determine whether the existing:

- `Workout`
- `WorkoutBlock`
- `ExercisePrescription`
- `WarmupItem`
- `RecoveryItem`
- `SupplementalSession`

are sufficient.

**Do not modify the model simply because we can.**

Only add/change it if the Phase 2 design requires something Phase 1 didn't.

## 2.2A - Results

[See Results-2.2A](./Results-2.2A.md)

## 2.2B — Phase 2 Workout Catalog

Add the Phase 2 workout definitions.

Keep Phase 1 untouched.

## 2.2B - Results

[See Results-2.2B](./Results-2.2B.md)

## 2.2C — Phase 2 Workout Pages

Make the existing dynamic workout infrastructure render Phase 2 correctly.

This should ideally require very little new infrastructure.

## 2.2C - Results

[See Results-2.2C](./Results-2.2C.md)

## 2.2D — Phase 2 Workout Content Audit

Audit every Phase 2 session for:

- prescriptions
- units
- rest periods
- exercise references
- progression
- duration
- recovery
- supplemental work
- instructions

## 2.2D - Results

[See Results-2.2D](./Results-2.2D.md)

## 2.2E — Phase 2 Workout Verification

Verify the complete Phase 2 dataset against the design specification.

At the end of 2.2:

> **Phase 2 workouts should be real, executable training sessions—not merely
> data entries.**

## 2.2E - Results

[See Results-2.2E](./Results-2.2E.md)

