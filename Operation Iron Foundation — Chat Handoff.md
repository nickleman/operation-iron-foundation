# Operation Iron Foundation — Project Handoff

# OPERATION IRON FOUNDATION

Project continuity brief · October 2026

Phase 1 — Foundations

Volume I · Completed baseline

Phase 2 — Development

Volume II · 40 missions across two phases completed in the application

Milestone 2.7F — Phase 2 Release

Marked complete by the user; release baseline and milestone documentation reorganized.

Next: Phase 3 — Operational Readiness

Design and plan the next training volume; no original roadmap milestones remain.

## 1. Project purpose and vision

Operation Iron Foundation is a military-style physical training field manual delivered as a static website. It is intended to guide a trainee from a modest fitness baseline toward progressively greater physical capability and operational readiness.

The project is not intended to be a generic fitness application. Its identity is a structured training manual with progressive instruction, defined missions, exercise standards, assessment, training records, and measurable progression.

The project is organized into training volumes:

- Volume I — Foundations: Phase 1, establishing consistent training habits, basic movement competency, and foundational capacity.
- Volume II — Development: Phase 2, building on the foundational program with more demanding training and formal assessment.
- Volume III — Operational Readiness: Phase 3 and beyond, to be designed as the next stage of development.

The guiding principle is to build the training program deliberately, preserve prior work, and avoid adding infrastructure that does not serve a defined training requirement.

## 2. Technology stack and repository

Repository

`~/Projects/Operation-Iron-Foundation`

Application

`apps/manual` — Astro, TypeScript, Tailwind CSS

Package management

pnpm workspace with five workspace projects

Persistence

Browser localStorage for training and assessment records

The site uses Astro's static output. Dynamic behavior such as workout completion, saved assessments, history, and progress calculations runs in client-side JavaScript.

Key application locations:

| Location                      | Responsibility                                                          |
| ----------------------------- | ----------------------------------------------------------------------- |
| `src/pages/training/`         | Training dashboard, workout pages, history, progress, completion        |
| `src/pages/exercise/`         | Exercise encyclopedia and exercise detail pages                         |
| `src/components/`             | Shared manual, workout, exercise, navigation, and assessment components |
| `src/data/phase-1.ts`         | Phase 1 mission content                                                 |
| `src/data/phase-2.ts`         | Phase 2 mission content                                                 |
| `src/data/workout-catalog.ts` | Combined workout catalog                                                |
| `src/data/training-types.ts`  | Shared training data types                                              |
| `src/data/assessments.ts`     | Phase-specific assessment definitions                                   |
| `src/data/progression.ts`     | Phase-aware progression configuration                                   |
| `src/lib/training-records.ts` | Workout record storage and history                                      |
| `src/lib/progression.ts`      | Progression and completion logic                                        |
| `src/lib/graduation.ts`       | Phase completion and graduation logic                                   |
| `src/styles/global.css`       | Global styles and design tokens                                         |

Other files may exist in the repository; inspect the actual code before assuming these paths are exhaustive.

### Development and validation commands

Run from the repository root:

```
pnpm check
pnpm build
```

- `pnpm check` runs Astro's type and diagnostic checks.
- `pnpm build` builds the static website into `apps/manual/dist/`.

The project's TypeScript version was set to `6.0.3` because TypeScript 7 produced a compatibility issue with Astro's diagnostic tooling. Check the current installed version before changing it.

## 3. Design system and user experience

The visual direction is a restrained, authentic field manual.

Established design characteristics

- Olive drab, iron, khaki, cream, and muted neutral colors.
- Strong uppercase headings and military-style field labels.
- Numbered sections, mission labels, restrained borders, and clear information hierarchy.
- Practical, readable layouts rather than excessive decoration.
- Responsive behavior on mobile and desktop.
- Exercise illustrations that explain correct technique.
- Consistent shared components across training and exercise pages.

Relevant styling tokens and utilities include:

- `--iron-muted`
- `--iron-olive`
- `--iron-border`
- `--iron-ink`
- `--iron-paper`
- `iron-700`, `iron-900`, `khaki-100` through `khaki-400`
- `paper`, `muted`, and `field-red/blue/gold/green`

