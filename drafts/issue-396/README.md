# #391 and #396: the gate of stage 4B and the drill of the switch

State: drafts up to the claim, all passed by Kimi in this form. Nothing was written to GitHub.

> 2026-12-27T15:01Z: the drill is finished. These papers are the ones from before it. #396 has merged on 2026-12-27 (PR #611): `docs/overhaul/cutover-gate.md` and `docs/overhaul/gates/stage-4b.md` on `epic/334` win. Visit 3 was carried out by an agent on the owner's one-off order, which has ended (D-152). The drill found a fault in Gate, which #396 repaired (D-151): `../0-repair-gate-3.diff`, merged.

| File | For |
|---|---|
| `stage-4b.md` | #391, becomes `docs/overhaul/gates/stage-4b.md`; fill every FILL |
| `criteria-391.md` | #391: each criterion, its read-only command, the result of 2026-12-26 |
| `reread-4a.md`, `reread-4b.md` | #391: the tasks of both stages as read on 2026-12-26 |
| `cutover-gate.md` | #396, becomes `docs/overhaul/cutover-gate.md`: runbook, broken Gate, record |
| `396-agent-steps.md` | #396: the drill in 37 steps, agent and owner apart |
| `drill-tests-392.diff`, `drill-tests-395.diff` | expected values of tests, for the copy in the practice repository only (D-104) |
| `drill-wrong-app.json` | #396 AC5: a ruleset that asks for Gate from the wrong App |
| `claim-396.md` | #396: rebuild, edits of the issue and the commands for the gate record, as used at the claim |

The owner's lists are `../shared/owner-steps/392-drill-approval.md` and `396-rehearsal.md` there.

## At the claims
- #391: run every command of `criteria-391.md` again and compare the criteria of stage 4A with the merged code.
- #396: rebuild the drill edits and `drill-tests-395.diff` after #570, #571, #572, #393, #559, #395 and #588, run the full suite, and have what changed read by another vendor.

## Newer than these files
- D-107: #396 AC5 and AC8 allow the replay of the release PR and the forged bot commit; the issue text changes at its claim. #401 A8 asks for a PR by the real release App. So step 34 of the agent's list is settled.
- D-109: #588 also comes before #396, and before #393. The files name only #570 to #572.
- D-114: #390 also waits for #591.
- D-112: #399 comes after #578, and #564 and #578 no longer wait for #396 or #415.

Left out: scratch trees, logs, copies of issues, and the scripts that rebuild the test diffs or reread the tasks (`edit.mjs`, `edit2.mjs`, `reread.mjs`).
