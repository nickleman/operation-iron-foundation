# 2.2A — Phase 2 Data Model Review - Results

**2.2A — Data Model Review** is the right place to start before we create any
Phase 2 workout data.

The purpose here is **not to change the data model yet**. We first determine
whether the Phase 1 model can express everything Phase 2 requires.

## 2.2A — Phase 2 Data Model Review

### 1. Current Phase 1 model is the starting point

Phase 1 already gives us a structured workout model containing the core concepts
we need:

* workout identity / slug
* phase
* week
* day
* title
* training type
* duration
* mission
* warm-up
* workout blocks
* recovery
* supplemental work
* coach tips
* notes/content associated with the workout

The important question is:

> **Can this model represent the Phase 2 training design without distorting the
> training?**

We should favor **yes** wherever possible.

---

## 2. Phase 2 requirements mapped to the existing model

| Phase 2 requirement                    | Existing model sufficient?        |
| -------------------------------------- | --------------------------------- |
| Phase identification                   | **Yes**                           |
| Week/day                               | **Yes**                           |
| Training category                      | **Yes**                           |
| ~30-minute duration                    | **Yes**                           |
| Mission / purpose                      | **Yes**                           |
| Warm-up                                | **Yes**                           |
| Multiple training blocks               | **Yes**                           |
| Fixed prescriptions                    | **Yes**                           |
| Maximum prescriptions                  | **Yes**                           |
| Timed prescriptions                    | **Yes**                           |
| Optional prescriptions                 | **Yes**                           |
| Recovery                               | **Yes**                           |
| Supplemental work                      | **Yes**                           |
| Coach guidance                         | **Yes**                           |
| After Action / completion              | **Yes**                           |
| Progressive volume                     | **Yes**                           |
| Progressive duration                   | **Yes**                           |
| Progressive density                    | **Yes**                           |
| Progressive rest                       | **Yes**                           |
| Exercise difficulty progression        | **Yes**, assuming exercise exists |
| Conditioning sessions                  | **Yes**                           |
| Recovery sessions                      | **Yes**                           |
| Assessment sessions                    | **Mostly**                        |
| Exercise-specific progression metadata | **Not necessarily needed**        |

That last distinction is important.

---

## 3. Progression does not necessarily belong in the data model

We established in 2.1D that every developmental workout needs an identifiable
progression mechanism.

That does **not** mean we need a new field such as:

```text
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

---

## 4. The existing prescription model is particularly useful

The current prescription types:

* `fixed`
* `maximum`
* `timed`
* `optional`

cover a surprisingly large portion of Phase 2.

Phase 2 will need combinations such as:

* sets × repetitions
* timed intervals
* rounds
* maximum controlled repetitions
* optional work

Those can remain represented by the existing workout-block/checklist
architecture.

We should **not add new prescription types merely because Phase 2 introduces
different programming formats**.

If an existing `fixed` prescription can represent something cleanly, use it.

---

## 5. Where we may encounter a genuine limitation

There are a few areas we should watch during 2.2.

### A. Complex interval structures

For example:

> 30 sec work / 30 sec recovery × 8 rounds

If the current block model can represent this cleanly, use it.

If it cannot, we should identify the limitation when we encounter the actual
workout rather than designing a generalized interval engine now.

### B. Exercise progression

Phase 2 may eventually use:

> Incline Push-Up → Push-Up → harder Push-Up variation

The workout data can simply reference the appropriate exercise.

We don't necessarily need the workout model to understand that those exercises
form a progression.

That relationship belongs primarily to **training design and exercise
requirements**.

### C. Assessment data

This is the area most likely to require additional work.

Phase 1 already has assessment records and fields such as:

* push-ups
* air squats
* plank
* effort
* notes

But we have **not yet designed Phase 2 assessments**.

Therefore we should **not modify the assessment model during 2.2A**.

We'll determine the actual requirements in **2.4**.

---

## 6. Phase 2 should remain phase-aware

There is one thing the existing model already supports that becomes increasingly
important:

```text
phase
week
day
```

Phase 2 should use those fields rather than creating a separate Phase 2 workout
system.

That means the eventual catalog can contain both:

```text
Phase 1
Phase 2
```

while retaining a common workout representation.

This will become particularly valuable in **2.5 Dashboard Integration**, when
the application needs to distinguish phases.

---

## 7. No Phase 2-specific schema yet

This is the main conclusion of 2.2A.

Based on everything we've designed so far, I **do not see a justified
requirement for a new Phase 2 workout schema**.

The existing model can represent:

* the weekly structure
* session types
* progressive workload
* conditioning
* recovery
* supplemental work
* different prescription formats
* the existing page architecture

So changing the schema now would be premature.

---

## 8. Data-model rule for Phase 2

I'd establish this as the governing rule:

> **Phase 2 will use the existing workout data model wherever it can accurately
> represent the training design. Data-model changes will be made only when an
> actual Phase 2 training requirement cannot be represented cleanly by the
> existing model.**

That's an important safeguard.

We're designing the **training first**, and allowing the application
architecture to respond to genuine requirements rather than designing
theoretical infrastructure.

---

## 9. What 2.2A means for the next milestone

The result is:

### Existing model

**Retain.**

### Existing components

**Retain.**

### Existing prescription types

**Retain.**

### Progression metadata

**Not required.**

### New schema

**Not currently justified.**

### Assessment schema

**Defer to 2.4.**

### Actual Phase 2 data

**Next.**

So **2.2A is complete**.

The next step is **2.2B — Phase 2 Workout Catalog**.

That's where we stop discussing architecture and start laying out the actual
**20 Phase 2 workouts**: Week 1–4, Monday–Friday, with their training purpose,
category, and progression role before we build the individual workout pages. A —
Data Model Review** is the right place to start before we create any Phase 2
workout data.

