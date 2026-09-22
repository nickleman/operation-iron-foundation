# 2.1E — Phase 2 Session Architecture - Results

**2.1E — Phase 2 Session Architecture** is where we turn the training objectives
and progression model into a consistent structure for an individual workout.

The key question is: **What should every Phase 2 session look like, and what is
allowed to vary?**

## 2.1E — Phase 2 Session Architecture

### 1. Preserve the Phase 1 session shell

I recommend **not creating a new page architecture for Phase 2**.

The existing structure already maps well to the program:

1. **Workout Header**
2. **Mission Brief**
3. **Warm-Up**
4. **Main Training**
5. **Recovery**
6. **Supplemental Training** — optional
7. **Coach Tips**
8. **After Action / Mission Completion**

Phase 2 should make the *training inside that shell* more sophisticated rather
than making the interface more complicated.

That gives us continuity between Volume I and Volume II.

---

### 2. Phase 2 session time architecture

The primary session remains approximately **30 minutes**.

A useful planning budget is:

| Section             |      Target |
| ------------------- | ----------: |
| Warm-up             |      ~5 min |
| Main training       |  ~18–20 min |
| Recovery            |      ~5 min |
| Transitions / setup |    ~1–2 min |
| **Total**           | **~30 min** |

These are **planning targets, not prescriptions**. A particular workout can
shift the allocation when its training purpose requires it.

For example, a conditioning session may need more active work and less recovery,
while a movement/recovery session may deliberately spend more time on controlled
movement.

The important constraint is that Phase 2 does **not** quietly turn the 30-minute
program into 40–45 minute workouts.

---

## 3. Mission Brief

Every primary workout should establish three things:

### Training purpose

Why this session exists.

### Primary adaptation

What the trainee is supposed to develop.

### Execution emphasis

What matters most during today's work.

For example, a workout might emphasize:

> **Purpose:** Develop full-body strength-endurance.
> **Primary adaptation:** Repeated submaximal muscular work.
> **Execution emphasis:** Maintain controlled movement as fatigue increases.

This gives the trainee a reason for the work instead of presenting a list of
exercises.

---

## 4. Warm-Up

The warm-up remains a **preparation phase**, not additional conditioning.

It should prepare the movements and systems required by the day's training.

Phase 2 warm-ups may become more specific than Phase 1 by incorporating:

* movement-specific preparation
* progressively larger ranges of motion
* controlled rehearsal of the day's movements
* light versions of the primary movements
* gradual elevation of effort

The warm-up should **not become a hidden workout**.

Its job is to prepare the trainee to perform the main session well.

---

## 5. Main Training

This is where most of the Phase 2 progression occurs.

The existing `WorkoutBlock` architecture should remain the fundamental building
block.

A workout can contain one or more blocks, with each block having a clear
purpose.

### Recommended block roles

**Primary block**

* Main developmental work
* Receives the primary progression emphasis

**Secondary block**

* Supporting movement or muscle group
* Provides additional productive work

**Conditioning block**

* Sustained or interval-based work
* Used when conditioning/work capacity is the session's objective

**Finisher**

* Optional short concluding effort
* Should have a specific purpose
* Should not exist merely to make the workout harder

Not every workout needs every block.

---

## 6. Prescription architecture

Phase 2 should continue using the existing prescription concepts:

* **Fixed** — specified repetitions/sets
* **Maximum** — controlled maximum effort
* **Timed** — specified duration
* **Optional** — supplemental/nonessential work

But Phase 2 needs a stronger distinction between **quantity** and **effort**.

For example:

> 3 × 8 push-ups

defines quantity.

Whereas:

> 3 × 8 push-ups, stop if movement quality breaks down

defines an execution constraint.

That distinction becomes increasingly important as fatigue and workload
increase.

### Phase 2 rule

**The prescription defines the work; movement quality defines the limit.**

A trainee should not be encouraged to complete prescribed repetitions by turning
technically sound movement into degraded movement.

---

## 7. Rest and density

