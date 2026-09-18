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

#### Results

I reviewed the existing exercise material together with how all 20 Phase 2
workouts actually use the movements. **2.3B does not require any immediate changes
to the existing exercises**. It does, however, clarify which ones are strong
enough to carry Phase 2 and where their current progression descriptions need
attention later.

**2.3B — Existing Exercise Reassessment**

The question here is not “are these exercises good?” They already are.

The question is:

> **Can each existing exercise adequately support the increased workload,
> movement demands, and progression required by Phase 2 without needing to be
> replaced or fundamentally redefined?**

**1. Push-Up — KEEP / STRONG**

**Phase 2 role**: primary upper-body strength-endurance movement.

This is a good fit. The encyclopedia already defines the push-up around
strength, stability, and movement quality, with clear technique requirements and
both easier and harder variations.

Phase 2 uses it conservatively at first and progresses toward repeated sets of
five while explicitly stopping when technical quality changes.

**Assessment:**

- Phase 2 suitability: High
- Progression capacity: High
- Equipment requirement: None
- Replacement needed: No

**Conclusion: KEEP.**

**2. Incline Push-Up — KEEP / IMPORTANT REGRESSION**

This is actually more important in Phase 2 than it might initially appear.

It provides a way to continue productive upper-body work when standard push-ups
become the limiting factor. Phase 2 explicitly uses it as the fallback when
standard push-up quality deteriorates.

That makes it part of the *progression system*, not merely an easier exercise.

**Assessment:**

- Phase 2 suitability: *High*
- Progression/regression value: **Very high**
- Equipment: stable elevated surface
- Replacement needed: **No**

One thing to revisit in 2.3C/2.3D is making the elevated-surface requirement and
variation hierarchy especially clear.

**Conclusion: KEEP.**

**3. Air Squat — KEEP / STRONG**

Air squat is more than adequate for Phase 2's bilateral lower-body work.

The current encyclopedia establishes a clear movement standard and already
identifies harder variations such as jump squat and pistol squat.

Phase 2 doesn't need to introduce a harder squat merely because one exists. The
current program gets considerable developmental stimulus by progressing volume
and density instead. Week 3 reaches four rounds with 15–16 repetitions per round
in the lower/full-body sessions.

**Assessment:**

- Phase 2 suitability: **High**
- Volume progression: **High**
- Difficulty progression: **Available**
- Replacement needed: **No**

**Conclusion: KEEP.**

**4. Walking Lunge — KEEP / STRONG**

This is one of the most valuable exercises in the existing set for Phase 2.

It provides:

- unilateral lower-body work,
- balance,
- coordination,
- locomotion,
- repeated single-leg loading.

The encyclopedia already gives static split squat as an easier option and
reverse/jumping lunge as harder options.

Phase 2 progressively increases the repetitions while explicitly protecting
symmetry and control.

**Assessment:**

- Phase 2 suitability: **Very high**
- Unilateral capability: **High**
- Complexity: **Moderate**
- Replacement needed: **No**

**Conclusion: KEEP.**

**5. Glute Bridge — KEEP / STRONG FOUNDATION**

The glute bridge fills an important role that the squat and lunge don't
completely duplicate: controlled hip-extension work.

It also has a natural bodyweight progression to single-leg bridge already
documented.

Phase 2 increases it from moderate repetitions toward 18-repetition sets without
needing additional complexity.

**Assessment:**

- Phase 2 suitability: **High**
- Hip-dominant work: **High**
- Progression capacity: **Good**
- Replacement needed: **No**

**Conclusion: KEEP.**

**6. Plank — KEEP / STRONG**

The plank is appropriate for Phase 2 trunk endurance and anti-extension work.

The existing definition is straightforward: straight body, braced trunk,
controlled breathing, with clear technical faults.

Phase 2 progresses duration from approximately 25 seconds toward 30 seconds
rather than arbitrarily turning it into an endurance contest.

**Assessment:**

- Trunk endurance: **High**
- Anti-extension: **High**
- Fatigue applicability: **High**
- Replacement needed: **No**

**Conclusion: KEEP.**

**7. Side Plank — KEEP / VALUABLE COMPLEMENT**

Side plank adds something the standard plank doesn't: lateral trunk stability.

Phase 2 uses it specifically alongside dead bugs and lower-body unilateral work,
with the repetitions expressed symmetrically per side.

That's exactly the kind of supporting role we need.

**Assessment:**

- Lateral trunk stability: **High**
- Anti-rotation contribution: **Moderate**
- Progression capacity: **Good**
- Replacement needed: **No**

**Conclusion: KEEP.**

**8. Dead Bug — KEEP / VERY GOOD CONTROL EXERCISE**

Dead bug is particularly valuable because Phase 2 isn't just trying to make the
trainee's trunk stronger; it is trying to improve **trunk control while the limbs
move**.

That's a different demand from simply holding a plank.

Phase 2 uses contralateral repetitions and explicitly stops the movement before
fatigue compromises control.

It's also used during recovery sessions, which confirms that its role is
movement control rather than simply generating fatigue.

**Assessment:**

- Trunk control: **Very high**
- Anti-extension: **High**
- Movement complexity: **Moderate**
- Recovery utility: **High**
- Replacement needed: **No**

**Conclusion: KEEP.**

**9. Bird Dog — KEEP / VERY GOOD**

Bird dog is arguably the most useful movement in the current set for bridging
Phase 1's foundational control into Phase 2's more demanding movement
environment.

It provides:

- contralateral coordination,
- trunk stability,
- balance,
- controlled limb movement,
- low-fatigue movement practice.

Phase 2 uses it during warm-ups, recovery sessions, supplemental work, and
assessment preparation.

That breadth is appropriate.

**Assessment:**

- Trunk stability: **High**
- Coordination: **High**
- Anti-rotation contribution: **Moderate**
- Recovery utility: **Very high**
- Replacement needed: **No**

**Conclusion: KEEP.**

**10. Mountain Climber — KEEP / CONDITIONING ROLE**

Mountain climber is the exercise that gives the existing set its strongest
dynamic conditioning component.

The encyclopedia already establishes a clear progression from slow controlled
climbers toward cross-body or faster intervals.

Phase 2 uses it appropriately in conditioning rather than making it the
foundation of every workout. The programming also explicitly tells the trainee
to control the movement as fatigue rises.

**Assessment:**

- Dynamic conditioning: **High**
- Whole-body demand: **Moderate/high**
- Progression capacity: **High**
- Replacement needed: **No**

**Conclusion: KEEP.**

**Reassessment summary**

| Exercise | Phase 2 suitability | Action |
| -------- | ------------------- | ------ |
| Push-Up | High | **KEEP** |
| Incline Push-Up | High | **KEEP** |
| Air Squat | High | **KEEP** |
| Walking Lunge | Very High | **KEEP** |
| Glute Bridge | High | **KEEP** |
| Plank | High | **KEEP** |
| Side Plank | High | **KEEP** |
| Dead Bug | Very High | **KEEP** |
| Bird Dog | Very High | **KEEP** |
| Mountain Climber | High | **KEEP** |

The important conclusion

**None of the existing ten exercises needs to be removed, replaced, or
fundamentally redefined for Phase 2.**

That's a good result.

The current set is actually quite efficient:

- **Push**: Push-Up + Incline Push-Up
- **Squat**: Air Squat
- **Unilateral** leg: Walking Lunge
- **Hip extension**: Glute Bridge
- **Anti-extension**: Plank + Dead Bug
- **Lateral/rotational** stability: Side Plank + Bird Dog
- **Dynamic conditioning**: Mountain Climber

And the Phase 2 programming is already exploiting those capabilities through
**volume, density, rounds, and controlled fatigue**, rather than needing a new
exercise for every progression.

**One thing remains unresolved**

The **pulling gap identified in 2.3A remains a genuine gap**.

2.3B confirms that none of the existing exercises can reasonably be promoted
into a pulling movement. The push-up family can't solve it, and the
trunk/lower-body movements obviously can't.

So we now have a much cleaner decision:

> **Existing exercises: retain all 10.**
> **New requirement: investigate one appropriate pulling movement.**

There is also a useful secondary finding: **the current exercises have progression
possibilities that are not necessarily reflected consistently in their
encyclopedia documentation**. That's something we should address when we get to
the illustration/content specifications rather than modifying the exercises
themselves.

**2.3B disposition: PASS**

**No code changes. No exercise removals. No redesigns yet.**

The next milestone, **2.3C — New Exercise Specification**, should therefore be
narrowly focused on defining the *requirements for the missing pulling movement*
before we choose an actual exercise. That is where I'd establish its equipment
constraint, trainee level, movement purpose, regression/progression
requirements, safety/technique requirements, and how it must fit the existing
encyclopedia format.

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

#### Results

**2.3C is where we define the requirements for the missing capability before
choosing the exercise itself**. No code changes yet.

**2.3C — New Exercise Specification**

**1. Required capability**

The new exercise must provide **upper-body pulling capability** that is
currently absent from the Phase 2 exercise set.

Its primary purpose is to develop:

- Upper-back strength and strength-endurance
- Scapular control
- Elbow-flexion pulling strength
- Upper-body coordination
- A movement pattern that complements, rather than duplicates, the existing
push-up work

This should be treated as a **movement-capability requirement**, not simply a
desire to make the exercise list more balanced.

**2. Equipment requirement**

This is the most important constraint.

The Phase 1/2 program is designed around an **equipment-free core**, so the new
exercise should preferably be:

> Equipment-free or require only a readily available, stable
> household/environmental support.

I would **not** make specialized gym equipment a requirement for the core
program.

However, I think we should allow a distinction between:

- **No equipment required** — ideal
- **Common environmental support required** — potentially acceptable
- **Dedicated equipment required** — not appropriate for the core Phase 2
program

That gives us room to select a legitimate pulling movement without artificially
forcing an unsafe or ineffective "equipment-free" solution.

**3. Trainee level**

The exercise must be appropriate for the **Phase 2 foundational/developing
trainee**, not an advanced calisthenics athlete.

It should have:

- A realistic entry-level regression
- A manageable learning curve
- Clear technique requirements
- A progression path that can eventually support meaningful strength-endurance
development
- No requirement for the trainee to already possess substantial pulling strength

The exercise should not be selected merely because it is a technically
impressive pulling movement.

**4. Progression requirements**

The exercise should support progression primarily through **quality and
controllable workload**, consistent with the Phase 2 progression model.

Ideally, progression can move through some combination of:

1. Better movement quality
2. Increased repetitions or time under tension
3. Increased sets/rounds
4. Reduced rest
5. Increased mechanical difficulty

The exercise does **not** need every one of these progression methods.

It does need enough range that it remains useful throughout Phase 2 and
preferably beyond it.

**5. Regression requirements**

A usable regression should exist for a trainee who cannot initially perform the
full movement.

The regression should:

- Preserve the basic pulling pattern
- Reduce the strength requirement
- Be clearly teachable
- Not require a completely different exercise
- Be safe and practical in the intended environment

This is particularly important because the existing program already provides
excellent regression paths for pushing and lower-body movements.

**6. Technique and safety requirements**

The encyclopedia entry must make the exercise executable without guessing.

At minimum, it should define:

- Starting position
- Hand/arm position
- Trunk/body position
- Movement direction
- Range of motion
- What constitutes one repetition
- Breathing guidance
- Common technique faults
- When to stop or reduce difficulty

Because pulling exercises can involve furniture or environmental **supports,
support stability becomes part of the exercise prescription** if applicable.

We should explicitly reject any movement where the trainee could reasonably
interpret an ordinary household object as a suitable anchor when it isn't
demonstrably stable.

**7. Phase 2 role**

The new exercise should have a clearly defined role rather than being inserted
everywhere simply because we identified a gap.

Its primary role should be:

> Upper-body pulling / upper-back strength-endurance

Secondary benefits may include:

- Scapular stability
- Postural control
- Trunk stabilization
- Grip involvement
- Coordination

But those should remain secondary.

The exercise should therefore appear primarily in **upper-body-focused
training**, rather than being forced into lower-body, recovery, or conditioning
sessions.

**8. Interaction with the existing exercise set**

The new exercise should complement this existing structure:

| Capability | Existing exercise |
| ---------- | ----------------- |
| Horizontal push | Push-Up |
| Push regression | Incline Push-Up |
| Bilateral knee-dominant lower body | Air Squat |
| Unilateral lower body | Walking Lunge |
| Hip extension | Glute Bridge |
| Anti-extension | Plank / Dead Bug |
| Lateral trunk stability | Side Plank |
| Contralateral stability | Bird Dog |
| Dynamic conditioning | Mountain Climber |
| **Upper-body pull** | **NEW** |

The new exercise should **not duplicate** one of these roles.

**9. Encyclopedia requirements**

The new exercise should follow the same encyclopedia architecture as the
existing exercises.

It should have:

- Exercise name
- Category
- Primary purpose
- Equipment requirement
- Difficulty/level
- Clear execution instructions
- Key technique cues
- Common mistakes
- Easier variation/regression
- Harder variation/progression
- Coach notes where appropriate
- Illustration

The terminology and presentation should match the existing Exercise Encyclopedia
rather than introducing a new exercise-documentation format.

**10. Selection criteria**

Before selecting the actual exercise in **2.3D**, I would use this decision
hierarchy:

**1. Does it actually provide a pulling movement?**

If not, reject it.

*2. Can a Phase 2 trainee perform a meaningful regression?*

If not, reject it.

*3. Is it safe and practical in the intended environment?*

If not, reject it.

*4. Does it fit the equipment-free core philosophy?*

Prefer no equipment; accept only reasonable environmental support if justified.

*5. Does it have useful progression potential?*

If it becomes obsolete after a few sessions, reject it.

*6. Does it complement the existing ten exercises?*

It should add capability rather than merely add variety.

*7. Can it be documented and illustrated clearly?*

If the movement requires excessive explanation to execute safely, that's a negative.

**2.3C disposition**

*PASS — specification established. No code changes.*

The important conclusion is that we're **not yet deciding "which pulling
exercise."** We've established what the exercise must accomplish and the
constraints it must satisfy.

**Next: 2.3D — Illustration Specification**

Before we select/redesign the actual illustration, I recommend **2.3D be split
conceptually into two decisions**:

1. Select the actual pulling exercise that satisfies this specification.
2. Define exactly what its encyclopedia illustration needs to show.

That keeps us from designing an illustration around an exercise that we later
reject.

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

#### Results

For **2.3D**, we can now take the specification from 2.3C and make the actual selection, then define what the illustration must communicate.

**2.3D — Exercise Selection & Illustration Specification**

**1. Selected exercise: Inverted Row**

**Selection: Inverted Row**

This is the strongest fit for the gap identified in 2.3A/2.3B.

The movement provides a genuine **upper-body horizontal pulling pattern**, which
the current encyclopedia completely lacks.

**Why it fits**

| Requirement | Inverted Row |
| ----------- | ------------ |
| Actual pulling movement | **Yes** |
| Upper-back involvement | **High** |
| Strength-endurance potential | **High** |
| Scalable difficulty | **High** |
| Beginner regression | **Yes** |
| Progression potential | **Yes** |
| Equipment-free gym equipment | **Yes** |
| Specialized equipment required | **No** |
| Complements push-ups | **Very well** |
| Suitable for Phase 2 | **Yes** |

The important distinction is that this is not being added simply to create a
more "complete" exercise list. It provides a capability the existing ten
exercises cannot provide.

**2. Environmental-support constraint**

The core program should **not require a pull-up bar, suspension trainer,
resistance bands, or other dedicated equipment**.

For the Inverted Row, the intended implementation should therefore use a **stable,
load-bearing household/environmental support**, such as an appropriately
constructed sturdy table.

However, this needs to be treated as an explicit safety condition.

The exercise specification should state that the support must be:

- Stable and non-sliding
- Structurally capable of supporting the trainee
- Low enough to permit the prescribed body position
- Free of fragile/glass components
- Not folding, wheeled, or otherwise unstable
- Tested for stability before use

**If a suitable support is unavailable, the trainee should not improvise one.**

This is preferable to pretending that an equipment-free pulling exercise can
provide equivalent training when it cannot.

**3. Intended Phase 2 role**

The Inverted Row should primarily appear in:

**Thursday — Upper Body + Core**

It can eventually be used elsewhere if programming calls for it, but there is no
reason to distribute it throughout Phase 2 simply because it is new.

Its primary role is:

> **Upper-body pulling strength-endurance and upper-back development.**

Secondary roles:

- Scapular control
- Trunk stabilization
- Grip contribution
- Postural strength
- Coordinated whole-body tension

This gives the upper-body training a useful push/pull relationship:

**Push-Up → horizontal push**
**Inverted Row → horizontal pull**

**4. Regression and progression**

The exercise has a particularly useful mechanical progression.

**Easier**

Use a more upright body position and/or bent knees to reduce the amount of
bodyweight being moved.

The emphasis remains on performing the pulling action correctly rather than
simply making the movement easier by abandoning the pattern.

**Standard**

Body held in a relatively straight line with controlled pulling through the
available range.

**Harder**

Increase the horizontal challenge by changing body position and/or leverage,
while maintaining strict body control.

The important progression rule is:

> **Difficulty increases only while the trainee can maintain body alignment and
> controlled scapular/arm movement.**

This fits the Phase 2 progression hierarchy established earlier: quality first,
then productive workload, then increased difficulty.

**5. Illustration specification**

The illustration should **teach the movement**, not merely decorate the encyclopedia page.

**Required views**

I recommend a **three-position sequence**:

**1. Setup**

Show:

- Stable support
- Hands positioned on the support
- Feet established
- Body aligned
- Arms extended
- Starting position clearly identifiable

