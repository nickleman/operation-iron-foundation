## Milestone 1.2

We'll build the reusable visual system:

- Field-manual typography
- Olive/khaki/cream palette
- Header and footer
- Mission Brief component
- Coach's Notes component
- Common Mistakes component
- Exercise metadata panels
- Exercise cards
- Section/chapter headers
- Print-friendly styling
- Responsive mobile layout
- Cover-page treatment
- Consistent spacing and borders
- A basic insignia treatment

Then we'll use those components to rebuild the current Push-Up page so it looks like an actual page from Operation Iron Foundation, rather than a Tailwind demo.

### After 1.2

The progression will be:

1.1  Project foundation       ✓
1.2  Field-manual design      ← next
1.3  Exercise page system
1.4  Volume I
1.5  Volume II
1.6  Volume III
1.7  Assessments & logs
1.8  Print/PDF production
1.9  Final polish

## Milestone 1.3 - Exercise Page System

### Milestone 1.3A: the illustration system

Milestone 1.3A will add the illustration system without changing the exercise
data architecture we just established.

The goal is that an illustration becomes a first-class part of an exercise page:

```
exercise data
     │
     ├── exercise information
     │
     └── illustration metadata
              │
              ▼
      ExerciseIllustration
              │
       ┌──────┴──────┐
       │             │
      Web           Print
```

We'll support:

- local images
- responsive sizing
- captions
- alt text
- optional "movement sequence" illustrations
- print-friendly behavior
- a consistent visual frame
- images that don't dominate the text on mobile
- future integration of the polished illustrations you've already made

One thing I want to defer

Don't put all ten illustrations in yet.

Let's first verify that the Push-Up image renders correctly in:

1. Browser desktop
2. Browser mobile
3. Browser print preview

If those three look good, then we'll do 1.3B — Illustration Library, where we
can drop in the remaining nine illustrations and establish the final image
naming/metadata conventions.

That will also give us a good opportunity to make sure the illustrations you
generated—especially the ones where we corrected the exercise numbering and
equipment issue—are all mapped to the correct exercise before we build the
encyclopedia around them.

Current status
1.1  Project foundation             ✓
1.2  Field-manual design system     ✓
1.3  Exercise page system           ✓
1.3A Illustration system            ✓

The important part is that we now have a reusable pipeline:

```
Exercise data
     ↓
ExercisePage
     ↓
Field-manual components
     ↓
Illustration system
     ↓
Browser / Print / PDF
```

And adding an exercise is now primarily content work, rather than another round of page design.

I'd make 1.3B the next step

### Milestone 1.3B — Exercise Illustration Library

We'll add the nine remaining illustrations you already had created:

1. Push-Up ✓
2. Air Squat
3. Walking Lunge
4. Plank
5. Glute Bridge
6. Mountain Climber
7. Bird Dog
8. Dead Bug
9. Side Plank
10. Incline Push-Up

For each one we'll add its metadata to exercises.ts, put the image in the
standardized directory, and verify the generated route.

After that, we can start building the actual Phase 1 Foundations training
material on top of the encyclopedia instead of continuing to work on
infrastructure.

That's where the project should start becoming the field manual you originally
envisioned.

## Milestone 1.4 — Exercise Encyclopedia polish

We're going to add:

1. Exercise index/directory
2. Previous/next exercise navigation
3. Exercise number badges
4. Print-friendly navigation
5. Encyclopedia landing page
6. Better related-exercise links
7. Final exercise-page spacing/polish

The resulting structure will be:

```
Exercise Encyclopedia
│
├── Index
│   ├── 01 Push-Up
│   ├── 02 Air Squat
│   ├── 03 Walking Lunge
│   ├── 04 Plank
│   ├── 05 Glute Bridge
│   ├── 06 Mountain Climber
│   ├── 07 Bird Dog
│   ├── 08 Dead Bug
│   ├── 09 Side Plank
│   └── 10 Incline Push-Up
│
└── Individual Exercise
    ├── Header
    ├── Illustration
    ├── Metadata
    ├── Mission Brief
    ├── Setup
    ├── Standards
    ├── Execution
    ├── Coach's Notes
    ├── Regressions / Progressions
    └── Previous / Next
```

## Milestone 1.5 — Training Plan System

We'll build the system around the constraints we established for your program:

- Phase 1: Foundations
- Starting from a moderate fitness level
- Current baseline of roughly 5 push-ups
- 30-minute morning training window
- Optional 10-minute weekday supplemental sessions
- Equipment-free core program
- Progressive rather than "destroy yourself on day one"
- Printable checkboxes and workout logs
- Field-manual presentation

### The architecture

We'll separate what the workout is from how the workout looks:

```
Phase 1
   │
   ├── Week 1
   │    ├── Day 1
   │    ├── Day 2
   │    ├── Day 3
   │    ├── Day 4
   │    └── Day 5
   │
   ├── Week 2
   │    └── ...
   │
   └── Week 4
        └── ...
             │
             ▼
       Workout data
             │
             ▼
       Workout components
             │
       ┌─────┴─────┐
       ▼           ▼
    Browser       Print/PDF
```

### What 1.5 will add

1. Training-plan data model
2. Reusable workout components
3. The 10-minute supplemental sessions
4. Weekly structure
5. Workout index
6. Printable logs

### Milestone 1.5 substeps

I'd break it into:

1.5    Training data architecture
1.5A   Workout components
1.5B   Phase 1 schedule
1.5C   Printable workout logs
1.5D   Weekly overview
1.5E   Progression / assessment system

### Milestone 1.5a - Workout Components

Milestone 1.5A is where the training pages become real field-manual pages.

We're going to leave the data model alone and build the presentation components
around it. This keeps the architecture clean:

```
phase-1.ts
    │
    ▼
training data
    │
    ▼
WorkoutPage
    ├── WorkoutHeader
    ├── MissionBrief
    ├── Warmup
    ├── WorkoutBlock
    ├── Recovery
    ├── SupplementalSession
    ├── CoachTips
    └── WorkoutNotes
```

One small correction from 1.5: we should resolve exercise slugs back to the
encyclopedia data, rather than displaying the raw "push-up" slug. That is what
makes this a proper integrated system.

### Milestone 1.5b - Phase 1: Foundations

Milestone 1.5B is the actual Phase 1 training program. Since 1.5A is clean, we
can now replace the single test workout with the complete four-week Foundations
progression.

I'm going to keep the program deliberately conservative at the start. The goal
isn't to see how much punishment you can tolerate; it's to establish movement
quality, consistency, and a progression we can build on in Phase 2.

Milestone 1.5B — Phase 1: Foundations

We're going to build:

- 4 weeks
- 5 primary training days per week
- 30-minute primary sessions
- 2 lighter/recovery days
- Optional 10-minute supplemental work on weekdays
- Progressive push-up volume
- Progressive lower-body volume
- Progressive core duration
- A recovery day in the middle of each week
- A weekly assessment at the end of Week 4

The weekly rhythm will be:

MONDAY     Foundation / Full Body
TUESDAY    Lower Body + Core
WEDNESDAY  Recovery / Movement
THURSDAY   Upper Body + Core
FRIDAY     Full Body Conditioning
SATURDAY   Recovery / Optional walking
SUNDAY     Rest

That gives us a sustainable rhythm instead of five consecutive hard days.

### Milestone 1.5c

The goal for Milestone 1.5C is:

1. Replace the temporary target: 1 assessment hack.
2. Add explicit prescription types:
    - fixed
    - maximum
    - timed
    - optional
3. Make the workout UI understand those types.
4. Add a proper Mission Complete section to every workout.
5. Give the user a place to record actual results.
6. Keep the existing visual design intact.

We'll do this incrementally rather than rewriting the training pages.

1.5C is done when
- fixed, maximum, timed, and optional prescriptions exist
- No more target: 1 assessment hack
- Normal workouts render correctly
- Push-up assessment displays MAX
- Plank assessment displays TIMED
- Supplemental work displays OPTIONAL
- Mission Complete appears at the bottom of workout pages
- pnpm check passes
- pnpm build passes

### Milestone 1.5D — Training State Polish

We're going to polish the prescription states and Mission Complete panel without
introducing persistence yet. The goal is a field-manual-quality presentation,
not more functionality.

What 1.5D should look like

Your normal workout:

☐ Push-Up
  3 × 5 reps · Rest 30 sec

Assessment:

☐ Push-Up
  [ MAX ] Maximum clean repetitions

☐ Plank
  [ TIMED ] Maximum clean hold

☐ Air Squat
  1 × 20 reps

And the bottom of the page becomes:

```
┌──────────────────────────────────────────────┐
│ AFTER ACTION REPORT          RECORD & REVIEW │
│ MISSION COMPLETE                            │
├──────────────────────────────────────────────┤
│                                              │
│ Record your results before moving on.       │
│                                              │
│ ☐ Training session completed    Effort ▾    │
│                                              │
│ RESULTS                                      │
│                                              │
│ Push-Ups       Plank        Air Squats       │
│ [    ]         [  :  ]      [    ]           │
│                                              │
│ MISSION NOTES                                │
│ ┌──────────────────────────────────────────┐ │
│ │                                          │ │
│ │                                          │ │
│ └──────────────────────────────────────────┘ │
│                                              │
│ │ Coach's Reminder: Record what you         │
│ │ actually achieved—not what you intended. │
└──────────────────────────────────────────────┘
```

### Milestone 1.5D — Prescription & After-Action Polish

We'll keep this focused on visual/presentation polish and not introduce
persistence yet.

What we're accomplishing in 1.5D

At the end of this milestone, the workout page has a clear hierarchy:

**Training**

> Warm-up → Main Training → Recovery → Optional Training

**Coaching**

> Coach's Tips

**Documentation**

> Mission Complete / After Action Report

And the assessment language now clearly distinguishes:

**Prescribed**

> 3 × 8 reps

**Maximum**

> [ MAX ] Maximum clean repetitions

**Timed**

> [ TIMED ] Maximum clean hold

**Optional**

> [ OPTIONAL ] 3 × 8 reps

That's the point where the workout pages should start feeling like a coherent training manual rather than a collection of components.

### Milestone 1.5E — Persistent Training Records

1.5E is where the After Action Report becomes functional rather than just
printable-looking.

The key architectural choice I recommend: use localStorage for now. It gives us
persistence across page refreshes and browser sessions without introducing a
database, authentication, or a backend. We can replace the storage layer later
without redesigning the workout UI.

**What we're building**

After this milestone, a user can:

- check Training session completed
- select an Effort level
- record:
    - Push-Ups
    - Plank
    - Air Squats
- write Mission Notes
- save the record
- reload the page and have the information restored
- clear the current record

We'll store records per workout, using the workout slug as the key.

For example:

```
iron-foundation:training:week-1-day-1
iron-foundation:training:week-1-day-2
...
```

No server or database yet.

**One limitation we're intentionally accepting**

At this point the records are stored in the browser only.

That means:

- same browser → persists
- page refresh → persists
- browser restart → persists
- different browser → not available
- different computer → not available
- clearing browser site data → removes them

That's intentional for 1.5E.

We don't want to introduce accounts/backend infrastructure until the actual
training-record model has proven itself.

**One thing we're not doing yet**

Notice that the individual workout checkboxes aren't persisted yet.

That's deliberate.

There's an architectural distinction between:

**Workout completion record**

```
Completed
Effort
Assessment results
Mission notes
```

and:

**Exercise execution state**

```
☑ Set 1
☑ Set 2
☐ Set 3
```

We'll address the latter once we're confident the basic record system works.

**1.5E completion criteria**

- training-records.ts exists
- MissionComplete accepts workoutSlug
- Save Record works
- Refresh restores the record
- Different workouts have independent records
- Clear works
- pnpm check passes
- pnpm build passes

Once those are clean, 1.5E is complete. The next logical milestone is 1.6, where
we can build the actual training-history/progress layer on top of these records
rather than continuing to add fields to the workout page.

## Milestone 1.6 — Training History & Progress

Milestone 1.6 should build on the persistent records we just established rather
than adding more complexity to the individual workout pages.

The goal is to turn the records from 1.5E into something the trainee can
actually review and use to measure progress.

We'll build this in three pieces:

1. A reusable training-history data layer.
2. A Training History page showing completed sessions.
3. A Progress page showing the user's assessment numbers over time.

We'll keep everything localStorage-based for now. No database or account system.

### Milestone 1.6A — Progress Visualization.

We've got the important foundation in place now:

- workout completion records persist in localStorage
- Training History displays recorded sessions
- Progress displays assessment results
- navigation exposes both areas

Now we'll make Progress genuinely useful without overbuilding it.

We'll add:

1. Personal-best cards
2. Progress comparison
3. Visual trend bars
4. Assessment history
5. A Mission Brief explaining how to interpret the numbers

We're still going to avoid a charting library. For the amount of data Phase 1
generates, CSS-based visualization is lighter, faster, and fits the field-manual
aesthetic better.

**What you should see**

With no records, Progress remains deliberately simple:

> **Not Enough Data**

Once you've saved a workout assessment, you'll get:

Personal Bests

Push-Ups	Plank	Air Squats
best	best	best

followed by the latest assessment represented as progress bars and then the
complete assessment history.

The important design decision here is that 100% means your personal best, not
some arbitrary fitness standard. That makes the visualization useful from the
very first workout and prevents us from inventing benchmarks before the Phase 1
assessment system is finalized.

Once pnpm check and pnpm build are clean, we'll be ready for 1.6B, where I'd
tackle the next important piece: making the History and Progress pages
understand the actual workout titles and dates across the whole program, rather
than being Phase-1-specific.

### Milestone 1.6B — Central Workout Catalog

For Milestone 1.6B, let's fix the architectural limitation we introduced in 1.6:
the History page currently knows about phase1Workouts directly.

Instead, we'll create a central workout catalog. That gives us one place where
History, Progress, and future phases can resolve:

- workout slug
- title
- phase
- week
- day

Then adding Phase 2 later won't require rewriting the History page.

**What 1.6B accomplishes**

After this milestone, your training record system is no longer structurally tied
to Phase 1.

```
phase-1.ts ──┐
             ├── workout-catalog.ts
phase-2.ts ──┤
             │
phase-3.ts ──┘
                  │
                  ├── Training History
                  ├── Progress
                  └── Future dashboards
```

For now, only Phase 1 exists, but we've removed the dependency that would force
us to rewrite History later.

The next logical milestone after this would be 1.7 — Program Dashboard, where
/training/ evolves from just a list of workouts into a command-center-style view
showing current progress, completed sessions, and the next recommended workout.

## Milestone 1.7 — Training Dashboard.

This is where /training/ starts becoming the actual command center for Operation
Iron Foundation instead of just a list of workouts.

We will not replace your existing Phase 1 workout list. We'll add the dashboard
information above it.

**Milestone 1.7 goals**

The Training Program page will show:

- Current program status
- Sessions completed
- Most recent training session
- Personal-best summary
- Quick links to History and Progress
- The existing Phase 1 workout list
- A clear "Next Mission" section

Because the training records are stored in localStorage, the dashboard will
update automatically as the trainee completes workouts.

**What the dashboard will look like**

At the top:

```
┌──────────────────────────────────────────────────────┐
│ TRAINING COMMAND                                     │
│ MISSION STATUS                                       │
├──────────────────┬──────────────────┬───────────────┤
│ SESSIONS         │ PROGRAM          │ CURRENT       │
│ COMPLETED        │ PROGRESS         │ STATUS        │
│                  │                  │               │
│       0          │       0%         │    READY      │
└──────────────────┴──────────────────┴───────────────┘

┌────────────────────────┐ ┌─────────────────────────┐
│ TRAINING RECORD        │ │ PERFORMANCE RECORD      │
│ TRAINING HISTORY       │ │ PROGRESS                │
└────────────────────────┘ └─────────────────────────┘

┌──────────────────────────────────────────────────────┐
│ MISSION BRIEF                                        │
│ NEXT MISSION                                         │
│ Phase 1, Week 1, Day 1: ...                          │
│                                                      │
│ [ BEGIN TRAINING ]                                   │
└──────────────────────────────────────────────────────┘

PHASE 1
FOUNDATIONS

[ W1 D1  ... ]
[ W1 D2  ... ]
...
```

That should feel much more like the command center of a training manual while
retaining the existing visual language.

Once this is clean, 1.7A can add completion indicators directly to the Phase 1
workout cards, so the trainee can see at a glance which missions are complete.

### Milestone 1.7A — Workout Completion Indicators is a good next step.

We'll enhance the existing Phase 1 cards on /training/ so they show whether each
mission is:

- Complete — completed workout
- Next Mission — first incomplete workout
- Pending — not yet completed

We won't change the workout data or MissionComplete.astro.

You should see something like:

```
┌─────────────────────────────────────────────┐
│ W1 D1                    NEXT MISSION       │
│ Foundation Movement                         │
│ Establish basic movement...                 │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ W1 D2                    PENDING            │
│ Foundation Strength                         │
│ ...                                         │
└─────────────────────────────────────────────┘
```

After completing W1D1:

```
┌─────────────────────────────────────────────┐
│ W1 D1                    COMPLETE            │
│ Foundation Movement                         │
│ ...                                         │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│ W1 D2                    NEXT MISSION       │
│ Foundation Strength                         │
│ ...                                         │
└─────────────────────────────────────────────┘
```

That gives the Phase 1 list a very useful mission progression feel without
turning it into a gamified UI

### 1.7B — Training Dashboard Refinement

Milestone 1.7B will finish the training dashboard by making the workout list
visually communicate progress more clearly and adding a small "Last Mission"
record to the command area.

We should make this incremental rather than replacing the whole page again.

**Result**

Your Training Program page now has three levels of information:

```
TRAINING COMMAND
┌────────────────┬────────────────┬────────────────┐
│ SESSIONS       │ PROGRAM        │ CURRENT        │
│ COMPLETED      │ PROGRESS       │ STATUS         │
│                │                │                │
│       3        │      25%       │ IN PROGRESS    │
│                │                │                │
│                │                │ LAST MISSION   │
│                │                │ Foundation...  │
└────────────────┴────────────────┴────────────────┘

MISSION BRIEF
NEXT MISSION
Phase 1 · Week 2 · Day 1
[ BEGIN TRAINING ]

PHASE 1
FOUNDATIONS

[ W1 D1 ] Foundation Movement       COMPLETE
[ W1 D2 ] Foundation Strength       COMPLETE
[ W1 D3 ] Movement & Stability      COMPLETE
[ W2 D1 ] Progressive Foundation    NEXT MISSION
[ W2 D2 ] ...                       PENDING
```

