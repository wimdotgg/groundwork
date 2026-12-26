# Drill run of #399 (AC6), after #396

Nothing for the user. A reseed of the drill's `main` would need their approval, because `scripts/gate/`, `scripts/lib/` and `.github/` have an owner there. So this task's code runs from the branch `probe/399`, as #395 did. The branch gets no PR.

`W` = `node scripts/agent/token.mjs exec --`, run from a clone of `wimdotgg/groundwork-drill` (`R`). All writes need `CLAIM 399`. Write it out in full: a variable or alias in front is denied.

**Start when:** #396 is closed as completed, the drill's `main` runs Gate in `active`, `main` requires `Gate` alone and `epic/*` requires `Gate (epic)` alone, both from App 15368. Read both rulesets first; stop if they differ.

1. Tree: the head of `issue/399`, plus `drill-399.diff` (drill copy, `active`, and the 4 lines that let a branch start the sweep and check itself out). Push it as `probe/399`. Check the author of the commit first.
2. In the drill: one Chore issue without an Epic, claimed by a second session, with a PR to `main` that adds `docs/drill-399/note.md`. Keep out of every path in the drill's CODEOWNERS.
3. `W gh workflow run gate-sweep.yml -R wimdotgg/groundwork-drill --ref probe/399`. Expected: every job green, and the PR is refused for the missing review from another session. The event judge on `main` has usually posted that already; then the log says "the posted result still says the same".
4. Try to enqueue the PR: GitHub refuses, because `Gate` failed.
5. A third session posts a comment review on the current head. Start the sweep again: `Gate` passes.
6. Enqueue: the PR merges on Gate alone.
7. Negative control on the project side, no GitHub write: `node proof2/run.mjs changed`, where Gate stays off.
8. Delete nothing by hand except the branch `probe/399`, once the evidence is posted.

**Evidence for the PR of #399:** both run links with their commit, the refusal and the pass with head SHA and App, the merge commit, and one sentence that the code came from `probe/399`.

**Not proven by it:** the event judge (`gate.yml`) with this task's code on the default branch. The only Gate line this task changes for a live run is `config: config ?? await loadConfig(...)` in `scripts/gate/main.mjs`, which the sweep's `judge` also passes. #389 runs both on `main`.

**If the overseer wants it on the drill's `main` instead:** one reseed PR and one approval by the user, as step A2 of #396.
