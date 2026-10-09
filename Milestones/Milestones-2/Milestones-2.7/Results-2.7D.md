# 2.7D — Print/Web Audit - Results

Let's begin by inspecting the current print styles and print-specific behavior.
Please run:


```bash
find apps/manual/src -type f \( -name '*.css' -o -name '*.astro' \) -print | sort
```

We'll use the results to identify the existing print-related files before making
any changes.

The source inventory shows a single global stylesheet,
`apps/manual/src/styles/global.css`, and no separate print stylesheet.

Let's inspect the global CSS for existing print rules and layout styles that
might affect printing.


```bash
grep -n -i -E 'print|@media|break-before|break-after|break-inside|page-break' apps/manual/src/styles/global.css
```

Paste the output. We'll then review the relevant CSS and decide whether any
targeted print fixes are needed.

The stylesheet already contains several print-specific rules, including
navigation suppression, page-break avoidance, and print color adjustments. We
should review the full section before deciding whether anything needs changing.

Please run:


```bash
sed -n '120,260p' apps/manual/src/styles/global.css
```

Paste the output so we can check how the rules apply across the manual, exercise
pages, and training pages.

The print CSS has a solid foundation, but I see two areas to verify before
changing anything:

1. Global section breaks: `section { break-inside: avoid; }` may keep large
   sections together and cause excessive blank space or awkward page breaks.

2. Duplicate exercise rules: `.exercise-illustration` and its image print
   settings appear in multiple places. They currently agree, but the duplication
   makes future maintenance harder.

The stylesheet also hides exercise navigation and `.no-print` elements,
preserves checkbox appearance, and attempts to keep instructional blocks
together.

Let's inspect the page structure and print controls before deciding whether the
section rule causes a real problem. Start with the workout page:

```bash
grep -n -E 'no-print|<section|<nav|<form|workout-checklist' apps/manual/src/pages/training/'[slug].astro'
```

Paste the output. We'll check whether the broad section rule affects the actual
workout layout and continue the print audit from there.

The workout page has seven `<section>` elements, including warm-up, main
training, assessment, recovery, mission completion, and two additional sections.

That makes the global print rule

```css
@media print {
  section {
    break-inside: avoid;
  }
}
```

potentially problematic. If a section is taller than the printable page, the
browser may struggle to paginate it cleanly. The rule is also redundant for
sections that already have more targeted break protection.

For now, I recommend removing only the global `section` rule and keeping the
specific `break-inside: avoid` rules for checklists, illustrations, and
callouts. This avoids imposing a blanket page-break restriction on every
section.

Before changing it, let's inspect the two additional sections and their
contents. Please run:

```bash
sed -n '105,235p' apps/manual/src/pages/training/'[slug].astro'
```

Then we can check whether any other print-specific adjustments are needed.

The page structure confirms that the global print rule is too broad for this
layout. In particular, Main Training and Mission Completion may be too tall to
fit on one printed page.

I recommend removing just this rule from `global.css`:

```css
@media print {
  section {
    break-inside: avoid;
  }
}
```

Keep the more specific rules for checklists, illustrations, and callouts. They
protect smaller blocks without preventing the browser from splitting larger
sections across pages.

The other sections don't need additional print rules based on the markup shown.
After removing the global rule, run:


```bash
pnpm check
```

Then print-preview a workout page to verify that the content flows across pages
cleanly and that the checkboxes remain visible. This is one part of the 2.7D
audit; we still need to review the other printable pages.

Check passed

46 files, 0 errors, 0 warnings, 0 hints.

The global print section rule is removed, and the targeted print protections
remain. We can count that change as validated, but 2.7D is still in progress.

Next, let's audit the training dashboard, history, progress, and completion
pages for print behavior. Please run:

```bash
grep -n -i -E 'no-print|@media print|print:hidden|hidden print|break-inside|break-before|break-after' \
  apps/manual/src/pages/training/{index,history,progress,complete}.astro
```

Paste the output, and we'll review those pages for controls or content that may
print incorrectly.

It looks like the command was entered, but no `grep` results came through.
Please rerun it as a single line:

```bash
grep -n -i -E 'no-print|@media print|print:hidden|hidden print|break-inside|break-before|break-after' apps/manual/src/pages/training/{index,history,progress,complete}.astro
```

If it returns no matches, that's useful too—just let me know.

No matches means those four training pages have no page-specific print rules or
print-related utility classes. That isn't necessarily a problem: they may rely
on the global print styles and browser defaults.

For the audit, we should now inspect the shared layout and components for
anything interactive or navigation-related that might appear in print.