That gives us a solid Phase 1 command-center experience without adding
unnecessary complexity.

Once this checks and builds cleanly, I'd consider 1.7 complete and move to 1.8,
where we can start addressing the actual Phase 1 program presentation/content
rather than continuing to layer dashboard UI.

## Milestone 1.8 — Phase 1 Training Navigation

The goal here is to make the training program feel like a complete field-manual
section rather than a collection of individual workout pages.

We'll add:

- A clear Phase 1 navigation/header
- Week grouping on the Training Program page
- Better visual distinction between weeks
- A consistent way to move between training sessions
- No changes to your existing completion/history system

We'll keep this focused and incremental, like we've been doing.

For 1.8, let's add the week structure without disturbing the dashboard, quick
actions, mission brief, or completion logic.

**Milestone 1.8 — Week Organization**

The current list is one continuous stack:

> W1D1 → W1D2 → W1D3 → W2D1 → ...

We'll turn that into clearly identified weekly blocks:

> WEEK 1 — FOUNDATION
> W1D1
> W1D2
> W1D3
> 
> WEEK 2 — PROGRESSION
> W2D1
> W2D2
> ...

This will scale automatically as we add more workouts to phase1Workouts.

**What this gives us**

The page should now read much more like a structured training manual:

```
PHASE 1
FOUNDATIONS

┌────┐
│ W1 │  PHASE 1
└────┘  WEEK 1
        ─────────────────────────

        W1 D1   Foundation...
        COMPLETE

        W1 D2   Foundation...
        COMPLETE

        W1 D3   Foundation...
        NEXT MISSION


┌────┐
│ W2 │  PHASE 1
└────┘  WEEK 2
        ─────────────────────────

        W2 D1   Progressive...
        PENDING

        W2 D2   Progressive...
        PENDING
```

And, importantly, we haven't introduced another data structure to maintain. The
weeks are derived from phase1Workouts, which means adding Week 3 later
automatically creates the Week 3 section.

Run the check/build and let me know whether it's clean. Then we'll move to 1.8A,
where I'd suggest we improve the individual workout-to-workout navigation rather
than adding more dashboard elements.

### Milestone 1.8A — Workout-to-Workout Navigation.

The goal is to make it easy to move through the program sequentially without
returning to the Training Program page after every session.

We already have ExerciseNav.astro, but that's for the exercise encyclopedia. We
should keep that separate and create navigation specifically for the training
program.

**1.8A — Training Session Navigation**

We'll add:

- Previous Mission
- Next Mission
- Week/day identification
- A link back to Training Program
- Automatic navigation based on phase1Workouts
- No duplicated workout data

**Expected behavior**

On W1D1:

```
┌─────────────────────────────────────────────────────┐
│                  TRAINING PROGRAM                   │
│                    ALL MISSIONS                     │
│                  Return to Phase 1                  │
├─────────────────────────────────────────────────────┤
│                                         NEXT MISSION │
│                                         W1 D2        │
│                                         Foundation... │
└─────────────────────────────────────────────────────┘
```

On W1D2:

```
┌──────────────────────┬─────────────────┬─────────────┐
│ PREVIOUS MISSION     │ TRAINING PROGRAM│ NEXT MISSION│
│ W1 D1                │ ALL MISSIONS    │ W1 D3       │
│ Foundation...        │ Return to Phase │ Movement... │
└──────────────────────┴─────────────────┴─────────────┘
```

And on the final workout, there will be no "Next Mission" link.

**One deliberate design choice**

I'm not putting completion status into this navigation yet.

The navigation answers one question:

> **Where do I go next?**

The Mission Complete component answers:

> **Did I finish this session?**

And the Training Program dashboard answers:

> **How am I progressing?**

Keeping those responsibilities separate should make the system much easier to
maintain as we add later phases.

Run pnpm check and pnpm build. If both are clean, 1.8A is done, and we'll move
on to 1.8B.

### 1.8B — Training Navigation Polish

This milestone will make the navigation feel more like part of the field manual
and, importantly, make the first/last workout states intentional rather than
leaving an empty third column.

We'll also add a small position indicator so the trainee knows where they are in
the program.

**1.8B completion criteria**

Once clean, check three pages manually:

**First workout**

Verify:

- No Previous Mission link
- Training Program link works
- Next Mission works
- Position says 1 of ...

**Middle workout**

Verify:

- Previous Mission works
- Training Program works
- Next Mission works
- Position is correct

**Final workout**

Verify:

- Previous Mission works
- Training Program works
- No Next Mission link
- Position shows the final number

That completes the training navigation system.

After that, I recommend we move into Milestone 1.9, where we can start
tightening the actual workout-session UX rather than continuing to add
navigation.

## Milestone 1.9 — Workout Session UX

At this point we have the program structure, progress tracking, history,
completion flow, and navigation working. For 1.9, let's improve the actual
workout page experience so the trainee can scan and execute a session more
easily.

We'll keep this focused: no new data model and no changes to the training-record
storage.

**What 1.9 gives us**

The workout page will now have a much clearer flow:

```
┌──────────────────────────────────────────────┐
│ WORKOUT HEADER                               │
│ Week 1 · Day 1                               │
└──────────────────────────────────────────────┘

MISSION BRIEF                         PHASE 1
WEEK 1 · DAY 1

[ WARM-UP ] [ MAIN TRAINING ] [ RECOVERY ]


01  WARM-UP
───────────────────────────────────────────────
...


02  MAIN TRAINING
───────────────────────────────────────────────
...


03  RECOVERY
───────────────────────────────────────────────
...


AFTER ACTION
MISSION COMPLETION
Record your results and close out the session.

┌───────────────────────────────────────────────┐
│ Mission Complete                              │
│ ...                                           │
└───────────────────────────────────────────────┘

                         ↑ RETURN TO MISSION BRIEF

┌───────────────────────────────────────────────┐
│ PREVIOUS       TRAINING PROGRAM       NEXT    │
└───────────────────────────────────────────────┘
```

This is intentionally a UX refinement milestone, not another feature-heavy
milestone. The underlying training data and completion machinery remain
untouched.

## Milestone 1.10 — Workout Page Polish

Milestone 1.10 should be our next cleanup/refinement milestone rather than
adding another major feature. The core workflow is now in place, so let's make
the workout pages feel more like a finished field manual.

We'll focus on visual hierarchy, spacing, and mobile usability without changing
the underlying data or training-record logic.

What we're looking for visually

On the workout page, the hierarchy should now feel like:

Mission identity

→ Workout section shortcuts

→ Warm-Up

→ Main Training

→ Recovery

→ Optional Supplemental

→ Coach's Tips

→ After Action / Mission Completion

→ Return to Mission Brief

→ Previous / Program / Next

That's a pretty solid foundation. Once 1.10 is clean, I'd consider the next
milestone a good point to start looking at responsive/mobile behavior and
print/PDF presentation, rather than continuing to add UI elements.

## Milestone 1.11 — Exercise Presentation & Navigation

This milestone will improve the exercise-level experience without touching the
training-record system.

The goal is that when someone is actually doing a workout, they can quickly
understand:

- what exercise they're doing
- how to perform it
- what they're supposed to complete
- where they are in the workout
- how to move between exercises

We'll build on your existing WorkoutBlock and ExerciseNav components rather than
replacing them.

We're going to make a relatively small but meaningful improvement: give each
exercise a clear position number within its workout block.

This will make a workout such as:

> Air Squat
> Walking Lunge
> Glute Bridge
> Mountain Climber

feel much more like an ordered field-manual checklist.

## Milestone 1.12 — Exercise Detail Access

The next improvement is to make the exercise names useful navigation points. You
already have the exercise encyclopedia and `getExercise()` lookup in
`WorkoutBlock.astro`, so we'll connect the workout checklist to the individual
exercise pages.

The goal is:

> Workout → Exercise → back to Workout

without changing your checklist behavior or training-record functionality.

The only thing we're going to do is connect the exercise names in the workout
checklist to those existing encyclopedia pages.

**What you should see**

On a workout page, instead of:

> 01 Air Squat

you'll have:

> 01 Air Squat ↗

with the exercise name acting as a link to:

```
/exercise/air-squat/
```

And importantly, clicking the link won't interfere with the checkbox because the
checkbox remains its own control.

Your existing exercise encyclopedia and `ExerciseNav` then give the user a natural
path:

Workout → Exercise Encyclopedia entry → Previous/Next exercise

That's a good, clean addition without changing any of the training-record
behavior we've already established.

## Milestone 1.13 — Exercise ↔ Workout Context

Now that exercises link from the workout into the Exercise Encyclopedia, we're
going to improve the encyclopedia page so it doesn't become a dead end.

The goal:

**Workout → Exercise → Return to Workout**

We'll add a small “Used In Training” context area to the exercise detail page
when that exercise appears in Phase 1 workouts.

This is particularly useful because your encyclopedia is becoming a real
reference manual rather than just a collection of isolated exercise pages.

We'll add a “Used In Training” section below the exercise reference and above
the Previous/Next navigation.

What this gives you

For example, when you're looking at the Air Squat encyclopedia entry, you'll now
get:

**TRAINING REFERENCE**

**USED IN TRAINING**

> **W1 D1** — Foundation I
> Establish movement quality...

and that card links directly back to the workout.

If an exercise isn't currently used in Phase 1, the section simply doesn't
appear.

This is a particularly nice milestone because the manual now has a proper
two-way relationship:

**Training Program → Exercise Encyclopedia → Training Program**

rather than the encyclopedia being a one-way reference.

## Milestone 1.14 — Workout ↔ Exercise Visual Polish

Now that the navigation between workouts and exercises works both ways, let's
make the exercise links feel more intentional and consistent with the
field-manual design.

This milestone will be small: no data changes, no new routes, and no changes to
training records.

Open one workout and verify that:

- The exercise number is still present.
- The checkbox still works.
- The exercise name is clickable.
- The ↗ appears beside linked exercises.
- Hovering the exercise gives a subtle visual response.
- The exercise detail page still works.

If that's all clean, 1.14 is finished.

Then we'll be ready for the next substantive piece rather than continuing to
make tiny cosmetic changes.

## Milestone 1.15 — Workout Navigation Completion

We're going to improve the bottom of each workout page so the user has an
obvious path after finishing a session.

You already have:

- MissionComplete
- TrainingNav
- the **Return to Mission Brief** link

So we're going to make the completion area and training navigation work together
as a deliberate end-of-mission sequence.

For Milestone 1.15, let's make one focused improvement: make the Next Mission
destination reflect completion state and make the navigation feel like the final
handoff from one mission to the next.

## milestone: 1.16 — Training Navigation Completion State

The is to make `TrainingNav.astro` aware of the current mission's completion
state.

You already have:

``` typescript
const currentRecord = loadTrainingRecord(currentSlug);
const currentCompleted = currentRecord?.completed ?? false;
```

but currentCompleted isn't being used yet, which is why pnpm check reports the hint.

**What we'll change**

We'll use currentCompleted to make the bottom navigation communicate the appropriate next action.

Conceptually:

**Current workout incomplete**

> NEXT MISSION
> Continue this mission / Complete mission first

**Current workout complete**

> NEXT MISSION
> Proceed to W1 D2

The exact presentation should stay consistent with the existing field-manual aesthetic.

**Important constraint**

We're not changing:

- MissionComplete
- localStorage structure
- workout data
- History
- Progress
- dashboard logic
- exercise navigation

This is specifically about the relationship between completion state → TrainingNav presentation.

**1.16 completion criteria**

We'll consider it complete when:

- currentCompleted is actually used.
- An incomplete workout has appropriate navigation state.
- A completed workout has appropriate next-mission state.
- First/middle/final workout behavior remains correct.
- Training Program link still works.
- Previous/Next links still work.
- pnpm check has 0 errors, 0 warnings, 0 hints.
- pnpm build passes.

## 1.17 — Training Record UX

Once navigation understands completion, we'll do a broader review of the training record experience.

This isn't a new storage system. It's making the existing one coherent.

**We'll review**
- Mission Complete
- Save Record
- Clear Record
- Completed state
- Effort selection
- Assessment fields
- Mission Notes
- Restore behavior
- Empty-state behavior
- Mobile layout
- Keyboard accessibility

We'll also make sure the terminology is consistent everywhere:

> Mission
> Training Record
> After Action
> Completed
> Effort
> Assessment
> Mission Notes

**Goal**

The trainee should never wonder:

> "Did this actually save?"

or:

> "What happens if I come back tomorrow?"

This is the next logical piece because we deliberately deferred exercise-level persistence back in 1.5E.

Right now we have two distinct states:

**Mission record**

- Completed
- Effort
- Assessment results
- Mission notes

**Exercise execution**

- ☐ Push-Up
- ☐ Air Squat
- ☐ Plank
- etc.

The mission record persists, but the individual checklist does not.

**Goal**

Make the workout checklist persist during and after a workout.

For example:

```
☑ Air Squat
☑ Walking Lunge
☐ Glute Bridge
☐ Mountain Climber
```

After refreshing the page, those states should remain.

**Architecture**

We should not put exercise state into the existing `training-records.ts` structure yet.

Instead, add a separate execution-state layer:

```
training-records.ts
        │
        └── Mission completion / results

training-checklist.ts
        │
        └── Exercise completion state
```

That keeps the distinction we intentionally established in 1.5E.

**Storage key**

I'd use the workout slug as the namespace, with exercise identity inside it:

```
iron-foundation:checklist:week-1-day-1
```

Conceptually:

```typescript
{
  "air-squat": true,
  "walking-lunge": true,
  "glute-bridge": false
}
```

**Important detail**

Because `WorkoutBlock` currently renders:

```astro
<WorkoutChecklist
    label={exerciseName}
    detail={note}
    prescriptionType={prescription.type}
/>
```

we should first give the checklist a stable exercise identifier.

Something along the lines of:

```
WorkoutBlock
    ↓
WorkoutChecklist
    ↓
exercise slug / stable ID
    ↓
training-checklist.ts
    ↓
localStorage
```

**Do not use the displayed exercise name as the storage key.**

The exercise slug is already our canonical identity.

**Behavior**

When the trainee checks an exercise:

```
☐ Push-Up
```

it becomes:

```
☑ Push-Up
```

and the state is immediately persisted.

Reload:

```
☑ Push-Up
```

remains checked.

Uncheck it:

```
☐ Push-Up
```

and the stored state updates.

**Clear behavior**

For 1.17, I'd have Clear in `MissionComplete` clear the mission record only.

We should not silently clear exercise execution state from that button.

That's another useful separation:

> Mission Complete → mission record

> Workout checklist → execution state

Later we can provide an explicit "Reset Checklist" action if we decide it's useful.

**What we're deliberately NOT doing**

No:

- database
- authentication
- synchronization
- cross-device state
- new workout data model
- changes to Progress
- changes to History
- charting
- gamification

This is strictly a persistence layer for the existing checklist.

**1.17 completion criteria**

We'll consider it complete when:

- training-checklist.ts exists
- Each checklist item has a stable exercise identifier
- Checking an item persists immediately
- Refreshing the page restores checked items
- Unchecking persists
- Different workouts have independent checklist state
- MissionComplete's existing record behavior remains unchanged
- pnpm check → 0 errors / 0 warnings / 0 hints
- pnpm build succeeds

**Implementation order**

Let's do this incrementally:

**1.17A — Checklist data/storage layer**

- Create training-checklist.ts
- Define the stored state
- Add load/save/clear functions

**1.17B — WorkoutChecklist integration**

- Pass the exercise slug from WorkoutBlock
- Give the checkbox a stable identity
- Load and save its state

**1.17C — UX verification**

- Test multiple exercises
- Test refresh
- Test two different workouts
- Verify MissionComplete remains independent

## 1.18 — Workout Execution State

This is the piece we deliberately deferred back in 1.5E.

Currently the **training record** persists, but individual checklist items don't.

We'll now consider adding persistence for:

```
☑ Push-Up
☑ Air Squat
☐ Plank
```

**Important distinction**

We'll maintain two separate concepts:

**Mission record**

```
Completed
Effort
Results
Notes
```

**Execution state**

```
Exercise/checklist completion
```

The two should remain separate in the data model.

**Likely behavior**

Checklist state persists while working through a workout and can be cleared/reset appropriately.

This will make the site much more useful when actually performing a 30-minute session.

## 1.19 — Assessment System

This is where we formalize the assessment architecture rather than treating assessments as special workout fields.

We'll define:

- Assessment exercises
- Result types
- Repetition results
- Timed results
- Assessment dates
- Personal bests
- Assessment history

For example:

```
Push-Up      → repetitions
Air Squat    → repetitions
Plank        → duration
```

This gives Progress a proper foundation.

**Why this matters**

Right now Progress works with the data we created for Phase 1.

This milestone makes the concept itself reusable for:

```
Phase 1 Assessment
Phase 2 Assessment
Phase 3 Assessment
Future Assessments
```

I suggest we break the work into these implementation steps:

### 1.19A — Define assessment types

Establish the data model for an assessment independently of Phase 1:

```
Assessment
├── id
├── name
├── date
└── results
```

And define the result model around the two result types specified:

```
Repetition result
├── exercise
└── repetitions

Timed result
├── exercise
└── duration
```

That gives us the conceptual distinction:

```
Push-Up  → repetitions
Air Squat → repetitions
Plank    → duration
```

### 1.19B — Assessment exercises

Define which exercises belong to an assessment and what result type each
expects.

For example:

```
Push-Up     → repetitions
Air Squat   → repetitions
Plank       → duration
```

This should reference the existing exercise data rather than duplicate exercise
definitions.

### 1.19C — Assessment persistence

Create assessment-specific persistence separate from:

```
iron-foundation:training:...
iron-foundation:checklist:...
```

Assessment records should have their own storage namespace and should support
multiple assessment dates.

This is important because an assessment is *not a workout record* and shouldn't
be shoehorned into TrainingRecord.