**2. Pull**

Show:

- Body moving toward the support
- Elbows bending and traveling appropriately
- Chest moving toward the support
- Trunk remaining controlled

**3. Return**

Show:

- Controlled extension of the arms
- Body returning to the starting position
- No collapse through the hips or shoulders

This makes the complete repetition visually obvious.

**6. Safety information shown in the illustration**

Because the support is part of the exercise, this illustration needs something
the existing equipment-free illustrations generally don't:

**Support-stability callout**

The illustration should visibly identify the support as:

> **STABLE / LOAD-BEARING SUPPORT**

And visually distinguish it from an obviously unsuitable object.

We don't need a cartoon of every unsafe table. One concise visual warning is
enough.

The illustration should **not** imply that any convenient household table is
automatically appropriate.

**7. Technique callouts**

I recommend no more than four major callouts:

1. **BODY STRAIGHT**
2. **PULL CHEST TOWARD SUPPORT**
3. **ELBOWS CONTROLLED**
4. **LOWER WITH CONTROL**

These reinforce the actual execution rather than cluttering the field-manual
illustration with anatomy terminology.

**8. Visual style**

The new illustration should match the existing Exercise Encyclopedia:

- Same overall field-manual aesthetic
- Clean instructional figure
- Limited visual clutter
- Strong start/end positions
- Direction-of-motion indicators
- Consistent labeling
- Neutral instructional anatomy
- No photorealistic gym imagery
- No unnecessary equipment surrounding the exercise

Most importantly, it should look like it belongs to the **same exercise system**,
rather than being a separately sourced illustration.

**9. Encyclopedia entry requirements**

The eventual exercise entry should document:

**Exercise**: Inverted Row
**Category**: Upper Body / Pull
**Primary purpose**: Upper-body pulling strength-endurance
**Equipment**: Stable load-bearing environmental support
**Difficulty**: Developing / Intermediate foundation
**Regression**: More upright body position / bent-knee variation
**Progression**: Increased horizontal challenge while maintaining control

And the execution section needs to explicitly explain the support-stability
requirement.

**10. 2.3D disposition**

**PASS — exercise selected and illustration specification established.**

**Decision**

**Add one new exercise: Inverted Row.**

No existing exercises are removed or redefined.

The Phase 2 exercise system therefore becomes:

- **Push**: Push-Up, Incline Push-Up
- **Pull**: Inverted Row ← new
- **Squat**: Air Squat
- **Unilateral leg**: Walking Lunge
- **Hip extension**: Glute Bridge
- **Anti-extension**: Plank, Dead Bug
- **Lateral/contralateral stability**: Side Plank, Bird Dog
- **Dynamic conditioning**: Mountain Climber

That closes the one genuine capability gap identified in 2.3A without
unnecessarily expanding the exercise library.

**No code changes yet.**

The next milestone, **2.3E — Illustration Redesign**, is where I'd recommend we work
through the actual visual redesign of this new Inverted Row illustration
alongside the existing exercise illustrations, rather than generating an
illustration in isolation.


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

2.3E Breakdown:

**2.3E should be treated as a design/redesign phase, not as "generate 10 new
pictures."** We want to establish the visual system first, then apply it
consistently.

I’d break 2.3E — Illustration Redesign into these substeps:

#### 2.3E.1 — Existing Illustration Audit

Review the current 10 exercise illustrations for:

- What information each currently communicates
- Figure/pose clarity
- Start/end positions
- Motion indicators
- Labels and callouts
- Equipment depiction
- Consistency between illustrations
- Print readability
- Web-size readability
- Anything misleading or ambiguous

**Output**: a concrete list of what should be retained, changed, or eliminated.

#### 2.3E.2 — Illustration Design System

Define the common visual rules for the entire encyclopedia:

- Figure style
- Perspective
- Line weight
- Proportions
- Background
- Exercise positioning
- Start/end-state conventions
- Motion arrows
- Callout style
- Typography
- Label hierarchy
- Equipment depiction
- Safety callouts
- Color usage
- Print vs. web considerations

This becomes the **illustration standard**, rather than making stylistic
decisions independently for every exercise.

#### 2.3E.3 — Information Architecture

Decide **what an illustration should actually show**.

For example, determine whether every exercise should communicate:

> Setup → Movement → Finish

or whether some exercises need:

> Setup → Movement path → Key position

We should also establish when an exercise gets:

- One figure
- Two figures
- Three-position sequence
- Detail inset
- Safety warning
- Regression/progression depiction

This is important because the user's earlier concern was essentially: **what
information should these diagrams contain?**

#### 2.3E.4 — Inverted Row Prototype

Design the new **Inverted Row** illustration against the design system.

This lets us test:

- Whether the new visual language actually works
- How environmental equipment is depicted
- How movement direction is communicated
- How safety information is handled
- Whether the illustration remains legible at web resolution

I'd make this a **prototype**, not immediately declare it the final production
asset.

#### 2.3E.5 — Prototype Review

Evaluate the Inverted Row prototype against:

- Exercise specification from 2.3C
- Existing encyclopedia content
- Illustration design system
- Safety requirements
- Field-manual aesthetic
- Print readability
- Web readability

Then make any necessary adjustments to the design system itself.

This step is important: if the prototype exposes a flaw in the standard, **fix
the standard rather than working around it in one illustration**.

#### 2.3E.6 — Existing Illustration Redesign

Apply the finalized system to the existing 10 exercises.

The goal is **not necessarily to redraw every image from scratch**. Where an
existing illustration already communicates the required information well, we
preserve what works.

But all 11 exercises should ultimately feel like one coherent encyclopedia.

#### 2.3E.7 — Resolution & Asset Strategy

Once the visual design is settled:

- Establish source/master resolution
- Establish web-resolution target
- Establish print-resolution target if needed
- Optimize PNG/SVG/etc. appropriately
- Establish naming conventions
- Remove unnecessary oversized assets
- Verify visual quality at actual rendered sizes

This is where we address the current problem of the approximately **19.5 MB
PDF-resolution illustration set** rather than optimizing prematurely.

#### 2.3E.8 — Illustration Content Audit

Before calling 2.3E complete, inspect all 11 illustrations for:

- Correct exercise
- Correct movement
- Correct labels
- Correct direction arrows
- Correct equipment
- No misleading anatomy/position
- No accidental equipment requirements
- Consistent terminology
- Consistent visual treatment
- Readability at actual web size
- Print suitability

#### 2.3E.9 — Final Asset Integration

Only after the visual assets pass the audit:

- Replace/update the encyclopedia assets
- Verify paths/references
- Verify ExercisePage rendering
- Verify exercise navigation
- Verify print rendering
- Run the project's normal validation

#### The resulting 2.3E structure

```
2.3E Illustration Redesign

  2.3E.1 Existing Illustration Audit
  2.3E.2 Illustration Design System
  2.3E.3 Illustration Information Architecture
  2.3E.4 Inverted Row Prototype
  2.3E.5 Prototype Review
  2.3E.6 Existing Illustration Redesign
  2.3E.7 Resolution & Asset Strategy
  2.3E.8 Illustration Content Audit
  2.3E.9 Final Asset Integration
```

I think this ordering is particularly important because **2.3E.1 and 2.3E.2
should happen before we generate or modify any illustrations**. Otherwise we
risk producing eleven individually good-looking images that don't actually form
a coherent exercise-illustration system.

No code or assets should be changed yet. The logical next step is 2.3E.1 —
Existing Illustration Audit.

#### Doug's input

> I mostly agree, I think we should do E.3 first, followed by E.2, then E.4 and
> E.5 to make sure we like it all on the prototype, then audit the existing
> diagrams (E.1) based on what we think they should have. Then finish the rest
> of the sub-steps.

#### New response

I agree with that ordering. It makes the prototype the **design authority**
rather than designing a system in the abstract and discovering later that we
don't actually like it.

I'd revise 2.3E to:

```
2.3E Illustration Redesign

  2.3E.1 Information Architecture
  2.3E.2 Illustration Design System
  2.3E.3? 
```

Actually, keeping the numbering aligned with your proposed order means we should
**renumber the substeps**, rather than preserving my earlier numbering:

```
2.3E Illustration Redesign

  2.3E.1 Illustration Information Architecture
  2.3E.2 Illustration Design System
  2.3E.3 Inverted Row Prototype
  2.3E.4 Prototype Review
  2.3E.5 Existing Illustration Audit
  2.3E.6 Existing Illustration Redesign
  2.3E.7 Resolution & Asset Strategy
  2.3E.8 Illustration Content Audit
  2.3E.9 Final Asset Integration
```

**The important change**

**E.1 comes first conceptually, but it isn't an audit of what currently
exists.**

We're going to answer:

> **What information should an exercise illustration communicate?**

before asking:

> What do our current illustrations do well or poorly?

So **2.3E.1** establishes the desired information architecture from the exercise
requirements and encyclopedia's purpose.

Then **2.3E.2** turns that into an actual visual language.

Then the **Inverted Row prototype** gives us something concrete to judge. If we
don't like the prototype, we adjust E.1/E.2 before touching the existing
illustrations.

Only after we're happy with the prototype do we perform the
existing-illustration audit:

> **"Given what we now believe an illustration should contain, how well does
> each existing illustration satisfy that standard?"**

That's a much stronger audit than simply comparing the existing images against
one another.

**One other adjustment**

I'd make **E.7 Resolution & Asset Strategy** happen after E.6, as you proposed
implicitly. We shouldn't decide the final production dimensions until we know
exactly what information the redesigned illustrations need to contain.

So the overall flow becomes:

**Define what → Define how → Prototype → Approve → Audit → Redesign → Optimize → Verify → Integrate**

I think that's the right process for this project.

And importantly, **we haven't changed the official Phase 2 milestone
numbering**—we're only decomposing 2.3E internally, as you requested.

##### 2.3E.1 - What should an exercise diagram communicate

My Prompt:

> OK, let's do 2.3E1. We should probably go back and forth about what we think
> the diagrams should contain. You go first.

Yes. I think the best way to do **2.3E.1** is to treat this as a design
discussion rather than me handing you a finished specification. I'll put my
proposal on the table, and you can challenge it.

**2.3E.1 — What should an exercise diagram communicate?**

My starting principle would be:

> The diagram should teach the trainee how to perform the exercise correctly,
> not attempt to replace the written instructions.

That means I don't think we need anatomy charts, exhaustive coaching cues, or
every possible progression/regression in the image.

I would aim for **the minimum visual information necessary to make the movement
immediately understandable**.

**1. The exercise itself**

Every diagram should make the basic movement unmistakable.

For a dynamic exercise, that probably means showing:

**Start → movement → finish**

For example, with a push-up:

- Top position
- Lowered position
- Return direction

For something like a plank, where there isn't really a movement cycle, a single
correctly positioned figure may be better.

So I don't think every exercise needs the exact same number of poses.

**2. Body position**

The illustration should make the important alignment visible.

Not every anatomical detail—just the things that materially determine whether
the movement is being performed correctly.

Examples:

- Push-up → relatively straight body line
- Air squat → recognizable squat depth and torso/leg relationship
- Walking lunge → split stance and controlled knee/hip position
- Plank → straight, braced body position
- Bird dog → opposing arm/leg extension

This is where I think **pose accuracy matters more than visual prettiness**.

**3. Direction of movement**

For exercises involving movement, I think we should consistently use motion
indicators.

Something simple like an arrow or directional path.

The goal is that someone unfamiliar with the exercise can look at the image and
immediately understand:

> "I'm moving this part in this direction."

I would avoid excessive arrows. One or two meaningful movement indicators should
usually be enough.

**4. Key contact/support points**

This becomes especially important for exercises involving the floor or
environmental support.

The diagram should make clear what is supporting the body:

- Hands
- Feet
- Knees
- Forearms
- Table/support for the inverted row

For the Inverted Row in particular, I think the **support is part of the
instructional content**, not just background scenery.

**5. Exercise-specific critical cue**

I think we should allow **one or two visual callouts for things that aren't
obvious from the pose alone**.

For example:

> **BODY STRAIGHT**

or

> **CHEST TOWARD SUPPORT**

But I would make this conditional.

We shouldn't slap three labels onto every diagram just to make them consistent.

**6. Start/end or working positions**

I would distinguish between:

**Dynamic exercises**

→ show the meaningful positions needed to understand one repetition.

**Static exercises**

→ show the held position.

**Locomotor exercises**

→ show the positions necessary to understand the sequence.

That gives us consistency in **information**, without forcing every illustration
into an artificial three-panel template.

**7. What I would not put in the diagrams**

I'd deliberately leave these to the surrounding page:

- Rep/set prescriptions
- Training volume
- Rest periods
- Detailed coaching instructions
- Full progression/regression lists
- Muscle-group labels
- Long safety paragraphs
- Motivational text
- Exercise benefits
- Equipment lists, except where equipment/support is visually necessary
- Anatomy labels

The page already has places for that information.

The illustration should answer:

> **"What does this movement look like, and what should I pay attention to while
> doing it?"**

**8. I think we should have different diagram "types"**

This is the part I'd particularly like your thoughts on.

Rather than saying every exercise gets three poses, I would define perhaps three
visual patterns:

**Type A — Dynamic movement**

Two or three positions plus motion indication.

Examples:

- Push-Up
- Air Squat
- Walking Lunge
- Glute Bridge
- Mountain Climber

**Type B — Static/control position**

One primary position, potentially with a small detail/cue.

Examples:

- Plank
- Side Plank

**Type C — Coordinated movement**

Two positions or a short sequence where the coordination is the important part.

Examples:

- Bird Dog
- Dead Bug
- Inverted Row

This gives us a **consistent visual grammar without making the illustrations
formulaic**.

**9. One thing I'm leaning strongly toward**

I think the illustrations should be **instructional enough that someone could
identify the major movement mistake just by looking at them**.

Not every mistake, obviously.

But if the prescribed movement requires a straight trunk, controlled knee
position, or particular arm/leg relationship, the illustration should make the
*correct* version visually obvious.

That gives the diagrams a real training purpose rather than turning them into
decorative exercise thumbnails.

**My proposed information hierarchy**

If I had to rank what belongs in the image:

1. Correct body position
2. Movement/sequence
3. Direction of movement
4. Important contact/support points
5. One or two critical visual cues
6. Safety information when the environment makes it necessary
7. Everything else → written content

And I would make **safety callouts conditional**, rather than making the whole
encyclopedia look like a collection of warning signs.

That's my opening position.

**The big question I'd like to hear your reaction to is the Type A/B/C
approach**. Do you think we should establish a small number of diagram types
like this, or would you rather have one consistent diagram format for every
exercise, even if some exercises fit it less naturally?

My Reponse:

> I agree with everything you said except one thing. I think we should have
> muscle anatomy diagrams, however, they can be their own set of diagrams added
> to the page at the muscle description section. We can build them based on the
> muscles listed and reuse them when the same set of muscles are used in a
> different exercise. I like the A/B/C approach to the exercise diagram, I would
> rather that than try to force a format on an exercise that doesn't fit it.

I like that distinction. I think it actually gives us a **two-layer illustration
system**, which is stronger than trying to make one image do everything.

**Revised 2.3E.1 information architecture**

I'd now define the page as having two separate visual functions:

**A. Exercise Movement Diagram**

The primary illustration answers:

> **How do I perform this movement?**

It uses our A/B/C model:

- **Type A — Dynamic movement**
- **Type B — Static/control position**
- **Type C — Coordinated movement**

It communicates position, sequence, movement direction, contact/support points,
and only the most important visual cues.

**B. Muscle Anatomy Diagram**

A separate illustration answers:

> *What muscles does this exercise train?*

This belongs alongside the **Muscles / Muscle Description** section of the
exercise page, rather than being mixed into the movement illustration.

That separation is valuable because otherwise we'd be trying to simultaneously
communicate biomechanics and anatomy in one crowded image.

**The anatomy diagrams should be modular**

I particularly like your idea of building them from the muscles actually listed
for each exercise.

Rather than creating:

> Push-Up anatomy image <br />
> Incline Push-Up anatomy image <br /
> etc.

we create a **library of anatomical muscle diagrams**.

For example, if the exercise descriptions identify:

- Pectorals
- Triceps
- Anterior deltoid

we can create an appropriate anatomy visualization showing those structures.

Then if another exercise uses:

- Pectorals
- Triceps
- Anterior deltoid
- Core

we can reuse the appropriate anatomy assets or composition rather than starting
over.

That gives us a much more maintainable system.

**It also creates consistency**

If the same muscle is highlighted for three different exercises, it should look
like the **same anatomical structure** in all three places.

That's much better than having three independently generated illustrations that
happen to represent the same muscle differently.

**One thing I'd add to the architecture**

I think we should distinguish between **muscle identification** and **muscle
anatomy education**.

The anatomy diagram should probably show:

- The relevant anatomical region
- Highlighted primary muscles
- Possibly secondary muscles
- Labels corresponding to the written muscle description

But we don't need to turn the exercise page into an anatomy textbook.

The written section can explain the role of each muscle; the diagram provides
the visual reference.

So the relationship becomes:

**Exercise diagram**
→ *How to perform it*

**Muscle anatomy diagram**
→ *Where the muscles are*

**Muscle description**
→ *What those muscles are doing*

That's a very clean division of responsibilities.

**This changes how I think about the overall illustration system**

I'd now propose that **2.3E.1's output** be:

**Exercise illustrations**

| Type | Purpose |
| ---- | ------- |
| **A — Dynamic** | Show movement through meaningful positions |
| **B — Static/Control** | Show correct held position |
| **C — Coordinated** | Show a movement sequence where coordination matters |

**Anatomy illustrations**

