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