### 1.19D — Assessment history / personal bests

Build the reusable functions needed to answer:

- What assessments have been performed?
- What was the result for an exercise on a particular date?
- What is the personal best?
- What is the progression over time?

For example:

```
Assessment History

2026-09-01
Push-Up     5 reps
Air Squat   25 reps
Plank       0:45

2026-10-01
Push-Up     8 reps
Air Squat   32 reps
Plank       1:05
```

From that data, Progress can eventually derive:

```
Push-Up PB   8
Air Squat PB 32
Plank PB     1:05
```

**One important constraint**

**1.19 should establish the architecture, not redesign Progress yet.**

The milestone says:

> "This gives Progress a proper foundation."

That means Progress is the *consumer* of this architecture. We shouldn't
prematurely modify the Progress UI unless the 1.19 implementation explicitly
requires it.

## 1.20 — Program Progression Model

Now we'll formalize how the program determines progression.

We'll establish concepts such as:

```
Phase
  ↓
Week
  ↓
Mission
  ↓
Assessment
  ↓
Readiness / progression
```

This doesn't necessarily mean automatic advancement.

I would not create a gamified "LEVEL UP!" system.

Instead, the manual should provide clear guidance:

> Complete Phase 1 assessment → review results → determine readiness for Phase 2.

This is where the training methodology becomes part of the application architecture.

**Validation boundary**

I'd make the milestone progression:

```
1.20A
   ↓
pnpm check
   ↓
1.20B
   ↓
pnpm check
   ↓
1.20C
   ↓
pnpm check
   ↓
1.20D
   ↓
pnpm check
   ↓
1.20 COMPLETE
```

And at every stage:

**No Progress redesign.**
**No automatic advancement.**
**No "Level Up!" mechanics.**

**One particularly important constraint**

I would **not define actual Phase 2 data yet** just because 1.20 needs a "next
phase."

We can represent the concept of a next phase without inventing Phase 2's
training program. If the existing roadmap hasn't defined Phase 2, 1.20 should
not silently create it.

### 1.20A — Progression Domain Model

Formalize the concepts that make up the progression hierarchy:

```
Phase
  ↓
Week
  ↓
Mission
  ↓
Assessment
  ↓
Readiness
```

**Goal**: establish reusable TypeScript types/interfaces for the progression model.

This should answer things like:

- What is a phase?
- What identifies a week?
- What identifies a mission?
- Which assessment belongs to a phase?
- What constitutes a readiness determination?

**Important**: Don't duplicate the existing Workout model unnecessarily. A Mission
should probably reference the existing workout rather than become a second
workout definition.

**Expected result**: a new progression type/model layer with no UI changes.

### 1.20B — Phase 1 Progression Definition

Create the concrete Phase 1 progression data using the model from 1.20A.

It should formally describe:

```
Phase 1: Foundations
    │
    ├── Week 1
    ├── Week 2
    ├── Week 3
    └── Week 4
            │
            └── Phase 1 Assessment
```

The existing `phase-1.ts` and `phase1Workouts` remain authoritative for the actual
workout content.

This layer should establish relationships such as:

```
phase-1
    → weeks 1–4
    → missions/workouts
    → phase-1-assessment
    → next phase / progression destination
```

**Goal**: make the program structure explicit instead of requiring consumers to
infer it from individual workout records.

No Progress UI changes.

### 1.20C — Readiness Model

Formalize how assessment results can be interpreted for progression.

This is where we distinguish:

**Performance data**

> Push-Up: 8
> Air Squat: 32
> Plank: 1:05

from:

**Readiness guidance**

> Ready to progress.

The model should support readiness states without implying automatic
advancement.

Something along the lines of:

```
Not assessed
     ↓
Assessment completed
     ↓
Review results
     ↓
Readiness determination
     ├── Ready
     └── Continue / needs work
```

The exact readiness criteria should come from the training methodology rather
than being invented merely to satisfy the data model.

**Goal**: establish the reusable representation of readiness and progression
guidance.

Still no automatic phase advancement.

### 1.20D — Progression Queries / Decision Support

Build the reusable functions that answer questions such as:

- What phase is this mission part of?
- What week is this mission in?
- What assessment concludes this phase?
- What phase comes next?
- Has the relevant assessment been completed?
- What readiness guidance applies?
- What should the user review before progressing?

This is the consumer-facing data layer, but not the UI consumer.

For example, the architecture should eventually allow something conceptually
like:

```
getPhase("phase-1")
getWeek("phase-1", 4)
getAssessmentForPhase("phase-1")
getNextPhase("phase-1")
getReadiness(...)
getProgressionGuidance("phase-1", ...)
```

The exact function names can be determined when we implement it.

## 1.21 — Phase 1 Completion / Graduation

This milestone gives Phase 1 a proper ending.

We'll create a Phase 1 completion experience based on the final assessment.

Potentially:

```
PHASE 1
FOUNDATIONS

████████████████████ 100%

MISSION STATUS
FOUNDATIONS COMPLETE

FINAL ASSESSMENT
Push-Ups     ...
Plank        ...
Air Squats   ...

NEXT OBJECTIVE
Phase 2
```

The important part is that this isn't just a progress bar reaching 100%.

It should feel like the end of a field-manual training cycle.

I’d break it into four sub-milestones, keeping the first ones architectural and
leaving the visual experience until the underlying data is ready.

**Milestone structure**

So I'd make the progression:

```
1.21A
Phase Completion State
        ↓
1.21B
Graduation Summary Data
        ↓
1.21C
Completion Experience
        ↓
1.21D
Graduation Verification
```

**The key architectural principle**

The completion experience should consume the systems we've already built:

```
Training Records
      │
      ├── Mission completion
      │
      ▼
Assessment Records
      │
      ├── Final assessment
      │
      ▼
Progression Model
      │
      ├── Readiness
      │
      ▼
Phase Completion
      │
      ▼
Graduation Summary
      │
      ▼
Field-Manual Completion Experience
```

That means we're not creating another competing definition of "complete."

### 1.21A — Phase Completion State

Establish the reusable concept of a phase being complete.

The completion state should be derived from the existing program/assessment
architecture rather than introducing another independent completion flag.

Conceptually:

```
Phase 1
   ↓
Required missions complete
   ↓
Final assessment completed
   ↓
Phase complete
```

This should give us reusable functions for determining:

- whether all required Phase 1 missions are complete
- whether the Phase 1 assessment has been performed
- whether Phase 1 is considered complete

**No UI yet.**

### 1.21B — Graduation Summary Data

Create the data needed to construct the completion experience.

The summary should bring together:

```
Phase 1
Foundations

Mission status
Assessment results
Assessment date
Readiness / progression guidance
Next objective
```

This is where the architecture from 1.19 and 1.20 pays off.

For example, a future consumer should be able to ask for a Phase 1 completion
summary rather than independently querying:

- training history
- assessment history
- progression
- workouts

**No Progress redesign yet.**

### 1.21C — Phase 1 Completion Experience

Build the actual completion section/page/component.

This is where we introduce the field-manual ending:

```
PHASE 1
FOUNDATIONS

████████████████████ 100%

MISSION STATUS
FOUNDATIONS COMPLETE

FINAL ASSESSMENT
Push-Ups     8 reps
Air Squats   32 reps
Plank        1:05

NEXT OBJECTIVE
PHASE 2
```

But the exact presentation should use the existing Iron Foundation visual system
rather than looking like a generic web dashboard.

The emphasis should be:

> **You completed the training cycle. Here is what you accomplished. Here is
> what comes next.**

Not:

> 🎉 LEVEL UP!

### 1.21D — Graduation / Edge-Case Verification

Verify the completion experience against the important states:

**Before completion**

```
Phase 1 incomplete
```

→ no graduation state.

**Missions complete, assessment missing**

```
Training complete
Assessment incomplete
```

→ Phase 1 does not graduate.

**Assessment complete**

→ completion experience becomes available.

**Assessment results present**

→ final results appear correctly.

**No Phase 2 defined**

→ don't invent or falsely link to a Phase 2 destination.

**Existing training/checklist state**

→ graduation logic doesn't interfere with either.

This is particularly important because 1.21 is the first milestone that ties
together several systems we've deliberately kept separate.

## 1.22 — Mobile / Responsive Production Pass

At this point the functionality is mature enough that we should stop adding features temporarily.

We'll perform a dedicated responsive pass across:

- Training dashboard
- Workout pages
- Exercise encyclopedia
- Exercise detail pages
- History
- Progress
- Navigation
- Mission Complete
- Forms
- Checklists

We'll specifically test:

```
small phone
large phone
tablet
desktop
wide desktop
```

**Goal**

No component should feel like:

> "desktop UI squeezed onto a phone."

For 1.22, I’d make it a controlled responsive audit rather than trying to fix
everything at once.

### 1.22A — Responsive Baseline & Test Matrix

Establish the responsive test process before changing components.

Test at five viewport classes:

|Target|	Approx. viewport|
| --- | ---  |
|Small phone|	320–375px|
|Large phone|	390–430px|
|Tablet|	768–1024px|
|Desktop|	1280–1440px|
|Wide desktop|	1600px+|

Audit the existing application **without making broad changes yet.**

Record issues in these categories:

- horizontal overflow
- clipped content
- text wrapping
- navigation behavior
- spacing
- typography
- buttons/controls
- cards/panels
- forms
- checklists
- tables/history
- print behavior where applicable

**Deliverable**: a concrete responsive issue list organized by component/page.

### 1.22B — Navigation & Global Layout

Fix the responsive foundation first:

- `TrainingNav`
- shared page containers
- global horizontal padding
- header/layout behavior
- navigation wrapping/collapse behavior
- mobile spacing
- desktop/wide-desktop maximum widths

Goal:

> Every page has a usable global frame at every target width.

No page-specific fixes yet unless they're required by the global layout.

### 1.22C — Training Dashboard & Workout Pages

Responsive pass for:

- Training dashboard
- Workout index/cards
- Workout detail/execution pages
- `WorkoutHeader`
- `WorkoutSection`
- warm-up/main/recovery sections
- supplemental sessions
- coach tips
- mission completion area

Pay particular attention to:

- large workout headings
- duration/status panels
- multi-column layouts
- exercise/checklist rows
- buttons
- long exercise names
- section spacing

Goal:

> A workout should feel intentionally designed for a phone, not like the desktop
> version compressed vertically.

### 1.22D — Forms & Checklist Interaction

Dedicated interaction pass for:

- `MissionComplete`
- `WorkoutChecklist`
- `WorkoutNotes`
- assessment forms
- text inputs
- number/repetition inputs
- timed inputs
- labels and help text
- buttons/actions

Test:

- tap target size
- input sizing
- keyboard-friendly layouts
- label wrapping
- checkbox alignment
- long labels/details
- error/validation states
- completed-state presentation

Goal:

> Everything remains comfortable to operate with a thumb on a small phone.

### 1.22E — Exercise Encyclopedia

Responsive pass for:

- Exercise index
- Exercise cards/list
- exercise navigation
- illustrations
- metadata panels
- `ExerciseIllustration`
- `MissionBrief`
- `CommonMistakes`
- `CoachNotes`

Special attention to the illustrations and metadata because those are areas
where desktop layouts commonly become awkward on narrow screens.

Goal:

> Encyclopedia browsing remains fast and readable on a phone.

### 1.22F — Exercise Detail Pages

Dedicated responsive pass for the individual exercise pages.

Test:

- exercise title/header
- illustration placement
- instructions
- setup/execution sections
- common mistakes
- coaching notes
- navigation between exercises
- any metadata grids

This is separate from 1.22E because the **index and detail page have
substantially different responsive problems.**

### 1.22G — History & Progress

Responsive pass for:

- Training History
- Progress
- assessment history
- personal-best displays
- progress metrics
- charts/visualizations if present
- filters/sorting controls

Particular concern:

> Anything that looks reasonable at 1280px but creates a horizontal-scroll
> problem at 375px.

Where a desktop table/grid doesn't translate well, adapt the presentation rather
than simply shrinking it.

### 1.22H — Cross-Viewport Polish

Now perform a second pass across **all affected pages.**

Test:

- 320/375px
- 390/430px
- 768px
- 1024px
- 1280/1440px
- 1600px+

Look specifically for issues caused by earlier fixes:

- breakpoint collisions
- excessive whitespace
- overly large headings
- awkward intermediate tablet layouts
- desktop layouts becoming too stretched
- inconsistent container widths
- inconsistent mobile padding
- elements changing order unexpectedly

This is the "does the whole application feel coherent?" pass.

### 1.22I — Production Verification

Final verification across the complete application.

Check:

- no horizontal overflow
- no clipped controls
- no inaccessible controls
- no unreadable text
- no broken navigation
- no overlapping elements
- no desktop-only assumptions
- no responsive regressions

Then run:

```bash
pnpm check
```

And, if the project has a production build command already established:

```bash
pnpm build
```

Don't introduce a new testing framework or screenshot infrastructure as part of
this milestone unless the existing project already has it.

## 1.23 — Accessibility Pass

Dedicated accessibility review.

We'll address:

- semantic HTML
- heading hierarchy
- form labels
- checkbox accessibility
- keyboard navigation
- focus states
- link clarity
- color contrast
- ARIA only where necessary
- reduced-motion considerations
- screen-reader behavior

This should happen before production/PDF work rather than being left until the end.

## 1.24 — Print / Field Manual Production

Now we tackle one of the original goals of Operation Iron Foundation:

> This should be printable as a field manual.

We'll develop the print system across the application.

**Includes**

- page breaks
- headers
- footers
- page numbering
- print-only elements
- hiding interactive controls where appropriate
- preserving checkboxes
- avoiding orphaned headings
- exercise illustrations
- workout logs
- assessment pages
- grayscale-friendly output

We'll test:

```
Browser print
PDF export
Letter
possibly A4
```

## 1.25 — PDF / Volume I Production

Once the print system works, we'll produce the first actual manual volume.

**Volume I**

Likely structure:

```
Cover
Table of Contents
Mission / Program Overview
Training Philosophy
Phase 1 Foundations
Weekly Structure
Exercise Standards
Workout Sessions
Assessments
Training Logs
Recovery Guidance
Progress Records
```

This is where the website and field manual become two outputs from the same underlying content.

## 1.26 — Content Audit & Editorial Pass

Before moving to additional phases, we'll audit the entire manual.

Check:

- terminology
- exercise names
- exercise numbers
- links
- prescriptions
- progression
- regressions
- illustrations
- spelling
- grammar
- instructional consistency
- duplicate information
- missing information
- mobile presentation
- print presentation

This is effectively our technical + editorial QA pass.

I recommend we make 1.26 deliberately systematic rather than trying to fix
everything in one pass.

**1.26 breakdown**

```
1.26A — Manual Inventory & Terminology Audit
1.26B — Exercise Encyclopedia Audit
1.26C — Training Program & Prescription Audit
1.26D — Progression / Regression Audit
1.26E — Navigation & Link Audit
1.26F — Illustration & Exercise Reference Audit
1.26G — Instructional Content Audit
1.26H — Editorial / Grammar Pass
1.26I — Duplicate & Missing Information Audit
1.26J — Final Technical QA
```

### 1.26A — Manual Inventory & Terminology Audit

Establish the complete current manual inventory and check consistency of:

- phase names
- week/day terminology
- mission/workout terminology
- exercise names
- assessment terminology
- component terminology
- UI labels
- capitalization
- exercise numbering

This becomes our vocabulary baseline for the rest of the audit.

### 1.26B — Exercise Encyclopedia Audit

Audit every exercise for:

- name
- number
- slug
- instructions
- setup
- execution
- breathing/cues
- common mistakes
- coach notes
- equipment
- illustration
- navigation
- references from workouts

### 1.26C — Training Program & Prescription Audit

Audit all 20 Phase 1 workouts for:

- exercises
- sets/reps/time
- MAX/TIMED/OPTIONAL prescriptions
- warm-ups
- main work
- recovery
- supplemental sessions
- notes
- consistency between the workout data and rendered page

### 1.26D — Progression / Regression Audit

Cross-check the actual program against the intended progression model:

- Week 1 → Week 4 progression
- push-up progression
- lower-body progression
- core progression
- exercise regressions
- exercise progressions
- assessment relationship
- readiness/progression logic

This should be a content correctness audit, not a new progression feature.

### 1.26E — Navigation & Link Audit

Check every navigational path:

- training index → workout
- workout → adjacent workout
- workout → exercise
- encyclopedia → exercise
- exercise → adjacent exercise
- history
- progress
- completion
- assessment-related navigation

Catch stale slugs, missing routes, dead links, and inconsistent labels.

### 1.26F — Illustration & Exercise Reference Audit

Verify:

- every exercise that should have an illustration does
- illustrations correspond to the correct exercise
- numbering is correct
- equipment depiction is correct
- alt text/reference information is correct
- no exercise is accidentally using another exercise's illustration

### 1.26G — Instructional Content Audit

Read the actual instructional content as a trainee would.

Look for:

- contradictory instructions
- ambiguous wording
- missing steps
- inconsistent cues
- inconsistent terminology
- prescriptions that don't match instructions
- instructions that assume equipment when the exercise is equipment-free
- information that belongs in another section

### 1.26H — Editorial / Grammar Pass

Pure editorial cleanup:

- spelling
- grammar
- punctuation
- capitalization
- awkward phrasing
- inconsistent singular/plural usage
- sentence fragments where inappropriate
- terminology consistency

Importantly, **don't change the training meaning just to make prose prettier.**

### 1.26I — Duplicate & Missing Information Audit

Look across the manual for:

- duplicated instructions
- duplicated definitions
- conflicting copies of the same information
- information that should have one authoritative location
- exercises/workouts lacking expected information
- incomplete sections

### 1.26J — Final Technical QA

Finish with the machine-verifiable checks:

```bash
pnpm check
pnpm build
```

Then perform a final route/data/reference sweep.

## 1.27 — Production Hardening

Final 1.x engineering pass.

We'll look at:

- Astro build
- TypeScript
- unused code
- dead CSS
- console errors
- localStorage failure handling
- malformed/corrupt records
- missing exercise references
- missing workout references
- broken routes
- 404 behavior
- performance
- generated output