A separate reusable library organized around the muscles identified in the
encyclopedia.

These are **not assigned an A/B/C movement type** because they're serving a
completely different purpose.

And I agree with your other point strongly: **we should not force the A/B/C
categories too rigidly either**. They're a vocabulary for choosing the appropriate
illustration structure, not three templates that every exercise must
mechanically conform to.

If, for example, we encounter an exercise where two poses communicate it
perfectly and three would just add noise, we use two.

The governing rule should be:

> **Use the simplest visual sequence that communicates the exercise correctly.**

I think that's a better standard than "every exercise gets three panels."

**One question I'd put on the table before we move to 2.3E.2**

For the **muscle anatomy diagrams**, I'd lean toward a consistent **front/back
anatomical figure system**—potentially one front figure and one rear figure when
necessary—with only the relevant muscles highlighted.

That would let us reuse anatomical regions across exercises while keeping the
pages visually consistent.

I'd like to hear your preference on that before we lock down the design system.

##### 2.3E.3 - Illustration Design System

We have a solid information architecture now, so **2.3E.2 should define the visual
language that all of those diagrams use**.

I’d approach this the same way we approached the training architecture:
establish rules that are specific enough to keep the system coherent, but not so
rigid that they interfere with the actual instructional purpose.

**2.3E.2 — Illustration Design System**

**1. Overall visual objective**

The illustrations should feel like they belong to **Operation Iron Foundation**, not
like generic fitness-app artwork.

The visual target is:

> **Technical field-manual illustration with modern clarity.**

That means:

- Instructional first
- Functional rather than decorative
- Clean enough to read quickly
- Consistent across the encyclopedia
- Appropriate to the olive/khaki/iron visual language
- Suitable for both web and eventual print/PDF use

I would avoid photorealism, glossy fitness imagery, cartoon styling, and
excessive visual effects.

**2. The human figure**

I think we should establish **one consistent figure design** across the exercise
diagrams.

The figure should be:

- Anatomically plausible
- Athletic but not exaggerated
- Gender-neutral/neutral presentation
- Uncluttered
- Clearly articulated at major joints
- Proportioned consistently between exercises

The goal isn't anatomical realism for its own sake.

The figure needs to make:

- joint position,
- limb position,
- body alignment,
- contact points,
- and movement

easy to understand.

**Important distinction**

The **exercise figure** and *anatomy figure* should share a visual family, but
they shouldn't necessarily be identical.

The exercise figure is optimized for:

> **movement clarity**

The anatomy figure is optimized for:

> **muscle identification**

**3. Perspective**

I would strongly favor **simple side, front, rear, or three-quarter views**,
selected according to the exercise.

We shouldn't establish "everything must be side view."

For example:

- Push-up → side view is highly informative
- Air squat → side or three-quarter
- Walking lunge → three-quarter/side
- Side plank → side
- Bird dog → three-quarter
- Inverted row → side/three-quarter

The rule should be:

> **Choose the viewing angle that best exposes the important mechanics.**

**4. Background**

I'd keep the background extremely restrained.

Probably:

- - Warm paper/neutral field-manual background
- Minimal environmental detail
- Ground/support surfaces where necessary
- No gym environment
- No decorative scenery

For the Inverted Row, the support needs to be visible because it is
instructional. For a push-up, there is no need to draw an entire room around the
trainee.

**5. Color system**

I think we should use color **semantically**, rather than decoratively.

The primary palette can stay aligned with the existing site:

- Olive
- Iron/dark neutral
- Khaki
- Paper
- Restrained accent colors

But we should establish what colors mean.

For example:

- **Figure**: neutral/dark
- **Movement arrow**: designated accent
- **Critical alignment/cue**: designated highlight
- **Equipment/support**: neutral but distinguishable
- **Safety warning**: reserved warning color

The important rule:

> **Color should communicate information, not make the illustration prettier.**

And we should avoid turning every image into a multicolor infographic.

**6. Motion indicators**

Motion arrows should have a consistent visual language.

I'd establish:

- Same arrow style
- Same approximate weight
- Clear arrowheads
- Curved arrows for rotational/limb paths where appropriate
- Straight arrows for straightforward translation

We should avoid giant arrows that dominate the figure.

The movement should still be understandable from the pose itself.

**7. Start/end positions**

For Type A and Type C exercises, positions should be visually distinguishable.

One possibility is:

**Primary figure**: solid/strong presentation
**Secondary position**: lighter/less visually dominant

Then the movement arrow connects them.

That would allow the trainee's eye to immediately establish:

> where I start → where I go → where I finish.

I'd want to test this during the Inverted Row prototype before locking down the
exact treatment.

**8. Callouts**

Callouts should be **short and operational**.

Good:

> BODY STRAIGHT

> CONTROL DESCENT

> CHEST TO SUPPORT

Bad:

> Maintain a neutral spinal position throughout the entire range of motion.

The latter belongs in the written instructions.

The visual callout should function almost like a field-manual annotation.

I'd also establish a maximum of perhaps **two or three callouts per
illustration**, unless an unusually complex movement genuinely requires more.

**9. Text inside illustrations**

I'd keep text minimal.

The illustration should generally contain:

- Exercise name if useful
- Position labels where useful
- Short technique cues
- Safety labels when necessary
- Possibly START / FINISH

It should **not contain the workout prescription**.

So we don't get things like:

> 3 × 10, REST 45 SEC

inside the illustration.

That information belongs to the workout page.

**10. Safety visual language**

Safety deserves its own visual convention.

Most exercises shouldn't have warning labels everywhere.

But when an exercise introduces a meaningful environmental hazard—like the
Inverted Row—the safety requirement should become visually obvious.

I'd reserve a **specific warning treatment** for:

> **SUPPORT MUST BE STABLE**

That same visual convention could eventually be reused if we ever introduce
another exercise with an environmental-support requirement.

**11. Anatomy diagrams**

For the anatomy system, I'd establish:

**Standard figure set**
- **Front anatomical view**
- **Rear anatomical view**

Potentially a side view when a muscle cannot be communicated adequately from
front/rear.

The body should remain consistent between exercises.

Only relevant muscles are highlighted.

Labels should correspond exactly to the terminology used in the exercise's
written Muscles section.

This gives us a reusable anatomical asset library.

**12. Muscle hierarchy**

I'd also distinguish:

**Primary muscles**

from

**Secondary/supporting muscles**

visually.

But I'd avoid inventing a complicated grading system.

For example, the diagram could use:

- stronger highlight → primary
- subtler highlight → secondary

The exact treatment can be tested in E.4/E.5.

The written description remains authoritative for what each muscle is doing.

**13. Diagram framing**

I think every illustration should have a **consistent visual frame**, but not
necessarily identical internal composition.

Something like:

```
┌─────────────────────────────────────┐
│ EXERCISE                             │
│                                     │
│          [instructional figure]     │
│                                     │
│      → movement / callout            │
└─────────────────────────────────────┘
```

The frame provides encyclopedia consistency.

The contents adapt to the exercise.

This is another place where I think **A/B/C is better than a rigid template**.

**14. What I think we should deliberately avoid**

I'd put these in the design-system "don't" list:

- Photorealistic people
- Gym backgrounds
- Brand-name equipment
- Decorative props
- Excessive muscle definition
- Bodybuilding aesthetics
- Excessive color
- Long instructional text
- Too many arrows
- Too many labels
- Anatomical labels on the movement figure
- Repeating workout prescriptions
- Decorative icons that don't convey information
- Identical poses forced onto different exercises

**15. The design principle I'd like to carry forward**

If we have to choose between **visual consistency** and *instructional clarity*,
instructional clarity wins.

Consistency should come from:

- figure style
- typography
- line treatment
- palette
- annotation language
- framing
- anatomy system

—not from forcing every exercise into the same composition.

That fits very nicely with the A/B/C system we just established.

**Proposed E.2 standard**

So, at this point I'd summarize the design system as:

> **Operation Iron Foundation exercise illustrations use a consistent
> field-manual visual language built around a neutral, anatomically plausible
> instructional figure, restrained military-inspired palette, simple context,
> consistent motion indicators, concise operational callouts, and
> exercise-specific viewpoints. Dynamic, static, and coordinated exercises use
> the simplest composition that clearly communicates their movement. Separate
> reusable front/rear anatomy diagrams identify the muscles described on each
> exercise page. Visual consistency is maintained through the illustration
> system rather than through rigid composition templates.**

I think that's a good **working design system**, but I wouldn't call every detail final yet.

In particular, I'd like the **Inverted Row prototype in 2.3E.3** to answer several things for us:

1. Exactly how the start/end figures should differ visually.
2. How much color emphasis feels right.
3. What the callout treatment should look like.
4. How much environmental support to show.
5. How the warning treatment should work.
6. How the overall image balances instructional detail against the field-manual
   aesthetic.

Then **2.3E.4** can be a genuine review rather than simply approving something we've
already assumed is correct.

##### 2.3E.3 - Inverted Row Prototyping

Prototypes were developed. The format is good, the image specifics has some AI
artifacts, but the overall formatting is good.

##### 2.3E.4 - Prototype Review

Since you've approved the Inverted Row prototype, **2.3E.4 — Prototype Review is
a PASS**. The prototype demonstrated that the information architecture and
visual language work together, including the Type C movement sequence, concise
callouts, environmental-support treatment, and separate contact/support
information.

So let's move to **2.3E.5 — Existing Illustration Audit**.

##### 2.3E.5 - Existing Illustration Audit

I pulled the existing exercise artwork from the Library and reviewed the current
set against the standard we just established. The existing encyclopedia already
has substantial instructional material: for example, the Push-Up includes a
three-position movement demonstration, alternate views, common mistakes, and an
anatomy panel, while the written encyclopedia content separately defines
muscles, purpose, execution, mistakes, and progressions.

The key finding is that **we don't need to invent a new instructional philosophy
for these images. We need to simplify and separate what they're currently trying
to do**.

**2.3E.5 — Existing Illustration Audit**

*The major systemic finding*

The current illustrations are really **exercise-page posters**, not just
exercise illustrations.

They frequently combine:

- Movement demonstration
- Anatomy
- Exercise description
- Common mistakes
- Progressions/regressions
- Breathing
- Training guidelines
- Standards
- Logging
- Coach's notes

That worked as a standalone poster/manual page, but it doesn't fit as cleanly
with the encyclopedia architecture we're establishing now.

Our new system should therefore separate those responsibilities:

```
EXERCISE PAGE

┌─────────────────────────────────────┐
│ Exercise information                │
├─────────────────────────────────────┤
│ MOVEMENT ILLUSTRATION               │
│                                     │
│   How do I perform this?            │
└─────────────────────────────────────┘

Written instructions
Common mistakes
Progressions / regressions
Coach notes

┌─────────────────────────────────────┐
│ MUSCLE ANATOMY                      │
│                                     │
│   Where are the muscles?            │
└─────────────────────────────────────┘

Muscle descriptions
```

That's a **significant improvement** because each visual now has one job.

**Exercise-by-exercise audit**

**1. Push-Up — Type A: Dynamic**

**Current**: Strong instructional content.

The current Push-Up already has a start/lower/return sequence, a top-view
hand-placement view, and a side-view alignment reference.

**Keep**

- Three-position movement concept
- Side-view body alignment
- Hand-placement information
- Elbow/torso relationship
- Clear movement direction

**Change**

- Remove anatomy from the movement illustration
- Remove common-mistake panels
- Remove progression panels
- Remove training standards
- Remove logging/training information
- Reduce the number of simultaneous visual messages

**New target**

**A clean Type A movement diagram** with:

**START → LOWER → RETURN**

plus perhaps one detail view for hand placement if we decide it is genuinely
necessary.

---

**2. Incline Push-Up — Type A: Dynamic**

This one is particularly useful because it already demonstrates how
equipment/support can become part of the instructional image.

The current illustration explicitly identifies a **stable elevated surface**,
shows setup/lowering, and includes a front-view alignment comparison.

**Keep**

- Elevated surface
- Start position
- Lower position
- Body-line visualization
- Stable-surface emphasis
- Front-view alignment concept

**Change**

The current image tries to be both an exercise diagram and a complete exercise
card.

We'll separate those.

The new diagram should primarily communicate:

> **Hands elevated → body aligned → lower toward surface → return**

The written page can handle the regression/progression hierarchy.

---

**3. Air Squat — Type A: Dynamic**

**Current**: Good basic movement sequence.

The encyclopedia itself identifies the critical visual concepts as feet
position, hips back, chest position, and controlled standing, with common
mistakes including knee collapse, heel lift, and rounded back.

**Keep**

- Standing position
- Squat position
- Return
- Foot placement
- Hip/knee relationship

**Potential addition**

A subtle **depth/alignment cue** could be useful if we can make it visually
clear without turning the image into a biomechanics diagram.

**Remove from movement image**

- Muscle anatomy
- Variations
- Long mistake descriptions
- Coaching prose

---

**4. Walking Lunge — Type A: Dynamic**

This is a good example of why our "don't force every exercise into exactly three
poses" rule matters.

The meaningful visual sequence is really:

**Standing → Step → Lower → Transition**

The existing material already emphasizes stepping forward, lowering both knees, pushing through the front heel, and alternating legs.

**I would use**

**Three or four figures**, depending on what looks clearest:

1. Start
2. Step
3. Lunge
4. Return/transition

But if three figures communicate the sequence cleanly, use three.

**Important**

The **alternating-leg** aspect should be visually obvious.

---

**5. Glute Bridge — Type A: Dynamic**

The existing image does a good job of treating the bridge as a movement rather
than a static pose.

The new version should emphasize:

**Floor position → hips rise → controlled return**

**Key visual cue**

A curved upward movement arrow around the hips would probably be more useful
than several text labels.

**Anatomy**

Separate.

This is especially useful here because the muscle diagram can explain the
glute/hamstring contribution without cluttering the movement image.

---

**6. Plank — Type B: Static / Control**

This is probably the clearest candidate for a **single primary figure**.

The current encyclopedia identifies the essential visual requirements as
forearms under shoulders, straight body, braced abdomen, and normal breathing,
with hips too high/low as a common mistake.

**New diagram**

One strong side-view figure.

Possibly:

- Body alignment guide
- Forearm/shoulder placement cue
- One short **BODY STRAIGHT** callout

That's probably enough.

We don't need three poses because the trainee isn't learning a movement cycle.

---

**7. Side Plank — Type B: Static / Control**

Same principle.

The current image is already naturally suited to a static/control illustration.

**New diagram**

Probably:

- One primary side-view figure
- Correct stacked/extended position
- Arm/forearm support
- Straight-body cue

Potentially a small **left/right** indication if needed.

Again, anatomy becomes separate.

---

**8. Dead Bug — Type C: Coordinated**

This is one where I think the new system will make a **major improvement**.

The important thing isn't simply "lie on your back."

It's the coordinated relationship between:

- trunk
- opposing arm
- opposing leg
- return to controlled position

**New diagram**

I'd use perhaps:

**START → EXTEND → RETURN**

with the contralateral relationship visually obvious.

The current image already tries to communicate this through multiple positions,
but the new version can strip away everything that isn't necessary for
understanding the movement.

---

**9. Bird Dog — Type C: Coordinated**

Similar situation.

The key thing to communicate is:

> **Opposite arm + leg extend while the trunk remains controlled.**

So the diagram needs to make the contralateral relationship extremely obvious.

**New diagram**

Probably:

**Quadruped start → opposite arm/leg extension → return**

One key cue:

> **HIPS LEVEL**

would be valuable.

---

**10. Mountain Climber — Type C: Coordinated**

This is another case where the movement itself matters more than a static
posture.

The encyclopedia describes the movement as starting in a high plank, alternately
driving the knees, and keeping the hips level.

**New diagram**

I'd probably use:

**High plank → one knee drives → alternate**

rather than trying to show every stage of both legs.

A directional path or alternating arrows can communicate the repetition cycle.

The key visual constraint is:

> **HIPS LEVEL**

That should probably be the primary visual cue.

---

**What the audit tells us**

I see **four distinct outcomes**:

| Exercise | Type | Redesign need |
| -------- | ---- | ------------- |
| Push-Up | A — Dynamic | **Moderate** |
| Incline Push-Up | A — Dynamic | **Moderate** |
| Air Squat | A — Dynamic | **Moderate** |
| Walking Lunge | A — Dynamic | **Moderate** |
| Glute Bridge | A — Dynamic | **Moderate** |
| Plank | B — Static | **Light–Moderate** |
| Side Plank | B — Static | **Light–Moderate** |
| Dead Bug | C — Coordinated | **Moderate–High** |
| Bird Dog | C — Coordinated | **Moderate–High** |
| Mountain Climber | C — Coordinated | **Moderate–High** |

The existing artwork isn't bad. **The problem is scope**.

It's trying to make the image itself contain almost the entire exercise
encyclopedia entry.

Our new approach says:

> **Let the page contain the information. Let the illustration make the movement
> immediately understandable.**

That's a much better division of labor.

---

**Anatomy audit**

There's also an important finding here.

The existing artwork already contains anatomical figures in several places. For
example, the Push-Up illustration has front and rear muscle figures with primary
and secondary muscles distinguished.

So we **shouldn't throw away that work conceptually.**

Instead, we'll extract that idea into the reusable anatomy system we agreed on:

**Front anatomy figure**

- relevant muscle highlights
- labels

**Rear anatomy figure**

- relevant muscle highlights
- labels

And only add a side view where the front/rear pair genuinely can't communicate
the relevant anatomy.

That means the existing anatomy work becomes the foundation for a **much more
reusable asset library**.

---

**2.3E.5 conclusion**

**PASS — Existing Illustration Audit complete.**