Run:

```bash
grep -R -n -i -E 'no-print|@media print|print:hidden|hidden print|break-inside|break-before|break-after' \
  apps/manual/src/components apps/manual/src/layouts
```

Paste the output. We can then determine whether any shared elements need
print-specific handling.

No print-specific rules were found in the shared components or layouts either.
That suggests the training pages rely on the global print stylesheet and browser
defaults.

Next, let's check the exercise pages, especially their illustrations and
instructional content, since those have dedicated print styles.

Run:

```bash
grep -n -i -E 'no-print|@media print|print:hidden|hidden print|break-inside|break-before|break-after' \
  apps/manual/src/pages/exercise/'[slug].astro'
```

If there are no matches, tell me that and we'll inspect the page structure to
see whether the global rules are sufficient.


No print-specific rules appear in the exercise page either. The global
stylesheet does contain print rules for exercise illustrations and navigation,
so the absence of page-level rules isn't itself a defect.

Let's inspect the exercise page structure next, to see whether the existing
rules cover its content and whether any interactive elements need to be hidden.

```bash
sed -n '1,260p' apps/manual/src/pages/exercise/'[slug].astro'
```

Paste the output, and we'll continue the 2.7D audit.

## My Response

> I have no interest in printing this any more.

Understood. We'll stop the print audit and remove print-specific styling from
the project rather than spend more time supporting a feature you no longer need.

For 2.7D, we can focus on the web experience instead: responsive layouts,
navigation, readability, and usability across the training and exercise pages.

I won't mark the milestone complete until we've finished that remaining web
audit.

Let's continue 2.7D — Web Audit, focusing on the actual browser experience
rather than print support.

We'll start with responsive layout and navigation on the training pages, then
check the exercise pages. We'll make only targeted fixes if we find issues.

Please run this from the project root and paste the output:

```bash
grep -n -E 'grid-cols-|flex-row|overflow-x|w-\[|min-w-|max-w-|break-words|truncate' \
  apps/manual/src/pages/training/{index,history,progress,complete}.astro
```

This gives us a starting point for spotting layouts that may not adapt well to
narrow screens.

The training pages show several responsive patterns already in place:

* Training dashboard: switches from a single column to two- and three-column
layouts at wider breakpoints.

* History: stacks content on small screens and switches to a row layout at `md`.

* Progress: uses two-, three-, and four-column layouts as space allows. Its
table has a 640px minimum width inside a horizontally scrollable wrapper.

* Completion: stacks its header on narrow screens and uses three columns for
assessment results at `sm`.

Nothing in this output is an obvious responsive defect. The progress table's
horizontal scrolling is intentional, provided its wrapper works as expected.

Let's inspect the actual dashboard and history markup next, especially the
workout cards and history entries, for text wrapping and narrow-screen overflow.
Please run:

```bash
sed -n '120,165p' apps/manual/src/pages/training/index.astro
sed -n '260,310p' apps/manual/src/pages/training/index.astro
sed -n '90,165p' apps/manual/src/pages/training/history.astro
```

Paste the output, and we'll review those specific layouts before moving on to
the exercise pages.

The markup looks structurally sound for narrow screens:

* Workout cards: `min-w-0 flex-1` allows the title area to shrink, while
`flex-wrap` lets the title and status badge wrap rather than forcing a single
row.

* History entries: the content stacks vertically on small screens and changes to
a row at `md`.

* History metrics: the three-column grid keeps the recorded values together.

I don't see a clear defect in these snippets, so I wouldn't change them without
seeing an actual layout problem.

Let's continue the audit with the exercise encyclopedia. Please run:

```bash
grep -n -E 'grid-cols-|flex-row|overflow-x|w-\[|min-w-|max-w-|break-words|truncate' \
  apps/manual/src/pages/exercise/index.astro \
  apps/manual/src/pages/exercise/'[slug].astro'
```

If the exercise pages use a different filename structure, run `find
apps/manual/src/pages/exercise -maxdepth 2 -type f` and paste the results.

The exercise pages also have responsive layout patterns in place:

* Exercise index: cards use two columns only at `md`, so they stack on smaller
screens.

* Exercise detail: the main content uses a two-column layout at `md`, with
`min-w-0` to allow text to shrink.

* Navigation: the index header stacks on narrow screens and switches to a row at
`md`.

Nothing in this output indicates an obvious overflow issue. The next useful
check is the actual exercise detail markup, especially the illustration and
navigation placement.

Please run:

```bash
sed -n '45,115p' apps/manual/src/pages/exercise/'[slug].astro'
```

