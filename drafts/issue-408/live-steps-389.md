> 2026-12-30: #389 is closed, all four lanes are on. This list is history.

> 2026-12-29: claimed, PR #649, merged into `epic/334`. Visit 1 is done. The armed PR was #651 (#650), no docs PR (D-195); it did not start by itself. The live runbook, `docs/overhaul/cutover-gate.md` on `epic/334`, wins over these notes.

> 2026-12-28: rebuilt for the visits of `drafts/issue-426/order.md`; #613 comes after the switch.

# The live steps that #389 follows

For `docs/setup.md` ("Sweep lanes, one at a time" and "On `groundwork`") and as the hand-over in the PR of #408. #389 owns its runbook, `docs/overhaul/cutover-gate.md` (`drafts/issue-426/389/389.patch`), and that wins; this list only fixes the order. O = owner, A = agent.

| # | Who | Step | Goes on when |
|---|---|---|---|
| 1 | A | #426 has landed: `gate` says "Gate is off." | read back |
| 2 | O | `GATE_MODE` = `shadow`, last step of the landing visit | |
| 3 | A | #426 synced and closed, #389 claimed. Every open PR to `main` updated once from its base, #333 too. #613 claimed by another session. The PR of #599 or a small docs Chore ready and reviewed. Full sweep by hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main` | one clean run (AC2) with four right verdicts of the App: a pass and a refusal for `main` (#599, #613) and for `epic/*` (the PR of #389) |
| 4 | O | `GATE_MODE` = `active` | A sweeps by hand: `Gate (epic)` passed on the PR of #389, a `Gate` verdict on that of #613, both from 5796650 (AC3) |
| 5 | A, O | A saves both live rulesets, disarms every armed PR, arms the PR of #650 alone (below) and starts `check`; O approves it. It changes nothing | A has read the table in its log and sent the owner the list |
| 6 | O | Approve `apply-settings` at the commit of #426 | green, with its closing `check`: every field, the bypass lists too (AC4, AC8). `main` has no queue and wants branches up to date |
| 7 | A, O | A merges the PR of #389 on `Gate (epic)` and closes "Settings drift" when only `unreadable` rows are left. O approves #613, A merges it on `Gate`. A wrong verdict there: the way back, no exception | AC4, AC5; #613 synced |
| 8 | O | Approve #333. Then the lanes, one after the other, the next only after a clean run of the last: `merge`, `update`, `sync`, `dependency`. Any finished `gate` starts a lane, so from here an approval can lead to a merge within minutes | each run is linked (AC6). All five lanes passed their drill (#408) |
| 9 | O | `release` is named in #427, right before the approval of the release PR | |

- A8 passed (#401), so the lanes may go on.
- The owner does this in three visits: step 2 with the landing, 4 to 7, 8. #427 has a fourth. Pages: `drafts/shared/owner-steps/426-landing.md` and `389-switch-on.md`.
- **The armed PR (D-151).** Row 4.4 of the drill did not show the fault: GitHub merged that PR 2 s after its thread was resolved. So before step 5 A arms the PR of #650, which only an old check still blocks (D-183, D-195); how: `../issue-426/389/claim-notes.md`, 6. After step 6 A reads it for ten minutes and records whether GitHub started it. If it is still open, its session `p409-1` updates it and merges it right after visit 1, before step 8 and #333 (D-194). If GitHub has merged it, #613 gets a clean update before its approval. Way back: disarm it; after a merge, a revert PR.
- **To stop all lanes:** the owner deletes the environment variable `GATE_SWEEP_LANES`. Shown in the drill on 2026-12-29.
- **An approved PR that is behind** is updated and judged again before it merges: 6 min 38 s from approval to merge (drill PR 197).
- **For a PR in conflict** GitHub starts no workflow. A sweep that another event starts may still see it. Do not wait for that: A starts a full sweep by hand.
- **#333 is a group PR** and hides major updates of actions until it is gone.
- Before step 2 the environment `main` of `groundwork` must exist with the key; a job that names a missing environment creates it without protection.
- The drill runs the lanes in another order (`release`, `update`, `sync`, `merge`, `dependency`) and names several at once, because that takes three visits. Only one has a ready PR at a time, so the order proves nothing about the live one. Here the lanes go on one by one (D-168).
- Way back for a lane: take its name out. For the rules: the approved `apply-settings` run with `{"requiredChecks":"old"}` (#564); delete `GATE_SWEEP_LANES` first.