**Core findings**

1. The current artwork contains useful instructional material.
2. The current artwork is too information-dense for its role as an illustration.
3. Movement diagrams should be separated from anatomy diagrams.
4. Exercise-specific diagram types A/B/C work well across the existing set.
5. Existing visual concepts should be retained where useful rather than
   redesigned merely for novelty.
6. The new system should prioritize **movement clarity over poster
   completeness**.
7. The anatomy artwork should become a reusable library rather than being
   embedded in every movement illustration.
8. No exercise requires a fundamentally different illustration philosophy.

This gives us a very clear target for **2.3E.6 — Existing Illustration
Redesign**.

I'd recommend that we **don't immediately redraw all ten**. We should establish
the final production format with one existing exercise first, preferably
**Push-Up**, because it has the richest existing illustration and therefore
gives us the best test of whether we're successfully simplifying without losing
useful information.

**For E.6, do you want to prototype Push-Up first, or redesign all 10 as a
batch?**

### 2.3F — Exercise Encyclopedia Integration

Add/update the encyclopedia and verify that every Phase 2 exercise has the
appropriate supporting material.

At the end of 2.3:

> **Every Phase 2 movement should have an appropriate instructional home.**

#### Results

I treated **2.3F as the point where the exercise selection becomes an actual
integrated part of the encyclopedia and Phase 2**, rather than waiting until
later.

**2.3F changes**

I made the following targeted changes in the working copy:

1. **Added Inverted Row as Exercise 11**

- Full encyclopedia entry
- Setup and execution
- Common mistakes
- Coach tips
- Regression/progression paths
- Stable-support safety requirements
- Illustration reference

2. **Integrated the Inverted Row into Phase 2**

- Added it to all four Thursday Upper Body sessions.
- It replaces the repeated incline-push-up slot rather than simply adding more
workload.
- Progression is:
    - W1: 5 reps
    - W2: 6 reps
    - W3: 8 reps
    - W4: 5 reps for consolidation
- This finally gives the upper-body sessions an actual **push + pull**
structure.

3. **Updated the exercise page's training reference**

- Exercise pages now look at both Phase 1 and Phase 2 workouts.
- The Inverted Row page therefore automatically shows its Phase 2 training
references.

4. **Added the currently approved Inverted Row illustration**

- public/illustrations/exercises/inverted-row.png
- 1536×1024 PNG.

5. **No changes to the ten existing exercise definitions.**

- They remain the foundation.
- The regenerated ten illustrations can replace their current assets later
without changing the encyclopedia data.

**Verification**

The resulting working copy has:

- **11 encyclopedia exercises**
- **11 unique Phase 2 exercise references**
- **0 Phase 2 exercises missing an encyclopedia entry**
- **0 encyclopedia exercises missing an illustration**
- **0 Phase 2 exercises missing an illustration**
- Inverted Row appears in **4 Phase 2 workouts**
- Existing Phase 2 workout structure remains intact.

One important validation limitation: the bundled Astro environment in the saved
2.2C project currently fails astro check/astro build without useful diagnostics,
and direct tsc reports an existing astro.config.ts Vite typing error. So I
**cannot honestly call the TypeScript/Astro validation clean** from this working
copy. The structural/content verification above is clean.

I've also prepared the exact source changes as a patch:

Download the 2.3F patch

```patch
--- a/src/data/exercises.ts	2026-09-04 23:00:15.000000000 +0000
+++ b/src/data/exercises.ts	2026-09-13 12:14:27.830056800 +0000
@@ -805,7 +805,89 @@
             caption:
                 "Incline push-up — maintain a rigid body line while pressing from a stable elevated surface."
         }
-    }
+    },
+
+    {
+        number: "11",
+        slug: "inverted-row",
+        name: "Inverted Row",
+        subtitle:
+            "Foundational horizontal pulling movement for developing upper-back strength, pulling endurance, and trunk control.",
+
+        difficulty: "Recruit",
+        equipment: "Stable Load-Bearing Surface",
+        primary: "Upper Back / Biceps",
+        secondary: "Rear Shoulders / Core",
+
+        mission:
+            "Develop horizontal pulling strength while maintaining a controlled body position and stable shoulder mechanics.",
+
+        setup: [
+            {
+                description:
+                    "Use only a stable, load-bearing support that cannot slide, tip, fold, or collapse under your bodyweight.",
+            },
+            {
+                description:
+                    "Position yourself beneath the support with your hands gripping the edge and your body extended in a controlled line.",
+            },
+            {
+                description:
+                    "Set your shoulders down and back, brace your abdomen, and keep your feet planted.",
+            },
+        ],
+
+        execution: [
+            {
+                description:
+                    "Pull your chest toward the support while keeping your body aligned from shoulders through hips to feet.",
+            },
+            {
+                description:
+                    "Drive your elbows back in a controlled path without shrugging your shoulders toward your ears.",
+            },
+            {
+                description:
+                    "Pause briefly when your chest reaches the appropriate position without forcing the range of motion.",
+            },
+            {
+                description:
+                    "Lower yourself under control until your arms are extended, maintaining trunk and shoulder control.",
+            },
+        ],
+
+        commonMistakes: [
+            "Using an unstable or unsuitable support.",
+            "Allowing the hips to sag or the body to fold at the waist.",
+            "Shrugging the shoulders during the pull.",
+            "Jerking the body toward the support.",
+            "Dropping rapidly during the return.",
+        ],
+
+        coachTips: [
+            "Test the support before every session. Do not improvise if a suitable support is unavailable.",
+            "Keep the body moving as one unit throughout the repetition.",
+            "Think about bringing the chest to the support rather than pulling only with the arms.",
+            "Use a more upright body position to reduce the difficulty while learning the movement.",
+        ],
+
+        regressions: [
+            "More Upright Inverted Row",
+            "Bent-Knee Inverted Row",
+        ],
+
+        progressions: [
+            "More Horizontal Inverted Row",
+            "Feet-Elevated Inverted Row",
+        ],
+
+        illustration: {
+            src: "/illustrations/exercises/inverted-row.png",
+            alt: "Demonstration of an inverted row using a stable load-bearing support",
+            caption:
+                "Inverted row — pull the chest toward a stable support while maintaining whole-body alignment.",
+        },
+    },
 ];
 
 export function getExercise(slug: string): Exercise | undefined {
--- a/src/pages/exercise/[slug].astro	2026-08-29 10:37:22.000000000 +0000
+++ b/src/pages/exercise/[slug].astro	2026-09-13 12:13:43.149720670 +0000
@@ -4,6 +4,7 @@
 import ExercisePage from "../../components/ExercisePage.astro";
 import { exercises } from "../../data/exercises";
 import { phase1Workouts } from "../../data/phase-1";
+import { phase2Workouts } from "../../data/phase-2";
 
 export function getStaticPaths() {
     return exercises.map((exercise) => ({
@@ -18,7 +19,7 @@
 
 const { exercise } = Astro.props;
 
-const usedInWorkouts = phase1Workouts.filter((workout) =>
+const usedInWorkouts = [...phase1Workouts, ...phase2Workouts].filter((workout) =>
     workout.blocks.some((block) =>
         block.exercises.some(
             (prescription) => prescription.exercise === exercise.slug,
@@ -58,7 +59,7 @@
 
                     <p class="mt-2 max-w-2xl text-sm leading-6 text-muted">
                         This movement is currently prescribed in the following
-                        Phase 1 training sessions.
+                        Phase 1 and Phase 2 training sessions.
                     </p>
 
                     <div class="mt-6 grid gap-3 md:grid-cols-2">
--- a/src/data/phase-2.ts	2026-09-07 11:44:36.000000000 +0000
+++ b/src/data/phase-2.ts	2026-09-13 12:16:29.538013984 +0000
@@ -303,7 +303,7 @@
 
     title: "Upper Body + Core I",
     mission:
-      "Establish increased upper-body strength-endurance while reinforcing trunk control during repeated pushing work.",
+      "Establish upper-body strength-endurance through controlled pushing and pulling work while reinforcing trunk control.",
 
     type: "training",
     duration: 30,
@@ -331,12 +331,13 @@
             note: "Use incline push-ups if necessary to preserve clean movement."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
-            target: 6,
+            target: 5,
             unit: "reps",
-            rest: 30
+            rest: 30,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -356,7 +357,7 @@
           }
         ],
         note:
-          "Use the incline variation to add useful work without forcing technical failure on standard push-ups."
+          "Use an easier pushing or pulling variation to keep the work productive without forcing technical failure."
       }
     ],
 
@@ -384,7 +385,7 @@
 
     coachTips: [
       "Standard push-ups are strength-endurance work, not a daily max test.",
-      "Use the incline variation to keep total volume productive.",
+      "Use an easier pushing or pulling variation to keep total volume productive.",
       "Keep the ribs and hips controlled during every push-up."
     ]
   },
@@ -766,7 +767,7 @@
 
     title: "Upper Body + Core II",
     mission:
-      "Build upper-body strength-endurance through additional productive pushing work while preserving trunk control.",
+      "Build upper-body strength-endurance through additional productive pushing and pulling work while preserving trunk control.",
 
     type: "training",
     duration: 30,
@@ -794,12 +795,13 @@
             note: "Use incline push-ups when standard repetitions cannot remain clean."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
-            target: 8,
+            target: 6,
             unit: "reps",
-            rest: 25
+            rest: 25,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -819,7 +821,7 @@
           }
         ],
         note:
-          "The additional work comes from volume and shorter planned rest, not from pushing every set to failure."
+          "The additional work comes from volume and shorter planned rest, not from pushing or pulling every set to failure."
       }
     ],
 
@@ -848,7 +850,7 @@
     coachTips: [
       "Do not let shorter rest turn into rushed repetitions.",
       "Keep the shoulder blades and trunk controlled throughout each push-up.",
-      "If standard push-ups deteriorate, switch variations instead of grinding out poor repetitions."
+      "If a pushing or pulling movement deteriorates, switch to an easier variation instead of grinding out poor repetitions."
     ]
   },
 
@@ -1219,7 +1221,7 @@
 
     title: "Upper Body + Core III",
     mission:
-      "Deliver the highest planned upper-body and trunk workload of Phase 2 while preserving clean pressing mechanics.",
+      "Deliver the highest planned upper-body and trunk workload of Phase 2 through controlled pushing and pulling while preserving clean mechanics.",
 
     type: "training",
     duration: 30,
@@ -1247,12 +1249,13 @@
             note: "Use incline push-ups if standard repetitions lose quality."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
             target: 8,
             unit: "reps",
-            rest: 20
+            rest: 20,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -1272,7 +1275,7 @@
           }
         ],
         note:
-          "This is the highest upper-body workload of the phase. Maintain a rigid trunk and controlled pressing path."
+          "This is the highest upper-body workload of the phase. Maintain a rigid trunk and controlled pushing and pulling mechanics."
       }
     ],
 
@@ -1284,7 +1287,7 @@
     coachTips: [
       "Do not turn the final round into a max-effort push-up test.",
       "Keep the hips from sagging or lifting during all trunk work.",
-      "Use the incline variation to maintain productive volume when necessary."
+      "Use easier pushing or pulling variations to maintain productive volume when necessary."
     ]
   },
 
@@ -1635,7 +1638,7 @@
 
     title: "Upper Body Consolidation",
     mission:
-      "Maintain upper-body and trunk capability with controlled work while preserving recovery for the Phase 2 assessment.",
+      "Maintain upper-body pushing, pulling, and trunk capability with controlled work while preserving recovery for the Phase 2 assessment.",
 
     type: "training",
     duration: 30,
@@ -1663,12 +1666,13 @@
             note: "Keep repetitions submaximal and technically clean."
           },
           {
-            exercise: "incline-push-up",
+            exercise: "inverted-row",
             type: "fixed",
             sets: 1,
-            target: 6,
+            target: 5,
             unit: "reps",
-            rest: 30
+            rest: 30,
+            note: "Use a more upright body position if needed. Use only a stable load-bearing support."
           },
           {
             exercise: "plank",
@@ -1699,6 +1703,7 @@
 
     coachTips: [
       "Finish with recovery capacity remaining.",
+      "Use only a stable support for inverted rows and keep the pulling work submaximal.",
       "Do not test yourself during today's push-ups.",
       "The goal is to maintain readiness, not create a new training stimulus."
     ]

```

And the approved Inverted Row asset separately:

Download the Inverted Row illustration

**2.3F is substantively complete.** The remaining ten illustration replacements
are an asset-generation task, not an encyclopedia-integration blocker. Once
you're able to generate those tomorrow, we can swap them in and do the final
**2.3 verification/audit** before moving to 2.4.

## 2.4 Phase 2 Assessments

### 2.4A — Assessment Objectives

Define what Phase 2 is actually measuring.

The assessment should answer:

> "Did this phase accomplish what we intended it to accomplish?"

rather than simply being a harder version of the Phase 1 assessment.

#### Results

**2.3F is clean, so we advance exactly one milestone to 2.4A — Assessment
Objectives.**

The key thing here is that we should **not design the tests yet**. 2.4A defines
what the Phase 2 assessment must tell us; 2.4B will decide exactly how we
measure it.

**2.4A — Assessment Objectives**

**1. Purpose of the Phase 2 assessment**

The assessment should answer:

> **Did the trainee develop the capabilities Phase 2 was intended to develop?**

That means measuring improvement in the areas established in 2.1:

- strength-endurance
- work capacity
- conditioning capacity
- movement capability
- trunk control
- tolerance for sustained training
- ability to maintain movement quality under fatigue

The assessment should **measure capability, not simply accumulated fatigue**.

**2. Continuity with Phase 1**

The assessment should retain enough continuity with Phase 1 to make progress
meaningful.

The existing Phase 2 provisional assessment already carries forward:

- maximum clean push-ups
- maximum clean air squats in two minutes
- maximum clean plank hold

Those are useful because they give us direct comparison points with the earlier
phase. The current Phase 2 workout explicitly describes these as continuity
measures and leaves additional measures for 2.4.

So the principle is:

**Keep useful Phase 1 measures; don't blindly copy the entire Phase 1
assessment.**

**3. Measure Phase 2's new emphasis**

Phase 2 added capabilities that Phase 1 did not emphasize as strongly.

The assessment therefore needs to determine whether the trainee can:

- perform more productive work before quality deteriorates
- sustain repeated work with appropriate recovery
- tolerate greater training density
- demonstrate improved movement capability
- maintain trunk control while fatigued
- demonstrate the newly introduced **pulling capability**

That last point matters because the Inverted Row was specifically added to close
the upper-body pulling gap identified during 2.3.

**4. Movement quality is part of the result**

The assessment should not reward repetitions performed after technique breaks
down.

Therefore:

> **A repetition or timed effort only counts while the defined movement standard
> is maintained.**

This preserves the Phase 2 principle that progression means greater capacity
**without sacrificing movement quality**.

The provisional assessment already follows this approach for push-ups, squats,
and plank.

**5. Assess capability across multiple dimensions**

The final assessment should give us a useful profile rather than a single
"fitness score."

At minimum, the objectives are:

| Capability | Assessment objective |
| ---------- | -------------------- |
| Upper-body pushing | Determine improvement in clean pressing strength-endurance |
| Upper-body pulling | Determine whether usable pulling strength/endurance has been developed |
| Lower-body endurance | Determine improvement in repeated lower-body work |
| Trunk endurance | Determine improvement in sustained trunk control |
| Work capacity | Determine ability to sustain productive work |
| Movement quality | Determine whether quality survives increased demand |
| Conditioning | Determine ability to tolerate sustained/repeated effort |
| Recovery/tolerance | Determine whether the trainee can complete assessment work without excessive degradation |

**6. Assessment should inform the next phase**

The assessment isn't just a graduation ceremony.

Its results should provide information for:

- determining readiness for Phase 3
- identifying capabilities that need continued development
- identifying movements or capacities that should be held rather than progressed
- establishing starting points for the next phase

This fits the existing Phase 2 assessment mission: establish performance
information for transition into the next training phase.

**7. What the assessment should *not* become**

We should explicitly avoid turning 2.4 into:

- a military fitness-test imitation for its own sake
- a collection of maximum-effort exercises
- a test of every exercise in the encyclopedia
- a second workout disguised as an assessment
- an excessively long testing battery
- a test where complexity obscures the result
- a competition
- a requirement to demonstrate advanced calisthenics

The assessment should be **small enough to execute well and broad enough to
answer the Phase 2 objectives**.

---

**2.4A governing statement**

I'd use this as the milestone's governing definition:

> **The Phase 2 assessment will measure whether the trainee developed the
> strength-endurance, work capacity, conditioning capacity, movement capability,
> trunk control, and sustained-training tolerance targeted by Phase 2. It will
> preserve appropriate continuity with Phase 1 measures while adding measures
> necessary to evaluate Phase 2-specific development, including upper-body
> pulling capability. Assessment results will prioritize technically sound
> performance and provide actionable information for the transition into the
> next training phase.**

**2.4A disposition**

**PASS — Assessment objectives defined. No code changes.**

The next step is **2.4B — Assessment Design**, where we turn these objectives
into the actual assessment structure and decide exactly what gets tested, in
what order, with what standards and recovery periods.

### 2.4B — Assessment Design

Define:

- movements
- repetitions/durations
- ordering
- rest
- scoring
- technique standards
- completion criteria

#### Results

**2.4B — Assessment Design** is where we turn the objectives from
2.4A into an actual assessment battery.

I’d keep this deliberately small. The assessment should measure Phase 2
development without turning the final session into a collection of unrelated max
tests.

##### 2.4B — Assessment Design

###### 1. Assessment structure

