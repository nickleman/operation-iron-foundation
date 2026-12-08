# Phase 4 — Design

Date: 2026-12-07
Status: Approved 2026-12-07

## Intent

Doug has finished (or is finishing) Phases 1–3 of Operation Iron Foundation.
A personal trainer recommended a list of movements, many of them loaded with
free weights. Phase 4 continues the program using the Phase 3 weekly
structure and works those movements in. It is the first phase to use
external load.

Phase 4 has to keep the lesson from Phase 2: targets are **calibrated to
Doug's measured capacity** and **progress inside the phase** without him
editing numbers by hand. For bodyweight work that means scaling from the
Phase 3 assessments and the Phase 4 checkpoint, the same way Phase 3 works.
For loaded work it means a rep range and a clear rule for when to move up a
weight (double progression).

### Trainer's list → Phase 4 exercises

| Trainer said | Phase 4 exercise (slug) | Load |
|---|---|---|
| Lateral lunges | `lateral-lunge` | bodyweight → goblet kettlebell |
| Bulgarian split squats | `bulgarian-split-squat` | bodyweight → dumbbells / goblet kettlebell |
| Russian twists | `russian-twist` | bodyweight → light kettlebell |
| Side taps | `side-heel-tap`: lying oblique heel taps, paired with Russian twists (trainer's exact meaning unknown; inferred from its neighbors in the list) | bodyweight |
| Arnold press | `arnold-press` | one kettlebell per arm, or dumbbells |
| Split squat with bi curl | `split-squat-curl` | 10 lb dumbbell pair |
| Squat overhead press | `squat-press` | dumbbell pair or goblet kettlebell |
| Turkish get up | `turkish-get-up` | light kettlebell, low reps as skill practice |
| Tri ext | `triceps-extension` | one kettlebell, held overhead |
| Front and lateral raises | `front-raise`, `lateral-raise` | 10 lb dumbbells or 5 lb kettlebell |
| Pull ups | **not included**: no pull-up bar. Pulling is covered by inverted rows (already in the program) plus Yates rows | — |
| Wide flies | `floor-fly` | 10 lb dumbbell pair, lying on the floor (no bench) |
| Pull overs | `pullover` | one kettlebell or dumbbell, lying on the floor |
| Plank shoulder taps or foot taps | `plank-shoulder-tap` (foot taps listed as an alternative in the exercise entry) | bodyweight |
| Side plank or plank to side plank | `plank-to-side-plank` (`side-plank` already exists) | bodyweight |
| Side plank hip taps | `side-plank-hip-tap` | bodyweight |
| Side plank reach unders | `side-plank-reach-under` | bodyweight |
| Single leg dead lift | `single-leg-deadlift` | bodyweight → one kettlebell |
| Yates row | `yates-row` | dumbbell pair or kettlebells, underhand grip |

That makes 19 new exercises, numbered 20–38 in `exercises.json`.

### Equipment available

- Dumbbells: one pair at 10 lb and one pair at 20 lb.
- Kettlebells: 10, 15, 20, 25, 35 and 45 lb, plus possibly a 5 lb.
- No pull-up bar.

Prescriptions should only name weights from this list. Nothing in Phase 4
should *require* the 5 lb kettlebell; the 10 lb dumbbells are the fallback.

## Goals

- 30 workouts (6 weeks × 5 days) in `app/data/phase-4.json`, following
  Phase 3's weekly pattern:
  - Day 1 Strength-Endurance
  - Day 2 Lower Body + Durability
  - Day 3 Recovery & Mobility
  - Day 4 Upper Body + Trunk Durability
  - Day 5 Work Capacity
  - Week 3 Day 5 is the **Phase 4 Checkpoint**.
  - Week 6 Days 4 and 5 are the **Phase 4 Assessments** (Strength and Capacity).
- Bodyweight prescriptions use `basis`, with `assessmentId` set to the
  Phase 3 assessments. In weeks 4–6 they also set `preferAssessmentId:
  "phase-4-checkpoint"`, mirroring Phase 3.
- Loaded prescriptions show which implement and weight to use, plus a rep
  range, e.g. "3 × 8–12 reps · 15 lb kettlebell". Block notes or exercise
  notes state the move-up rule.
- 19 new exercise entries, written to the same standard as the existing 19:
  setup, execution, common mistakes, coach tips, regressions, progressions.
- Phase 4 entry in `phases.json`. Phase 4 assessments in `assessments.json`.
  `load_workouts_to_db.py` loads `phase-4.json`.
- Exercises without an illustration render cleanly.

## Non-goals

- **Logging the weight used** (option B from the conversation). The workout
  tells Doug what to use, and he keeps track himself, e.g. in notes.
  Nothing in this design should make B harder to add later.
- Pull-ups or any other exercise that needs equipment Doug doesn't have.
- Loaded exercises in the assessments. Phase 4 assessments use the same
  bodyweight tests as Phase 3 so the results can be compared across phases.
- Drawing illustrations for the new exercises.

## Anti-goals (failure even if it "works")

- Hardcoded bodyweight targets that ignore Doug's Phase 3 results (the
  Phase 2 complaint).
- Weights that skip ahead of what's reasonable for someone new to loaded
  training, or that name equipment Doug doesn't own.
- Breaking how Phases 1–3 render. All model additions are optional fields
  with defaults; existing JSON must load and render unchanged.
- A session so long, or with so many new movements at once, that technique
  suffers. Phase 3 sessions run about 30 minutes; Phase 4 should stay near
  30–40.

## Approaches considered

1. **Keep the Phase 3 weekly structure and work the new movements into
   the matching days.** *(Chosen by Doug.)* The flow is familiar, the
   checkpoint and assessment re-scaling work unchanged, and only content
   plus two small model fields are needed.
