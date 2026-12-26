> Older than RESUME.md, which wins (2026-12-26).

# #399 Gate in the kit, and the cutover guard

**Newer than the rest of this file (2026-12-26T20:03Z):** the draft is `399-rebuilt.diff`, 381 lines in 15 files on `epic/334` db512a5, with #395, #564 and #578 merged below it. `since-kimi.diff` shows what changed after the older reviews; Kimi has passed the whole draft since. It waits for #396 alone. The drill run is in `drill/`, the rest in `../handover/s4b-11.md`. `399.diff` and the section "Apply" are history.

- State: draft complete, not claimed. Waits for #396 and #415. Handover: `../handover/s4b-11.md`.
- `399.diff`: 369 lines, 13 files. Written by Claude. Kimi: fail, then pass on the final code, no findings.
- `red-tests.diff`: the first tests alone. `red.txt`: which failed. `red-review-1.txt`: the failing run for the repair of review point R1.
- `proof/run.mjs a|b`: builds a v0.11.1 project on disk and updates it with the new (a) or the old (b) updater. `a.txt`, `b.txt`, `*-load.txt`: its results. It needs `../co`, a clone with the tag v0.11.1 and the draft committed.

## Apply
- Base: 4334c5e + #388, #392 (the older copy), #393, #395, #564, #578. On that base: 3,113 of 3,113, and 2,379 of 2,379 shipped tests in the updated project.
- On the live ff438840 it applies after the same drafts, also with the new #392, #570 and #571 below it. Without them it does not apply. **No suite has run on ff438840.**
- **The links and this draft disagree.** On GitHub #564 and #578 wait for #399, but this draft was built on both. Without #578 it conflicts in `kit-update.mjs`, the setup skill, `docs/setup.md` and `docs/spec.md`; with #578 and without #564 it applies. See `../RESUME.md`, decision 8.
- Needed for their content: #388, #392 and #578. The others only so that those apply.

## Left at the claim
- #559: see point 2 of `../issue-559/README.md`.
- Touches to add: `scripts/lib/gate-folder.mjs`, `scripts/lib/settings.mjs` and its test, `.github/groundwork/settings.json`, `docs/setup.md`, `scripts/groundwork/apply-settings.test.mjs`, `scripts/gate/main.mjs`, `scripts/gate/sweep.test.mjs`, `.claude/skills/groundwork-setup/SKILL.md`.

## Decisions
- Cutover record: `.github/groundwork/gate-cutover.json` on the default branch, `{"schemaVersion":1,"issue":N}`; issue N is a Chore closed as completed. Owner-protected path, read like `kept-files.json`.
- The guard sits in `run()` after `auditPlan`, so it sees tracked and untracked removals together.
- Environment `main` is `repos: all`; `check` shows the two keeper values as `deferred` until the repository has `GATE_MODE`.
- The update names CODEOWNERS lines that are new in the kit; without them the kit's own tests fail in a project from v0.11.1.
- `run()` of `main.mjs` takes an optional `config`, so the sweep tests pass in a project with an empty `checks.required`.

Not proven: the active drill of AC6 (needs #396), and a live update of a real project.
