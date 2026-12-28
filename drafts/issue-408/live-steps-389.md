> 2026-12-28: rebuilt for the visits of `drafts/issue-426/order.md`; #613 comes after the switch.

# The live steps that #389 follows

For `docs/setup.md` ("Sweep lanes, one at a time" and "On `groundwork`") and as the hand-over in the PR of #408. #389 owns its runbook, `docs/overhaul/cutover-gate.md` (`drafts/issue-426/389/389.patch`), and that wins; this list only fixes the order. O = owner, A = agent.

| # | Who | Step | Goes on when |
|---|---|---|---|
| 1 | A | #426 has landed: `gate` says "Gate is off." | read back |
| 2 | O | `GATE_MODE` = `shadow`, last step of the landing visit | |
| 3 | A | #426 synced and closed, #389 claimed. Every open PR to `main` updated once from its base, #333 too. #613 claimed by another session. Full sweep by hand: `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main` | one clean run (AC2) with four right verdicts of the App: a pass and a refusal for `main` (#599, #613) and for `epic/*` (the PR of #389) |
| 4 | O | `GATE_MODE` = `active` | A sweeps by hand: `Gate (epic)` passed on the PR of #389, a `Gate` verdict on that of #613, both from 5796650 (AC3) |
| 5 | A, O | A saves both live rulesets, disarms every armed PR and starts `check`; O approves it. It changes nothing | A has read the table in its log and sent the owner the list |
| 6 | O | Approve `apply-settings` at the commit of #426 | green, with its closing `check`: every field, the bypass lists too (AC4, AC8). `main` has no queue and wants branches up to date |
| 7 | A, O | A merges the PR of #389 on `Gate (epic)` and closes "Settings drift" when only `unreadable` rows are left. O approves #613, A merges it on `Gate`. A wrong verdict there: the way back, no exception | AC4, AC5; #613 synced |
| 8 | O | Approve #333. Then the lanes, one after the other, the next only after a clean run of the last: `merge`, `update`, `sync`, `dependency`. Any finished `gate` starts a lane, so from here an approval can lead to a merge within minutes | each run is linked (AC6); **[GAP: only lanes that passed their drill]** |
| 9 | O | `release` is named in #427, right before the approval of the release PR | |

- A8 passed (#401), so the lanes may go on.
- The owner does this in three visits: step 2 with the landing, 4 to 7, 8. Pages: `drafts/shared/owner-steps/426-landing.md` and `389-switch-on.md`.
- **Only if row 4.4 of the drill did not show an armed PR (D-151, D-168):** before step 5 A arms one harmless docs PR that the old checks still block, and leaves it armed; the lane `merge` takes it in step 8. Way back: disarm it; after a merge, a revert PR.
- Before step 2 the environment `main` of `groundwork` must exist with the key; a job that names a missing environment creates it without protection.
- The drill runs the lanes in another order (`release`, `update`, `sync`, `merge`, `dependency`) and names several at once, because that takes three visits. Only one has a ready PR at a time, so the order proves nothing about the live one. Here the lanes go on one by one (D-168).
- Way back for a lane: take its name out. For the rules: the approved `apply-settings` run with `{"requiredChecks":"old"}` (#564); empty the lanes first.
