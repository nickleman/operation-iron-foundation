# 2.7F — Phase 2 Release - Results

Absolutely. We’re starting **2.7F — Phase 2 Release**.

I’ll keep the same workflow: follow the roadmap exactly, make only targeted
changes, and validate with `pnpm check` after each implementation step.

**First step:** let’s inspect the current Phase 2 release state so we’re working
from the actual code rather than assumptions.

Run:

```bash
git status --short

printf '\n--- Phase 2 files ---\n'
find apps/manual/src -type f | grep -E 'phase-2|progression|graduation|complete|training' | sort

printf '\n--- Phase 2 routes ---\n'
find apps/manual/src/pages/training -type f | sort | grep phase-2
```

Paste the output, and we'll take the first 2.7F step from there.

Good. One thing stands out before we implement anything: your working tree
already contains **2.7F-specific changes/artifacts**, including the new
`Milestones/Milestones-2/Milestones-2.7/` directory, while the old
`Milestones-2.7.md` is deleted.

I don't want to infer the 2.7F release requirements from memory. Let's read the
authoritative milestone file currently in your tree.

Run:

```bash
find Milestones/Milestones-2/Milestones-2.7 -maxdepth 2 -type f -print | sort
```

Then:

```bash
for f in Milestones/Milestones-2/Milestones-2.7/*; do
  echo
  echo "===== $f ====="
  sed -n '1,260p' "$f"
done
```

Also, I notice this untracked file:

```text
apps/manual/public/illustrations/exercises/inverted-row\.png
```

The filename still appears to contain a literal backslash according to `git
status`. **Don't delete or rename anything yet**; we'll resolve that against the
actual filesystem state after we establish the 2.7F spec.

You're right. I misread the escaped shell display and kept treating `\.` as part
of the filename. **I won't revisit that issue.**

The official definition is very clear:

> **2.7F — Phase 2 Release**
> Create the Phase 2 release baseline/tag.

So there is **no implementation work** for this milestone. The task is to create
the release baseline/tag from the verified Phase 2 state.

Before creating the tag, let's establish the exact commit we're tagging. Run:

```bash
git status --short
git log -1 --oneline
```

Given your working tree has the milestone documentation changes and other
untracked artifacts, **don't commit or tag anything yet**. Paste that output and
we'll determine exactly what belongs in the Phase 2 release baseline.

Perfect. `93f06a5` is the current HEAD, but the Phase 2 release work is still
sitting in the working tree.

For **2.7F**, the clean release sequence should be:

1. Review the current diff.
2. Stage the intended project/milestone changes.
3. Commit them as the Phase 2 release baseline.
4. Create the release tag.
5. Verify the tag points at that commit.

The untracked `grep_output.txt` and `workout.txt` look like temporary working
files, so we should **not** include those unless the diff shows they're
intentionally part of the project.

First, let's see exactly what we're about to release:

```bash
git diff --stat
git diff -- Milestones/Milestones-2.x.md \
  Milestones/Milestones-2/Milestones-2.6/Milestones-2.6.md \
  Milestones/Milestones-2/Milestones-2.7.md
```

Then:

```bash
git status --short
```

Paste that output. We'll identify the release files before staging anything.

That makes sense. The huge deletion count is explained by the milestone-file
reorganization, so I won't treat that as suspicious.

For **2.7F**, the intended release set appears to be:

* the milestone restructuring
* the completed 2.7 work in `apps/manual`
* the new inverted-row illustration
* `Results-2.6F.md`
* the new 2.7 milestone files

And we should exclude the obvious temporary files:

```text
grep_output.txt
workout.txt
```

Before staging, I'd also exclude nothing else automatically. In particular, the
milestone restructuring is intentional and should be committed.

So let's stage the intended release state explicitly:

```bash
git add \
  Milestones/Milestones-2.x.md \
  Milestones/Milestones-2/Milestones-2.6 \
  Milestones/Milestones-2/Milestones-2.7.md \
  Milestones/Milestones-2/Milestones-2.7 \
  apps/manual/src \
  apps/manual/public/illustrations/exercises/inverted-row.png
```

Then inspect what is staged:

```bash
git status --short
git diff --cached --stat
```

**Don't commit yet.** Paste those two outputs and we'll do the final staging
sanity check before creating the Phase 2 release commit/tag.