2. **A new weekly pattern built around the weights** (e.g. three weighted
   full-body days and one conditioning day). More of a "new program" feel,
   but it moves away from the structure the assessment scaling was built
   around.
3. **Keep Phase 4 mostly bodyweight and put the trainer's movements in
   the optional add-on sessions.** Least work, but it sidelines the
   trainer's advice. Rejected.

## Model changes (decided)

On `ExercisePrescription` (`app/models/training.py`), both optional with
default `None`:

- `target_max: int | None` (alias `targetMax`), the top of a rep range. When
  set, `target` is the bottom: rendered as `target–targetMax`.
- `load: PrescriptionLoad | None`, a new model with three fields:
  - `implement`: `"kettlebell"` or `"dumbbell"`
  - `weight: int`, in lb
  - `count: int = 1`, how many of that implement (2 for a pair of dumbbells)

  Renders as "15 lb kettlebell" or "2 × 10 lb dumbbells".

`ExerciseUnit` and `PrescriptionType` stay as they are. Loaded work uses
`type: "fixed"` and `unit: "reps"`. Some loaded holds and carries could use
`unit: "seconds"`, but none are in scope.

## Rendering changes (decided)

- **`partials/workout-block.jinja`:** build the target string with the
  range when `target_max` is set, and append the load. Scaled
  (`basis`) prescriptions keep their current path. Range and load are not
  combined with `basis` in Phase 4 content.
- **`partials/supplemental-session.jinja`:** same range and load handling.
- **`exercise/detail.jinja`:** wrap the illustration `<figure>` in
  `{% if exercise.illustration %}`, and quote the `src` and `alt`
  attributes. They are currently unquoted, which breaks any alt text
  containing spaces.

## Progression (builder's call, within these rules)

- **Bodyweight:** like Phase 3, raise `basis.percent` week to week and
  re-base on the checkpoint in weeks 4–6.
- **Loaded, double progression:**
  - Each loaded exercise gets a rep range (usually 8–12; 5–8 for
    Bulgarian split squats and single-leg deadlifts early on; 1–3 per side
    for Turkish get-ups).
  - When every set reaches the top of the range with clean form, move up
    one weight next session.
  - Across weeks, volume grows through sets and rounds, not by raising the
    prescribed weight.
  - The prescribed weight is the **suggested starting weight**. Later
    weeks keep it as the reference, and the notes say "or the weight
    you've progressed to". Hardcoding weight jumps in later weeks would
    clash with what Doug actually progressed to.
- **New-movement introduction:**
  - At most two or three new movements per session in weeks 1–2.
  - Turkish get-ups start in supplemental or skill slots, unloaded or very
    light, before they appear under load.
- **Recovery days:** stay bodyweight. The new mobility-friendly moves can
  appear there (e.g. lateral lunge holds, side-plank reach-unders at low
  volume).

## Suggested starting weights (builder's call; conservative)

| Exercise | Start |
|---|---|
| Arnold press | 10 lb kettlebell per arm, one arm at a time, or the 10 lb dumbbell pair |
| Lateral / front raise | 10 lb dumbbells, partial range if needed; regression: 5 lb kettlebell if it exists |
| Triceps extension | 15 lb kettlebell |
| Yates row | 20 lb dumbbell pair |
| Pullover | 15 lb kettlebell |
| Floor fly | 10 lb dumbbell pair |
| Split squat with curl | 10 lb dumbbell pair |
| Squat-to-press | 10 lb dumbbell pair |
| Single-leg deadlift | bodyweight in weeks 1–2, then 20 lb kettlebell |
| Bulgarian split squat | bodyweight in weeks 1–2, then 20 lb dumbbell pair or 25 lb goblet kettlebell |
| Lateral lunge | bodyweight, then 15–20 lb goblet kettlebell |
| Russian twist | bodyweight, then 10 lb kettlebell |
| Turkish get-up | unloaded or a shoe balanced on the fist, then 10 lb kettlebell |

## Assessments

- **`phase-4-checkpoint`** (Week 3 Day 5): push-up max, air squat (2 min)
  and plank max, the same as `phase-3-checkpoint`.
- **`phase-4-assessment-strength`** (Week 6 Day 4): push-up, inverted row,
  air squat (2 min) and plank, the same as Phase 3.
- **`phase-4-assessment-capacity`** (Week 6 Day 5):
  - A 12-minute `phase-4-work-capacity` circuit, recorded as rounds plus
    reps. The circuit may include the new **bodyweight** movements. Loaded
    movements are kept out so the results stay comparable.
  - A wall-sit max.

These need no changes to `AssessmentRecord`.

## Files touched

- `app/models/training.py`: `PrescriptionLoad`, plus `target_max` and `load` on
  `ExercisePrescription`.
- `app/templates/partials/workout-block.jinja`,
  `partials/supplemental-session.jinja` and `exercise/detail.jinja`.
- `app/data/exercises.json`: 19 new entries with `illustration` omitted.
- `app/data/phase-4.json` (new), `phases.json` and `assessments.json`.
- `app/scripts/load_workouts_to_db.py`: load `phase-4.json`.
- Tests:
  - model tests for the new fields
  - render tests for range and load, and for an exercise with no illustration
  - Phase 4 seed data validates and loads in `seed_database` (`tests/helpers.py`)
  - Phase 4 bodyweight targets scale from the Phase 3 assessments

## Left to the builder

- Exact exercise selection per day within the rules above.
- Sets, rounds, rest and percentages week by week.
- Exercise entry wording.
- Coach tips and mission text for each workout, matching Phase 3's voice.

## Resolved questions

- **Side taps:** Doug couldn't remember what was meant. It was listed next
  to Russian twists, so it's taken to be a related oblique move: lying side
  heel taps (`side-heel-tap`), used in trunk work.