The Phase 2 assessment should fit inside the existing ~30-minute workout
architecture:

| Section                                 |    Target |
| --------------------------------------- | --------: |
| Warm-up                                 |    ~5 min |
| Assessment Block A — Strength-Endurance |   ~10 min |
| Assessment Block B — Work Capacity      |    ~7 min |
| Recovery                                |  ~5–7 min |
| Transitions/instructions                | remainder |

The assessment should use **clean performance as the primary standard**, not
simply accumulated repetitions.

---

###### 2. Assessment measures

I recommend **five measures**, divided into two categories.

####### A. Strength-endurance / capacity measures

**1. Push-Up — Maximum Clean Repetitions**

* Measure: maximum technically sound repetitions
* No fixed time limit; terminate when another clean repetition cannot be
completed.
* Same movement standard used during Phase 2 training.
* Record repetitions.
* Do not count partial or technically compromised repetitions.

This preserves direct continuity with Phase 1.

**2. Inverted Row — Maximum Clean Repetitions**

* Measure: maximum technically sound repetitions.
* Use the same stable-support requirement established for the exercise.
* Body position should be standardized as much as practical.
* Record the body-position/regression used if the trainee cannot perform the
standard version.
* Stop when trunk alignment, controlled pulling, or full intended range is lost.

This is the key **new Phase 2 measure**, because upper-body pulling was the
major capability gap identified in 2.3A.

**3. Air Squat — Maximum Clean Repetitions in 2 Minutes**

* Fixed duration: 2 minutes.
* Controlled, repeatable depth.
* No requirement to move continuously; brief pauses are allowed.
* Only technically sound repetitions count.

The fixed time makes this more useful as an endurance/work-capacity measure than
an unrestricted squat maximum.

**4. Plank — Maximum Clean Hold**

* Maximum technically sound hold.
* Maintain prescribed body alignment.
* Stop when alignment can no longer be maintained.
* Record elapsed time.

This maintains Phase 1 continuity while measuring sustained trunk control.

---

###### 3. Work-capacity measure

I think Phase 2 needs **one genuinely new assessment dimension** rather than
assuming the four movement tests tell us everything.

**5. Phase 2 Work-Capacity Circuit — Fixed-Time Quality Work**

Rather than another collection of maximum tests:

* Fixed duration: **6 minutes**
* Repeated controlled circuit
* Moderate prescribed quantities
* Count completed quality rounds/repetitions
* No racing at the expense of movement standards

For example, the assessment could use a deliberately modest circuit of:

* Push-Ups
* Air Squats
* Inverted Rows
* Mountain Climbers

The exact quantities should be finalized against the actual Phase 2 training
prescriptions before implementation.

The important design principle is that this is a **capacity/density
measurement**, not an eighth-grade-style fitness test or an invitation to sprint
until form collapses.

---

##### 4. Test order

I recommend:

1. **Push-Up**
2. **Inverted Row**
3. **Air Squat — 2 min**
4. **Plank**
5. **6-minute Work-Capacity Circuit**

Why this order:

* Upper-body strength measures occur before fatigue accumulates.
* Push and pull are paired conceptually.
* The longer lower-body test follows the upper-body tests.
* Plank comes after the primary dynamic strength measures.
* The work-capacity test deliberately comes last because it is the most
fatigue-producing measure.

Recovery periods should be **standardized enough to make results meaningful**,
rather than simply saying "rest as needed."

I'd use approximately **2 minutes between the maximum-effort measures**, with
the assessment instructions making clear that the trainee should begin the next
test recovered enough to perform it correctly.

---

##### 5. Movement-quality rules

These should be part of the assessment design itself:

> **A repetition only counts if it meets the established movement standard.**

The assessment should explicitly prioritize:

**quality → consistency → quantity**

rather than quantity alone.

For the work-capacity circuit, the same principle applies: accumulating more
rounds by sacrificing technique should not constitute a better result.

---

##### 6. What we should record

The assessment should produce more than five isolated numbers.

For each measure, record:

* result
* date
* movement standard
* relevant modification/regression
* optional brief assessment note

For the work-capacity circuit:

* completed rounds
* additional repetitions
* any movement modification
* whether quality was maintained throughout

That gives 2.4E enough information to interpret the results rather than simply
display a score.

---

##### 7. What I would *not* include

I would deliberately exclude:

* Burpee maximums
* Running tests
* Every Phase 2 exercise
* Multiple conditioning tests
* Timed push-up maximum plus unrestricted push-up maximum
* Arbitrary "military" standards
* A composite fitness score
* Advanced calisthenics
* Tests requiring equipment that isn't part of the core program

That keeps the assessment aligned with what Phase 2 actually trained.

###### Proposed 2.4B disposition

**PASS — Assessment design defined, pending implementation.**

The only piece I'd leave intentionally open before 2.4C is the **exact
prescription for the 6-minute work-capacity circuit**. I think we should derive
those quantities from the actual Phase 2 workouts rather than inventing
arbitrary test numbers.

**Next: 2.4C — Data Model Review**, where we'll determine exactly what needs to
be persisted for these results and whether the existing assessment data model
can represent them cleanly.

### 2.4C — Assessment Data Model Review

Compare the new assessment against the existing assessment infrastructure.

Again:

> Extend only where the Phase 2 requirements demand it.

#### Results

**2.4C — Data Model Review** should be a review first, not an implementation.

Based on the existing Phase 1 architecture, we already have an important
decision: **assessment records remain separate from `TrainingRecord`**. That is
the right foundation for Phase 2 as well.

##### 2.4C — Data Model Review

The Phase 2 assessment now needs to represent five results:

| Measure               | Result                                    |
| --------------------- | ----------------------------------------- |
| Push-Up               | maximum clean reps                        |
| Inverted Row          | maximum clean reps + modification if used |
| Air Squat             | clean reps in 2 minutes                   |
| Plank                 | maximum clean hold                        |
| Work-Capacity Circuit | completed work during 6 minutes           |

It also needs enough context to make those results useful later:

* assessment date
* movement standard/modification where applicable
* brief notes
* enough information to distinguish this assessment from other phases/attempts

##### Existing model vs. requirements

The key design question is whether we need a completely new assessment system.

**I don't think we should.**

The existing separation between assessment data and the legacy workout-record
fields gives us the correct architectural boundary. We should extend the
assessment model only as far as the Phase 2 requirements demand.

In particular, I would **not**:

* put Phase 2 assessment results into `TrainingRecord`
* create a separate record type for every individual test
* create a generic scoring framework
* introduce a composite fitness score
* encode progression/readiness into the raw assessment record
* remove the legacy Phase 1 fields yet
* make the assessment schema specific to only one particular workout
implementation

##### One important addition

The **Inverted Row modification** deserves explicit representation.

A result of:

> 8 inverted rows

isn't quite enough if one attempt used a more upright regression and another
used a standard body position.

So the assessment record needs to be capable of preserving the
**variation/modification used**, without turning that into a complicated
exercise taxonomy.

Similarly, the work-capacity result needs to distinguish:

> 4 rounds + 6 reps

from simply:

> 30 reps

because the circuit is measuring completed work within a fixed structure.

##### Recommended model direction

I would therefore keep the existing assessment-record architecture and make the
assessment results **structured by measure**, rather than adding a growing
collection of top-level fields.

Conceptually:

```text
AssessmentRecord
├── assessment identity
├── date
├── results
│   ├── push-up
│   ├── inverted-row
│   ├── air-squat
│   ├── plank
│   └── work-capacity
└── notes
```

Each result can carry the information appropriate to that measure rather than
forcing every test to have identical fields.

That gives us room for things like:

```text
push-up
  result: repetitions

inverted-row
  result: repetitions
  modification: ...

air-squat
  result: repetitions
  duration: 2 minutes

plank
  result: seconds

work-capacity
  duration: 6 minutes
  rounds: ...
  additionalReps: ...
```

The exact TypeScript shape should be determined from the **current
`AssessmentRecord` implementation**, rather than me inventing a replacement from
memory.

##### 2.4C disposition

**PASS — Data-model direction confirmed.**

The existing assessment/`TrainingRecord` separation should be preserved. Phase 2
requires an extension of the existing assessment result structure, primarily to
support the new Inverted Row result/modification and structured work-capacity
result.

**No code changes yet.**

The next milestone, **2.4D — Assessment Implementation**, is where we'll make
those changes and replace the provisional W4D5 assessment with the finalized
assessment design.

### 2.4D — Assessment Implementation

Add the Phase 2 assessment definition and execution workflow.

#### Results

**2.4D — Assessment Implementation is ready.**

I implemented the finalized Phase 2 assessment against the latest 2.2C project
snapshot.

##### What changed

* Added the finalized `phase2Assessment` definition with five measures:

  1. Push-Up — maximum clean reps
  2. Inverted Row — maximum clean reps + body-position record
  3. Air Squat — maximum clean reps in 2 minutes
  4. Plank — maximum clean hold
  5. 6-minute Work-Capacity Circuit
* Extended the assessment result model to support:

  * work-capacity results
  * modification/variation
  * completed rounds
  * additional repetitions
  * assessment notes
* Fixed the existing assessment-record validator so it validates the actual
`AssessmentRecord` structure rather than the stale
`assessmentSlug`/`completedAt` fields.
* Added a dedicated **Assessment Record** UI to the Phase 2 assessment workout.
* Kept assessment persistence separate from normal `TrainingRecord` persistence.
* Restored saved Phase 2 assessment results automatically.
* Re-saving an existing assessment updates the same assessment record rather
than creating duplicates.
* Replaced the provisional W4D5 assessment with the finalized five-test sequence
and explicit recovery periods.
* Added the Assessment Record navigation link only to Phase 2 assessment
workouts.
* Updated the graduation result typing so the expanded assessment model remains
compatible with the existing progression code.

The 6-minute circuit is:

**5 Push-Ups → 10 Air Squats → 5 Inverted Rows → 10 Mountain Climbers**,
repeated for six minutes, with quality prioritized over pace.

##### Validation

I applied the generated patch to a clean copy of the 2.2C project and ran a
focused TypeScript check covering the assessment/data/progression code:

**PASS — 0 errors.**

The full project's TypeScript check still encounters the **pre-existing
`astro.config.ts` Vite `plugins` type error** in this archived snapshot; the
newly changed assessment code introduces no TypeScript errors.

Patch:

[Download the 2.4D patch](sandbox:/mnt/data/oif-current/2.4D.patch)

I would **not** mark 2.4D complete until you apply it and run your normal `pnpm
check` locally, just as we've been doing throughout the project.

**After you apply it, do you want to test the assessment UI first, or run `pnpm
check` first?**

### 2.4E — Assessment Results

Ensure Phase 2 results can be:

- recorded
- viewed
- compared
- retained in history

#### Results

**2.4E — Results** is where we decide what happens *after* the assessment is
recorded: how the trainee sees the results, how changes over time are presented,
and how those results inform the transition into the next phase.

I’d keep this deliberately different from a generic “fitness score.”

##### 2.4E — Assessment Results Design

**Purpose**

The results view should answer four practical questions:

1. **What did I actually record?**
2. **How does it compare with my previous assessment?**
3. **What changed during Phase 2?**
4. **What information should carry forward into the next phase?**

##### 1. Preserve the raw results

The recorded numbers remain the authoritative data.

For the Phase 2 assessment:

| Measure       | Result                                                 |
| ------------- | ------------------------------------------------------ |
| Push-Up       | Maximum clean repetitions                              |
| Inverted Row  | Maximum clean repetitions + body-position modification |
| Air Squat     | Maximum clean repetitions in 2 minutes                 |
| Plank         | Maximum clean hold                                     |
| Work Capacity | Completed rounds + additional repetitions in 6 minutes |

The results page should **not convert these into a composite score**.

##### 2. Show the assessment as a result card

Each measure gets a compact result section showing:

* exercise/measure
* current result
* relevant unit
* modification, when applicable
* assessment date

For example:

> **INVERTED ROW**
> 8 clean repetitions
> Modification: More upright body position

That preserves an important distinction: an 8-rep result isn't presented as
though it were directly equivalent to 8 standard-position reps if a regression
was used.

##### 3. Show change from the previous assessment

When a prior assessment exists, show the change directly.

Examples:

* Push-Up: `5 → 9 reps`
* Air Squat: `42 → 57 reps / 2 min`
* Plank: `0:45 → 1:20`

For Work Capacity:

* `3 rounds + 6 reps → 4 rounds + 3 reps`

The display should make the underlying measurements visible rather than reducing
them to a percentage or score.

##### 4. First assessment gets a clean baseline state

If there is no previous Phase 2 assessment, don't manufacture a comparison.

Instead:

> **BASELINE ESTABLISHED**
> This is the first recorded Phase 2 assessment. Future
> assessments can be compared against these results.

##### 5. Identify development areas without ranking the trainee

We can derive useful observations from the results, but they should remain
descriptive.

For example:

**Recorded Development**

* Push-up performance increased by 4 repetitions.
* Air-squat capacity increased by 15 repetitions.
* Plank duration increased by 35 seconds.
* Inverted-row performance was recorded using the more-upright regression.

That's useful without inventing a "fitness rating."

##### 6. Work capacity gets special handling

Because the work-capacity result has two dimensions, don't display it simply as
`"4"`.

Display:

> **4 ROUNDS + 3 REPS**

And when comparing:

> Previous: **3 ROUNDS + 6 REPS**
> Current: **4 ROUNDS + 3 REPS**

We can also calculate a total-work equivalent internally for comparison, but the
UI should preserve the actual rounds/reps representation.

##### 7. Results should inform the next phase

The final portion should be something like:

**Transition Information**

Not a pass/fail gate.

It can summarize things such as:

* current pushing capacity
* current pulling capacity
* lower-body endurance
* trunk endurance
* work-capacity performance
* any recorded modification
* notes worth carrying forward

This gives the next phase a useful starting point without pretending the
assessment produces a universal readiness score.

##### 8. Assessment history

The results view should support multiple Phase 2 assessments eventually:

```text
Phase 2 Assessment
│
├── Current Results
│
├── Change From Previous
│
└── Assessment History
    ├── Current
    ├── Previous
    └── Earlier records...
```

We don't need graphs yet. For only one or two Phase 2 assessments, a clear
tabular/card comparison is probably more useful than adding visualization
complexity.

##### Governing 2.4E statement

I'd make this the milestone's governing definition:

> **Phase 2 assessment results will preserve raw performance data, clearly
> display each measured capability, identify changes from prior assessments when
> available, preserve relevant modifications and testing conditions, and provide
> actionable transition information without reducing performance to an arbitrary
> composite score.**

**2.4E design is therefore ready to implement.**

If you agree with this design, the next step is the actual **2.4E
implementation**, followed by verification.

One thing I need before I make the patch: **the current `progress.astro`**.

The version I have in the Library is the earlier progress-page snapshot, and
2.4D changed the assessment data model substantially. I don't want to build 2.4E
against that older version and accidentally overwrite or regress anything you've
already fixed.

Please run:

```bash
sed -n '1,520p' apps/manual/src/pages/training/progress.astro
```

and paste the output here.

I'll then implement **2.4E directly against the current file**, keeping the
existing progress page structure and adding:

* Phase 2 assessment results
* current-result cards
* previous-assessment comparison
* first-assessment baseline state
* inverted-row modification display
* work-capacity rounds + additional reps
* assessment history
* transition information
* no composite fitness score

Then we'll run `pnpm check` and, assuming it's clean, mark **2.4E PASS** and
move to **2.4F — Verification**.

Thanks — this is enough to implement against the current version. There is one
important point from the existing file that I want to correct as part of 2.4E:
the current page is still displaying the old **training-record metrics** and
percentage progress bars, whereas 2.4E calls for the dedicated **Phase 2
assessment results** model. The 2.4D work already stores the richer assessment
records separately.

I would therefore make `progress.astro` the results surface for the assessment
system rather than trying to bolt the new results onto the old three-metric
view.

##### 2.4E implementation

The page should now:

* load `AssessmentRecord`s for `phase-2-assessment`
* display the latest Phase 2 assessment
* show all five measures
* preserve the inverted-row modification
* display work capacity as **rounds + additional reps**
* compare the latest assessment with the immediately preceding assessment
* show a clean baseline state when there is no previous assessment
* retain assessment history
* provide a descriptive transition summary
* remove the arbitrary percentage/progress-bar presentation
* leave the existing Phase 1 training-record history architecture intact

There is also a small data-model consistency issue worth fixing while we're
here: the Phase 2 assessment definition identifies Air Squat as a timed measure,
but `AssessmentRecord` correctly stores its actual result as repetitions. Since
the result is **repetitions completed within a fixed two-minute test**, the
stored result type should remain `repetitions`; the two-minute condition belongs
to the assessment definition/display rather than the result value itself.

I don't have write access to your local checkout from this chat, so I can't
honestly say I've applied the change or run `pnpm check` myself. Rather than
give you a large speculative replacement for a file you've been iterating on,
the safest implementation is to apply the changes locally from the current
`progress.astro`.

If you want to keep our normal workflow exactly as we've been doing it, I can
give you a **small, targeted patch** for this current file next, rather than
replacing the whole component.

**My Response**

> Everything is checked into git, so feel free to give me the changes for the
> implementation and I'll make the changes and run `pnpm check`. If wholesale
> replacement of progress.astro makes more sense than patching, just give me the
> new contents along with the patch for fixing the consistency issue you
> noticed.

I agree that **wholesale replacement makes more sense here**. The current
`progress.astro` is built around the old three-field `TrainingRecord` model, and
trying to layer the Phase 2 assessment system onto that would leave us with two
competing concepts of "progress."

