# The row of drafts from #425 to #615, with every tree

State 2026-12-28T15:25Z. Base: `epic/334` at 3ea34f34, tree `35fb27ecfdcc`, with #404, #598, #601, #590, #416, #604, #405 and #406 merged. Then `git apply --index <patch>`, one commit per patch, in the order of `order.txt`. Paths are from `drafts/`. Every patch was tried from these files in a scratch clone on 2026-12-28. The row before, with its trees on 2e2e7e17, is in 1031781e.

**No full suite ran on these trees.** The test counts are from the row before the last merges; at its end the full suite passed, 3,395 of 3,395. Each claim runs its own.

**#605 (PR #628), #425 (PR #630) and #409 (PR #631) are in work and not merged.** The row uses their saved patches; their branches win.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Applies | Tests |
|---|---|---|---|---|---|---|---|
| 1 | #605, claimed | 399, 2 | `issue-605/3-605` | | ea06bba238d7 | yes | 7 of 7; three test lines are new since |
| 2 | #425, claimed | 400, 9 | `issue-425/`: `425-tests`, `425-change` | c13941dc2ba5 | 2bd595301ca4 | yes | full suite 3,395 of 3,395 |
| 3 | #409, claimed | 400, 17 | `issue-409/`: `409-tests`, `409-change`, carried over | 6dcc5ee3a31d | d74622dcd347 | yes | full suite 3,363 of 3,363 on 0abd0f29 with #406, one sentence of a guide changed since |
| 4 | #620 | 226, 16 | `issue-620/`: `tests`, `change` | eff0b0e2eb61 | 248c26317f00 | yes | 294 of 294, after the carried-over #409 |
| 5 | #609 | 400, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | 0baa5f83cee0 | 5021e79b4599, repaired | tests yes; **the change conflicts with #604** in `scripts/gw.mjs` | 27 of 27 |
| 6 | #615 | 400, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | 85401dced027, repaired | depends on the repair | tests with `-3` after the repair of #609; **the change conflicts with #409** in `docs/adopt.md` | 32 of 32 |

**Without #605 and #425 before them,** right on 3ea34f34: #409 `4270f1388118`, `2dfa6aec1c45`; #620 `d3db4bd70ae7`, `10a18c59f1b2`; #408 `90cc3a2e1a78`, `a37674e12e81`.

## #609 and #615 need repairs at the claim
`issue-609/claim-notes.md` has them, first section. With them the tests of `drill-merges`, `drill`, `live-rules`, `on` and `gw` pass after #615, 48 of 48.

## #408 comes after #620
Its patches in `issue-408/` are carried over to #409 and #620, 319 lines in 12 files. They are not in `order.txt`, because #609 and #615 need not wait for them. On the tree after #620 above both apply: `3adba1385314` (tests), `1b128f828923` (change). `issue-408/after-409.md` says what met what and what its papers still need. #609 and #615 were not tried after #408.

## #419 comes last
`issue-419/419.patch` no longer applies. After #408 it conflicts in `docs/adopt.md`, `docs/overhaul/log.md`, `docs/setup.md` and `docs/spec.md`; `-3` leaves a conflict in each. Its session builds it again: `issue-419/claim-notes.md`, first section.

## Beside the row
- **#599:** `issue-599/change.diff` was tried on 0abd0f29: `daa049bae5df`. Its claim starts from `main` after #426.
- **#613** starts after the landing: `issue-426/613/`, its port to the end of the older row with #419 and #408. On 0abd0f29 its tests apply, but `613-change.diff` does not: one place at `scripts/gate/dependency-lane.mjs:28`, because the merged #405 counts a linked issue only when its text names `PR #N`.
- **#389 and #427** rest on that older end too: `issue-426/389/389.patch`, `issue-426/427/427.patch`. `issue-426/tools/final-tree.sh` builds that tree and stops at #609 until its patch is repaired. The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`. None of these was tried again here.
