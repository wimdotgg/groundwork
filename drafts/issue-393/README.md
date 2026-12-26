> Saved 2026-12-26. `393-inbox.diff` below is `559-inbox.diff` here, the task is #559. The issue texts are on GitHub and the red logs were left out. Applies on `epic/334` f214795 after #388 and #392 (`../issue-388/388.diff`, `../issue-392/392.diff`). `contract-rev3.md` holds the rule of the sweep: judge always, write only a difference.

# #393 draft (S4B-7), 2026-12-26, cut into two tasks

Base: `epic/334` 467e39d, then the open work of #508, #513, #509, #388, #392, #534, #403. Apply in this order with `git apply --index`.

| File | Task | Lines, files | Review |
|---|---|---|---|
| `393-sweep.diff` | #393: AC1 to AC3, AC6, the recovery text of AC5 | 345, 10 | Kimi: fail, fail (two one-line points), pass |
| `393-inbox.diff` | new task: AC4 and the inbox half of AC5 | 317, 6 | Kimi: pass |
| `drill-edit-393.diff` | the drill copy's only edit once #393 is in; replaces the one of #392 | | |
| `new-issue.md`, `note-393.md` | texts for the cut; replace `#NEW` | | |

Red runs: `red-w4.log`, `red-w5.log`. Full suite: 3,006 of 3,008; both failures are in `judge.test.mjs` and exist without this draft.

## Accepted limits, for the PR text
- Several PRs on one head are refused anew in each sweep.
- A refusal that post.mjs had to cut (over 50 failures) is posted again each hour.
- When a judge is cancelled or the PR changes before `post`, post.mjs replaces a missing-result refusal by its own; the next sweep then judges on live facts without a signal.
- A failed comment write is not repaired later when the check itself was posted.
- The inbox reads one page of 100 scheduled runs.
