# 2.1F — Phase 2 Content Specification - Results

**2.1F — Phase 2 Content Specification** is the final design step before we
start actually building Phase 2 workouts.

The goal here is to define the **minimum complete information each workout
needs**, so that when we reach 2.2 we can write the workouts systematically
rather than making content decisions one page at a time.

## 2.1F — Phase 2 Content Specification

### 1. Every primary workout needs a defined identity

Each workout should specify:

* **Phase**
* **Week**
* **Training day**
* **Workout title**
* **Training category**
* **Approximate duration**
* **Primary training objective**
* **Mission/purpose**

The category should communicate the dominant purpose of the session, not merely
list the muscles involved.

For Phase 2, the primary categories remain:

* Full Body / Strength-Endurance
* Lower Body + Core
* Recovery / Movement
* Upper Body + Core
* Full Body Conditioning / Work Capacity

---

### 2. Mission Brief content

Every workout should answer three questions:

#### Why are we training today?

The mission should explain the session's purpose in practical terms.

#### What capacity are we developing?

The workout should have an identifiable primary adaptation.

#### What should the trainee prioritize?

This is the execution emphasis.

That means the content should not simply be:

> "Complete three rounds of the following exercises."

It should establish the training intent before the trainee begins.

---

### 3. Warm-Up specification

Every primary session needs a warm-up appropriate to the day's work.

The content specification should identify:

* movement/activity
* duration or repetitions where appropriate
* progression from easy to training-ready
* relationship to the main session

Warm-ups should be **specific enough to execute without interpretation**, while
avoiding unnecessary complexity.

Recovery days may use a different preparation structure because the session
itself is lower intensity.

---

### 4. Main Training specification

This is the most important content requirement.

Every main-training block must define:

#### Exercise

The exercise must exist in the exercise encyclopedia or be explicitly identified
as a new Phase 2 exercise.

#### Prescription

One of the established prescription models:

* fixed
* maximum
* timed
* optional

#### Quantity

Where applicable:

* repetitions
* sets
* duration
* rounds
* work intervals

#### Rest

When rest is an intentional part of the training design, specify it.

#### Execution constraint

Where necessary, identify the quality requirement or stopping/modification rule.

---

### 5. Each workout needs a progression intent

This is important enough to make it explicit in the content specification.

Every developmental workout should identify:

> **What is progressing?**

Examples:

* more repetitions
* additional set
* longer work interval
* greater total work
* shorter rest
* increased movement difficulty
* reduced assistance
* greater movement control
* increased conditioning density

This does **not** mean the finished workout page needs to display a label saying
"Progression Variable."

It means the workout designer must know what is supposed to make this workout
more demanding than its predecessor.

That gives us a way to audit the program later.

---

### 6. Week-to-week content requirements

The workouts should demonstrate the 2.1D progression model.

#### Week 1 — Establish

Content should:

* introduce the Phase 2 workload
* establish manageable working volumes
* introduce new movements when necessary
* leave meaningful recovery margin
* emphasize execution

#### Week 2 — Build

Content should demonstrate a measurable increase in productive work.

#### Week 3 — Challenge

Content should represent the highest developmental demand of the phase.

That could mean greater:

* volume
* duration
* density
* movement difficulty
* conditioning demand

depending on the workout.

#### Week 4 — Consolidate + Assess

Content should avoid blindly increasing workload.

Instead:

* consolidate the developed capacity
* manage fatigue
* prepare for assessment
* conduct the Phase 2 assessment
* provide appropriate recovery afterward

---

### 7. Recovery content

Every primary workout needs recovery guidance.

Recovery should specify what the trainee should actually do after the main work
rather than simply displaying a generic "cool down."

The content may include:

* easy movement
* walking
* breathing
* mobility
* controlled stretching
* gradual reduction of activity

The recovery prescription should correspond to the session.

---

### 8. Supplemental content

Where a supplemental session exists, it should specify:

* objective
* exercises/activity
* prescription
* approximate 10-minute duration
* optional status
* relationship to the primary training

The important rule remains:

> **Supplemental work must support the program rather than undermine recovery.**

