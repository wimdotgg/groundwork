> Saved 2026-12-26. Applies on `epic/334` f214795 after `../issue-388/388.diff`; #506 to #510 and #513 have merged, `510-several-moved.diff` went into #509 and is not here. `red.log` was left out. Reviewed by Kimi: pass. Waits for #388.

# #392 draft (S4B-6), 2026-12-26

Base: tested on `epic/334` ff96d87 (full suite, 2,823 of 2,823) and again on add0efb (755 of 755 in gate and settings tests), each with the Gate patches that were still open: gate-draft v2 and #510, #506, #507, #508, #513, #509, #388 (`issue-388/final`). Apply `392.diff` with `git apply --index` once those are merged. 400 changed lines, 10 files: no line is free.

| File | Use |
|---|---|
| `392.diff` | the task |
| `510-several-moved.diff` | a separate repair for #510, 23 lines; `gate.yml` has the same flaw. Not needed for #392 to work |
| `drill-edit.diff` | the drill repository's only edit (AC5), on top of `392.diff`; never for this repository |
| `owner-steps-for-389.md` | exact pages and values for the one sitting |

## At the claim
- Touches: add `.github/workflows/gate-sweep-pr.yml`, `scripts/gate/main.mjs` (one word, `export`), `scripts/lib/settings.test.mjs`, `scripts/groundwork/apply-settings.test.mjs` (fixtures list the new environment).
- Two commits: the tests first, then the rest. `red.log` holds the failing runs.
- PR text: one new `# zizmor: ignore[self-repository]`, the same as in `ci.yml`, because the called workflow must come from the commit of its caller.

## Decisions
- Judge and post sit in a called workflow: they are separate jobs (only post gets the key) and need one concurrency group per head, `gate-SHA-judged` as in `gate.yml`.
- `KEEPER_APP_KEY` is passed by name. GitHub's docs: without the caller passing it, an environment secret arrives empty, without an error.
- `GATE_MODE` unset: no job starts at all. The mode is read once, in `plan`.
- Every run judges every open PR to `main` or `epic/N`, hourly at minute 17. Judging only when cancelled or outdated is #393 AC3.
- At most 256 heads (GitHub's matrix limit), branches of this repository first, so a flood of fork PRs cannot stop the sweep.
- Environment `main` is declared for the control repository only; #399 widens it with the kit.
- The drill copy has no schedule: its stand-in is not the keeper, so each run would add a new comment to a refused PR.

## Unproven until a live run
- Drill: matrix over a called workflow with a concurrency group per head; the posts of a real shadow run.
- #389 only: the keeper key and client ID reach `post`; the Checks permission; a run started by the schedule (the drill copy has none).

## For later tasks
- Spec 10.1 needs a row for environment `main`, and 7.2 a sentence on the sweep. `docs/spec.md` is not in Touches of #392 but is in those of #393 and #395.
- Once this is on `main`, `check` reports environment `main` as missing until the owner creates it.
- A waiting sweep judgement can replace a waiting event judgement of the same head, and the reverse. Both read the live state; the replaced run shows as cancelled, which #393 and the sweep-down notice must not read as an outage.