And establish a clean baseline:

```
pnpm check    → clean
pnpm build    → clean
```

## 1.28 — Milestone 1 Release

This becomes the official Operation Iron Foundation v1.0 / Phase 1 release candidate.

At this point we should be able to say:

> The Phase 1 training manual is complete, usable, printable, and internally consistent.

Then we stop adding 1.x infrastructure.

# Phase 2 — Expansion

After 1.x, I'd move to a new major milestone family rather than continuing with 1.29, 1.30, etc.

Something like:

```
2.0 — Phase 2: Development
```

### The resulting roadmap

I'd therefore make the official Phase 2 structure:

```
2.0 — Phase 2: Development
│
├── 2.1 — Phase 2 Training Design
│   ├── 2.1A Phase 1 Outcome Review
│   ├── 2.1B Training Objectives
│   ├── 2.1C Weekly Structure
│   ├── 2.1D Progression Model
│   ├── 2.1E Session Architecture
│   └── 2.1F Content Specification
│
├── 2.2 — Phase 2 Workout Data
│   ├── 2.2A Data Model Review
│   ├── 2.2B Workout Catalog
│   ├── 2.2C Workout Pages
│   ├── 2.2D Content Audit
│   └── 2.2E Verification
│
├── 2.3 — Phase 2 Exercise Requirements
│   ├── 2.3A Exercise Gap Analysis
│   ├── 2.3B Existing Exercise Reassessment
│   ├── 2.3C New Exercise Specification
│   ├── 2.3D Illustration Specification
│   ├── 2.3E Illustration Redesign
│   └── 2.3F Encyclopedia Integration
│
├── 2.4 — Phase 2 Assessments
│   ├── 2.4A Assessment Objectives
│   ├── 2.4B Assessment Design
│   ├── 2.4C Data Model Review
│   ├── 2.4D Implementation
│   ├── 2.4E Results
│   └── 2.4F Verification
│
├── 2.5 — Phase 2 Dashboard Integration
│   ├── 2.5A Phase-Aware Catalog
│   ├── 2.5B Phase Navigation
│   ├── 2.5C Phase-Aware History
│   ├── 2.5D Phase-Aware Progress
│   ├── 2.5E Dashboard UX
│   └── 2.5F Regression Verification
│
├── 2.6 — Phase 2 Progression
│   ├── 2.6A Phase Completion
│   ├── 2.6B Readiness Model
│   ├── 2.6C Transition UX
│   ├── 2.6D Progression Logic
│   ├── 2.6E Testing
│   └── 2.6F UX Audit
│
└── 2.7 — Phase 2 Integration & Release
    ├── 2.7A Content Audit
    ├── 2.7B Phase 1 Regression
    ├── 2.7C Cross-Phase Consistency
    ├── 2.7D Print/Web Audit
    ├── 2.7E Production Verification
    └── 2.7F Phase 2 Release
```

**One important difference from 1.x**

I would **not** make every `2.x` milestone automatically generate another batch
of infrastructure milestones.

For example, if 2.2A discovers that the existing `Workout` interface handles
Phase 2 perfectly, **2.2A ends there**. We don't create a new abstraction just
because we're entering a new phase.

Likewise, if 2.5 requires one small catalog change, we make that change as part
of 2.5. We don't turn it into "2.5.1 Architecture Refactor."

That gives us a much healthier development rhythm:

**Program design → content → implementation → verification**

rather than:

**infrastructure → infrastructure → infrastructure → eventually put content into
it.**

And I think your Volume structure fits this very well:

```
VOLUME I — FOUNDATIONS
└── Phase 1
    └── v1.0.0  ← established baseline

VOLUME II — DEVELOPMENT
└── Phase 2
    └── v2.0.0  ← future release

VOLUME III — OPERATIONAL READINESS
└── Phase 3+
```

**I would make 2.1 our immediate next milestone**. Before writing any Phase 2 code, we should define what Phase 2 is actually supposed to accomplish.

## 2.1 Phase 2 Training Design

**Purpose:** Define the actual Phase 2 program before touching the application.

### 2.1A — Phase 1 Outcome Review

Review the completed Phase 1 program and determine:

- What Phase 1 was intended to establish
- What capabilities Phase 1 develops
- What should be expected entering Phase 2
- What progression makes sense from the Phase 1 baseline
- Where Phase 2 should become more demanding
- What Phase 2 should not assume yet

This becomes the bridge between the two phases.

I'd record the conclusions of this milestone as:

**Phase 1 successfully establishes**
1. Basic bodyweight movement competency
1. Basic upper- and lower-body muscular endurance
1. Basic trunk endurance and stability
1. Basic conditioning/work-capacity exposure
1. A sustainable recurring training structure
1. A baseline performance record through assessment

**Phase 1 deliberately does not establish**
1. Advanced strength
1. High-level conditioning
1. Advanced movement complexity
1. High-volume training tolerance
1. Equipment-based training competency
1. Specialized athletic capabilities

Those become potential areas for Phase 2 rather than assumptions about what
Phase 1 already accomplished.

**The design constraint this gives us**

I think this is the most useful sentence to carry forward into 2.1B:

> **Phase 2 should build on a trainee who has learned the foundational
> bodyweight movements and established basic muscular endurance, trunk control,
> conditioning exposure, and training consistency, while not assuming advanced
> strength, conditioning, or movement proficiency.**

That gives us a genuine **Phase 1 → Phase 2 handoff**.

### 2.1B — Phase 2 Training Objectives

Define the objectives of Phase 2.

For example, this is where we'd decide whether Phase 2 emphasizes things such
as:

- increased strength
- increased work capacity
- longer sustained efforts
- greater movement complexity
- improved conditioning
- higher repetition capacity
- reduced rest
- more demanding combinations

Those are examples, not predetermined requirements.

#### Result

2.1B is where we decide what Phase 2 is for. I would keep this at the
capability/objective level for now—no weeks, exercises, rep schemes, or
dashboard logic yet.

Based on the Phase 1 handoff we just established, I think Phase 2 should
represent a meaningful step forward without jumping from beginner foundation
straight into advanced training.

##### 2.1B — Phase 2 Training Objectives

**The central purpose**

I propose:

> **Phase 2 develops the foundational trainee into a more capable, resilient,
> and work-capable trainee by increasing strength-endurance, conditioning
> capacity, movement complexity, and tolerance for sustained training while
> maintaining sound movement quality.**

That gives Phase 2 a clear identity:

```
PHASE 1                         PHASE 2
────────                        ────────
Learn movements        →        Develop capacity
Build foundation       →        Increase workload
Basic endurance        →        Greater endurance
Simple patterns        →        More complex patterns
Training exposure      →        Training tolerance
Basic conditioning     →        Greater work capacity
```

**Objective 1 — Increase Strength-Endurance**

Phase 1 introduces basic muscular endurance.

Phase 2 should make the trainee capable of doing **more quality work** before
fatigue compromises technique.

This includes progression in:

- upper-body pushing
- lower-body endurance
- hip/glute endurance
- trunk endurance
- repeated sets
- sustained muscular work

The emphasis is **strength-endurance**, rather than maximal strength.

**Desired outcome**

A Phase 2 trainee should be able to tolerate substantially more productive
bodyweight work than the Phase 1 trainee without simply turning every session
into a maximum-effort test.

**Objective 2 — Increase Work Capacity**

This should become one of the defining characteristics of Phase 2.

The trainee should progressively become capable of:

> **Doing more work within the same general training window.**

That can eventually be accomplished through several mechanisms:

- additional repetitions
- additional sets
- longer work intervals
- shorter appropriate rests
- more demanding exercise combinations
- greater total training density

We don't decide the exact mechanism yet. That's 2.1D.

**Desired outcome**

The trainee becomes more comfortable working continuously and recovering between efforts.

**Objective 3 — Develop Conditioning**

Phase 1 introduces conditioning.

Phase 2 should **develop it deliberately**.

The goal isn't necessarily to turn this into a running or endurance-athlete
program. Rather, the trainee should demonstrate improved ability to:

- sustain moderate-to-hard activity
- transition between movements
- recover between efforts
- maintain technique while fatigued
- complete conditioning blocks without excessive degradation

**Desired outcome**

The trainee can sustain a meaningful conditioning workload while remaining
technically competent.

**Objective 4 — Expand Movement Capability**

Phase 1 deliberately uses a small exercise vocabulary.

Phase 2 can begin expanding that vocabulary where doing so serves a training
purpose.

This might mean introducing:

- more demanding variations
- additional unilateral work
- more dynamic movements
- more complex combinations
- new movement patterns

But **exercise novelty should not itself be an objective**.

The rule should be:

> Introduce a new movement because it develops a capability Phase 1 could not
> adequately develop—not simply because the encyclopedia needs more exercises.

That will be particularly important when we reach **2.3 Exercise Requirements**.

**Objective 5 — Improve Trunk Strength and Control**

Phase 1 establishes basic trunk endurance and stability.

Phase 2 should progress toward being able to maintain trunk control through:

- longer efforts
- more demanding positions
- movement under fatigue
- unilateral loading patterns
- more dynamic exercises

Again, the objective is not "more ab exercises."

It is:

> **Better control of the trunk while the rest of the body is working.**

**Objective 6 — Increase Training Tolerance**

This is distinct from strength and conditioning.

A trainee needs to become capable of handling **repeated training exposure**.

Phase 2 should progressively develop the ability to:

- train hard enough to produce adaptation
- recover adequately
- return for the next session
- handle increasing weekly workload
- distinguish productive fatigue from technique failure

This is where our recovery structure remains important.

**Phase 2 should not simply become Phase 1 with everything doubled.**

**Objective 7 — Preserve Movement Quality Under Fatigue**

This deserves to be an explicit objective rather than an implied coaching
principle.

As workload increases, the program should teach:

> **More work without abandoning technique.**

That means prescriptions should eventually distinguish between:

```
MORE WORK
   ≠
MORE REPS AT ANY COST
```

The existing "maximum clean repetitions" concept is particularly useful here.

Phase 2 can progressively challenge capacity while retaining a quality standard.

**The Phase 2 capability model**

Putting those together:

```
                    PHASE 2
                       │
        ┌──────────────┼──────────────┐
        │              │              │
     Strength-      Work          Conditioning
     Endurance      Capacity
        │              │              │
        └──────────────┼──────────────┘
                       │
              Movement Capability
                       │
              Trunk Control
                       │
              Training Tolerance
                       │
                       ▼
          QUALITY WORK UNDER FATIGUE
```

That's a much stronger identity than simply saying:

> "Phase 2 is harder."

**What Phase 2 is NOT**

I think this is equally important.

Phase 2 should **not** automatically become:

- maximal strength training
- advanced calisthenics
- high-volume endurance training
- an equipment-dependent program
- an athletic specialization program
- a collection of increasingly complicated exercises
- constant maximum-effort testing

Those may eventually belong in later phases.

The progression we're establishing is:

```
Phase 1
FOUNDATION
    ↓
Phase 2
DEVELOPMENT
    ↓
Phase 3+
OPERATIONAL READINESS
```

So Phase 2 should be a **developmental bridge**, not the final form of the program.

**Proposed Phase 2 objective statement**

I think this is strong enough to become the authoritative 2.1B statement:

> **Phase 2 develops the foundational trainee's strength-endurance, work
> capacity, conditioning, movement capability, trunk control, and tolerance for
> sustained training. Workload and movement demands increase progressively while
> maintaining movement quality, appropriate recovery, and sustainable training
> practices.**

And the corresponding success condition:

> **By the end of Phase 2, the trainee should demonstrate greater capacity to
> perform quality work, sustain conditioning efforts, tolerate progressive
> training workloads, and maintain movement control under fatigue than was
> expected at the completion of Phase 1.**

**2.1B status**

I would consider **2.1B complete** with those objectives.

That gives us a clean handoff to **2.1C — Phase 2 Weekly Structure**, where we
can finally decide **how many weeks, how many training days, recovery placement,
session duration, and the overall weekly rhythm** should be used to accomplish
these objectives.

### 2.1C — Phase 2 Weekly Structure

Define:

- number of weeks
- training days
- recovery days
- session duration
- weekly rhythm
- supplemental training
- progression between weeks

#### Results

**1. Phase length**

I recommend 4 weeks, matching Phase 1.

That gives us:

- continuity for the trainee
- a familiar planning horizon
- enough time for progressive overload
- a clear assessment point
- simple comparison between Phase 1 and Phase 2

```
Week 1 → Establish
Week 2 → Develop
Week 3 → Challenge
Week 4 → Consolidate + Assess
```

I would **not** make Phase 2 longer simply because it is Phase 2. If four weeks
is enough to produce the intended development, keeping the phase compact is
preferable.

**2. Weekly training frequency**

I recommend retaining the Phase 1 rhythm:

**5 primary training days + 2 recovery/rest days.**

That gives us:

```
MONDAY       Training
TUESDAY      Training
WEDNESDAY    Recovery
THURSDAY     Training
FRIDAY       Training
SATURDAY     Recovery / Optional
SUNDAY       Rest
```

This is an important continuity point.

We're increasing **training demand**, not necessarily increasing the number of
days the trainee must train.

**3. Session duration**

I recommend keeping the primary sessions at approximately 30 minutes.

That maintains the program's fundamental constraint:

> The trainee should be able to complete meaningful training without requiring a
> large block of time.

Phase 2's progression therefore needs to come from the **content and workload
within the session**, rather than simply making every workout longer.

That gives us a useful design constraint:

```
Phase 1
30 minutes
    ↓
Phase 2
30 minutes
    ↓
Greater productive work
```

This also prevents Phase 2 from quietly becoming incompatible with the lifestyle
assumptions established in Phase 1.

**4. Weekly rhythm**

I'd retain the broad weekly rhythm but evolve the training emphasis.

**Monday — Strength-Endurance / Full Body**

Primary emphasis:

- whole-body strength-endurance
- foundational movement patterns
- progressive workload

This becomes the primary "development" session of the week.

**Tuesday — Lower Body + Core**

Primary emphasis:

- lower-body strength-endurance
- unilateral work
- trunk control
- controlled fatigue

This builds directly on the Phase 1 Tuesday structure.

**Wednesday — Recovery / Movement**

Primary emphasis:

- recovery
- mobility
- light movement
- restoration

This should remain genuinely easier.

We should not turn recovery day into a disguised sixth workout.

**Thursday — Upper Body + Core**

Primary emphasis:

- pushing strength-endurance
- upper-body capacity
- trunk control
- progressive variations

This is where the Phase 1 push-up foundation can become substantially more
productive.

**Friday — Conditioning / Full Body**

Primary emphasis:

- conditioning
- work capacity
- movement transitions
- sustained effort
- maintaining technique under fatigue

Friday becomes the primary expression of the Phase 2 work-capacity objective.

**Saturday — Recovery / Optional Activity**

Remain flexible:

- walking
- light movement
- recovery work
- optional supplemental session where appropriate

This should remain optional rather than becoming required training volume.

**Sunday — Rest**

Complete rest remains the default.

**5. Weekly progression**

Rather than making each week simply "harder," I'd give each week a purpose.

**Week 1 — Establish**

Introduce the Phase 2 workload.

The trainee learns:

- new movements where necessary
- new training formats
- new workload expectations
- how Phase 2 differs from Phase 1

We should deliberately leave room for adaptation.

**Week 2 — Build**

Increase productive training volume.

Potential mechanisms include:

- additional repetitions
- additional sets
- increased work duration
- modestly reduced rest
- slightly more demanding movement variations

The exact mechanism belongs in 2.1D.

**Week 3 — Challenge**

This becomes the highest developmental workload week.

The trainee should experience a meaningful increase in demand while still operating within the program's technique and recovery standards.

Importantly:

> **Challenge does not mean maximum effort on every workout.**

**Week 4 — Consolidate + Assess**

Week 4 should not simply be "Week 3 but harder."

I'd structure it around:

```
Early Week
↓
Consolidate the developed capacity
↓
Reduce unnecessary fatigue
↓
Assessment
↓
Phase 2 outcome
```

This gives us room to make the assessment meaningful rather than testing a
trainee who is carrying maximum accumulated fatigue from the preceding workouts.

**6. Recovery architecture**

Recovery becomes more important as training demand increases.

The weekly structure therefore deliberately contains:

```
Mon  TRAIN
Tue  TRAIN
Wed  RECOVER
Thu  TRAIN
Fri  TRAIN
Sat  RECOVER / OPTIONAL
Sun  REST
```

This produces two consecutive training blocks separated by recovery.

I think this is a good Phase 2 progression from Phase 1 because we're **not
solving increased workload by eliminating recovery**.

**7. Supplemental training**

I'd retain the Phase 1 concept of optional short supplemental sessions, but make
an important distinction:

> Supplemental work should support Phase 2 objectives without becoming hidden
> mandatory training volume.

The default remains:

**optional ~10-minute weekday sessions.**

We can decide in 2.2 whether specific supplemental sessions are appropriate for
particular days.

**8. Phase 2 weekly structure**

So the proposed authoritative structure is:

| Day | Primary focus | Status |
| --- | ------------- | ------ |
| Monday | Full Body / Strength-Endurance | Training |
| Tuesday | Lower Body + Core | Training |
| Wednesday | Recovery / Movement | Recovery |
| Thursday | Upper Body + Core | Training |
| Friday | Full Body Conditioning / Work Capacity | Training |
| Saturday | Recovery / Optional Activity | Recovery |
| Sunday | Rest | Rest |

And:

| Week | Purpose |
| ---- | ------- |
| Week 1 | Establish Phase 2 workload |
| Week 2 | Build capacity |
| Week 3 | Highest developmental challenge |
| Week 4 | Consolidate + assess |

**One deliberate difference from Phase 1**

I would make the **training emphasis**, rather than the calendar, the primary
progression.

Phase 1 essentially says:

> Learn the foundation and establish training capacity.

Phase 2 says:

> Use that foundation to develop greater capacity.

So:

```
                 PHASE 1
                    │
             Basic foundation
                    │
                    ▼
          ┌──────────────────┐
          │      PHASE 2     │
          │                  │
          │ Mon  Development │
          │ Tue  Development │
          │ Wed  Recovery    │
          │ Thu  Development │
          │ Fri  Conditioning│
          │ Sat  Recovery    │
          │ Sun  Rest        │
          └────────┬─────────┘
                   │
                   ▼
             Phase 2 Assessment
```

