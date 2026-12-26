# #571 facts about an Epic and its plan

- State: written, **not reviewed**, not claimed. Waits for #570. Handover: `../handover/s4a-c.md`.
- `571.diff`: 363 lines, 14 files, AC1 to AC9. Written by Claude. `red.txt`: the tests that failed before the code. Findings behind it: A2 and C1 in `../issue-390/reports/`.

## Apply
- Base: af413ba + the draft of #569 + `../issue-570/570.diff`. There the suite had only the 5 failures of the old #569 draft.
- On the live ff438840 after #570 it **conflicts in one paragraph of `docs/spec.md`**, "Owner approval". Keep the text of the live epic (it has the one-minute margin of #569) and insert this patch's part after "Size and integrity limits stay as in 7.1 and 8": "; the size cap of a landing and the counting of a sync ... brings the ordinary limit back."

## Left
1. First review by Kimi. Tell the reviewer the open points: a removed plan file passes on `main` for any PR the owner approves; a sync over 3,000 files without `accepted` ends as `size-unread`; `next` and the inbox now read the plan branch's activity.
2. Run the approval tests (AC8) on the merged #569: `commitsInView` has a one-minute margin on both sides, same names and signatures.
3. Full suite, claim, PR.

## Decisions
- A plan names every task, not only the grouping issue.
- Activity after the merge of a plan PR is ignored.
- A PR to `main` may remove a plan file (exact revert), nothing else there.