We should therefore avoid using supplemental sessions as a place to hide
additional mandatory volume.

---

### 9. Coach Tips

Coach Tips should reinforce the **one or two most important execution
considerations** for that workout.

They should not become another exercise instruction manual.

Good topics include:

* pacing
* breathing
* movement quality
* fatigue management
* transitions
* when to stop or modify
* how to approach a maximum effort
* how to preserve form during conditioning

---

### 10. After Action content

The existing After Action / Mission Completion system remains useful.

Phase 2 should continue collecting the trainee's completion information.

Where appropriate, the workout should also give the trainee something meaningful
to reflect on:

* perceived effort
* performance
* difficulty
* recovery
* notes
* notable improvements

We don't need to invent new tracking fields yet.

If Phase 2 eventually requires information that the current record cannot
capture, **that becomes a concrete infrastructure requirement** and can be
addressed in the appropriate later milestone.

---

### 11. Exercise content requirements

Before a new exercise is used in Phase 2, it must have a defined content
specification.

At minimum:

* exercise name
* movement purpose
* primary training role
* appropriate prescription types
* progression/regression options
* execution requirements
* common mistakes
* coaching considerations
* illustration requirement

This connects directly to **2.3 Phase 2 Exercise Requirements**.

We should therefore avoid casually introducing new exercises while writing 2.2
workouts.

If a workout requires something the encyclopedia doesn't currently support, we
identify it as an exercise requirement and handle it in 2.3.

---

### 12. Workout-to-workout consistency

Every Phase 2 workout should be auditable against the same questions:

| Question                                      | Required? |
| --------------------------------------------- | --------- |
| Is the training purpose clear?                | Yes       |
| Is the primary adaptation clear?              | Yes       |
| Is the workout approximately 30 minutes?      | Yes       |
| Is the warm-up appropriate?                   | Yes       |
| Is every exercise prescribed?                 | Yes       |
| Is rest defined where relevant?               | Yes       |
| Is the progression mechanism identifiable?    | Yes       |
| Is movement quality protected?                | Yes       |
| Is recovery included?                         | Yes       |
| Is optional work clearly optional?            | Yes       |
| Can the workout be executed without guessing? | Yes       |

That last one is especially important.

**The trainee should not have to infer how to perform the workout from the
author's intent.**

---

### 13. Content specification vs. implementation

This distinction will keep Phase 2 clean.

#### 2.1F defines:

**What information the training program must contain.**

#### 2.2 defines:

**The actual Phase 2 workouts and how that content is represented in the
existing application.**

#### 2.3 defines:

**What new or changed exercises are required to support those workouts.**

#### 2.4 defines:

**What Phase 2 performance needs to be assessed and how.**

That separation prevents us from prematurely changing the application simply
because we're designing new training.

---

## 2.1F Final Specification

I would make the following the formal Phase 2 content requirements:

1. Every primary workout has a clear training identity and purpose.
2. Every workout has a defined primary adaptation.
3. Every workout contains an appropriate warm-up.
4. Every main-training exercise has an explicit prescription.
5. Rest is specified when it is a deliberate training variable.
6. Every developmental workout has an identifiable progression mechanism.
7. Week-to-week content must demonstrate the Phase 2 progression model.
8. Week 4 manages fatigue and incorporates assessment rather than automatically
   increasing workload.
9. Every primary session contains recovery guidance.
10. Supplemental work remains explicitly optional.
11. Coach Tips reinforce the most important execution considerations.
12. After Action remains part of the training workflow.
13. New exercises must be identified as requirements before being casually
    introduced into workouts.
14. Workouts must be executable without the trainee having to infer missing
    instructions.
15. Content complexity should serve the training objective rather than the
    application.

### 2.1 is now complete

We have now defined:

* **2.1A** — what Phase 1 established
* **2.1B** — what Phase 2 is intended to develop
* **2.1C** — the weekly structure
* **2.1D** — the progression model
* **2.1E** — the session architecture
* **2.1F** — the content specification

So the next major milestone is **2.2 — Phase 2 Workout Data**.

And importantly, **we now have enough training design to start writing actual
Phase 2 workouts without simultaneously redesigning the application.**