**2.1C conclusion**

I'd mark **2.1C complete** with:

> **Phase 2 will consist of four weeks of five approximately 30-minute primary
> training sessions per week, with Wednesday and Saturday serving as
> recovery/light-activity days and Sunday as rest. Monday emphasizes full-body
> strength-endurance, Tuesday lower body and core, Thursday upper body and core,
> and Friday conditioning/work capacity. The four weeks progress from
> establishment through development and challenge, followed by consolidation and
> assessment. Optional short supplemental sessions remain available without
> becoming mandatory training volume.**

The next step, **2.1D — Phase 2 Progression Model**, is where we need to get
much more precise about **how workload actually increases from Week 1 → Week
4**. That is probably the most important design decision before we start
creating the individual workouts.

### 2.1D — Phase 2 Progression Model

Define exactly how the program progresses.

For example:

```
Phase 1 capability
       ↓
Phase 2 entry requirement
       ↓
Week 1
       ↓
Week 2
       ↓
Week 3
       ↓
...
       ↓
Phase 2 assessment
```

This is also where we decide whether progression is based on:

- repetitions
- duration
- sets
- rest
- exercise difficulty
- density
- combinations
- or some combination of those.

#### Results

**1. The progression hierarchy**

I recommend using this hierarchy when deciding how to make a workout harder:

```
1. Improve movement quality
          ↓
2. Increase productive volume
          ↓
3. Increase work duration / density
          ↓
4. Reduce unnecessary rest
          ↓
5. Increase movement difficulty
```

The ordering matters.

We shouldn't immediately give someone a harder exercise when they haven't
demonstrated competence with the current one.

Likewise, we shouldn't reduce rest simply to make a workout look harder if the
resulting fatigue destroys technique.

**2. Progression should be multidimensional**

Phase 2 should be capable of progressing along several dimensions:

| Dimension | Example |
| --------- | ------- |
| Volume | More quality repetitions/sets |
| Duration | Longer work intervals/holds |
| Density | More work in the same time |
| Rest | Appropriate reduction in recovery |
| Difficulty | More demanding movement variation |
| Complexity | More demanding movement combinations |
| Control | Better execution under fatigue |

But these are **tools**, not seven independent requirements.

A particular exercise may progress primarily through repetitions, while another
is better progressed through duration or difficulty.

**3. Week-to-week model**

With our four-week structure, I'd use:

**Week 1 — Establish**

Purpose:

> **Learn the Phase 2 workload.**

Characteristics:

- introduce new exercises/formats
- establish manageable working volumes
- leave recovery margin
- reinforce technique
- avoid unnecessary testing

The trainee should finish Week 1 thinking:

> "This is harder than Phase 1, but I can handle it."

**Week 2 — Build**

Purpose:

> **Increase productive workload.**

Prefer:

- additional quality repetitions
- additional sets
- longer holds
- additional work intervals
- modest increases in total work

Where appropriate, keep the exercise itself unchanged so the trainee adapts to increased workload.

**Week 3 — Challenge**

Purpose:

> **Expose the trainee to the highest developmental demand.**

This is where we can combine progression mechanisms.

For example:

```
Week 1
3 × 8

Week 2
3 × 10

Week 3
4 × 10
```

Or:

```
Week 1
30 sec work / 30 sec rest

Week 2
35 sec work / 25 sec rest

Week 3
40 sec work / 20 sec rest
```

Those are examples of the model, not prescriptions yet.

The important rule is that Week 3 should represent **meaningful developmental
stress**, not arbitrary punishment.

**Week 4 — Consolidate + Assess**

This is where I would deliberately avoid a blanket "increase everything again."

Instead:

```
Week 3
Highest developmental workload
        ↓
Week 4
Consolidate
        ↓
Reduce unnecessary fatigue
        ↓
Assessment
```

Some sessions can retain meaningful workload, but the overall week should
position the trainee to perform the assessment effectively.

**4. Progressive overload without automatic failure**

One of the most important Phase 1 principles we should carry forward is the
distinction between **maximum clean performance** and simply doing as many
repetitions as physically possible.

Phase 2 should continue to use quality-based limits.

Conceptually:

```
                     FATIGUE
                        ↑
                        │
       productive      │
         training      │
            ┌───────────┤
            │           │
            │           │
────────────┼───────────┼──────────→ Work
            │           │
       quality          │
       threshold        │
                        │
                 technique failure
```

The objective is to move the trainee's capacity upward—not to repeatedly cross
the technique-failure threshold.

**5. Progression by exercise type**

Different exercises should progress differently.

**Repetition-based movements**

Examples:

- push-ups
- squats
- lunges

Possible progression:

```
repetitions
    ↓
sets
    ↓
density
    ↓
movement difficulty
```

**Timed movements**

Examples:

- plank
- side plank

Possible progression:

```
hold duration
    ↓
sets
    ↓
position difficulty
```

We shouldn't assume that adding duration forever is the best progression.

**Conditioning movements**

Examples:

- mountain climbers
- conditioning circuits

Possible progression:

```
work duration
    ↓
total work
    ↓
density
    ↓
movement complexity
```

**Complex movements**

For a more demanding Phase 2 movement, progression may instead be:

```
technique
    ↓
controlled volume
    ↓
reduced assistance
    ↓
greater difficulty
```

This becomes particularly relevant when we get to the Phase 2 exercise gap
analysis.

**6. The "one major progression" rule**

I recommend an explicit design rule:

> **A workout should not simultaneously maximize every progression variable.**

For example, avoid designing:

```
more reps
+ more sets
+ less rest
+ harder exercises
+ longer session
```

all at once.

That makes it impossible to determine what caused the increased demand and makes recovery unnecessarily difficult.

Instead:

```
Primary progression
       +
supporting progression
       +
stable elements
```

For example:

```
More repetitions
+
same rest
+
same movement
```

or:

```
Same repetitions
+
shorter rest
+
same movement
```

or:

```
Same workload
+
harder movement variation
+
adequate rest
```

This should make the program's progression much more intentional.

**7. Recovery is part of progression**

This deserves to be explicit.

Increasing workload isn't successful if the trainee cannot recover from it.

Therefore:

> **Recovery capacity is a constraint on progression, not an obstacle to progression.**

If a proposed increase produces:

- persistent excessive fatigue
- deteriorating technique
- inability to complete subsequent sessions
- excessive soreness
- declining performance

then the progression is too aggressive.

That means the program can use:

```
hold
```

or even:

```
reduce
```

as legitimate progression decisions.

A good training program doesn't require every week to be harder than the
previous week in every metric.

**8. Phase 2 progression model**

Putting this together:

```
                 WEEK 1
                Establish
                    │
                    ▼
                 WEEK 2
                  Build
                    │
                    ▼
                 WEEK 3
                 Challenge
                    │
                    ▼
                 WEEK 4
          Consolidate + Assess
```

With workload governed by:

```
             Movement Quality
                    │
                    ▼
          ┌──────────────────┐
          │ Productive Volume│
          └────────┬─────────┘
                   │
          ┌────────▼─────────┐
          │ Duration /       │
          │ Density          │
          └────────┬─────────┘
                   │
          ┌────────▼─────────┐
          │ Appropriate Rest │
          └────────┬─────────┘
                   │
          ┌────────▼─────────┐
          │ Exercise         │
          │ Difficulty       │
          └──────────────────┘
```

**9. The Phase 2 progression rules**

I'd make these our authoritative rules for 2.1D:

1. *Progress training demand progressively rather than abruptly.*
2. *Movement quality takes priority over additional workload.*
3. *Use the progression mechanism appropriate to the exercise.*
4. *Do not automatically increase every progression variable simultaneously.*
5. *Week 1 establishes the workload.*
6. *Week 2 builds productive capacity.*
7. *Week 3 provides the greatest developmental challenge.*
8. *Week 4 consolidates development and prepares for assessment.*
9. *Maximum-effort work is purposeful, not routine.*
10. *Recovery capacity constrains progression.*
11. *A workload can be maintained when further progression would compromise quality or recovery.*
12. *Phase 2 should produce greater capacity, not merely greater fatigue.*

That last rule is probably the most important:

> **The purpose of progression is to make the trainee more capable, not simply
> to make the workouts harder.**

**2.1D status**

I would consider 2.1D complete with this progression model.

We now have:

```
2.1A  What Phase 1 established
      ↓
2.1B  What Phase 2 should develop
      ↓
2.1C  How Phase 2 is structured
      ↓
2.1D  How Phase 2 progresses
      ↓
2.1E  What a Phase 2 session should look like
```

Next is **2.1E — Phase 2 Session Architecture**. There we'll decide whether the Phase 1 workout-page structure remains appropriate, what should change for Phase 2, and what the standard Phase 2 session should contain before we start writing actual workout data.

### 2.1E — Phase 2 Session Architecture

Define what a Phase 2 workout actually contains.

For example:

```
Mission Brief
Warm-Up
Main Training
Conditioning / Finisher
Recovery
Supplemental Training
Coach Tips
After Action
```

We shouldn't assume that Phase 1's exact structure is automatically correct for
Phase 2.

#### Results

2.1E — Phase 2 Session Architecture is where we turn the training objectives and progression model into a consistent structure for an individual workout.

The key question is: What should every Phase 2 session look like, and what is allowed to vary?

**2.1E — Phase 2 Session Architecture**

**1. Preserve the Phase 1 session shell**

I recommend **not creating a new page architecture for Phase 2**.

The existing structure already maps well to the program:

1. **Workout Header**
1. **Mission Brief**
1. **Warm-Up**
1. **Main Training**
1. **Recovery**
1. **Supplemental Training — optional**
1. **Coach Tips**
1. **After Action / Mission Completion**

Phase 2 should make the training inside that shell more sophisticated rather than making the interface more complicated.

That gives us continuity between Volume I and Volume II.

**2. Phase 2 session time architecture**

The primary session remains approximately **30 minutes**.

A useful planning budget is:

| Section | Target |
| ------- | ------ |
| Warm-up | ~5 min |
| Main training | ~18–20 min |
| Recovery | ~5 min |
| Transitions / setup | ~1–2 min |
| ----- | ------- |
| **Total** | **~30 min** |

These are **planning targets, not prescriptions**. A particular workout can
shift the allocation when its training purpose requires it.

For example, a conditioning session may need more active work and less recovery,
while a movement/recovery session may deliberately spend more time on controlled
movement.

The important constraint is that Phase 2 does not quietly turn the 30-minute
program into 40–45 minute workouts.

**3. Mission Brief**

Every primary workout should establish three things:

**Training purpose**

Why this session exists.

**Primary adaptation**

What the trainee is supposed to develop.

**Execution emphasis**

What matters most during today's work.

For example, a workout might emphasize:

> **Purpose**: Develop full-body strength-endurance.
> **Primary adaptation**: Repeated submaximal muscular work.
> **Execution emphasis**: Maintain controlled movement as fatigue increases.

This gives the trainee a reason for the work instead of presenting a list of
exercises.

**4. Warm-Up**

The warm-up remains a **preparation phase**, not additional conditioning.

It should prepare the movements and systems required by the day's training.

Phase 2 warm-ups may become more specific than Phase 1 by incorporating:

- movement-specific preparation
- progressively larger ranges of motion
- controlled rehearsal of the day's movements
- light versions of the primary movements
- gradual elevation of effort

The warm-up should **not become a hidden workout**.

Its job is to prepare the trainee to perform the main session well.

**5. Main Training**

This is where most of the Phase 2 progression occurs.

The existing `WorkoutBlock` architecture should remain the fundamental building
block.

A workout can contain one or more blocks, with each block having a clear
purpose.

**Recommended block roles**

*Primary block*

- Main developmental work
- Receives the primary progression emphasis

*Secondary block*

- Supporting movement or muscle group
- Provides additional productive work

*Conditioning block*

- Sustained or interval-based work
- Used when conditioning/work capacity is the session's objective

*Finisher*

- Optional short concluding effort
- Should have a specific purpose
- Should not exist merely to make the workout harder

Not every workout needs every block.

**6. Prescription architecture**

Phase 2 should continue using the existing prescription concepts:

- **Fixed** — specified repetitions/sets
- **Maximum** — controlled maximum effort
- **Timed** — specified duration
- **Optional** — supplemental/nonessential work

But Phase 2 needs a stronger distinction between **quantity** and **effort**.

For example:

> 3 × 8 push-ups

defines quantity.

Whereas:

> 3 × 8 push-ups, stop if movement quality breaks down

defines an execution constraint.

That distinction becomes increasingly important as fatigue and workload increase.

**Phase 2 rule**

**The prescription defines the work; movement quality defines the limit.**

A trainee should not be encouraged to complete prescribed repetitions by turning
technically sound movement into degraded movement.

**7. Rest and density**

Rest becomes an intentional training variable in Phase 2.

Rather than simply saying "rest as needed" everywhere, workouts can deliberately
prescribe:

- rest between sets
- rest between exercises
- work/rest intervals
- circuit transitions
- controlled recovery periods

This gives us another way to increase demand without endlessly increasing
repetitions.

For example:

**Week 1**

> 3 rounds — 60 sec rest between rounds

**Week 2**

> 3 rounds — 45 sec rest between rounds

**Week 3**

> 4 rounds — 45 sec rest between rounds

That is a meaningful progression without requiring a dramatic increase in
exercise difficulty.

**8. Movement quality remains an architectural constraint**

Every Phase 2 session should implicitly follow:

**Prepare → Perform → Fatigue → Maintain control → Recover**

The session should not be designed around reaching failure.

That means the architecture should support:

- controlled repetitions
- appropriate exercise selection
- manageable transitions
- deliberate rest
- stopping or modifying work when technique deteriorates

This directly implements the 2.1D progression rule that **capacity, rather than
fatigue itself, is the goal**.

**9. Recovery**

Recovery remains part of the actual workout rather than an afterthought.

The recovery section should provide:

- gradual reduction in activity
- simple mobility or controlled movement
- breathing/recovery guidance
- transition out of the training session

Phase 2 recovery does not need to become more complicated simply because
training becomes harder.

In fact, protecting recovery becomes more important as workload increases.

**10. Supplemental Training**

The optional ~10-minute weekday supplemental session remains separate from the
primary 30-minute session.

Its architecture should remain deliberately simple.

It should:

- address a useful secondary capacity
- remain optional
- avoid compromising the next primary session
- never be required to "complete" the day's training

The supplemental session therefore **does not count toward the required five
primary training days**.

This preserves the distinction between the program's training requirement and
additional work.

**11. Recovery days**

Wednesday and Saturday should use the same general page shell but **do not need
to behave like normal training sessions**.

Their purpose is:

- movement
- recovery
- low-intensity activity
- mobility
- maintaining training rhythm without adding substantial fatigue

Saturday may also contain optional walking or similar low-intensity activity.

Sunday remains rest.

This means "five training days" does not mean five hard days.

**12. Assessment sessions**

Week 4 assessment workouts need to fit the same overall architecture while having a different primary purpose.

Normal session:

> **Develop capacity.**

Assessment session:

> **Measure capacity.**

Therefore the assessment should not be buried inside a normal high-fatigue workout.

The session architecture should allow:

**Warm-up → Assessment → Recovery → After Action**

with only supporting work where appropriate.

This will matter when we reach **2.4 Phase 2 Assessments**.

**2.1E Architectural Rules**

I would make these the formal rules coming out of 2.1E:

1. **Phase 2 retains the Phase 1 workout-page structure.**
2. Primary sessions remain approximately **30 minutes**.
3. Warm-up prepares the trainee rather than adding substantial training fatigue.
4. Main Training contains the majority of developmental work.
5. Workout blocks remain the fundamental unit of prescribed training.
6. Blocks may serve primary, secondary, conditioning, or finisher roles as appropriate.
7. Prescriptions define quantity, duration, or effort; movement quality constrains execution.
8. Rest and training density may be used deliberately as progression variables.
9. A workout should not maximize every progression variable simultaneously.
10. Recovery remains an explicit component of every primary session.
11. Supplemental sessions remain optional and separate from required training volume.
12. Recovery days intentionally carry lower training demand.
13. Assessment sessions use the same overall shell but prioritize measurement rather than accumulated fatigue.
14. **Training complexity should increase only when it serves the Phase 2 training objective**.
15. The interface should remain familiar while the **training content**, not the page machinery, evolves.

**The important architectural decision**

I think this gives us a clean boundary:

**2.1 = design the training.**
**2.2 = encode that training into the workout data/pages.**

So we should **not change Astro components yet** unless 2.2 reveals a genuine
requirement that the existing architecture cannot express.

That keeps Phase 2 focused on the actual training program rather than drifting back into infrastructure work.

**2.1E is complete with this architecture.**

Next is **2.1F — Phase 2 Content Specification**, where we define exactly what information each Phase 2 workout must contain before we start writing the 20 workouts.

### 2.1F — Phase 2 Content Specification

Before implementation, produce the authoritative Phase 2 workout/content
specification.

This becomes the source of truth for 2.2.

#### Results

**2.1F — Phase 2 Content Specification** is the final design step before we start actually building Phase 2 workouts.

The goal here is to define the **minimum complete information each workout
needs**, so that when we reach 2.2 we can write the workouts systematically
rather than making content decisions one page at a time.

**2.1F — Phase 2 Content Specification**

*1. Every primary workout needs a defined identity*

Each workout should specify:

- **Phase**
- *Week*
- **Training day**
- **Workout title**
- **Training category**
- **Approximate duration**
- **Primary training objective**
- **Mission/purpose**

The category should communicate the dominant purpose of the session, not merely
list the muscles involved.

For Phase 2, the primary categories remain:

- Full Body / Strength-Endurance
- Lower Body + Core
- Recovery / Movement
- Upper Body + Core
- Full Body Conditioning / Work Capacity

**2. Mission Brief content**

Every workout should answer three questions:

*Why are we training today?*

The mission should explain the session's purpose in practical terms.

*What capacity are we developing?*

The workout should have an identifiable primary adaptation.

*What should the trainee prioritize?*

This is the execution emphasis.

That means the content should not simply be:

> "Complete three rounds of the following exercises."

It should establish the training intent before the trainee begins.

**3. Warm-Up specification**

Every primary session needs a warm-up appropriate to the day's work.

The content specification should identify:

- movement/activity
- duration or repetitions where appropriate
- progression from easy to training-ready
- relationship to the main session

Warm-ups should be **specific enough to execute without interpretation**, while
avoiding unnecessary complexity.

Recovery days may use a different preparation structure because the session
itself is lower intensity.

**4. Main Training specification**

This is the most important content requirement.

Every main-training block must define:

**Exercise**

The exercise must exist in the exercise encyclopedia or be explicitly identified
as a new Phase 2 exercise.

**Prescription**

One of the established prescription models:

- fixed
- maximum
- timed
- optional

**Quantity**

Where applicable:

- repetitions
- sets
- duration
- rounds
- work intervals

**Rest**

When rest is an intentional part of the training design, specify it.

**Execution constraint**

Where necessary, identify the quality requirement or stopping/modification rule.

**5. Each workout needs a progression intent**

This is important enough to make it explicit in the content specification.

Every developmental workout should identify:

> What is progressing?

Examples:

- more repetitions
- additional set
- longer work interval
- greater total work
- shorter rest
- increased movement difficulty
- reduced assistance
- greater movement control
- increased conditioning density

This does **not** mean the finished workout page needs to display a label saying
"Progression Variable."

It means the workout designer must know what is supposed to make this workout
more demanding than its predecessor.

That gives us a way to audit the program later.

**6. Week-to-week content requirements**

The workouts should demonstrate the 2.1D progression model.

**Week 1 — Establish**

Content should:

- introduce the Phase 2 workload
- establish manageable working volumes
- introduce new movements when necessary
- leave meaningful recovery margin
- emphasize execution

**Week 2 — Build**

Content should demonstrate a measurable increase in productive work.

**Week 3 — Challenge**

Content should represent the highest developmental demand of the phase.

That could mean greater:

- volume
- duration
- density
- movement difficulty
- conditioning demand

depending on the workout.

**Week 4 — Consolidate + Assess**

Content should avoid blindly increasing workload.

Instead:

- consolidate the developed capacity
- manage fatigue
- prepare for assessment
- conduct the Phase 2 assessment
- provide appropriate recovery afterward

**7. Recovery content**

Every primary workout needs recovery guidance.

Recovery should specify what the trainee should actually do after the main work
rather than simply displaying a generic "cool down."

The content may include:

- easy movement
- walking
- breathing
- mobility
- controlled stretching
- gradual reduction of activity

The recovery prescription should correspond to the session.

**8. Supplemental content**

Where a supplemental session exists, it should specify:

- objective
- exercises/activity
- prescription
- approximate 10-minute duration
- optional status
- relationship to the primary training

The important rule remains:

> **Supplemental work must support the program rather than undermine recovery.**

We should therefore avoid using supplemental sessions as a place to hide
additional mandatory volume.

**9. Coach Tips**

Coach Tips should reinforce the **one or two most important execution
considerations** for that workout.

They should not become another exercise instruction manual.

Good topics include:

- pacing
- breathing
- movement quality
- fatigue management
- transitions
- when to stop or modify
- how to approach a maximum effort
- how to preserve form during conditioning

**10. After Action content**

The existing After Action / Mission Completion system remains useful.

Phase 2 should continue collecting the trainee's completion information.

Where appropriate, the workout should also give the trainee something meaningful
to reflect on:

- perceived effort
- performance
- difficulty
- recovery
- notes
- notable improvements

We don't need to invent new tracking fields yet.

If Phase 2 eventually requires information that the current record cannot
capture, **that becomes a concrete infrastructure requirement** and can be addressed
in the appropriate later milestone.

**11. Exercise content requirements**

Before a new exercise is used in Phase 2, it must have a defined content
specification.

At minimum:

- exercise name
- movement purpose
- primary training role
- appropriate prescription types
- progression/regression options
- execution requirements
- common mistakes
- coaching considerations
- illustration requirement

This connects directly to **2.3 Phase 2 Exercise Requirements**.

We should therefore avoid casually introducing new exercises while writing 2.2
workouts.

If a workout requires something the encyclopedia doesn't currently support, we identify it as an exercise requirement and handle it in 2.3.

**12. Workout-to-workout consistency**

Every Phase 2 workout should be auditable against the same questions:

| Question | Required? |
| -------- | --------- |
| Is the training purpose clear? | Yes |
| Is the primary adaptation clear? | Yes |
| Is the workout approximately 30 minutes? | Yes |
| Is the warm-up appropriate? | Yes |
| Is every exercise prescribed? | Yes |
| Is rest defined where relevant? | Yes |
| Is the progression mechanism identifiable? | Yes |
| Is movement quality protected? | Yes |
| Is recovery included? | Yes |
| Is optional work clearly optional? | Yes |
| Can the workout be executed without guessing? | Yes |

That last one is especially important.

**The trainee should not have to infer how to perform the workout from the author's intent.**

**13. Content specification vs. implementation**

This distinction will keep Phase 2 clean.

**2.1F defines:**

**What information the training program must contain.**

**2.2 defines:**

**The actual Phase 2 workouts and how that content is represented in the existing application.**

**2.3 defines:**

**What new or changed exercises are required to support those workouts.**

**2.4 defines:**

**What Phase 2 performance needs to be assessed and how.**

That separation prevents us from prematurely changing the application simply because we're designing new training.

**2.1F Final Specification**

I would make the following the formal Phase 2 content requirements:

1. Every primary workout has a clear training identity and purpose.
2. Every workout has a defined primary adaptation.
3. Every workout contains an appropriate warm-up.
4. Every main-training exercise has an explicit prescription.
5. Rest is specified when it is a deliberate training variable.
6. Every developmental workout has an identifiable progression mechanism.
7. Week-to-week content must demonstrate the Phase 2 progression model.
8. Week 4 manages fatigue and incorporates assessment rather than automatically increasing workload.
9. Every primary session contains recovery guidance.
10. Supplemental work remains explicitly optional.
11. Coach Tips reinforce the most important execution considerations.
12. After Action remains part of the training workflow.
13. New exercises must be identified as requirements before being casually introduced into workouts.
14. Workouts must be executable without the trainee having to infer missing instructions.
15. Content complexity should serve the training objective rather than the application.

**2.1 is now complete**

We have now defined:

- **2.1A** — what Phase 1 established
- **2.1B** — what Phase 2 is intended to develop
- **2.1C** — the weekly structure
- **2.1D** — the progression model
- **2.1E** — the session architecture
- **2.1F** — the content specification

So the next major milestone is **2.2 — Phase 2 Workout Data**.

And importantly, **we now have enough training design to start writing actual
Phase 2 workouts without simultaneously redesigning the application.**

## 2.2 Phase 2 Workout Data

Once 2.1 is locked, actually encode the program.

### 2.2A — Phase 2 Data Model Review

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

#### Results

**2.2A — Data Model Review** is the right place to start before we create any
Phase 2 workout data.

The purpose here is **not to change the data model yet**. We first determine whether
the Phase 1 model can express everything Phase 2 requires.

**2.2A — Phase 2 Data Model Review**

**1. Current Phase 1 model is the starting point**

Phase 1 already gives us a structured workout model containing the core concepts
we need:

- workout identity / slug
- phase
- week
- day
- title
- training type
- duration
- mission
- warm-up
- workout blocks
- recovery
- supplemental work
- coach tips
- notes/content associated with the workout

The important question is:

> **Can this model represent the Phase 2 training design without distorting the training?**

We should favor **yes** wherever possible.

**2. Phase 2 requirements mapped to the existing model**

| Phase 2 requirement | Existing model sufficient? |
| ------------------- | -------------------------- |
| Phase identification | **Yes** |
| Week/day | **Yes** |
| Training category | **Yes** |
| ~30-minute duration | **Yes** |
| Mission / purpose | **Yes** |
| Warm-up | **Yes** |
| Multiple training blocks | **Yes** |
| Fixed prescriptions | **Yes** |
| Maximum prescriptions | **Yes** |
| Timed prescriptions | **Yes** |
| Optional prescriptions | **Yes** |
| Recovery | **Yes** |
| Supplemental work | **Yes** |
| Coach guidance | **Yes** |
| After Action / completion | **Yes** |
| Progressive volume | **Yes** |
| Progressive duration | **Yes** |
| Progressive density | **Yes** |
| Progressive rest | **Yes** |
| Exercise difficulty progression | **Yes**, assuming exercise exists |
| Conditioning sessions | **Yes** |
| Recovery sessions | **Yes** |
| Assessment sessions | **Mostly** |
| Exercise-specific progression metadata | **Not necessarily needed** |

That last distinction is important.

**3. Progression does not necessarily belong in the data model**

We established in 2.1D that every developmental workout needs an identifiable
progression mechanism.

That does **not** mean we need a new field such as:

```
progressionType: "volume"
```

The progression is already expressed by the actual prescription.

For example:

**Week 1**

> 3 rounds × 8 repetitions

**Week 2**

> 3 rounds × 10 repetitions

The data itself communicates the progression.

Adding a separate metadata field could actually create a consistency problem:
now the prescription and the metadata could disagree.

So I recommend:

> **Do not add progression metadata unless a later requirement demonstrates that
> the application needs to understand progression programmatically.**

For now, progression is a **training-design property**, not an application-data
property.

**4. The existing prescription model is particularly useful**

The current prescription types:

- `fixed`
- `maximum`
- `timed`
- `optional`

cover a surprisingly large portion of Phase 2.

Phase 2 will need combinations such as:

- sets × repetitions
- timed intervals
- rounds
- maximum controlled repetitions
- optional work

Those can remain represented by the existing workout-block/checklist
architecture.

We should **not add new prescription types merely because Phase 2 introduces
different programming formats**.

If an existing `fixed` prescription can represent something cleanly, use it.

**5. Where we may encounter a genuine limitation**

There are a few areas we should watch during 2.2.

**A. Complex interval structures**

For example:

> 30 sec work / 30 sec recovery × 8 rounds

If the current block model can represent this cleanly, use it.

If it cannot, we should identify the limitation when we encounter the actual
workout rather than designing a generalized interval engine now.

**B. Exercise progression**

Phase 2 may eventually use:

> Incline Push-Up → Push-Up → harder Push-Up variation

The workout data can simply reference the appropriate exercise.

We don't necessarily need the workout model to understand that those exercises
form a progression.

That relationship belongs primarily to **training design and exercise
requirements**.

**C. Assessment data**

This is the area most likely to require additional work.

Phase 1 already has assessment records and fields such as:

- push-ups
- air squats
- plank
- effort
- notes

But we have **not yet designed Phase 2 assessments**.

Therefore we should **not modify the assessment model during 2.2A**.

We'll determine the actual requirements in **2.4**.

**6. Phase 2 should remain phase-aware**

There is one thing the existing model already supports that becomes increasingly
important:

```
phase
week
day
```

Phase 2 should use those fields rather than creating a separate Phase 2 workout
system.

That means the eventual catalog can contain both:

```
Phase 1
Phase 2
```

while retaining a common workout representation.

This will become particularly valuable in **2.5 Dashboard Integration**, when
the application needs to distinguish phases.

**7. No Phase 2-specific schema yet**

This is the main conclusion of 2.2A.

Based on everything we've designed so far, **I do not see a justified
requirement for a new Phase 2 workout schema**.

The existing model can represent:

- the weekly structure
- session types
- progressive workload
- conditioning
- recovery
- supplemental work
- different prescription formats
- the existing page architecture

So changing the schema now would be premature.

**8. Data-model rule for Phase 2**

I'd establish this as the governing rule:

> **Phase 2 will use the existing workout data model wherever it can accurately
> represent the training design. Data-model changes will be made only when an
> actual Phase 2 training requirement cannot be represented cleanly by the
> existing model.**

That's an important safeguard.

We're designing the **training first**, and allowing the application
architecture to respond to genuine requirements rather than designing
theoretical infrastructure.

**9. What 2.2A means for the next milestone**

The result is:

**Existing model**

  **Retain.**

**Existing components**

  **Retain.**

**Existing prescription types**

  **Retain.**

**Progression metadata**

  **Not required.**

**New schema**

  **Not currently justified.**

**Assessment schema**

  **Defer to 2.4.**

**Actual Phase 2 data**

  **Next.**

So **2.2A is complete**.

The next step is **2.2B — Phase 2 Workout Catalog**.

That's where we stop discussing architecture and start laying out the actual **20
Phase 2 workouts**: Week 1–4, Monday–Friday, with their training purpose,
category, and progression role before we build the individual workout pages.

### 2.2B — Phase 2 Workout Catalog

Add the Phase 2 workout definitions.

Keep Phase 1 untouched.

#### Results

**2.2B — Phase 2 Workout Catalog** is where we turn the 2.1 training design into
the actual four-week training map.

At this stage, we're defining what each workout is for, not writing the
individual prescriptions yet. That comes in 2.2C.

**2.2B — Phase 2 Workout Catalog**

**Catalog principles**

The catalog should preserve the structure established in 2.1:

- 4 weeks
- 5 primary sessions per week
- Monday–Friday
- Wednesday is recovery/movement
- Saturday and Sunday remain outside the primary workout count
- approximately 30 minutes per primary session
- optional 10-minute supplemental work remains separate

The progression across the four weeks will be:

**W1 — Establish → W2 — Build → W3 — Challenge → W4 — Consolidate + Assess**

We also shouldn't introduce new exercises merely to make Phase 2 feel different. **2.3 will determine whether additional exercises are actually required**.

**Week 1 — Establish**

The purpose of Week 1 is to establish the Phase 2 workload and introduce
increased training demands without immediately pushing maximum capacity.

| Day | Workout | Primary Purpose | Progression Role |
| --- | ------- | --------------- | ---------------- |
| **Mon** | Full Body Strength-Endurance I | Establish higher-quality repeated full-body work | Increased productive volume |
| **Tue** | Lower Body + Core I | Develop lower-body and trunk endurance | Increased volume/control |
| **Wed** | Recovery / Movement I | Recover while maintaining movement | Recovery capacity |
| **Thu** | Upper Body + Core I | Establish increased upper-body and trunk workload | Increased productive volume |
| **Fri** | Full Body Conditioning I | Introduce greater sustained work | Work-duration / density |

**Week 1 design intent**

This is **not** a testing week.

The trainee should finish Week 1 with the sense that Phase 2 demands more than
Phase 1, but that the workload is manageable and repeatable.

**Week 2 — Build**

Week 2 increases productive work while retaining familiar movement patterns.

| Day | Workout | Primary Purpose | Progression Role |
| --- | ------- | --------------- | ---------------- |
| **Mon** | Full Body Strength-Endurance II | Build repeated full-body work capacity | Volume |
| **Tue** | Lower Body + Core II | Increase lower-body and trunk workload | Volume / density |
| **Wed** | Recovery / Movement II | Maintain recovery while training exposure increases | Recovery management |
| **Thu** | Upper Body + Core II | Build upper-body strength-endurance | Volume / density |
| **Fri** | Full Body Conditioning II | Increase sustained conditioning capacity | Work / density |

**Week 2 design intent**

The trainee should now be performing **more productive work**, rather than simply
experiencing more fatigue.

This is where the progression model starts becoming visible across the catalog.

**Week 3 — Challenge**

Week 3 is the developmental peak.

That does **not** mean every workout should be maximal.

Instead, the individual sessions can use their most demanding appropriate
progression mechanism.

| **Day** | Workout | Primary Purpose | Progression Role |
| --- | ------- | --------------- | ---------------- |
| **Mon** | Full Body Strength-Endurance III | Highest full-body strength-endurance demand | Volume / difficulty |
| **Tue** | Lower Body + Core III | Highest lower-body and trunk workload | Volume / density |
| **Wed** | Recovery / Movement III | Absorb increased training stress | Recovery |
| **Thu** | Upper Body + Core III | Highest upper-body and trunk workload | Volume / difficulty |
| **Fri** | Full Body Conditioning III | Highest conditioning/work-capacity demand | Density / sustained work |

**Week 3 design intent**

This is the point at which the trainee should encounter the **highest
developmental challenge of Phase 2**.

But the governing constraint remains:

> **Challenge without unnecessary degradation of movement quality.**

**Week 4 — Consolidate + Assess**

Week 4 changes the emphasis.

We don't want to spend the entire week accumulating fatigue and then expect a
useful assessment.

| Day | Workout | Primary Purpose | Progression Role |
| --- | ------- | --------------- | ---------------- |
| Mon | Full Body Strength-Endurance IV | Consolidate developed capacity | Controlled workload |
| Tue | Lower Body + Core IV | Consolidate lower-body/trunk capacity | Controlled workload |
| Wed | Recovery / Movement IV | Reduce accumulated fatigue | Recovery |
| Thu | Upper Body + Core IV | Maintain capability while preparing for assessment | Controlled workload |
| Fri | Phase 2 Assessment / Consolidation | Measure Phase 2 outcomes | Assessment |

The exact assessment design is intentionally **not being specified here**. That's
the job of **2.4**.

The catalog only establishes that the final Friday is reserved for measuring the
outcomes Phase 2 was designed to develop.

**Complete Phase 2 Catalog**

That gives us the following 20-workout structure:

**Week 1 — Establish**

1. **Full Body Strength-Endurance I**
2. **Lower Body + Core I**
3. **Recovery / Movement I**
4. **Upper Body + Core I**
5. **Full Body Conditioning I**

**Week 2 — Build**

6. **Full Body Strength-Endurance II**
7. **Lower Body + Core II**
8. **Recovery / Movement II**
9. **Upper Body + Core II**
10. **Full Body Conditioning II**

**Week 3 — Challenge**

11. **Full Body Strength-Endurance III**
12. **Lower Body + Core III**
13. **Recovery / Movement III**
14. **Upper Body + Core III**
15. **Full Body Conditioning III**

**Week 4 — Consolidate + Assess**

16. **Full Body Strength-Endurance IV**
17. **Lower Body + Core IV**
18. **Recovery / Movement IV**
19. **Upper Body + Core IV**
20. **Phase 2 Assessment / Consolidation**

**One important design choice**

