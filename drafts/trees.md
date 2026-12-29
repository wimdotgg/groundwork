# The drafts that are left: #638, #639 and #636, with every tree

State 2026-12-29T17:55Z. Base: `epic/334` 924562f8, tree `8e0e38007c85`, the same tree as `main` 9fde843e with the landing. Paths are from `drafts/`; each patch goes in with `git apply --index <patch>`, one row after the other. Tried on 2026-12-29, only applied; no test ran on these trees. The first three rows are PRs or become one: when they change, every tree below moves.

| # | Task | From | Tree after the tests | Tree after the change |
|---|---|---|---|---|
| 1 | #613, PR #647 | its head 79ee14b8 against 9fde843e | | 866b33ace20b |
| 2 | #650 (D-194) | its draft of two lines; the PR of `p409-1` wins | | 48655b02d362 |
| 3 | #599, PR #648 | `issue-599/change.diff`, the same change | | 3e3f7d0f3dfd |
| 4 | #638, after #613 and #599 | `issue-638/`: `tests.diff`, `change-after-613.diff` | 421731b14fc1 | 581cf4fd0567 |
| 5 | #639, after #638 | `issue-639/`: `tests.diff`, `change.diff`, `docs.diff` | 348e326492e7 | 0a8aecb1b588, with the documents e4105eebc696 |
| 6 | #636, after #613 | `issue-636/`: `tests.diff`, `change.diff` | 70c2c3384cf9 | e3d42201a85e; three edits of the spec in `edits-spec.txt` come on top |

Once those edits are in the tree, `docs.diff` of #639 does not apply in `docs/spec.md`: both change the row of `human/inbox.mjs`. The order may differ: #636 may also come right after row 1 (2a35be308622, 37d69b91fac4), and #638 then still applies.

**Tests:** the full suite passed on the head of the landing, which has this tree, 3,411 of 3,411; on #648 3,411 of 3,411, on Windows and on Linux; on #647 3,415 of 3,415 at e983c44d. #636, #638 and #639 were tested on older trees only: 75 of 75 in `scripts/human/`, 3,419 of 3,419 with #613 and #636, and `issue-639/checks.md`. Each claim runs the full suite on its own.

- **#389:** `389.patch` applies on the base, tree `2cd1f4e6f240`; its PR #649 wins.
- **#427:** `427.patch` is the older form. On the base with `389.patch` six files apply, tree `093a752e7d09`; `docs/setup.md`, `scripts/gw.mjs` and `scripts/groundwork/on.test.mjs` do not, and the last two fall away (`issue-426/427/claim-notes.md`).
- The trees before the landing, on 61f544e7, are in commit 3e688a8f of this branch.
- The texts of stage 6D rest on the end of an older row: `stage-6d/README.md`; they were not tried again here.