The site has an OIF-marked field header and shared navigation. Preserve these visual conventions when adding new phases.

## 4. Training program completed to date

### Phase 1 — Foundations

Phase 1 is a four-week program with 20 missions: five primary training days per week across four weeks.

Its purpose is to establish consistency, foundational calisthenics, trunk stability, movement quality, and recovery habits.

The user's original training constraints were:

- Approximately five strict push-ups at baseline.
- Thirty minutes available for morning training.
- A couple of optional ten-minute weekday breaks for supplemental work.
- A preference for equipment-free core training.

The Phase 1 program was designed around these constraints, with a final assessment at the end of Week 4.

### Phase 2 — Development

Phase 2 extends the program with another four weeks and 20 missions. The combined catalog contains 40 missions across Phases 1 and 2.

Phase 2 includes more demanding bodyweight work, pulling strength, conditioning, and a formal assessment intended to measure the trainee's starting capacity for the next phase.

The exercise encyclopedia includes:

- Push-Up
- Air Squat
- Walking Lunge
- Plank
- Glute Bridge
- Mountain Climber
- Bird Dog
- Dead Bug
- Side Plank
- Incline Push-Up
- Inverted Row

Inverted rows introduce an equipment dependency: the trainee needs a suitable, stable, load-bearing support. The instructional material emphasizes safety and does not recommend improvising with unstable furniture.

### Assessment definitions

Assessment data is deliberately phase-specific.

| Phase 1 — Foundations | Phase 2 — Development            |
| --------------------- | -------------------------------- |
| Push-up repetitions   | Push-up repetitions              |
| Air-squat repetitions | Inverted-row repetitions         |
| Plank time            | Air squats over 120 seconds      |
| —                     | Plank time                       |
| —                     | Six-minute work-capacity circuit |

There is no composite readiness score. Assessment results should be reported individually and interpreted within their phase.

Phase 1 and Phase 2 assessments must remain distinct. Do not allow Phase 2-only results to appear as Phase 1 assessment metrics.

A historical Phase 1 assessment record was saved before a form correction and contains additional Phase 2 fields. That record is historical and should be preserved; it is not a reason to delete or rewrite user data. The Phase 1 display should filter the record according to the Phase 1 assessment definition.

## 5. Training records and progression

### Workout records

Workout records are stored per workout in browser localStorage.

- Prefix: `iron-foundation:training:`
- Key format: `iron-foundation:training:<workoutSlug>`

The record structure includes:

```
interface TrainingRecord {
  completed: boolean;
  effort: string;
  pushUps: string;
  plank: string;
  airSquats: string;
  notes: string;
  updatedAt: string;
}
```

Use the existing type definition in the codebase as the authority if it differs from this summary.

The application supports a training dashboard, mission completion status, workout history, and progress views. Personal bests are derived from ordinary workout records where defined; formal assessment records are stored separately.

### Assessment records

Assessment records use a separate prefix:

`iron-foundation:assessment:`

Keep assessment persistence, workout persistence, and phase-specific comparison logic separate unless a clearly defined requirement calls for a change.

### Progression behavior

- The workout catalog is phase-aware.
- Navigation spans Phase 1 and Phase 2.
- Phase completion and assessment requirements are evaluated for the appropriate phase.
- Phase 1 graduation remains supported.
- Progression logic should be extended only when the next phase's requirements are understood.

Do not refactor working storage or progression architecture merely to make Phase 3 fit an assumed design. Define the Phase 3 program and its assessment requirements first.

## 6. Milestone history and completed engineering work

The original roadmap has been completed through 2.7F. There are no remaining milestones in that roadmap.

The milestone history includes:

- Phase-aware workout catalog and navigation across the full 40-mission program.
- Separate assessment definitions and phase-aware progression.
- Training dashboard, history, progress, and completion behavior.
- Cross-phase consistency review.
- Responsive web review of training and exercise pages.
- Production build and generated-route verification.
- Internal-reference verification, including resolution of a missing Inverted Row illustration.
- Phase 2 release baseline work and milestone documentation reorganization.

### Phase 2 production verification

