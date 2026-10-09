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

## 2.1 — Phase 2 Training Design

**Purpose:** Define the actual Phase 2 program before touching the application.

[See Milestones-2.1](./Milestones-2/Milestones-2.1/Milestones-2.1.md)

## 2.2 — Phase 2 Workout Data

Once 2.1 is locked, actually encode the program.

[See Milestones-2.2](./Milestones-2/Milestones-2.2/Milestones-2.2.md)

## 2.3 — Phase 2 Exercise Requirements

I would make this one particularly important because of the diagram decision we
just deferred.

[See Milestones-2.3](./Milestones-2/Milestones-2.3/Milestones-2.3.md)

## 2.4 — Phase 2 Assessments

[See Milestones-2.4](./Milestones-2/Milestones-2.4/Milestones-2.4.md)

## 2.5 — Phase 2 Dashboard Integration

This is where the application finally becomes genuinely multi-phase.

[See Milestones-2.5](./Milestones-2/Milestones-2.5.md)

## 2.6 — Phase 2 Progression

This is slightly different from the training progression in 2.1.

2.1 defines **how Phase 2 itself progresses**.

2.6 defines **how the application understands progression between phases**.

[See Milestones-2.6](./Milestones-2/Milestones-2.6/Milestones-2.6.md)

## 2.7 — Phase 2 Integration & Release

I would add one final major milestone that isn't in your initial six.

Not another infrastructure milestone—a **Phase 2 integration/release
milestone**.

[See Milestones-2.7](./Milestones-2/Milestones-2.7/Milestones-2.7.md)

## The resulting roadmap

I'd therefore make the official Phase 2 structure:

```text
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

### One important difference from 1.x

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

```text
VOLUME I — FOUNDATIONS
└── Phase 1
    └── v1.0.0  ← established baseline

VOLUME II — DEVELOPMENT
└── Phase 2
    └── v2.0.0  ← future release

VOLUME III — OPERATIONAL READINESS
└── Phase 3+
```

**I would make 2.1 our immediate next milestone.** Before writing any Phase 2
code, we should define what Phase 2 is actually supposed to accomplish.