I deliberately **didn't make every week a different collection of exercises**.

The progression should primarily come from the mechanisms we established in 2.1D:

- volume
- duration
- density
- rest
- difficulty
- control

That allows the trainee to become more capable at movements they already know
while introducing new movements only when there is a legitimate training reason.

That also gives us a much better Phase 1 → Phase 2 progression than simply
saying:

> "Phase 2 = Phase 1 plus harder exercises."

**Catalog audit**

The catalog now satisfies the Phase 2 design requirements:

- **20 primary workouts: ✓**
- **5 primary days/week: ✓**
- **30-minute target: ✓**
- **Monday full body: ✓**
- **Tuesday lower/core: ✓**
- **Wednesday recovery: ✓**
- **Thursday upper/core: ✓**
- **Friday conditioning: ✓**
- **Week 1 establishment: ✓**
- **Week 2 workload development: ✓**
- **Week 3 developmental peak: ✓**
- **Week 4 consolidation: ✓**
- **Dedicated assessment point: ✓**
- **Recovery protected throughout: ✓**
- **Progression without mandatory exercise novelty: ✓**
- **No new exercise requirements invented: ✓**

**2.2B conclusion**

I would consider the **Phase 2 workout catalog defined**.

The next step is **2.2C — Workout Pages**, where we take this catalog and start
defining the actual content of each of these 20 sessions: warm-ups, blocks,
prescriptions, recovery, supplemental work, and coaching guidance.

Before doing that, **2.3 Exercise Requirements** will eventually give us a formal
place to handle any exercises the catalog turns out to need that the current
encyclopedia doesn't support.

### 2.2C — Phase 2 Workout Pages

Make the existing dynamic workout infrastructure render Phase 2 correctly.

This should ideally require very little new infrastructure.

#### Results

**2.2C — Phase 2 Workout Pages** is where we move from the catalog into the actual
workout-page specification.

One important distinction from 2.2B: **we should not start coding 20 pages
yet**. First we define the content of those pages well enough that
implementation becomes largely transcription. That also lets us catch exercise
gaps before we start building pages.

**2.2C — Phase 2 Workout Pages**

**1. Page architecture**

The Phase 2 pages will use the existing Phase 1 workout-page structure:

**1. Workout Header**
**2. Mission Brief**
**3. Warm-Up**
**4. Main Training**
**5. Recovery**
**6. Supplemental Training, when applicable**
**7. Coach Tips**
**8. After Action / Mission Completion**

No new Phase 2 page architecture is required at this point.

The major change is the **content inside the existing structure**.

**2. Page identity**

Every Phase 2 page should clearly communicate:

- Phase 2
- Week
- Day
- Workout title
- Training category
- 30-minute target
- primary training purpose

The trainee should immediately know where the workout sits within the larger
Phase 2 progression.

**3. Week 1 pages**

**2.2C-01 — Monday**

**Full Body Strength-Endurance I**

**Purpose**: Establish the Phase 2 full-body workload.

The session should emphasize:

- controlled repeated work
- familiar foundational movements
- increased productive volume relative to Phase 1
- sustainable pacing

**Progression mechanism**: primarily volume.

This should feel like a clear step forward from Phase 1 without being a shock.

**2.2C-02 — Tuesday**

**Lower Body + Core I**

**Purpose**: Establish increased lower-body and trunk workload.

Emphasis:

- squat/lunge pattern
- hip/glute work
- trunk endurance
- controlled unilateral work where appropriate

**Progression mechanism**: volume and control.

**2.2C-03 — Wednesday**

**Recovery / Movement I**

**Purpose**: Recover from the first two training sessions while maintaining
movement.

Emphasis:

- easy movement
- mobility
- breathing
- low-intensity activity

This should **not** become another conditioning session.

**2.2C-04 — Thursday**

**Upper Body + Core I**

**Purpose**: Establish Phase 2 upper-body and trunk workload.

Emphasis:

- push strength-endurance
- upper-body supporting movements
- trunk control
quality under moderate fatigue

**Progression mechanism**: volume.

**2.2C-05 — Friday**

**Full Body Conditioning I**

**Purpose**: Introduce greater sustained work and conditioning demand.

Emphasis:

- continuous or interval-based work
- controlled transitions
- sustainable pace
- maintaining movement quality while breathing rate increases

**Progression mechanism**: work duration and/or density.

**4. Week 2 pages**

Week 2 uses the same basic movement families, but the prescriptions should
demonstrate the Build phase.

**Monday — Full Body Strength-Endurance II**

Increase productive full-body work.

*Primary progression*: volume.

**Tuesday — Lower Body + Core II**

Increase lower-body/trunk workload.

*Primary progression*: volume or density.

**Wednesday — Recovery / Movement II**

Maintain recovery while accommodating the increased training exposure.

**Primary progression**: none; recovery is the objective.

**Thursday — Upper Body + Core II**

Increase upper-body strength-endurance.

**Primary progression**: volume/density.

**Friday — Full Body Conditioning II**

Increase total conditioning work.

**Primary progression**: work duration and/or density.

**5. Week 3 pages**

Week 3 is the **developmental peak**.

This is where the pages should show the most significant training demand of the phase.

**Monday — Full Body Strength-Endurance III**

Highest full-body strength-endurance demand.

Potential progression tools:

- additional work
- reduced unnecessary rest
- increased movement difficulty

But **not all three simultaneously**.

**Tuesday — Lower Body + Core III**

Highest lower-body/trunk developmental workload.

The session should challenge:

- repeated lower-body work
- unilateral capacity where appropriate
- trunk endurance/control
- fatigue resistance

**Wednesday — Recovery / Movement III**

This becomes especially important because it follows the first half of the
highest-load week.

The page should make the recovery intent obvious.

**Thursday — Upper Body + Core III**

Highest upper-body/trunk workload.

The primary challenge should come from a deliberately selected progression
variable rather than simply "do more."

**Friday — Full Body Conditioning III**

Highest conditioning/work-capacity demand.

This should be the **hardest conditioning session of Phase 2**, while still
remaining a controlled training session rather than a maximal test.

**6. Week 4 pages**

Week 4 changes character.

We are no longer asking:

> "How much more can we make the trainee do?"

We're asking:

> "How do we consolidate what was developed and prepare for useful measurement?"

**Monday — Full Body Strength-Endurance IV**

Maintain developed capacity with controlled workload.

No unnecessary escalation.

**Tuesday — Lower Body + Core IV**

Consolidate lower-body and trunk capacity.

Again, the objective is **quality and retention**, not accumulating fatigue
before assessment.

**Wednesday — Recovery / Movement IV**

This should deliberately support recovery.

The trainee should arrive at the latter part of the week ready to perform rather
than carrying unnecessary fatigue.

**Thursday — Upper Body + Core IV**

Maintain capability while preparing for Friday's assessment.

The workout should be deliberately controlled.

**Friday — Phase 2 Assessment / Consolidation**

This is the one page whose exact content we should **not specify yet**.

That's because the actual assessment design belongs to **2.4**.

For now the page requirement is:

> Warm-up → assessment activities → appropriate recovery → After Action

We should not invent assessment metrics during 2.2C.

**7. Page-content standard**

Every actual workout page we create should contain enough information for the
trainee to execute it without interpretation.

For example, a finished main-training block should answer:

**What?**

Which exercise?

**How much?**

Reps, sets, duration, or rounds?

**How hard?**

Fixed, timed, maximum, etc.?

**How long do I rest?**

If rest is part of the prescription.

**What matters?**

The relevant movement-quality or pacing instruction.

That gives us a useful standard:

> **If the trainee has to ask the author what "three rounds" means, the workout
> isn't finished.**

**8. Progression across pages**

We should also be able to look at the same training day across four weeks and
see a deliberate progression.

For example:

**Monday**

> Strength-Endurance I
> ↓
> Strength-Endurance II
> ↓
> Strength-Endurance III
> ↓
> Strength-Endurance IV

The progression doesn't have to be visually identical every week.

Instead, we should be able to explain:

- what increased,
- why it increased,
- why that particular variable was selected,
- and why the trainee can reasonably recover from it.

That becomes part of the later **2.2D Content Audit**.

**9. Avoiding unnecessary duplication**

Because we have 20 pages, we should deliberately reuse successful movement
patterns.

That means we should **not** create 20 radically different workouts.

A better model is:

**familiar movement → increased demand → greater capacity**

rather than:

**new exercise → new exercise → new exercise → new exercise.**

This is particularly important because Phase 2's purpose is development, not
novelty.

**10. New exercise gate**

There is one deliberate dependency here.

While constructing these pages, if we discover something like:

> "This workout really needs a movement that isn't in the encyclopedia."

we **stop and record that as an exercise requirement**.

We don't quietly add it to the page.

That requirement then goes through **2.3 — Phase 2 Exercise Requirements**.

This prevents 2.2 from becoming a back door for unplanned exercise expansion.

**11. What we should actually build during 2.2C**

Once the content has been approved, implementation should produce:

- 20 Phase 2 workout pages
- corresponding workout data
- appropriate slugs
- Phase 2 catalog entries
- correct navigation
- correct Phase/Week/Day metadata
- existing workout components reused unchanged where possible

But the **content itself needs to be settled before implementation**.

And there's a useful sequencing advantage here:

**2.2C**

Define the actual pages/workout content.

**2.2D**

Audit those pages for training/content consistency.

**2.2E**

Verify the resulting data/pages.

**2.3**

Handle any exercise gaps that the workout design exposed.

That keeps the milestones clean.

**2.2C Completion Standard**

I would establish these as the acceptance criteria:

1. All 20 Phase 2 workout pages have defined identities.
2. Each page has a clear training purpose.
3. Each page follows the established Phase 1 page architecture.
4. Each primary session remains approximately 30 minutes.
5. Every main-training block has an executable prescription.
6. Each developmental workout has an identifiable progression mechanism.
7. Week 1 establishes the workload.
8. Week 2 builds it.
9. Week 3 provides the highest developmental challenge.
10. Week 4 consolidates and prepares for assessment.
11. Recovery sessions remain genuinely lower-demand.
12. Supplemental work remains optional.
13. No new exercises are silently introduced.
14. Assessment specifics remain deferred to 2.4.
15. The trainee can execute every defined workout without guessing what the
    prescription means.

**One thing I would *not* do yet**

I would **not start inventing the exact exercise/repetition prescriptions for all
20 workouts in this milestone by myself**.

We've established the training architecture, but the actual exercise selection
and progression is where we need to be deliberate—especially given your Phase 1
baseline and the requirement that the program remain equipment-free.

So I consider **2.2C structurally complete**, but the next practical step is to turn
these page specifications into the **actual workout prescriptions**, while flagging
any exercise gaps for 2.3 rather than making assumptions.

**2.2D — Phase 2 Content Audit** should then be used to challenge those
completed workouts before we call the data ready.

### 2.2D — Phase 2 Workout Content Audit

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

#### Results

**2.2D — Phase 2 Content Audit** is the checkpoint where we challenge the
workout design before encoding it into the application.

There is one important clarification from our previous step: **we have defined the
20-page structure, but we have not yet written the actual exercise
prescriptions**. So this audit can validate the catalog and content requirements
now, but the final exercise-level audit will necessarily happen once the
workouts are actually specified.

**2.2D — Phase 2 Content Audit**

**1. Program-level audit**

**Phase 2 purpose**

> 2Develop the foundational trainee's strength-endurance, work capacity,
> conditioning, movement capability, trunk control, and tolerance for sustained
> training.

**Result: PASS**

The catalog has dedicated training opportunities for:

- strength-endurance
- lower-body capacity
- upper-body capacity
- trunk development
- conditioning
- recovery

No major objective from 2.1B is left without a place in the weekly structure.

**2. Weekly structure audit**

| Requirement | Result |
| ----------- | ------ |
| 4 weeks | ✓ |
| 5 primary sessions/week | ✓ |
| ~30-minute sessions | ✓ |
| Monday full body | ✓ |
| Tuesday lower body + core | ✓ |
| Wednesday recovery | ✓ |
| Thursday upper body + core | ✓ |
| Friday conditioning | ✓ |
| Saturday recovery/optional activity | ✓ |
| Sunday rest | ✓ |

**Result: PASS**

The Phase 2 catalog preserves the Phase 1 rhythm rather than unnecessarily
changing the trainee's weekly schedule.

That's important because we're trying to increase **training capacity**, not
simultaneously teach the trainee an entirely new scheduling system.

**3. Progression audit**

The four-week progression currently reads:

**Week 1 → Establish**

**Week 2 → Build**

**Week 3 → Challenge**

**Week 4 → Consolidate + Assess**

**Result: PASS**

This directly implements 2.1D.

More importantly, the progression is not defined as:

> Week 1 easy → Week 2 harder → Week 3 hardest → Week 4 even harder.

Instead, Week 4 deliberately changes the objective.

That's the correct structure.

**4. Fatigue-management audit**

The weekly structure provides:

- recovery Wednesday
- recovery Saturday
- full rest Sunday
- reduced escalation during Week 4
- assessment after a recovery-oriented Wednesday and controlled Thursday

**Result: PASS**

This gives the program enough recovery structure to support progressive
workload.

We are not relying on "listen to your body" as the sole recovery mechanism;
recovery is built into the calendar.

**5. Training-objective audit**

Each primary training day has a distinct dominant purpose:

**Monday**

**Full-body strength-endurance**

**Tuesday**

**Lower-body + trunk development**

**Wednesday**

**Recovery / movement**

**Thursday**

**Upper-body + trunk development**

**Friday**

**Conditioning / work capacity**

**Result: PASS**

There is some intentional overlap—for example, the trunk appears Tuesday and
Thursday—but that is appropriate because trunk control is a Phase 2 objective
rather than a standalone specialization.

**6. Progression-variable audit**

The catalog allows progression through:

- volume
- duration
- density
- rest
- movement difficulty
- movement control

**Result: PASS**

However, this is one area that needs to remain a **hard implementation check**.

When we write the actual workouts, each workout should have an identifiable
primary progression variable.

We should be able to look at:

> Monday Week 1 → Monday Week 2 → Monday Week 3

and explain exactly what changed.

If we can't, the workout isn't ready.

**7. Exercise-novelty audit**

The catalog currently does **not** require a particular new exercise merely for variety.

**Result: PASS**

This is intentional.

A Phase 2 workout should be allowed to use an existing exercise at a more
demanding prescription rather than introducing a new movement.

Any genuinely necessary new movement gets routed through **2.3**.

This is one of the strongest protections against Phase 2 becoming "Phase 1, but
with 20 random new exercises."

**8. Equipment audit**

The Phase 2 design remains consistent with the established equipment-free direction.

**Result: PASS — with implementation gate**

When the actual workouts are written, we need to verify every exercise against
that requirement.

No exercise should sneak equipment into the core program simply because it
happens to make progression easier.

If an exercise genuinely requires equipment, that needs to be treated as a
design decision rather than an accidental dependency.

**9. Session-duration audit**

The target remains approximately 30 minutes.

**Result: PASS at design level.**

But this cannot receive a final PASS until the actual prescriptions exist.

Once the workouts are written, we need to estimate:

- warm-up time
- working time
- rest
- transitions
- recovery

and make sure the total is realistic.

A workout that mathematically contains 30 minutes of prescribed work but
actually takes 42 minutes is a content failure.

**10. Execution audit**

The content specification requires every workout to answer:

- What do I do?
- How much do I do?
- How long?
- How much rest?
- What should I focus on?
- When should I modify/stop?

**Result: PASS as a specification.**

This becomes another actual-workout gate during implementation.

**11. Recovery-day audit**

The recovery days are explicitly different from training days.

**Result: PASS**

This is worth preserving because it prevents the common mistake of calling
something "recovery" while actually prescribing another moderately hard workout.

Wednesday should genuinely facilitate recovery.

Saturday should remain light/optional.

**12. Supplemental-training audit**

Supplemental sessions remain:

- optional
- approximately 10 minutes
- secondary to the primary workout
- nonessential to completion of the weekly program

**Result: PASS**

The primary five-day program therefore remains viable even if the trainee never
performs supplemental work.

**13. Assessment audit**

Week 4 Friday is reserved for assessment.

**Result: DESIGN PASS / CONTENT DEFERRED**

We intentionally haven't invented the assessment metrics.

That is correct.

The assessment must be derived from the actual Phase 2 objectives, and **2.4** owns
that decision.

We should not reverse-engineer the training program around an assessment we
haven't designed yet.

**14. Page architecture audit**

The existing Phase 1 page structure remains sufficient:

**Header → Mission → Warm-Up → Main Training → Recovery → Supplemental → Coach
Tips → After Action**

**Result: PASS**

No new Phase 2 component is currently justified.

That means 2.2 remains primarily a **content/data task**, rather than another infrastructure expansion.

**15. Content-quality gates**

Before any Phase 2 workout is considered complete, it must pass these tests:

**Purpose**

Can we explain why this workout exists?

**Prescription**

Can the trainee execute it without guessing?

**Progression**

Can we identify what is progressing?

**Duration**

Does it realistically fit the 30-minute window?

**Recovery**

Does it fit the surrounding weekly workload?

**Quality**

Does the prescription allow movement quality to remain intact?

**Novelty**

Is every new exercise actually justified?

**Consistency**

Does it fit the phase's overall progression?

**Equipment**

Does it remain consistent with the equipment-free core program?

**Phase objective**

Does it contribute meaningfully to at least one Phase 2 objective?

**16. The most important audit finding**

There is one thing I would explicitly record rather than gloss over:

> **The Phase 2 content is not yet exercise-level complete.**

We have:

- the 20-workout catalog ✓
- session purposes ✓
- progression architecture ✓
- content requirements ✓
- page architecture ✓
- 
But we don't yet have:

- exact exercises
- sets/reps
- intervals
- rest periods
- actual warm-ups
- actual recovery prescriptions
- actual supplemental sessions

Those are the pieces that determine whether the program is actually good.

So I would **not claim that the 20 workouts have passed a final content audit yet**.

Instead, 2.2D establishes the audit criteria that the actual workouts must pass.

**2.2D Decision**

**Program structure**

**PASS**

**Phase progression**

**PASS**

**Weekly workload architecture**

**PASS**

**Recovery architecture**

