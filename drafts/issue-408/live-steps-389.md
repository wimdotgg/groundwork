# The live steps that #389 follows

For `docs/setup.md` ("Sweep lanes, one at a time" and "On `groundwork`") and as the hand-over in the PR of #408. #389 owns its runbook, `docs/overhaul/cutover-gate.md`; this list only fixes the order. O = owner, A = agent.

| # | Who | Step | Goes on when |
|---|---|---|---|
| 1 | A | #426 is closed, the sync into `epic/334` is merged, no other PR is open into it. Every other open PR is updated once from its base, so that it starts the signal | read back |
| 2 | O | `GATE_MODE` = `shadow`; the grants, environment `main` and its key are there since #401 and #426 | A reads the environment back |
| 3 | A | Sweep by hand; repair what it names; sweep again | one clean run (AC2) |
| 4 | O | `GATE_MODE` = `active`; on PR #333 the comment `@dependabot rebase` | `Gate (epic)` passed on the PR of #389 and a `Gate` verdict on #333, both from 5796650 (AC3) |
| 5 | A | Save both live rulesets, run `check` | drift explained |
| 6 | O | Approve one `apply-settings` at the commit of #426 | A reads every field back (AC4). **[GAP: `main` without a queue and with strict updates (A8 passed), or with both as today (A8 failed)]** |
| 7 | A | Merge the PR of #389 on `Gate (epic)`; prove `main` with #333, or a small Chore | AC4, AC5 |
| 8 | O | Read every bypass list | AC8 |
| 9 | O, A | Lanes, one after the other, the next only after a clean run of the last: `merge`, `update`, `sync`, `dependency` | each run is linked (AC6); **[GAP: only lanes that passed their drill]** |
| 10 | O | `release` is added in #427, not here: the release hold runs until #427 has merged | |

- A8 failed: step 9 falls away; name every lane as off with that reason.
- The owner's list of #389 (`drafts/shared/owner-steps/389-switch-on.md`, step 7) names no word for the lanes: give them in this order.
- Before step 9 the environment `main` of `groundwork` must exist with the key; a job that names a missing environment creates it without protection.
- The drill runs the lanes in another order (`update`, `release`, `sync`, `merge`, `dependency`), because one Epic then serves all of them with fewer visits. Each lane is alone there, so the order proves nothing about the live one.
- Way back for a lane: take its name out. For the rules: the approved `apply-settings` run with `{"requiredChecks":"old"}` (#564); empty the lanes first.
