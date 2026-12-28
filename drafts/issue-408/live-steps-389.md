> Corrected 2026-12-26T22:23Z (D-146): steps 1, 2, 5 and 6, the environment and the list of lanes.
>
> Added 2026-12-26T23:48Z: the issue "Settings drift" of #425 in steps 4 and 8.
>
> 2026-12-28 (D-161, D-167): steps 3, 5, 7 and 9, and the order in the drill.

# The live steps that #389 follows

For `docs/setup.md` ("Sweep lanes, one at a time" and "On `groundwork`") and as the hand-over in the PR of #408. #389 owns its runbook, `docs/overhaul/cutover-gate.md`; this list only fixes the order. O = owner, A = agent.

| # | Who | Step | Goes on when |
|---|---|---|---|
| 1 | A | #426 is closed, the sync into `epic/334` is merged, no other PR is open into it. Every other open PR is updated once from its base, so that it starts the signal | read back. After step 2 the same again for #613: merged, synced, then #389 is claimed |
| 2 | O | Reads that `GATE_SWEEP_LANES` is absent, approves the PR of #613, sets `GATE_MODE` = `shadow`: one visit, may come before the claim of #389. The grants, environment `main` and its key are there since visit 1 of #401 | A reads the environment back |
| 3 | A | Full sweep by hand, never waiting for the schedule: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`; repair what it names; sweep again | one clean run (AC2) |
| 4 | O | `GATE_MODE` = `active`; on PR #333 the comment `@dependabot rebase` | `Gate (epic)` passed on the PR of #389 and a `Gate` verdict on #333, both from 5796650 (AC3). The issue "Settings drift" appears with the next sweep; nobody acts on it before step 6 |
| 5 | A, O | A saves both live rulesets, lists all armed PRs (`node scripts/agent/token.mjs exec -- gh pr list --json number,title,autoMergeRequest`) and disarms each with `gh pr merge N --disable-auto` through the same wrapper, and starts `check`. **Only if row 4.4 of the drill did not show it (D-151, D-168):** then A arms one harmless docs PR that the old checks still block. Way back: disarm it; after a merge, a revert PR. O approves that run, because it runs in the environment `admin`; it changes nothing | drift explained, and the owner has seen what the switch will change |
| 6 | O | Approve the second run, one `apply-settings` at the commit of #426 | A reads every field back (AC4). **[GAP: `main` without a queue and with strict updates (A8 passed), or with both as today (A8 failed)]** |
| 7 | A | Merge the PR of #389 on `Gate (epic)`; prove `main` with #333, or a small Chore. If a docs PR was armed in step 5, it stays armed: GitHub does not start it, the lane `merge` takes it in step 9 | AC4, AC5 |
| 8 | O | Read every bypass list; close "Settings drift" when only `unreadable` rows are left | AC8 |
| 9 | O, A | Lanes, one after the other, the next only after a clean run of the last: `merge`, `update`, `sync`, `dependency`. Any finished `gate` starts a lane, so from here an approval can lead to a merge within minutes: tell the owner before `merge` goes on | each run is linked (AC6); **[GAP: only lanes that passed their drill]** |
| 10 | O | `release` is added in #427, not here: the release hold runs until #427 has merged | |

- A8 failed: step 9 falls away; name every lane as off with that reason.
- The owner's page of #389 (`drafts/shared/owner-steps/389-switch-on.md`, visit 4) names the lanes in this order.
- Before step 9 the environment `main` of `groundwork` must exist with the key; a job that names a missing environment creates it without protection.
- The drill runs the lanes in another order (`release`, `update`, `sync`, `merge`, `dependency`) and names several at once, because that takes three visits. Only one has a ready PR at a time, so the order proves nothing about the live one. Here the lanes go on one by one (D-168).
- Way back for a lane: take its name out. For the rules: the approved `apply-settings` run with `{"requiredChecks":"old"}` (#564); empty the lanes first.