Paste the output so we can finish reviewing the exercise page layout.

The exercise detail page's Used In Training section also has responsive
safeguards:

* Workout cards switch to two columns only at `md`.

* Each card uses `min-w-0` for its text container.

* The workout label uses `shrink-0`, keeping it from being squeezed.

* Exercise navigation is outside the section, so it can flow independently.

I don't see a clear responsive defect in this markup. The remaining check is
whether the shared `ExercisePage` component handles its illustration and
instructional content well on narrow screens.

Please run:

```bash
grep -n -E 'grid-cols-|flex-row|overflow-x|w-\[|min-w-|max-w-|break-words|truncate' \
  apps/manual/src/components/ExercisePage.astro
```

If that file doesn't exist, use:

```bash
find apps/manual/src -iname '*ExercisePage*' -o -iname '*Exercise*'
```

We'll use the actual component location to continue.

The `ExercisePage` component has responsive layouts for its instructional
content, including a two-column layout at `md` and a two-column list of steps.

One item worth checking is the `md:grid-cols-[1.4fr_1fr]` layout. It may work
well on desktop, but we should inspect its children to ensure the illustration
and text don't become cramped on smaller screens.

Please run:

```bash
sed -n '75,140p' apps/manual/src/components/ExercisePage.astro
sed -n '185,225p' apps/manual/src/components/ExercisePage.astro
```

That will let us verify the actual content inside those layouts before deciding
whether any changes are needed.

These sections look good responsively.

* **Setup / Standards:** single-column by default, then `1.4fr / 1fr` at `md`.
The setup list uses a fixed `shrink-0` number badge, while the description
remains flexible.
* **Regressions / Progressions:** stack on small screens and become two columns
at `md`.
* There are **no fixed widths, minimum widths, or horizontal overflow
containers** in these areas.
* The `gap-12` and `gap-10` values provide enough separation once the desktop
columns activate.

I don't see a responsive defect worth changing here.

## 2.7D status

So far the web audit has found **no required responsive fixes** in:

* Training dashboard
* Training history
* Training progress
* Training completion
* Exercise index
* Exercise detail
* Shared `ExercisePage` instructional/progression layouts

I would **not make changes just to make the audit produce a code change**.

The remaining useful web check is the **shared navigation/header behavior**,
because that's common to every page and more likely to expose a real mobile
usability issue.

Run:

```bash
grep -R -n -E 'hidden|md:hidden|lg:hidden|flex-nowrap|whitespace-nowrap|overflow-hidden|overflow-x' \
  apps/manual/src/components apps/manual/src/layouts
```

Paste the output and we'll inspect any potentially restrictive navigation
patterns.

This output looks healthy overall. The one item that deserves inspection is
`FieldHeader`:

```text
FieldHeader.astro:47
class="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-6 md:px-10"
```

That's actually a **good mobile pattern** for a potentially wide
navigation/header row: it allows horizontal scrolling instead of clipping or
forcing the items to wrap.

The other matches appear intentional:

* `MissionBrief`: decorative element hidden on small screens.
* `ExerciseNav` / `TrainingNav`: desktop-only separator elements.
* `ExerciseMeta`, `MissionComplete`, `AssessmentRecord`: `overflow-hidden` is
being used for contained visual/card elements.
* `MissionComplete` / `AssessmentRecord`: hidden badges/indicators are part of
responsive or JS state behavior.
* `WorkoutChecklist`: `aria-hidden` is decorative accessibility markup.

I don't see a responsive defect here that warrants a change.

## 2.7D assessment

At this point, the web audit has not uncovered a required layout fix. More
importantly, we've checked the areas most likely to cause problems:

**Training**

* Dashboard
* History
* Progress
* Completion
* Workout detail

**Exercise**

* Encyclopedia index
* Exercise detail
* Exercise content/progression

**Shared UI**

* Header/navigation
* Workout/exercise navigation
* Mission/assessment cards
* Responsive overflow behavior

I think we're at the point where continuing to grep for hypothetical problems
would have diminishing returns. The appropriate next step is **2.7E — Production
Verification**, rather than inventing changes for 2.7D.

Before advancing, though, I want to preserve the milestone discipline we've been
using: **you should say `clean` if you want to mark 2.7D complete**.

**2.7D — Print/Web Audit: CLEAN.** ✅

The print audit was intentionally dropped, and the web audit found no responsive
or navigation defects requiring changes.

## Next milestone: 2.7E — Production Verification

We’ll verify the production build and catch anything that `astro check` alone
doesn't cover.

When you're ready, say **“next milestone”**.