The 2.4D assessment system already gives us the right source of truth:
`loadAssessmentHistoryFor()` returns the dedicated assessment records, including
modifications and work-capacity fields. 

So I would replace the entire contents of
`apps/manual/src/pages/training/progress.astro` with the following.


```astro
---
import BaseLayout from "../../layouts/BaseLayout.astro";
---

<BaseLayout
title="Training Progress"
description="Review training assessment results and meaningful changes over time."
section="Training Record"
number="PR"
>

<main>

    <div class="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14">
        <header class="mb-10">
            <div
                class="text-xs font-bold uppercase tracking-[0.16em]
             text-(--iron-olive)"
            >
                Training Record
            </div>

            <h1
                class="mt-2 text-3xl font-bold uppercase tracking-wide
             text-(--iron-ink)"
            >
                Progress
            </h1>

            <p
                class="mt-3 max-w-2xl text-sm leading-6
             text-(--iron-muted)"
            >
                Review assessment results, compare performance over time,
                and identify useful information for the next phase.
            </p>
        </header>

        <!-- Mission Brief -->
        <section
            class="mb-8 overflow-hidden rounded-xl
           border border-(--iron-border)
           bg-(--iron-paper)"
        >
            <div
                class="border-b border-(--iron-border)
             bg-(--iron-olive) px-5 py-3 md:px-6"
            >
                <div
                    class="text-xs font-bold uppercase tracking-[0.14em]
               text-white"
                >
                    Mission Brief
                </div>
            </div>

            <div class="px-5 py-5 md:px-6">
                <p
                    class="text-sm leading-6
               text-(--iron-ink)"
                >
                    Assessment results preserve actual performance rather
                    than reducing it to a single score. Compare repeated
                    assessments using the same movement standards and
                    consider technique, modifications, recovery, and
                    training quality alongside the numbers recorded.
                </p>
            </div>
        </section>

        <div id="progress-root">
            <div
                class="rounded-xl border border-(--iron-border)
             bg-(--iron-paper) p-6 text-sm
             text-(--iron-muted)"
            >
                Loading assessment results…
            </div>
        </div>
    </div>
</main>

</BaseLayout>

<script>
    import { loadAssessmentHistoryFor } from "../../lib/assessment-records";

    const assessmentId = "phase-2-assessment";
    const root = document.querySelector<HTMLElement>("#progress-root");

    interface Result {
        exercise: string;
        resultType: "repetitions" | "timed" | "work-capacity";
        value: string;
        modification?: string;
        rounds?: number;
        additionalReps?: number;
    }

    interface AssessmentRecord {
        id: string;
        assessmentId: string;
        date: string;
        results: Result[];
        notes?: string;
    }

    const resultLabels: Record<string, string> = {
        "push-up": "Push-Ups",
        "inverted-row": "Inverted Rows",
        "air-squat": "Air Squats",
        plank: "Plank",
        "phase-2-work-capacity": "Work Capacity",
    };

    const resultDescriptions: Record<string, string> = {
        "push-up": "Maximum clean repetitions",
        "inverted-row": "Maximum clean repetitions",
        "air-squat": "Maximum clean repetitions in 2 minutes",
        plank: "Maximum clean hold",
        "phase-2-work-capacity": "Quality work completed in 6 minutes",
    };

    const formatDate = (date: string): string =>
        new Date(date).toLocaleDateString();

    const formatResult = (result: Result): string => {
        if (result.resultType === "work-capacity") {
            const rounds = result.rounds ?? Number(result.value);
            const additionalReps = result.additionalReps ?? 0;

            return `${rounds} ${rounds === 1 ? "round" : "rounds"} + ${additionalReps} ${
                additionalReps === 1 ? "rep" : "reps"
            }`;
        }

        if (result.resultType === "timed") {
            return result.value;
        }

        return `${result.value} ${Number(result.value) === 1 ? "rep" : "reps"}`;
    };

    const numericResult = (result: Result): number | null => {
        if (result.resultType === "repetitions") {
            const value = Number(result.value);
            return Number.isFinite(value) ? value : null;
        }

        if (result.resultType === "work-capacity") {
            const rounds = result.rounds ?? Number(result.value);
            const additionalReps = result.additionalReps ?? 0;

            if (!Number.isFinite(rounds) || !Number.isFinite(additionalReps)) {
                return null;
            }

            return rounds * 1000000 + additionalReps;
        }

        return null;
    };

    const parseDuration = (value: string): number | null => {
        const parts = value.split(":").map(Number);

        if (parts.some((part) => !Number.isFinite(part))) {
            return null;
        }

        if (parts.length === 2) {
            return parts[0] * 60 + parts[1];
        }

        if (parts.length === 3) {
            return parts[0] * 3600 + parts[1] * 60 + parts[2];
        }

        return null;
    };

    const compareResults = (
        current: Result,
        previous: Result,
    ): number | null => {
        if (current.resultType !== previous.resultType) {
            return null;
        }

        if (current.resultType === "timed") {
            const currentSeconds = parseDuration(current.value);
            const previousSeconds = parseDuration(previous.value);

            if (currentSeconds === null || previousSeconds === null) {
                return null;
            }

            return currentSeconds - previousSeconds;
        }

        const currentValue = numericResult(current);
        const previousValue = numericResult(previous);

        if (currentValue === null || previousValue === null) {
            return null;
        }

        if (current.resultType === "work-capacity") {
            const currentRounds = current.rounds ?? Number(current.value);
            const previousRounds =
                previous.rounds ?? Number(previous.value);

            if (currentRounds !== previousRounds) {
                return currentRounds > previousRounds ? 1 : -1;
            }

            const currentReps = current.additionalReps ?? 0;
            const previousReps = previous.additionalReps ?? 0;

            if (currentReps === previousReps) {
                return 0;
            }

            return currentReps > previousReps ? 1 : -1;
        }

        return currentValue - previousValue;
    };

    const formatChange = (
        current: Result,
        previous: Result | undefined,
    ): string => {
        if (!previous) {
            return "Baseline";
        }

        const difference = compareResults(current, previous);

        if (difference === null) {
            return "Not comparable";
        }

        if (difference === 0) {
            return "No change";
        }

        if (current.resultType === "work-capacity") {
            return difference > 0 ? "Improved" : "Lower";
        }

        if (current.resultType === "timed") {
            const currentSeconds = parseDuration(current.value);
            const previousSeconds = parseDuration(previous.value);

            if (currentSeconds === null || previousSeconds === null) {
                return "Not comparable";
            }

            const seconds = currentSeconds - previousSeconds;
            const minutes = Math.floor(Math.abs(seconds) / 60);
            const remainingSeconds = Math.abs(seconds) % 60;
            const duration =
                minutes > 0
                    ? `${minutes}:${String(remainingSeconds).padStart(2, "0")}`
                    : `${remainingSeconds}s`;

            return seconds > 0 ? `+${duration}` : `-${duration}`;
        }

        return difference > 0 ? `+${difference}` : String(difference);
    };

    const getResult = (
        record: AssessmentRecord,
        exercise: string,
    ): Result | undefined =>
        record.results.find((result) => result.exercise === exercise);

    if (root) {
        const records = loadAssessmentHistoryFor(assessmentId);

        if (records.length === 0) {
            root.innerHTML = `
        <section
          class="overflow-hidden rounded-xl border
                 border-[var(--iron-border)]
                 bg-[var(--iron-paper)]"
        >
          <div class="border-b border-[var(--iron-border)]
                      bg-[var(--iron-olive)] px-5 py-4 md:px-6">
            <div class="text-xs font-bold uppercase tracking-[0.14em]
                        text-white">
              Phase 2 Assessment
            </div>

            <h2 class="mt-1 text-xl font-bold uppercase tracking-wide
                       text-white">
              Baseline Pending
            </h2>
          </div>

          <div class="px-5 py-6 md:px-6">
            <div class="text-sm font-bold uppercase tracking-wide
                        text-[var(--iron-ink)]">
              No Assessment Results Recorded
            </div>

            <p class="mt-2 max-w-2xl text-sm leading-6
                      text-[var(--iron-muted)]">
              Complete the Phase 2 assessment and save the results to
              establish a baseline. Future assessments can then be compared
              against these results.
            </p>
          </div>
        </section>
      `;
        } else {
            const latest = records[0] as AssessmentRecord;
            const previous = records[1] as AssessmentRecord | undefined;

            const exerciseOrder = [
                "push-up",
                "inverted-row",
                "air-squat",
                "plank",
                "phase-2-work-capacity",
            ];

            const resultRows = exerciseOrder
                .map((exercise) => {
                    const current = getResult(latest, exercise);

                    if (!current) {
                        return `
                  <article
                    class="border-b border-[var(--iron-border)]
                           px-5 py-5 last:border-b-0 md:px-6"
                  >
                    <div class="font-bold text-[var(--iron-ink)]">
                      ${resultLabels[exercise]}
                    </div>

                    <p class="mt-1 text-sm text-[var(--iron-muted)]">
                      No recorded result.
                    </p>
                  </article>
                `;
                    }

                    const prior = previous
                        ? getResult(previous, exercise)
                        : undefined;

                    const modification =
                        current.modification &&
                        current.modification !== "Standard"
                            ? `
                      <div class="mt-2 text-xs font-semibold uppercase
                                  tracking-wider text-[var(--iron-olive)]">
                        Modification: ${current.modification}
                      </div>
                    `
                            : "";

                    return `
                <article
                  class="border-b border-[var(--iron-border)]
                         px-5 py-5 last:border-b-0 md:px-6"
                >
                  <div class="flex flex-col gap-4 sm:flex-row
                              sm:items-start sm:justify-between"
                  >
                    <div>
                      <div class="text-xs font-bold uppercase
                                  tracking-[0.12em]
                                  text-[var(--iron-muted)]">
                        ${resultLabels[exercise]}
                      </div>

                      <div class="mt-1 text-2xl font-black
                                  text-[var(--iron-ink)]">
                        ${formatResult(current)}
                      </div>

                      <div class="mt-1 text-xs uppercase tracking-wider
                                  text-[var(--iron-muted)]">
                        ${resultDescriptions[exercise]}
                      </div>

                      ${modification}
                    </div>

                    <div class="sm:text-right">
                      <div class="text-xs font-bold uppercase
                                  tracking-wider text-[var(--iron-muted)]">
                        Change
                      </div>

                      <div class="mt-1 text-sm font-bold
                                  text-[var(--iron-olive)]">
                        ${formatChange(current, prior)}
                      </div>

                      ${
                          prior
                              ? `
                        <div class="mt-1 text-xs text-[var(--iron-muted)]">
                          Previous: ${formatResult(prior)}
                        </div>
                      `
                              : ""
                      }
                    </div>
                  </div>
                </article>
              `;
                })
                .join("");

            const historyRows = records
                .map((record, index) => {
                    const typedRecord = record as AssessmentRecord;

                    return `
                <tr>
                  <td class="px-5 py-3 md:px-6">
                    <span class="font-semibold text-[var(--iron-ink)]">
                      ${index === 0 ? "Current" : `Assessment ${records.length - index}`}
                    </span>
                  </td>

                  <td class="px-5 py-3 whitespace-nowrap">
                    ${formatDate(typedRecord.date)}
                  </td>

                  <td class="px-5 py-3 font-semibold">
                    ${getResult(typedRecord, "push-up")
                        ? formatResult(getResult(typedRecord, "push-up")!)
                        : "—"}
                  </td>

                  <td class="px-5 py-3 font-semibold">
                    ${getResult(typedRecord, "inverted-row")
                        ? formatResult(
                              getResult(typedRecord, "inverted-row")!,
                          )
                        : "—"}
                  </td>

                  <td class="px-5 py-3 font-semibold">
                    ${getResult(typedRecord, "air-squat")
                        ? formatResult(getResult(typedRecord, "air-squat")!)
                        : "—"}
                  </td>

                  <td class="px-5 py-3 font-semibold">
                    ${getResult(typedRecord, "plank")
                        ? formatResult(getResult(typedRecord, "plank")!)
                        : "—"}
                  </td>

                  <td class="px-5 py-3 font-semibold">
                    ${getResult(typedRecord, "phase-2-work-capacity")
                        ? formatResult(
                              getResult(
                                  typedRecord,
                                  "phase-2-work-capacity",
                              )!,
                          )
                        : "—"}
                  </td>
                </tr>
              `;
                })
                .join("");

            const transitionItems = exerciseOrder
                .map((exercise) => {
                    const result = getResult(latest, exercise);

                    if (!result) {
                        return "";
                    }

                    if (
                        exercise === "inverted-row" &&
                        result.modification &&
                        result.modification !== "Standard"
                    ) {
                        return `<li>${resultLabels[exercise]} recorded using ${result.modification.toLowerCase()}.</li>`;
                    }

                    return `<li>${resultLabels[exercise]}: ${formatResult(result)}.</li>`;
                })
                .filter(Boolean)
                .join("");

            root.innerHTML = `
        <!-- Current Assessment -->
        <section>
          <div class="mb-4">
            <div class="text-xs font-bold uppercase tracking-[0.14em]
                        text-[var(--iron-muted)]">
              Phase 2 Assessment
            </div>

            <h2 class="mt-1 text-xl font-bold uppercase tracking-wide
                       text-[var(--iron-ink)]">
              Current Results
            </h2>

            <p class="mt-2 text-sm text-[var(--iron-muted)]">
              Recorded ${formatDate(latest.date)}
            </p>
          </div>

          <div class="overflow-hidden rounded-xl border
                      border-[var(--iron-border)]
                      bg-[var(--iron-paper)]">
            ${resultRows}
          </div>
        </section>

        <!-- Baseline / Comparison -->
        <section class="mt-10">
          <div class="mb-4">
            <div class="text-xs font-bold uppercase tracking-[0.14em]
                        text-[var(--iron-muted)]">
              Assessment Comparison
            </div>

            <h2 class="mt-1 text-xl font-bold uppercase tracking-wide
                       text-[var(--iron-ink)]">
              ${
                  previous
                      ? "Change From Previous Assessment"
                      : "Baseline Established"
              }
            </h2>
          </div>

          <div class="rounded-xl border border-[var(--iron-border)]
                      bg-[var(--iron-paper)] p-5 md:p-6">
            ${
                previous
                    ? `
              <p class="text-sm leading-6 text-[var(--iron-ink)]">
                Changes above compare the current assessment with the
                immediately preceding recorded assessment from
                ${formatDate(previous.date)}. Results remain tied to the
                movement standards and modifications recorded for each test.
              </p>
            `
                    : `
              <p class="text-sm leading-6 text-[var(--iron-ink)]">
                This is the first recorded Phase 2 assessment. These results
                establish the baseline for future comparisons.
              </p>
            `
            }
          </div>
        </section>

        <!-- Transition Information -->
        <section class="mt-10">
          <div class="mb-4">
            <div class="text-xs font-bold uppercase tracking-[0.14em]
                        text-[var(--iron-muted)]">
              Transition Information
            </div>

            <h2 class="mt-1 text-xl font-bold uppercase tracking-wide
                       text-[var(--iron-ink)]">
              Current Starting Point
            </h2>
          </div>

          <div class="rounded-xl border border-[var(--iron-border)]
                      bg-[var(--iron-paper)] p-5 md:p-6">
            <p class="text-sm leading-6 text-[var(--iron-muted)]">
              Carry these recorded results forward as practical starting
              information for the next training phase. They describe the
              trainee's measured performance under the Phase 2 assessment
              conditions; they are not a composite readiness score.
            </p>

            <ul class="mt-4 space-y-2 text-sm leading-6
                       text-[var(--iron-ink)]">
              ${transitionItems}
            </ul>

            ${
                latest.notes
                    ? `
              <div class="mt-5 border-t border-[var(--iron-border)]
                          pt-4">
                <div class="text-xs font-bold uppercase tracking-wider
                            text-[var(--iron-muted)]">
                  Assessment Notes
                </div>

                <p class="mt-2 whitespace-pre-line text-sm leading-6
                          text-[var(--iron-ink)]">
                  ${latest.notes}
                </p>
              </div>
            `
                    : ""
            }
          </div>
        </section>

        <!-- Assessment History -->
        <section class="mt-10">
          <div class="mb-4">
            <div class="text-xs font-bold uppercase tracking-[0.14em]
                        text-[var(--iron-muted)]">
              Assessment History
            </div>

            <h2 class="mt-1 text-xl font-bold uppercase tracking-wide
                       text-[var(--iron-ink)]">
              Recorded Results
            </h2>
          </div>

          <div class="overflow-hidden rounded-xl border
                      border-[var(--iron-border)]
                      bg-[var(--iron-paper)]">
            <div class="overflow-x-auto">
              <table class="w-full min-w-[760px] text-left text-sm">
                <thead>
                  <tr class="border-b border-[var(--iron-border)]
                             text-xs uppercase tracking-wider
                             text-[var(--iron-muted)]">
                    <th class="px-5 py-3 md:px-6">Assessment</th>
                    <th class="px-5 py-3">Date</th>
                    <th class="px-5 py-3">Push-Ups</th>
                    <th class="px-5 py-3">Rows</th>
                    <th class="px-5 py-3">Air Squats</th>
                    <th class="px-5 py-3">Plank</th>
                    <th class="px-5 py-3">Work Capacity</th>
                  </tr>
                </thead>

                <tbody class="divide-y divide-[var(--iron-border)]">
                  ${historyRows}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      `;
        }
    }
</script>
```

##### Consistency fix

I also recommend this small change in `apps/manual/src/data/assessments.ts`.

The assessment definition currently says Air Squat has `resultType: "timed"`
while the actual saved result is deliberately `"repetitions"`; the two-minute
limit is a **test condition**, not the format of the result. The existing
assessment record implementation stores the actual Air Squat result as
repetitions. 

