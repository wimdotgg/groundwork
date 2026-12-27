> **#399 merged on 2026-12-27 at 18:34Z as 6d14a50c (PR #617). This folder is history: do not apply its patches.** The PR body has the table of the drill run (AC6); the log entry is the last comment on that PR.

> Older than RESUME.md, which wins.

# #399 Gate in the kit, and the cutover guard

State 2026-12-27T17:58Z: claimed as PR #617; #396 has merged. **Start with `claim/README.md`.** Handover: `../handover/s4b-11.md`.

- `claim/399-tests.diff`, then `claim/399-change.diff`, on `epic/334` b285611, where #396 has merged: trees `59117a094ecb` and `72611f1363ca`, applied again on that base on 2026-12-27. `399-final.diff` is both together. 381 changed lines in 15 files. Full suite 3,246 of 3,246; Kimi: pass. Against the older patches only context lines changed.
- They replace `399-rebuilt.diff`. The two differ in one line, step 4 of "Gate in a project" in `docs/setup.md`: which run proves the key. The older file is still in `../issue-609/patches/1-399.diff`.
- The trees of every later draft: `../trees.md`.
- The drill run of AC6 comes before the setup PR of #401 merges and before visit 2 of #401 (D-150).

| Path | For |
|---|---|
| `claim/` | steps at the claim, both patches, PR text, log entry, Touches, the failing run |
| `drill/` | the drill run of AC6 after #396: steps, the patch for the drill, texts of its two issues, `dry.mjs` (reads only) |
| `proof2/` | builds a project from `v0.11.1` and updates it; step 12 of the drill runs it |
| `suite-final.sh` | the full suite; it expects the checkout in `suite-co` beside it |

---

# History: the first draft

`399.diff`, `since-kimi.diff`, `red-tests.diff`, `red.txt`, `red-review-1.txt` and `proof/` belong to it.

- State: draft complete, not claimed. Waits for #396 and #415. Handover: `../handover/s4b-11.md`.
- `399.diff`: 369 lines, 13 files. Written by Claude. Kimi: fail, then pass on the final code, no findings.
- `red-tests.diff`: the first tests alone. `red.txt`: which failed. `red-review-1.txt`: the failing run for the repair of review point R1.
- `proof/run.mjs a|b`: builds a v0.11.1 project on disk and updates it with the new (a) or the old (b) updater. `a.txt`, `b.txt`, `*-load.txt`: its results. It needs `../co`, a clone with the tag v0.11.1 and the draft committed.

## Apply
- Base: 4334c5e + #388, #392 (the older copy), #393, #395, #564, #578. On that base: 3,113 of 3,113, and 2,379 of 2,379 shipped tests in the updated project.
- On the live ff438840 it applies after the same drafts, also with the new #392, #570 and #571 below it. Without them it does not apply. **No suite has run on ff438840.**
- **The links and this draft disagree.** On GitHub #564 and #578 wait for #399, but this draft was built on both. Without #578 it conflicts in `kit-update.mjs`, the setup skill, `docs/setup.md` and `docs/spec.md`; with #578 and without #564 it applies. See `../RESUME.md`, decision 8.
- Needed for their content: #388, #392 and #578. The others only so that those apply.

## Left at the claim (done since)
- #559: see point 2 of `../issue-559/README.md`.
- Touches to add: `scripts/lib/gate-folder.mjs`, `scripts/lib/settings.mjs` and its test, `.github/groundwork/settings.json`, `docs/setup.md`, `scripts/groundwork/apply-settings.test.mjs`, `scripts/gate/main.mjs`, `scripts/gate/sweep.test.mjs`, `.claude/skills/groundwork-setup/SKILL.md`.

## Decisions
- Cutover record: `.github/groundwork/gate-cutover.json` on the default branch, `{"schemaVersion":1,"issue":N}`; issue N is a Chore closed as completed. Owner-protected path, read like `kept-files.json`.
- The guard sits in `run()` after `auditPlan`, so it sees tracked and untracked removals together.
- Environment `main` is `repos: all`; `check` shows the two keeper values as `deferred` until the repository has `GATE_MODE`.
- The update names CODEOWNERS lines that are new in the kit; without them the kit's own tests fail in a project from v0.11.1.
- `run()` of `main.mjs` takes an optional `config`, so the sweep tests pass in a project with an empty `checks.required`.

Not proven: the active drill of AC6 (needs #396), and a live update of a real project.
