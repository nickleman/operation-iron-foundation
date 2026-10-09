# 2.7E — Production Verification - Results

The project path exists on your machine, but it isn't mounted into my execution
environment, so I can't run the production build directly.

Please run this from the project root:

```bash
pnpm build
```

Paste the complete output. **2.7E stays in progress until we verify the
production build.**

**2.7E — Production Verification: build passed.** ✅

The production build completed successfully:

* **58 pages built**
* Static output generated successfully
* All Phase 1 workout routes generated
* All Phase 2 workout routes generated
* Exercise encyclopedia routes generated
* Training history/progress/completion routes generated
* No build errors

The only notable output is Node's:

> `ExperimentalWarning: localStorage is not available because --localstorage-file was not provided`

That occurs during Astro's static build and is not a build failure. The build
itself completed successfully.

**2.7E remains in progress** until we perform the remaining production
verification checks. Next we'll verify the generated `dist/` output and route
inventory rather than changing application code.

For **2.7E**, the next check is the generated route inventory. Since `astro
build` already succeeded, we’re verifying that the expected production pages
actually made it into `dist/`.

Run:

```bash
find apps/manual/dist -type f -name 'index.html' | sort
```

Then also run:

```bash
printf 'HTML pages: '
find apps/manual/dist -type f -name 'index.html' | wc -l

printf 'Missing/empty HTML files: '
find apps/manual/dist -type f -name '*.html' -size 0 | wc -l
```

Paste both outputs.

That verification looks good.

* **57 HTML pages** were generated.
* **0 empty HTML files**.
* The expected routes are present:

  * 12 exercise pages + exercise index
  * 20 Phase 1 workouts
  * 20 Phase 2 workouts
  * Training dashboard/history/progress/completion
  * Home page
* `404.html` is also present, as confirmed by the build output, though it isn't
  named `index.html`.

One thing worth noting: the build reported **58 pages total**, while the
`index.html` inventory contains **57**. That's expected because the remaining
page is `404.html`.

## Next 2.7E check

Let's verify the generated assets aren't missing or zero-length:

```bash id="6n2j8p"
printf 'Empty files: '
find apps/manual/dist -type f -empty | wc -l

printf 'CSS files: '
find apps/manual/dist -type f -name '*.css' | wc -l

printf 'JS files: '
find apps/manual/dist -type f -name '*.js' | wc -l
```

Paste the output.

Good. The generated asset check is clean:

* **0 empty files**
* **1 CSS bundle**
* **16 JS bundles**

That confirms the production output isn't missing or producing zero-byte assets.

For **2.7E**, the remaining verification is a quick sanity check of the
generated HTML for broken internal references. Run:

```bash
grep -R -n -E 'href="(/|[^"]*\.html)|src="(/|[^"]*\.(js|css))' apps/manual/dist \
  | head -40
```

Paste the output. We’re checking that the generated pages reference actual
production assets/routes rather than accidentally pointing at development-only
paths.

Yes — I reviewed the attached grep output. 

## Result: clean

The references shown are exactly what I would expect from this static Astro
build:

* CSS references correctly point to `/_astro/BaseLayout.DA1tGQoW.css`.
* Internal navigation uses the expected trailing-slash routes such as
  `/training/`, `/training/history/`, and `/exercise/`.
* Exercise-to-training links point to the generated Phase 1 and Phase 2 routes.
* Exercise navigation links point to the expected neighboring exercise routes.
* The JS entry has a **dynamic** training URL:

  ```js
  href="/training/${t.workoutSlug}/"
  ```

  That's intentional runtime-generated navigation, not a broken static
  reference. 
* The 404 page's references are also normal. 
* Image paths such as `/illustrations/exercises/push-up.png` are present in the
  generated HTML as expected. 

So **I don't see a production-build reference problem in this output**.

The only caveat is that this was the `head -40` output, so it doesn't prove
every reference in every generated page. I'd do one final automated check rather
than manually inspect the remaining hundreds of links.

Run:

```bash
python - <<'PY'
from pathlib import Path
import re

dist = Path("apps/manual/dist")
missing = set()

for html in dist.rglob("*.html"):
    text = html.read_text(errors="ignore")

    for attr, path in re.findall(r'(?:href|src)="(/[^"]+)"', text):
        # Ignore dynamic/template references.
        if "${" in path:
            continue

        # Ignore external URLs.
        if path.startswith("//") or path.startswith("/http"):
            continue

        target = dist / path.lstrip("/")

        # Directory routes resolve to index.html.
        if path.endswith("/"):
            target = target / "index.html"

        if not target.exists():
            missing.add((html.relative_to(dist), path))

if missing:
    print("Missing references:")
    for html, path in sorted(missing):
        print(f"  {html}: {path}")
else:
    print("No missing internal href/src references.")
PY
```

If that reports:

```text
No missing internal href/src references.
```

then I'd consider the **internal-reference portion of 2.7E clean**.

Yep — that’s a bug in my verification script, not your build.

The regex can return more than two capture groups because of the alternation.
Replace the script with this simpler version:

```bash
python - <<'PY'
from pathlib import Path
import re

dist = Path("apps/manual/dist")
missing = set()

for html in dist.rglob("*.html"):
    text = html.read_text(errors="ignore")

    for path in re.findall(r'(?:href|src)="(/[^"]+)"', text):
        if "${" in path:
            continue

        target = dist / path.lstrip("/")

        if path.endswith("/"):
            target /= "index.html"

        if not target.exists():
            missing.add((html.relative_to(dist), path))

if missing:
    print("Missing references:")
    for html, path in sorted(missing):
        print(f"  {html}: {path}")
else:
    print("No missing internal href/src references.")
PY
```

The important change is that it now extracts **only the URL path**, so there's
nothing to unpack into two variables.

Run that and paste the output.

Good — we found the one actual production issue.

The Phase 2 **Inverted Row** page references:

```text
/illustrations/exercises/inverted-row.png
```

but that file isn't present in `apps/manual/dist/`.

This is an asset/reference mismatch, not an Astro build failure. Since the other
exercise illustrations are present, let's verify whether the source asset is
missing or just named differently.

Run:

```bash
find apps/manual -type f \
  \( -iname '*inverted*row*' -o -iname '*row*' \) \
  | sort
```

Paste the output. Then we can make the **smallest targeted fix** rather than
changing the page blindly.

That command produced no output, which confirms there is **no inverted-row asset
anywhere under `apps/manual`**.

So the production reference check is correctly catching a missing source asset.

Before changing anything, let's see exactly how the exercise illustration is
wired. Run:

```bash
grep -R -n "inverted-row.png\|inverted-row" \
  apps/manual/src \
  | head -30
```

Paste that output. Then we'll determine whether we need to add the illustration
or correct an incorrect reference.


That confirms the problem is specifically in the exercise data:

```text
apps/manual/src/data/exercises.ts:885:
    src: "/illustrations/exercises/inverted-row.png",
```

The rest of the `inverted-row` references are legitimate data/assessment
references. There is simply no corresponding image asset.

Since the exercise page expects an illustration, **the clean fix is to add the
missing `inverted-row.png` asset**, rather than removing the reference or
changing the exercise data.

For now, let's inspect the surrounding exercise definition so we can create the
illustration to match the existing exercise-page conventions. Run:

```bash
sed -n '800,900p' apps/manual/src/data/exercises.ts
```

Paste that output, and we'll handle the missing asset as the final 2.7E fix.

Yes — the exercise definition is correct, and it confirms the missing asset is
the only issue. One thing I also notice: the source currently contains
`inverted-row\.png` with a literal backslash before `.png`; that should be
corrected to `inverted-row.png` when we address the asset.

Since the project needs an actual illustration, the next step is to **generate
the missing exercise illustration** rather than weakening the page or removing
the reference.

We can't advance to the next milestone yet: **2.7E still has one unresolved
production-reference failure**.

Now that the illustration is generated, add it to the project and fix the
escaped filename:

```bash
cp /mnt/data/a_clean_instructional_flat_illustration_style_fi.png \
  apps/manual/public/illustrations/exercises/inverted-row.png
```

Then fix the source reference:

```bash
sed -i 's#inverted-row\\\\\.png#inverted-row.png#' \
  apps/manual/src/data/exercises.ts
```

Then rerun:

```bash
pnpm check
pnpm build
```

And finally rerun the internal-reference check we just used.

If all three are clean, tell me **`clean`**, and then we can advance to the next
milestone.

Excellent. The missing production asset/reference issue is resolved.

**2.7E is ready to be marked complete.** When you say `clean`, we'll advance
exactly one milestone to **2.7F — Phase 2 Release**.