**PASS**

**Page architecture**

**PASS**

**Equipment philosophy**

**PASS — pending exercise-level verification**

**30-minute feasibility**

**PASS — pending actual prescriptions**

**Exercise selection**

**DEFERRED TO WORKOUT CONTENT / 2.3**

**Assessment content**

**DEFERRED TO 2.4**

**Final exercise-level content audit**

**PENDING actual workout prescriptions**

**Milestone status**

I would mark **2.2D as complete**, with the explicit understanding that its purpose
is to establish the audit standard and validate the design we've produced so
far.

The next milestone, **2.2E — Verification**, should happen **after the actual
Phase 2 workout data has been created**. That's where we can mechanically and
structurally verify the 20 workouts rather than merely reviewing the design.

And this exposes a sequencing issue worth correcting now: **before 2.2E, we need
to actually write the 20 workouts**. That is the substantive content work that our
earlier 2.2C discussion deferred too aggressively. We shouldn't pretend that
2.2E can verify data that doesn't exist yet.

### 2.2E — Phase 2 Workout Verification

Verify the complete Phase 2 dataset against the design specification.

At the end of 2.2:

> **Phase 2 workouts should be real, executable training sessions—not merely
> data entries.**

#### Results

**2.2E — Verification**

I ran the mechanical verification against the Phase 2 implementation from 2.2C.

**Results**

| Check | Result |
| ----- | ------ |
| Phase 2 workout records | **20 / 20** |
| Weeks | **1–4 complete** |
| Days per week | **1–5 complete** |
| Duplicate Phase 2 slugs | **None** |
| Phase values | **All 2** |
| Duration | **All 30 minutes** |
| Wednesday recovery days | **4 / 4 correct** |
| W4D5 assessment | **Correctly typed assessment** |
| Other days | **15 training days + 4 recovery + 1 assessment** |
| Exercise references | **All valid** |
| Missing exercise slugs | **None** |
| Prescription types | **Valid existing types only** |
| Phase 2 catalog integration | **Present** |
| Static workout routes | **Phase 1 + Phase 2 combined** |
| Phase 2 slug collisions | **None** |

The actual Phase 2 file contains exactly the expected 20 records, with unique
`phase-2-week-X-day-Y slugs`.

The exercise references resolve against the existing 10-exercise encyclopedia;
there are no new or orphaned exercise references. The assessment remains
explicitly provisional as intended for 2.2, with formal assessment design
deferred to 2.4.

The catalog imports and incorporates `phase2Workouts`, and the workout route
generator combines Phase 1 and Phase 2 paths.

**One verification limitation**

I also attempted the project's `astro check` and production `astro build`. The
available environment does contain `node_modules`, but `pnpm` itself isn't
installed here, and the bundled Astro commands exit with status 1 without
producing diagnostic output. So I **cannot claim the project's authoritative**
`pnpm check` **or production build passed** from this environment.

That is an environment limitation, not a detected Phase 2 data failure.

**2.2E disposition**

**PASS — mechanical Phase 2 verification is clean.**

No code changes are warranted from 2.2E.

The remaining verification step on your machine is:

```bash
pnpm check
```

If that comes back clean, **2.2 is complete**, and the next milestone is **2.3A
— Phase 2 Exercise Gap Analysis**.

## 2.3 Phase 2 Exercise Requirements

I would make this one particularly important because of the diagram decision we
just deferred.

### 2.3A — Exercise Gap Analysis

Compare every Phase 2 prescription against the existing encyclopedia.

Classify each movement:

```
Existing exercise — sufficient
Existing exercise — needs revision
Existing exercise — needs additional instruction
New exercise required
```

#### Results

I reviewed the Phase 2 requirements against the current exercise set and the
actual Phase 2 workout prescriptions. The important result is that **we do have a
real exercise gap, but it is much narrower than “Phase 2 needs a bunch of new
exercises.”**

**2.3A — Phase 2 Exercise Gap Analysis**

**Current exercise set**

The Phase 2 workouts currently rely on these 10 exercises:

- Push-Up
- Incline Push-Up
- Air Squat
- Walking Lunge
- Glute Bridge
- Plank
- Side Plank
- Dead Bug
- Bird Dog
- Mountain Climber

The current programming already uses them across strength-endurance,
lower-body/core, recovery, upper-body/core, and conditioning sessions. For
example, the Phase 2 lower-body sessions combine squats, lunges, bridges, dead
bugs, and side planks, progressing to four rounds and shorter rests by Week 3.

The encyclopedia material also explicitly establishes useful progression paths
for several movements—for example, push-up → incline/wall regressions, squat →
jump/pistol progressions, and lunge → reverse/jumping variations.

**Capability audit**

| Phase 2 requirement | Status | Finding |
| ------------------- | ------ | ------- |
| Upper-body strength-endurance | **Partially covered** | Push-ups provide strong horizontal pressing development, but the upper body is almost entirely push-dominant. |
| Lower-body strength-endurance | **Covered** | Squat + lunge + bridge provide substantial volume/progression. |
| Bilateral lower-body movement | **Covered** | Air squat and glute bridge. |
| Unilateral lower-body capability | **Covered** | Walking lunge provides repeated unilateral loading and balance demands. |
| Horizontal pushing | **Covered** | Push-up + incline push-up provide both developmental and regression options. |
| Trunk endurance | **Covered** | Plank, side plank, dead bug, bird dog, and mountain climber provide substantial trunk volume. |
| Trunk stability/control | **Covered** | Particularly well represented through plank, bird dog, dead bug, and side plank. |
| Anti-extension demand | **Covered** | Plank, dead bug, and mountain climber all contribute. |
| Anti-rotation demand | **Partially covered** | Bird dog and side plank provide stability against unwanted movement, but there is no exercise whose primary training role is anti-rotation. |
| Dynamic conditioning | **Partially covered** | Mountain climber provides dynamic conditioning, while circuits increase density/work capacity, but the movement vocabulary is narrow. |
| Movement complexity | **Partially covered** | Lunges, bird dogs, and mountain climbers add coordination, but most movements remain relatively simple. |
| Movement variety | **Partially covered** | The current ten cover the major foundational patterns but are heavily concentrated around squat/lunge/push/core. |
| Work-capacity development | **Covered** | Phase 2 already increases rounds, volume, and rest density. Week 3 explicitly uses four-round strength work and higher conditioning volume. |
| Movement quality under fatigue | **Covered** | This is explicitly built into the programming: quality is protected as volume/density rises rather than simply prescribing exhaustion. |
| Equipment-free progression options | **Partially covered** | Lower body and pushing have useful bodyweight progressions, but the upper-body pulling problem cannot be solved with the current equipment-free set. |

**The significant gap: pulling**

This is the one gap I would carry forward as a **real Phase 2 exercise
requirement**.

The current encyclopedia has **no pulling movement**.

That means the upper-body movement vocabulary is effectively:

> **horizontal push + trunk stabilization**

rather than:

> **push + pull + trunk stabilization**

Phase 2's upper-body sessions consequently progress the same two pressing
movements—push-up and incline push-up—while pairing them with plank/dead bug
work.

That's enough to develop pressing strength-endurance, but it leaves a genuine
capability hole in the exercise library.

**Why I consider this a real gap**

This isn't simply the usual “every program should have a pull exercise”
argument.

It's specifically relevant to **Operation Iron Foundation's Phase 2 objective of
increasing movement capability**. The program is becoming more capable and
work-oriented, yet its upper-body movement repertoire does not expand beyond
pressing.

Adding another push variation would therefore provide diminishing returns.

A pulling movement would add a **new capability**, not merely another way to
accumulate fatigue.

**Recommendation**

**2.3A Gap: Upper-body pulling**

Status: **GAP**

Phase 2 should add at least one equipment-free or minimally-equipment-dependent
pulling capability to the exercise encyclopedia.

However, **2.3A should not select the exercise yet**.

That belongs in **2.3B/2.3C**, where we can determine whether:

- an existing exercise can be repurposed,
- a new bodyweight pulling exercise is practical,
- the program's equipment philosophy permits a chair/table/backpack-assisted option,
- and whether that movement can be safely progressed for this trainee population.

**Secondary gaps**

There are two areas I'd mark **Partially Covered**, but I would not yet declare them
new-exercise requirements.

**1. Anti-rotation**

Bird Dog is already being used specifically for trunk control, including
contralateral work, and side plank adds lateral trunk stability.

So the capability is present.

What's missing is a movement where **resisting rotation is the unmistakable
primary demand**.

I don't think that justifies adding an exercise yet. Phase 2 isn't supposed to
check every box of an exercise-science taxonomy. The existing combination is
adequate for this phase unless the later assessment or Phase 3 goals establish a
stronger need.

**Disposition: PARTIALLY COVERED — monitor, don't add yet.**

**2. Dynamic conditioning / movement variety**

Mountain climbers already provide a dynamic whole-body conditioning movement,
and the Friday circuits deliberately combine them with squats, incline push-ups,
and bridges.

The limitation is that the conditioning vocabulary is narrow.

But Phase 2's objective isn't “collect as many conditioning exercises as
possible.” The existing workouts can already increase conditioning demand
through:

- rounds,
- volume,
- shorter rests,
- sustained pacing,
- and exercise sequencing.

So adding another burpee/jumping/fast-movement variant merely to create variety
would be premature.

**Disposition: PARTIALLY COVERED — no automatic new exercise.**

**What I would *not* add**

Several tempting candidates fail the gap test.

**Another squat variation**

Not necessary.

Air squat already supports substantial volume, and the encyclopedia has harder
squat progressions available.

**Another lunge variation**

Not necessary yet.

Walking lunge already provides unilateral capability and balance/coordination,
with reverse and jumping variants available as progression concepts.

**Another push-up variation**

**Definitely not the priority.**

The program already has standard and incline push-ups, with multiple conceptual
progression/regression options.

The problem is not insufficient pushing variety. It's the absence of pulling.

**More ab exercises**

Not justified.

Phase 2 already has five useful trunk-oriented movements. The lower-body/core
sessions are carrying significant trunk volume by Week 3.

Adding more would risk turning “core coverage” into exercise accumulation rather
than useful progression.

**Equipment-dependent exercises**

Not justified merely to fill a pattern.

The project has deliberately established an equipment-free core program, so a
new movement shouldn't be added simply because it solves a theoretical
movement-pattern deficiency if it fundamentally changes the program's
accessibility.

That question needs to be handled deliberately in 2.3B/2.3C.

**2.3A disposition**

I would record the result this way:

**Covered**

- Lower-body strength-endurance
- Bilateral lower-body movement
- Unilateral lower-body capability
- Horizontal pushing
- Trunk endurance
- Trunk stability/control
- Anti-extension
- Work-capacity development
- Movement quality under fatigue

**Partially covered**

- Upper-body strength-endurance
- Anti-rotation
- Dynamic conditioning
- Movement complexity
- Movement variety
- Equipment-free progression breadth

**Actual gap**

- **Upper-body pulling capability**

**Not required at this stage**

- Additional squat variations
- Additional lunge variations
- Additional push-up variations
- Additional generic core exercises
- Additional conditioning movements solely for variety
- Equipment-dependent exercises solely to complete a movement taxonomy

**Bottom line**

**2.3A identifies one clear exercise-capability gap: pulling.**

I would **not add anything to the code yet**. The correct next step is **2.3B —
Existing Exercise Reassessment**, where we take the current ten exercises one by
one and determine whether any of them are actually suitable for a broader Phase
2 role, whether their progression paths are sufficient, and whether the pulling
gap can be addressed without unnecessarily expanding the program.

That keeps us from prematurely deciding that “new exercise” automatically means
“new encyclopedia entry.”

### 2.3B — Existing Exercise Reassessment

Determine whether Phase 2 changes what existing exercises need to explain.

For example, an exercise that was adequate for beginner-level execution may
need:

- additional progression information
- harder variations
- technique distinctions
- new coaching cues
- different common mistakes

But we shouldn't rewrite exercises merely because Phase 2 exists.

### 2.3C — New Exercise Specification

For each genuinely new exercise, define:

- name
- purpose
- difficulty
- equipment
- setup
- execution
- mistakes
- coaching points
- regressions
- progressions
- relationship to Phase 2

### 2.3D — Exercise Illustration Specification

**This is where I'd deliberately pick up the diagram work we deferred from
1.27.**

Rather than optimizing the current diagrams, determine what an effective web
exercise illustration should communicate.

For example:

```
Exercise
   │
   ├── Starting position
   ├── Movement
   ├── Key body alignment
   ├── Direction of movement
   └── Critical coaching cue
```

The exact specification should come from the exercises themselves.

### 2.3E — Exercise Illustration Redesign

Redesign the illustration system based on 2.3D.

Then establish:

- web-native dimensions
- appropriate formats
- compression
- responsive behavior
- print behavior
- accessibility/alt text

This is the appropriate point to address the current oversized PDF-derived
images.

### 2.3F — Exercise Encyclopedia Integration

Add/update the encyclopedia and verify that every Phase 2 exercise has the
appropriate supporting material.

At the end of 2.3:

> **Every Phase 2 movement should have an appropriate instructional home.**

## 2.4 Phase 2 Assessments

### 2.4A — Assessment Objectives

Define what Phase 2 is actually measuring.

The assessment should answer:

> "Did this phase accomplish what we intended it to accomplish?"

rather than simply being a harder version of the Phase 1 assessment.

### 2.4B — Assessment Design

Define:

- movements
- repetitions/durations
- ordering
- rest
- scoring
- technique standards
- completion criteria

### 2.4C — Assessment Data Model Review

Compare the new assessment against the existing assessment infrastructure.

Again:

> Extend only where the Phase 2 requirements demand it.

### 2.4D — Assessment Implementation

Add the Phase 2 assessment definition and execution workflow.

### 2.4E — Assessment Results

Ensure Phase 2 results can be:

- recorded
- viewed
- compared
- retained in history

### 2.4F — Assessment Verification

Verify that the assessment actually measures the objectives established in 2.1.

## 2.5 Phase 2 Dashboard Integration

This is where the application finally becomes genuinely multi-phase.

### 2.5A — Phase-Aware Training Catalog

Move from the implicit assumption:

```
Phase 1 → workouts
```

to:

```
Phase 1
Phase 2
...
```

with the catalog remaining data-driven.

### 2.5B — Phase Navigation

Determine how users move between:

- Phase 1
- Phase 2
- future phases

without making the interface unnecessarily complicated.

### 2.5C — Phase-Aware Workout History

Ensure history can distinguish:

```
Phase 1 / Week 3 / Day 2
Phase 2 / Week 1 / Day 2
```

rather than presenting them as an undifferentiated list.

### 2.5D — Phase-Aware Progress

Determine which metrics should be:

- phase-specific
- cumulative
- directly comparable

### 2.5E — Phase 2 Dashboard UX

Build the actual Phase 2 dashboard experience.

### 2.5F — Cross-Phase Verification

Verify that adding Phase 2 didn't break:

- Phase 1
- history
- progress
- completion
- assessments
- navigation

This should be an explicit regression gate.

## 2.6 Phase 2 Progression

This is slightly different from the training progression in 2.1.

2.1 defines **how Phase 2 itself progresses.**

2.6 defines **how the application understands progression between phases.**

### 2.6A — Phase Completion Definition

Define what constitutes:

> Phase 1 Complete

and:

> Phase 2 Complete

### 2.6B — Readiness Model

Define what makes someone ready to move from Phase 1 → Phase 2.

This is where the current readiness infrastructure should finally acquire a real
programmatic meaning rather than us inventing thresholds prematurely.

### 2.6C — Phase Transition UX

Determine how the user sees:

```
Phase 1
    ↓
Completed
    ↓
Ready for Phase 2
    ↓
Phase 2
```

### 2.6D — Progression Logic

Implement the actual transition logic.

### 2.6E — Cross-Phase Progression Testing

Test:

- incomplete Phase 1
- completed Phase 1
- assessment completed
- assessment incomplete
- Phase 2 unlocked
- Phase 2 in progress
- Phase 2 completed

### 2.6F — Progression UX Audit

Make sure the transition feels like progression through a **training program**,
rather than navigation through a website.

## 2.7 — Phase 2 Integration & Release

I would add one final major milestone that isn't in your initial six.

Not another infrastructure milestone—a **Phase 2 integration/release
milestone.**

### 2.7A — Full Phase 2 Content Audit

Review:

- workouts
- exercises
- illustrations
- assessments
- coaching
- prescriptions
- progression

### 2.7B — Phase 1 Regression Audit

Explicitly verify that Phase 1 still works exactly as it did at v1.0.

### 2.7C — Cross-Phase Consistency Audit

Look for contradictions between:

- Phase 1
- Phase 2
- exercise encyclopedia
- assessments
- progression rules
- terminology

### 2.7D — Print/Web Audit

Verify both:

- web presentation
- printable manual

This is particularly important after the illustration redesign.

### 2.7E — Production Verification

Run:

```bash
pnpm check
pnpm build
```

plus the appropriate route/data/storage checks.

### 2.7F — Phase 2 Release

Create the Phase 2 release baseline/tag.

# Volume II / III

Those can then become larger content/production milestones rather than being confused with application infrastructure.

I'd envision:

```
Volume I
Foundations
│
└── Phase 1

Volume II
Development
│
└── Phase 2

Volume III
Operational Readiness
│
└── Phase 3+
```

**The important change from here**

We've already done a lot of infrastructure.

I don't think we should spend the next 15 milestones adding little dashboard features.

The remaining work should roughly transition like this:

```
                 CURRENT
                    │
                    ▼
             ┌─────────────┐
             │    1.16     │
             │ Finish UX   │
             └──────┬──────┘
                    │
             ┌──────▼──────┐
             │ 1.17–1.21   │
             │ Training    │
             │ functionality│
             └──────┬──────┘
                    │
             ┌──────▼──────┐
             │ 1.22–1.24   │
             │ Production  │
             │ readiness   │
             └──────┬──────┘
                    │
             ┌──────▼──────┐
             │ 1.25–1.28   │
             │ Volume I    │
             │ Release     │
             └──────┬──────┘
                    │
                    ▼
              ┌───────────┐
              │    2.0    │
              │  Phase 2  │
              └───────────┘
```