The production build completed successfully and generated 58 pages, including:

- 20 Phase 1 workout routes.
- 20 Phase 2 workout routes.
- Training dashboard, history, progress, and completion pages.
- Exercise encyclopedia index and exercise detail pages.
- Home page and 404 page.

The verification performed at the time also found:

- 57 generated `index.html` files.
- Zero empty HTML files.
- Zero empty files in the generated output.
- One CSS file and 16 JavaScript files.
- No missing internal `href`/`src` references after the missing illustration was resolved.

The production build emitted a Node experimental warning concerning `localStorage` during static generation. It did not prevent the build from succeeding.

These checks describe the results from the last verification cycle; rerun the commands if current production status needs confirmation.

### Git and release status

The user marked Milestone 2.7F complete after committing the Phase 2 release work.

The intended release commit message was:

```
Release Phase 2 baseline and reorganize milestone documentation
```

The milestone files were reorganized into smaller files, including:

- `Milestones/Milestones-2.x.md`
- `Milestones/Milestones-2/Milestones-2.6/`
- `Milestones/Milestones-2/Milestones-2.7/`

The former `Milestones/Milestones-2/Milestones-2.7.md` was removed as part of that reorganization.

Important: The actual release tag name and final tag verification were not independently confirmed in the conversation. Before relying on a particular tag name, inspect the repository:

```
git log -1 --oneline
git tag --list
git status --short
```

Do not create a duplicate tag or amend the release commit without checking the actual Git state first.

## 7. Critical collaboration rules

These preferences matter as much as the technical details.

1. The user's code is authoritative. Inspect the current implementation before proposing modifications. Never assume a prior snippet still matches the repository.
2. Make the smallest targeted change. Preserve existing components, types, styles, and architecture.
3. Avoid unnecessary rewrites. If a full file replacement is genuinely needed, explicitly say, “Replace the entire contents of this file.”
4. Design first, implement second. For Phase 3 and beyond, establish the training objectives, progression, assessment requirements, and equipment assumptions before coding.
5. Preserve Phase 1 and Phase 2. New work must not silently change their content, assessments, stored records, or completion behavior.
6. Don't invent milestones. The original roadmap is complete. Future phases need a new plan based on the user's goals, not a continuation of the old numbering by assumption.
7. Validate after implementation. Run `pnpm check`; run `pnpm build` when changes could affect production output.
8. Use concrete shell commands and inspect their output. The user runs commands locally and shares results. Do not imply you have executed commands in the local repository.
9. Do not revisit settled issues without evidence. In particular, the user explicitly corrected repeated claims about the Inverted Row illustration filename. Treat the issue as resolved.
10. Don't add infrastructure just because it seems useful. Prioritize training content and the manual's function over expanding the software architecture.

### Preferred working rhythm

- Inspect the relevant code or authoritative specification.
- Propose one targeted step.
- Make or explain the smallest change.
- Run validation.
- Resolve any errors or warnings introduced by the change.
- Wait for the user's confirmation before considering that step complete.

The user has previously used “clean” to indicate that a validation step or milestone has passed. Since the old roadmap has ended, don't continue that workflow by inventing 2.8 or later milestones unless the user explicitly asks for a new milestone structure.

## 8. Direction for Phase 3 and beyond

The established future-volume name is:

Volume III — Operational Readiness

Phase 3 should build on the measured capacity established by Phase 2. However, its exact duration, weekly structure, missions, exercises, equipment assumptions, assessments, and advancement criteria have not been established in the handoff context.

The next conversation should begin with program design, not immediate coding.

Recommended planning questions:

- What operational-readiness qualities should Phase 3 develop?
- How should its weekly training structure differ from Phase 2?
- Which capabilities should be trained and measured?
- What equipment, if any, is acceptable?
- What constitutes successful completion and readiness to advance?
- How should the trainee's Phase 2 assessment inform the initial training prescription?

Keep the existing software structure unless the approved program requires a change. Use the current assessment, workout-record, and progression systems where appropriate, extending them only to meet specific Phase 3 requirements.

Possible future phases should be defined by the program's actual objectives rather than by assuming every phase must follow the same template.