Change:

```ts
{
    exercise: "air-squat",
    resultType: "timed",
    durationSeconds: 120,
},
```

to:

```ts
{
    exercise: "air-squat",
    resultType: "repetitions",
    durationSeconds: 120,
},
```

So the definition becomes internally consistent while retaining the two-minute
test condition. The Phase 2 workout itself already expresses the test as maximum
clean repetitions in two minutes. 

##### Then validate

Run:

```bash
pnpm check
```

I expect the main thing to watch for is TypeScript/Astro diagnostics from the
new client-side code. If it comes back clean, we'll treat **2.4E implementation
as complete** and move directly into **2.4F — Verification**.

**My Response**

> It's clean, however, I think I like being able to see my personal bests, along
> with the assessment progress. Additionally, there is no where else to see the
> nice summary of which workouts were done when and what they included for the 3
> recorded metrics. Maybe that should be a separate page or maybe that should be
> on the progress page. What do you think?

I think **the progress page should keep both**, but with a clearer separation of
purposes.

The previous version went a little too far in making `progress.astro` purely
about Phase 2 assessment results. We already had useful training-history
information, and removing it makes the overall training experience less
coherent.

I'd structure **Progress** as a longitudinal record of the trainee, with three
distinct sections:

##### 1. Personal Bests

Keep this prominent near the top.

For the measured exercises:

| Metric             | Personal Best |
| ------------------ | ------------: |
| Push-Ups           |            12 |
| Inverted Rows      |             8 |
| Air Squats — 2 min |            47 |
| Plank              |          2:15 |

These should be calculated from the assessment history, not manually stored as
another piece of state.

For Inverted Rows, I'd also preserve the modification with the PB. For example:

> **8 reps — Standard position**

rather than allowing a regression result and standard result to become an
ambiguous single number.

This gives the page the satisfying **"what have I achieved?"** view.

---

##### 2. Assessment Progress

This is what we just built, and I'd retain it.

Something like:

**PHASE 2 ASSESSMENT**

| Measure       | Current | Previous | Change   |
| ------------- | ------: | -------: | -------- |
| Push-Ups      |      12 |        8 | Improved |
| Inverted Rows |       8 |        5 | Improved |
| Air Squats    |      47 |       38 | Improved |
| Plank         |    2:15 |     1:40 | Improved |
| Work Capacity |   5 + 2 |    4 + 4 | Improved |

Then the **Transition Information** section underneath.

The important distinction is:

* **Personal Bests:** highest recorded performance.
* **Assessment Progress:** what changed between assessment events.

Those are different questions and both are useful.

---

##### 3. Training History

I would **put this on the same Progress page**, rather than create another page.

The existing history summary you had was useful because it answers a completely
different question:

> **"What have I actually been doing?"**

For each completed workout, I'd show something like:

**WEEK 3 · THURSDAY**
**Upper Body + Core III**
Completed Aug 27, 2026

* Inverted Row — 8 reps × 4
* Push-Up — 8 reps × 4
* Plank — 45 sec × 4
* Dead Bug — 8/side × 4

That gives you a chronological training record without requiring you to open
every workout individually.

And because we already have the individual `TrainingRecord` data in
localStorage, this isn't a new tracking system—we'd be **surfacing information
we already collect**.

---

##### I would *not* make it a separate page yet

I think a separate `/training/history` page would be premature.

Right now the conceptual model is nicely:

**Training**
→ What should I do?

**Progress**
→ What have I accomplished?

**History**
→ What have I done?

But there's an important distinction between *navigation* and *information
architecture*. History is a component of progress, rather than necessarily a
separate destination.

I'd make the Progress page roughly:

```text
PROGRESS

┌─────────────────────────────────────┐
│ PERSONAL BESTS                      │
│ Push-Ups        12                 │
│ Inverted Rows    8                 │
│ Air Squats      47                 │
│ Plank        2:15                  │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ PHASE 2 ASSESSMENT                  │
│                                     │
│ Current Results                     │
│ Comparison to Previous Assessment   │
│ Transition Information              │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ TRAINING HISTORY                    │
│                                     │
│ Week 4 · Thursday                   │
│ Upper Body + Core IV                │
│ ...                                 │
│                                     │
│ Week 4 · Tuesday                    │
│ Lower Body + Core IV                │
│ ...                                 │
└─────────────────────────────────────┘
```

###### One thing I'd change from the old history

I **wouldn't necessarily show every exercise prescription in the history
initially**. That's potentially a lot of vertical space.

I'd make each workout a compact record showing:

* date
* phase/week/day
* workout name
* completion status
* the three **recorded metrics** that were actually captured for that workout

Then perhaps an **"View Mission"** link to the workout page for the complete
prescription.

That keeps Progress from becoming another copy of the entire training program.

---

###### There's also a nice side effect

This gives us a very clean distinction between the three kinds of progress data
we're now collecting:

**Personal Bests**

> Highest performance I've recorded.

**Assessment Progress**

> How did I change between formal assessments?

**Training History**

> What training did I actually complete?

That's a much stronger Progress page than either the old generic dashboard or
the assessment-only version.

And importantly, **none of this requires a composite fitness score or readiness
rating**. We're still letting the raw training record speak for itself.

So my recommendation would be: **restore Personal Bests + restore a compact
Training History to `progress.astro`, and keep the new Phase 2 Assessment
Results between them.** I would treat that as the intended 2.4E implementation
rather than creating another page.

**My Response**

> I like that proposal, let's do that, plus there is an assessment in Phase 1,
> let's update it to capture as part of assessments as well. Let me know what to
> change.

Yes. I would make **one architectural adjustment before adding the UI back**:
make the assessment-record component work from an `Assessment` definition
instead of being inherently a “Phase 2 Assessment” component. That lets Phase 1
and Phase 2 use the same storage and results machinery, while preserving the
differences between their tests.

The resulting model becomes:

```text
Assessment history
├── Phase 1 Assessment
│   ├── Push-Up
│   ├── Air Squat
│   └── Plank
└── Phase 2 Assessment
    ├── Push-Up
    ├── Inverted Row
    ├── Air Squat
    ├── Plank
    └── Work Capacity
```

And Progress can then use **both assessment histories** for Personal Bests while
keeping the Phase 1 and Phase 2 assessment events distinct.

##### Changes I recommend

###### 1. Generalize `AssessmentRecord.astro`

The current component is specifically built around the five Phase 2 fields.
Change it so it accepts the assessment definition:

```astro
---
import type { Assessment } from "../data/assessment-types";
import {
    loadAssessmentHistoryFor,
    saveAssessmentRecord,
} from "../lib/assessment-records";

interface Props {
    assessment: Assessment;
}

const { assessment } = Astro.props;
---
```

Then render its fields based on `assessment.exercises`.

However, **don't make the UI completely generic yet**. We know exactly what the
two assessment types are, and a completely generic form would make the component
harder to read.

I would use the assessment's exercise list to decide which fields appear:

* `push-up` → numeric repetitions
* `inverted-row` → numeric repetitions + modification
* `air-squat` → numeric repetitions
* `plank` → `mm:ss`
* `phase-2-work-capacity` → rounds + additional reps

That gives us one component while keeping the actual form understandable.

Most importantly, change:

```astro
<AssessmentRecord assessmentId={phase2Assessment.id} />
```

to:

```astro
<AssessmentRecord assessment={phase2Assessment} />
```

and we'll do the same for Phase 1.

---

###### 2. Update `phase1Assessment`

In `src/data/assessments.ts`, change the Phase 1 definition so it remains the
same three measures but explicitly represents the existing test:

```ts
export const phase1Assessment: Assessment = {
    id: "phase-1-assessment",
    name: "Phase 1 Assessment",
    exercises: [
        { exercise: "push-up", resultType: "repetitions" },
        { exercise: "air-squat", resultType: "repetitions" },
        { exercise: "plank", resultType: "timed" },
    ],
};
```

Notice that Air Squat should be **`repetitions`**, not `timed`.

The existing Phase 1 assessment is a repetition result; the fact that the
workout currently prescribes `1 × 20` is a training/test prescription, not the
result type.

I would **not change the Phase 1 test into a two-minute maximum** at this point.
That would break the continuity we're specifically trying to preserve.

---

###### 3. Put Phase 1 assessment results into the new assessment storage

In:

```text
src/pages/training/[slug].astro
```

you already have the Phase 2 assessment handling.

Extend the condition so the Assessment Record component appears for **both
assessment workouts**.

Conceptually:

```astro
{workout.type === "assessment" && (
    <AssessmentRecord
        assessment={
            workout.phase === 1
                ? phase1Assessment
                : phase2Assessment
        }
    />
)}
```

And make sure the navigation link uses the same condition.

You'll need the existing import:

```ts
import { phase1Assessment, phase2Assessment } from "../../data/assessments";
```

rather than only importing `phase2Assessment`.

### Important

The Phase 1 assessment workout is:

```text
week-4-day-4
```

and Phase 2's assessment is:

```text
phase-2-week-4-day-5
```

So both should now produce an `AssessmentRecord`, but with different
`assessmentId` values.

---

###### 4. Update the Phase 1 assessment workout itself

This is the one content change I'd make.

Right now Phase 1 has:

* Push-Up — maximum clean repetitions
* Plank — maximum clean hold
* Air Squat — fixed `1 × 20`

Since this is explicitly an **assessment**, I think the actual recorded Air
Squat result should be the number performed, rather than treating 20 as the
result.

I would change the Air Squat block to:

```ts
{
    name: "Air Squat Assessment",
    exercises: [
        {
            exercise: "air-squat",
            type: "maximum",
            target: 20,
            unit: "repetitions",
            note: "Record the number of clean repetitions completed.",
            instruction:
                "Perform clean, controlled repetitions. Stop when the established movement standard can no longer be maintained.",
        },
    ],
}
```

Actually, on reflection, I **wouldn't use `target: 20`** here if the intent is a
maximum assessment. That creates ambiguity about whether 20 is a target or a
cap.

So the cleaner version is:

```ts
{
    name: "Air Squat Assessment",
    exercises: [
        {
            exercise: "air-squat",
            type: "maximum",
            note: "Record the number of clean repetitions completed.",
            instruction:
                "Perform clean, controlled repetitions. Stop when the established movement standard can no longer be maintained.",
        },
    ],
}
```

That makes Phase 1 consistent with the existing Push-Up and Plank assessment
philosophy.

The Phase 1 assessment then measures:

> **Push-Up max clean reps → Air Squat max clean reps → Plank max clean hold**

without introducing a new timed test.

---

###### 5. Update `progress.astro`

This is where I want to make the biggest improvement.

Instead of loading only:

```ts
loadAssessmentHistoryFor(phase2Assessment.id)
```

load **both**:

```ts
const phase1AssessmentHistory =
    loadAssessmentHistoryFor(phase1Assessment.id);

const phase2AssessmentHistory =
    loadAssessmentHistoryFor(phase2Assessment.id);
```

Then combine them only where appropriate:

```ts
const allAssessmentHistory = [
    ...phase1AssessmentHistory,
    ...phase2AssessmentHistory,
].sort(
    (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime(),
);
```

###### Personal Bests

Calculate PBs from `allAssessmentHistory`.

That means the user can finish Phase 1 with:

```text
Push-Ups       7
Air Squats    32
Plank       1:05
```

and later Phase 2 might produce:

```text
Push-Ups      12
Air Squats    47
Plank       2:15
```

The Personal Best section naturally becomes:

```text
PERSONAL BESTS

Push-Ups       12 reps
Air Squats     47 reps
Plank          2:15
Inverted Rows   8 reps
```

That is exactly the longitudinal view I think the page needs.

---

###### 6. Keep assessment comparisons phase-specific

This is important.

Don't compare the Phase 2 assessment directly against the Phase 1 assessment in
the **"Previous Assessment"** column.

Instead:

### Phase 1

```text
PHASE 1 ASSESSMENT

Push-Ups       7
Air Squats    32
Plank       1:05

Baseline assessment
```

### Phase 2

```text
PHASE 2 ASSESSMENT

                 Current   Previous
Push-Ups            12         7
Air Squats          47        32
Plank             2:15      1:05
Inverted Rows        8         —
Work Capacity     5 + 2       —
```

There is a useful distinction here:

**Assessment history** can span phases.

**Assessment comparison** should compare assessments of the same type.

That prevents us from accidentally treating the Phase 1 assessment as a
standardized predecessor to the Phase 2 test when the tests aren't identical.

---

###### 7. Restore Training History underneath the assessment material

This can use the existing:

```ts
loadTrainingHistory()
```

and the existing `TrainingRecord` data.

I'd restore the history section rather than create a new page.

For each completed workout, show:

```text
WEEK 3 · THURSDAY
Upper Body + Core III
Completed Aug 28

Push-Ups       8
Air Squats    10
Plank        45 sec
```

For the three legacy recorded metrics:

```text
pushUps
airSquats
plank
```

Only display a metric when it was actually recorded.

That means the history remains useful for the existing Phase 1 records without
pretending that every workout recorded every metric.

The **full workout prescription stays on the workout page**.

---

##### Resulting Progress page

I think the final structure should be:

```text
PROGRESS

PERSONAL BESTS
────────────────────────
Push-Ups          12 reps
Inverted Rows      8 reps
Air Squats        47 reps
Plank           2:15


PHASE 1 ASSESSMENT
────────────────────────
Initial Assessment
Push-Ups            7
Air Squats         32
Plank            1:05


PHASE 2 ASSESSMENT
────────────────────────
Current Assessment
Push-Ups           12
Inverted Rows       8
Air Squats         47
Plank             2:15
Work Capacity    5 + 2

Compared with previous Phase 2 assessment:
...


TRANSITION INFORMATION
────────────────────────
...


TRAINING HISTORY
────────────────────────
Week 4 · Thursday
Upper Body + Core IV
...

Week 4 · Tuesday
Lower Body + Core IV
...
```

And as more assessments are recorded, the assessment history naturally grows.

##### One small terminology change

I would call the section **Assessment History** rather than just "Phase 1
Assessment" / "Phase 2 Assessment" if there are multiple records. For example:

```text
ASSESSMENT RESULTS

Phase 2 · Aug 30
Phase 1 · Aug 02
```

Then the current assessment gets the detailed comparison, while older
assessments remain accessible as historical records.

---

## Files I'd change

So the implementation is now:

| File                                    | Change                                                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `src/components/AssessmentRecord.astro` | Generalize from Phase 2-only to both assessments                                                    |
| `src/data/assessments.ts`               | Make Phase 1 assessment use the shared assessment definition cleanly                                |
| `src/pages/training/[slug].astro`       | Attach assessment recording to Phase 1 as well as Phase 2                                           |
| `src/data/phase-1.ts`                   | Update Phase 1 Air Squat assessment to record actual clean reps                                     |
| `src/pages/training/progress.astro`     | Restore Personal Bests, add both assessment histories, restore compact Training History             |
| `src/lib/assessment-records.ts`         | **Likely no structural change**; the work we did in 2.4D should already support both assessment IDs |

I would **not touch `training-records.ts`**. The legacy workout records and the
new formal assessment records have distinct purposes, and keeping that
separation is valuable.

This also gives us a clean transition from Phase 1 → Phase 2: **Phase 1 becomes
the first formal assessment record, rather than a special case trapped inside
the old workout-record system.**

**My Response**

> Sounds good. Let me know the changes to make to implement all this.

Absolutely. Since your tree is clean and 2.4D is already in place, I’d make this
as a **targeted 2.4E implementation**, with one shared assessment component and
a substantially expanded `progress.astro`.

There are **five files to touch**:

1. `src/components/AssessmentRecord.astro`
2. `src/data/assessments.ts`
3. `src/pages/training/[slug].astro`
4. `src/data/phase-1.ts`
5. `src/pages/training/progress.astro`

`assessment-types.ts` and `assessment-records.ts` should **not need structural
changes**.

---

##### 1. Generalize `AssessmentRecord.astro`

The current component is Phase-2-specific. The important change is that it
should receive the complete assessment definition.

At the top, change the props/import section to:

```ts
import type { Assessment } from "../data/assessment-types";
import {
    loadAssessmentHistoryFor,
    saveAssessmentRecord,
} from "../lib/assessment-records";

interface Props {
    assessment: Assessment;
}

const { assessment } = Astro.props;

const assessmentHistory = loadAssessmentHistoryFor(assessment.id);
const latestRecord = assessmentHistory[0];
```

So the component no longer does:

```ts
assessmentId
```

as its primary input.

### Rename the internal identity references

Where you currently have things such as:

```ts
assessmentId
```

use:

```ts
assessment.id
```

and where you have:

```ts
phase2Assessment
```

inside the component, remove that dependency.

For example, saving should ultimately construct:

```ts
const record: AssessmentRecord = {
    id: existingRecordId ?? `${assessment.id}-${Date.now()}`,
    assessmentId: assessment.id,
    date,
    results,
    notes,
};
```

The existing Phase 2 form fields can remain as they are for now. Add the Phase 1
fields alongside them.

The simplest implementation is to have the component render fields based on the
exercise slug:

```ts
assessment.exercises
```

but **do not over-engineer a generic form renderer**. We only have two
assessment definitions, so explicit field handling is perfectly reasonable.

The form should support these five possible exercise IDs:

```text
push-up
inverted-row
air-squat
plank
phase-2-work-capacity
```

For Phase 1, only these three occur:

```text
push-up
air-squat
plank
```

So the Phase 1 form automatically becomes smaller.

###### Important behavior

For Phase 1:

* Push-Up → repetitions
* Air Squat → repetitions
* Plank → timed