Rest becomes an intentional training variable in Phase 2.

Rather than simply saying "rest as needed" everywhere, workouts can deliberately
prescribe:

* rest between sets
* rest between exercises
* work/rest intervals
* circuit transitions
* controlled recovery periods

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

---

## 8. Movement quality remains an architectural constraint

Every Phase 2 session should implicitly follow:

**Prepare → Perform → Fatigue → Maintain control → Recover**

The session should not be designed around reaching failure.

That means the architecture should support:

* controlled repetitions
* appropriate exercise selection
* manageable transitions
* deliberate rest
* stopping or modifying work when technique deteriorates

This directly implements the 2.1D progression rule that **capacity, rather than
fatigue itself, is the goal**.

---

## 9. Recovery

Recovery remains part of the actual workout rather than an afterthought.

The recovery section should provide:

* gradual reduction in activity
* simple mobility or controlled movement
* breathing/recovery guidance
* transition out of the training session

Phase 2 recovery does **not** need to become more complicated simply because
training becomes harder.

In fact, protecting recovery becomes more important as workload increases.

---

## 10. Supplemental Training

The optional ~10-minute weekday supplemental session remains separate from the
primary 30-minute session.

Its architecture should remain deliberately simple.

It should:

* address a useful secondary capacity
* remain optional
* avoid compromising the next primary session
* never be required to "complete" the day's training

The supplemental session therefore **does not count toward the required five
primary training days**.

This preserves the distinction between the program's training requirement and
additional work.

---

## 11. Recovery days

Wednesday and Saturday should use the same general page shell but **do not need
to behave like normal training sessions**.

Their purpose is:

* movement
* recovery
* low-intensity activity
* mobility
* maintaining training rhythm without adding substantial fatigue

Saturday may also contain optional walking or similar low-intensity activity.

Sunday remains rest.

This means "five training days" does not mean five hard days.

---

## 12. Assessment sessions

Week 4 assessment workouts need to fit the same overall architecture while
having a different primary purpose.

Normal session:

> **Develop capacity.**

Assessment session:

> **Measure capacity.**

Therefore the assessment should not be buried inside a normal high-fatigue
workout.

The session architecture should allow:

**Warm-up → Assessment → Recovery → After Action**

with only supporting work where appropriate.

This will matter when we reach **2.4 Phase 2 Assessments**.

---

## 2.1E Architectural Rules

I would make these the formal rules coming out of 2.1E:

1. **Phase 2 retains the Phase 1 workout-page structure.**
2. Primary sessions remain approximately **30 minutes**.
3. Warm-up prepares the trainee rather than adding substantial training fatigue.
4. Main Training contains the majority of developmental work.
5. Workout blocks remain the fundamental unit of prescribed training.
6. Blocks may serve primary, secondary, conditioning, or finisher roles as
   appropriate.
7. Prescriptions define quantity, duration, or effort; movement quality
   constrains execution.
8. Rest and training density may be used deliberately as progression variables.
9. A workout should not maximize every progression variable simultaneously.
10. Recovery remains an explicit component of every primary session.
11. Supplemental sessions remain optional and separate from required training
    volume.
12. Recovery days intentionally carry lower training demand.
13. Assessment sessions use the same overall shell but prioritize measurement
    rather than accumulated fatigue.
14. **Training complexity should increase only when it serves the Phase 2
    training objective.**
15. The interface should remain familiar while the **training content**, not the
    page machinery, evolves.

### The important architectural decision

I think this gives us a clean boundary:

**2.1 = design the training.**
**2.2 = encode that training into the workout data/pages.**

So we should **not change Astro components yet** unless 2.2 reveals a genuine
requirement that the existing architecture cannot express.

That keeps Phase 2 focused on the actual training program rather than drifting
back into infrastructure work.

**2.1E is complete with this architecture.**

Next is **2.1F — Phase 2 Content Specification**, where we define exactly what
information each Phase 2 workout must contain before we start writing the 20
workouts.