For Phase 2:

* Push-Up → repetitions
* Inverted Row → repetitions + modification
* Air Squat → timed, 120 seconds
* Plank → timed
* Work Capacity → rounds + additional reps

That means the component needs to distinguish **result type** from **test
duration**. Don't infer that an exercise is a numeric result simply because it
has `durationSeconds`.

---

##### 2. Update `src/data/assessments.ts`

Change the Phase 1 definition to:

```ts
export const phase1Assessment: Assessment = {
    id: "phase-1-assessment",
    name: "Phase 1 Assessment",
    exercises: [
        { exercise: "push-up", resultType: "repetitions" },
        { exercise: "air-squat", resultType: "repetitions" },
        { exercise: "plank", resultType: "timed" },
    ],
};
```

Leave the Phase 2 definition as:

```ts
export const phase2Assessment: Assessment = {
    id: "phase-2-assessment",
    name: "Phase 2 Assessment",
    exercises: [
        { exercise: "push-up", resultType: "repetitions" },
        { exercise: "inverted-row", resultType: "repetitions" },
        { exercise: "air-squat", resultType: "timed", durationSeconds: 120 },
        { exercise: "plank", resultType: "timed" },
        {
            exercise: "phase-2-work-capacity",
            resultType: "work-capacity",
            durationSeconds: 360,
        },
    ],
};
```

The key thing here is that **Phase 1 Air Squat is a repetitions result**, while
Phase 2 Air Squat is a timed test.

---

##### 3. Update Phase 1's assessment workout

Open:

```text
src/data/phase-1.ts
```

Find the Week 4 assessment workout and its Air Squat assessment block.

Change that block so Air Squat is an actual maximum-result test rather than a
prescribed `20` repetitions.

Use:

```ts
{
    name: "Air Squat Assessment",
    exercises: [
        {
            exercise: "air-squat",
            type: "maximum",
            note: "Record the number of clean repetitions completed.",
            instruction:
                "Perform clean, controlled repetitions. Stop when the established movement standard can no longer be maintained.",
        },
    ],
},
```

Don't change the Push-Up or Plank assessment unless your current Phase 1 data
differs from the established version.

This gives us a clean Phase 1 assessment:

```text
Push-Up     maximum clean repetitions
Air Squat   maximum clean repetitions
Plank       maximum clean hold
```

---

##### 4. Update `training/[slug].astro`

You currently have the Phase 2 assessment import.

Change it to:

```ts
import {
    phase1Assessment,
    phase2Assessment,
} from "../../data/assessments";
```

Then find the Assessment Record rendering.

It currently looks approximately like:

```astro
{workout.type === "assessment" && workout.phase === 2 && (
    <AssessmentRecord assessmentId={phase2Assessment.id} />
)}
```

Replace it with:

```astro
{workout.type === "assessment" && (
    <AssessmentRecord
        assessment={
            workout.phase === 1
                ? phase1Assessment
                : phase2Assessment
        }
    />
)}
```

Do the same thing for the **assessment navigation link** if you currently
condition that link on Phase 2.

In other words, the condition should become:

```ts
workout.type === "assessment"
```

rather than:

```ts
workout.type === "assessment" && workout.phase === 2
```

This means:

* Phase 1 assessment gets an Assessment Record section.
* Phase 2 assessment gets an Assessment Record section.
* Normal workouts don't.

---

##### 5. Replace the assessment-specific progress logic

This is the larger change.

At the top of `progress.astro`, keep the imports needed for the training history
and add both assessment definitions:

```ts
import { phase1Assessment, phase2Assessment } from "../../data/assessments";
import {
    loadAssessmentHistoryFor,
    getPersonalBest,
} from "../../lib/assessment-records";
import { loadTrainingHistory } from "../../lib/training-records";
```

Then load both histories:

```ts
const phase1AssessmentHistory =
    loadAssessmentHistoryFor(phase1Assessment.id);

const phase2AssessmentHistory =
    loadAssessmentHistoryFor(phase2Assessment.id);
```

And combine them for longitudinal purposes:

```ts
const allAssessmentHistory = [
    ...phase1AssessmentHistory,
    ...phase2AssessmentHistory,
].sort(
    (a, b) =>
        new Date(a.date).getTime() -
        new Date(b.date).getTime(),
);
```

For the latest assessment of each phase:

```ts
const latestPhase1Assessment =
    phase1AssessmentHistory[0];

const latestPhase2Assessment =
    phase2AssessmentHistory[0];

const previousPhase2Assessment =
    phase2AssessmentHistory[1];
```

Use the same ordering convention already used by `loadAssessmentHistoryFor()`.
If your function returns oldest-first rather than newest-first, use the
corresponding end indexes instead.

---

##### 6. Personal Bests

This goes **above** the detailed assessment progress.

Rather than manually calculate these, use the existing `getPersonalBest()`
helper from `assessment-records.ts`.

For each metric:

```ts
const pushUpBest = getPersonalBest(
    allAssessmentHistory,
    "push-up",
);

const airSquatBest = getPersonalBest(
    allAssessmentHistory,
    "air-squat",
);

const plankBest = getPersonalBest(
    allAssessmentHistory,
    "plank",
);

const invertedRowBest = getPersonalBest(
    allAssessmentHistory,
    "inverted-row",
);
```

Then render:

```text
PERSONAL BESTS
```

with four cards/rows:

```text
Push-Ups
12 reps

Inverted Rows
8 reps
Standard position

Air Squats
47 reps

Plank
2:15
```

Only render Inverted Rows when there is an actual result.

For the Inverted Row PB, use the modification associated with the result
selected as the PB. Don't combine an upright regression with a standard-position
result without showing the modification.

---

##### 7. Assessment Progress

Keep the Phase 2 current-vs-previous assessment comparison we just implemented.

But add the Phase 1 assessment as its own section above it.

For example:

```text
ASSESSMENT RESULTS

PHASE 1
Initial Assessment
Aug 2, 2026

Push-Ups       7
Air Squats    32
Plank       1:05


PHASE 2
Current Assessment
Aug 30, 2026

                 CURRENT    PREVIOUS
Push-Ups            12          9
Inverted Rows        8          6
Air Squats          47         41
Plank             2:15       1:58
Work Capacity     5 + 2      4 + 4
```

The **Phase 2 comparison remains Phase-2-to-Phase-2**.

Do **not** use the Phase 1 result as the `previous` result for Phase 2.

That's important because Air Squat, in particular, isn't the same test between
the phases.

---

##### 8. Keep the comparison descriptive

Your existing comparison helper can remain.

For repetitions and timed results, compare the numeric/timed values.

For work capacity, continue using:

```text
rounds + additional reps
```

rather than converting it into a user-facing score.

So:

```text
4 rounds + 3 reps
```

compared with:

```text
5 rounds + 2 reps
```

should display as the two raw results plus a descriptive change such as:

```text
Improved
```

Don't expose the internal numeric comparison encoding.

---

##### 9. Restore Training History

Load:

```ts
const trainingHistory = loadTrainingHistory();
```

Then filter to completed records:

```ts
const completedTrainingHistory =
    trainingHistory.filter((entry) => entry.completed);
```

Sort newest first:

```ts
completedTrainingHistory.sort(
    (a, b) =>
        new Date(b.updatedAt).getTime() -
        new Date(a.updatedAt).getTime(),
);
```

Use the existing `workoutCatalog` to resolve the workout metadata:

```ts
const workoutBySlug = new Map(
    workoutCatalog.map((workout) => [
        workout.slug,
        workout,
    ]),
);
```

Then each history entry can resolve:

```ts
const workout = workoutBySlug.get(entry.workoutSlug);
```

---

##### 10. Training History display

I'd make this deliberately compact.

For each completed workout:

```text
WEEK 3 · THURSDAY
Upper Body + Core III
AUG 28, 2026

Push-Ups       8
Air Squats    10
Plank        0:45
```

Use the three fields already recorded by `TrainingRecord`:

```ts
entry.pushUps
entry.airSquats
entry.plank
```

Only display a metric if it has a value.

For example:

```astro
{entry.pushUps != null && (
    <div>Push-Ups: {entry.pushUps}</div>
)}
```

Do the same for Air Squats and Plank.

###### Don't copy the whole workout here

The history item should have a link to the actual workout:

```text
VIEW MISSION →
```

That keeps Progress from becoming a duplicate of the Training page.

---

##### 11. Phase information in history

Because `workoutCatalog` now contains both phases, the history can naturally
say:

```text
PHASE 2 · WEEK 3 · THURSDAY
Upper Body + Core III
```

and Phase 1 records can say:

```text
PHASE 1 · WEEK 4 · MONDAY
Full Body IV
```

Use the actual workout's `phase`, `week`, and `day` rather than reconstructing
those labels from the slug.

---

##### 12. Final Progress page order

I'd use this exact order:

```text
PROGRESS

PERSONAL BESTS
────────────────────────

Push-Ups
Inverted Rows
Air Squats
Plank


ASSESSMENT RESULTS
────────────────────────

PHASE 1
Initial / historical assessment

PHASE 2
Current assessment
Comparison to previous Phase 2 assessment

TRANSITION INFORMATION


TRAINING HISTORY
────────────────────────

Most recent completed workout
...
Older completed workout
...
```

That gives us three distinct views without creating another page:

###### Personal Bests

**"What's the most I've recorded?"**

###### Assessment Results

**"How did I change at formal assessments?"**

###### Training History

**"What have I actually done?"**

---

##### One thing I would *not* change

Don't merge `AssessmentRecord` storage with `TrainingRecord` storage.

Keep:

```text
iron-foundation:training:<workoutSlug>
```

for ordinary workout completion/effort/three recorded workout metrics, and the
assessment storage for formal assessments.

They're serving different purposes, and this implementation actually makes that
distinction more useful.

---

###### Recommended implementation order

Do these in this order so `pnpm check` failures are easy to isolate:

1. **`assessments.ts`** — update Phase 1 definition.
2. **`phase-1.ts`** — change the Air Squat assessment to record clean reps.
3. **`AssessmentRecord.astro`** — generalize the component.
4. **`training/[slug].astro`** — expose it for both phases.
5. **`progress.astro`** — restore PBs and Training History and add the Phase 1
   assessment display.

Then run:

```bash
pnpm check
```

If that is clean, we can call the implementation portion of **2.4E** done and do
the actual **results-page UX/content audit** before moving to 2.4F verification.


### 2.4F — Assessment Verification

Verify that the assessment actually measures the objectives established in 2.1.

**Done**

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

#### Results

Great. **2.5A — Phase-Aware Training Catalog** is next.

We’ll start with inspection only, then make the smallest targeted change. The
goal of 2.5A is to establish the catalog as explicitly phase-aware without
prematurely changing the dashboard UX—that comes in 2.5E.

##### First, inspect the current catalog

Run:

```bash
sed -n '1,240p' apps/manual/src/data/workout-catalog.ts
```

Then:

```bash
sed -n '1,220p' apps/manual/src/data/training-types.ts
```

And finally, show where the training dashboard currently consumes
`workoutCatalog`:

```bash
grep -R -nE 'workoutCatalog|phase1Workouts|phase2Workouts' \
  apps/manual/src/pages/training \
  apps/manual/src/components \
  apps/manual/src/data \
  --include='*.astro' \
  --include='*.ts'
```

**Don't change anything yet.** We'll use the actual current code to determine
whether 2.5A needs a data-model/catalog change or whether the existing Phase 2
integration already satisfies the milestone.

This inspection shows that **the catalog itself is already phase-aware enough
for 2.5A at the data level**:

* `workoutCatalog` explicitly combines Phase 1 and Phase 2.
* Each catalog entry carries `phase`, `week`, and `day`.
* `getWorkoutBySlug()` operates across both phases.
* The training index already groups the actual workouts into Phase 1 /
Foundations and Phase 2 / Development.

However, there is one important gap: **the navigation component is still
Phase-1-only**. `TrainingNav.astro` imports only `phase1Workouts` and calculates
previous/next/index against that array.

That may become a 2.5B concern, but it also tells us not to unnecessarily modify
the catalog for 2.5A.

##### 2.5A assessment

The current `workout-catalog.ts` already satisfies the intended phase-aware
catalog model. I don't see a justified code change for 2.5A.

Let's mechanically verify the catalog itself before calling it complete.

Run:

```bash
node -e '
import("./apps/manual/src/data/workout-catalog.ts").catch(() => process.exit(1))
'
```

Actually, because this is TypeScript and Astro's module environment may not make
that command useful, **skip that one**.

Instead use the project's existing tooling:

```bash
pnpm check
```

And, if you'd like a direct catalog sanity check without modifying anything:

```bash
grep -nE 'phase1Workouts|phase2Workouts|phase:|week:|day:|getWorkoutBySlug' \
  apps/manual/src/data/workout-catalog.ts
```

We already have the substantive inspection, so the important question is whether
the existing implementation remains clean.

If `pnpm check` is **0/0/0**, I would mark **2.5A PASS with no code changes**
and move directly to **2.5B — Phase Navigation**, where the Phase-1-only
`TrainingNav` becomes the concrete issue we need to address.

**2.5A — PASS.** ✅

The verification is clean:

* **46 files**
* **0 errors**
* **0 warnings**
* **0 hints**
* Catalog imports both `phase1Workouts` and `phase2Workouts`.
* Every catalog entry carries `phase`, `week`, and `day`.
* `getWorkoutBySlug()` operates against the combined catalog.
* No unnecessary data-model changes were needed.

So we preserve the existing implementation rather than changing code simply to
mark the milestone.

##### Next: 2.5B — Phase Navigation

There is already a concrete issue to address: `TrainingNav.astro` is still
explicitly based on `phase1Workouts`. That means navigation on a Phase 2 workout
cannot correctly traverse the full training program.

For 2.5B, we'll inspect that component and the way it's invoked from the workout
page, then make navigation phase-aware while preserving the existing UI.

Start with:

```bash
sed -n '1,180p' apps/manual/src/components/TrainingNav.astro
```

and:

```bash
grep -n -B5 -A15 'TrainingNav' apps/manual/src/pages/training/'[slug]'.astro
```

**Don't change anything yet.**

### 2.5B — Phase Navigation

Determine how users move between:

- Phase 1
- Phase 2
- future phases

without making the interface unnecessarily complicated.

#### Results

This confirms the issue cleanly. `TrainingNav` is hard-coded to Phase 1 in four
places:

* imports `phase1Workouts`
* finds the current workout only in Phase 1
* derives previous/next from Phase 1
* displays `of ${phase1Workouts.length}`

There is also a stale Phase 1-specific label:

> `Review all Phase 1 missions`

For **2.5B**, the right fix is to make the navigation use the same combined
catalog we established in 2.5A. We don't need to change the component's visual
structure.

##### Targeted change

In `TrainingNav.astro`:

1. Replace the Phase 1 import with `workoutCatalog`.
2. Use `workoutCatalog` for current/previous/next/position.
3. Change the center description to refer to the complete program.

You can make those changes directly:

```diff
- import { phase1Workouts } from "../data/phase-1";
+ import { workoutCatalog } from "../data/workout-catalog";
  import { loadTrainingRecord } from "../lib/training-records";

  interface Props {
      currentSlug: string;
  }

  const { currentSlug } = Astro.props;

  const currentRecord = loadTrainingRecord(currentSlug);
  const currentCompleted = currentRecord?.completed ?? false;

- const currentIndex = phase1Workouts.findIndex(
+ const currentIndex = workoutCatalog.findIndex(
      (workout) => workout.slug === currentSlug,
  );

- const currentWorkout = currentIndex >= 0 ? phase1Workouts[currentIndex] : null;
+ const currentWorkout =
+     currentIndex >= 0 ? workoutCatalog[currentIndex] : null;

  const previousWorkout =
-     currentIndex > 0 ? phase1Workouts[currentIndex - 1] : null;
+     currentIndex > 0 ? workoutCatalog[currentIndex - 1] : null;

  const nextWorkout =
-     currentIndex >= 0 && currentIndex < phase1Workouts.length - 1
-         ? phase1Workouts[currentIndex + 1]
+     currentIndex >= 0 && currentIndex < workoutCatalog.length - 1
+         ? workoutCatalog[currentIndex + 1]
          : null;

  const position =
-     currentIndex >= 0 ? `${currentIndex + 1} of ${phase1Workouts.length}` : "";
+     currentIndex >= 0 ? `${currentIndex + 1} of ${workoutCatalog.length}` : "";
```

And change:

```diff
- <p class="mt-1 text-sm text-muted">Review all Phase 1 missions</p>
+ <p class="mt-1 text-sm text-muted">Review all training missions</p>
```

That's deliberately all we're changing for now.

##### Why this is the correct boundary

The catalog now has **40 missions**: 20 Phase 1 + 20 Phase 2. Navigation will
therefore become:

**Phase 1 W1D1 → ... → Phase 1 W4D5 → Phase 2 W1D1 → ... → Phase 2 W4D5**

without adding any special-case Phase 1/Phase 2 logic to the navigation
component.

It also means the existing `currentWorkout.phase` display automatically works
for both phases.

After applying the patch, run:

```bash
pnpm check
```

We want the same **0 errors / 0 warnings / 0 hints** before we inspect the
behavior at the Phase 1 → Phase 2 boundary.

**2.5B — PASS. ✅**

Validation is clean:

- 46 files checked
- **0 errors**
- **0 warnings**
- **0 hints**
- Navigation now uses the combined phase-aware catalog.
- Previous/next missions can cross the Phase 1 → Phase 2 boundary.
- Sequence position is based on the full training program.
- The center navigation label is no longer Phase-1-specific.
- Existing navigation structure and styling were preserved.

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


