# The row of drafts from #406 to #615, with every tree

State 2026-12-28T14:51Z. Base: `epic/334` at 0abd0f29, tree `09a89852311e`, with #404, #598, #601, #590, #416, #604 and #405 merged. Then `git apply --index <patch>`, one commit per patch, in the order of `order.txt`. Paths are from `drafts/`. Every patch was tried from these files in a scratch clone on 2026-12-28. The row before, with its trees on 2e2e7e17, is in 1031781e.

**No full suite ran on these trees.** The test counts are from the row before the last merges; at its end the full suite passed, 3,395 of 3,395. Each claim runs its own.

**#605 (PR #628), #406 (PR #629) and #425 (PR #630) are in work and not merged.** The row uses their saved patches; their branches win.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Applies | Tests in the row before |
|---|---|---|---|---|---|---|---|
| 1 | #605, claimed | 399, 2 | `issue-605/3-605` | | 61a0ccd8b378 | yes | 7 of 7; three test lines are new since |
| 2 | #406, claimed | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | f95d5b4047d7 (a1), 69a3a55b2458 (b1) | 6200fe8f8cff (a2), 61d371feb417 (b2) | yes | 159 of 159 |
| 3 | #425, claimed | 400, 9 | `issue-425/`: `425-tests`, `425-change` | 5b73ddd77886 | 415a76343f92 | yes | full suite 3,395 of 3,395 |
| 4 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | 2239043215bb | 1a75281ad1cd | yes | 749 of 749 |
| 5 | #620 | 226, 16 | `issue-620/`: `tests`, `change` | 3aff21564042 | 13fc6d3f5ddf | yes | 294 of 294 |
| 6 | #609 | 400, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | 5b6f6dbe96fe | 42a00f9081f5, repaired | tests yes; **the change conflicts with #604** in `scripts/gw.mjs` | 27 of 27 |
| 7 | #615 | 400, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | c32f6efe4d6f, repaired | de9e2c39ab68 | tests with `-3` after the repair of #609; change yes | 32 of 32 |
|  | #419 on the end | 200, 5 | `issue-419/419.patch` | | fedddc59a522 | yes; after #408 it conflicts, below | 681 of 681 in the 19 test files that name its documents |

#425 also applies before #406: 3f86a57926f4 (tests), 21b467734a44 (change). With #406 and #605 after it the tree is `415a76343f92` again.

## #609 and #615 need repairs at the claim
`issue-609/claim-notes.md` has them, first section: the conflict in `scripts/gw.mjs`, `current_user_can_bypass: 'never'` in the constant `TAGS`, and the strict policy in the test data of #615. With them the tests of `drill-merges`, `drill`, `live-rules`, `on` and `gw` pass after #615, 48 of 48; without them every test of `drill-merges` fails.

## #408 merges in between and conflicts
Its patches are 319 lines in 12 files, written on #590 and #406 without #405. `408-tests` applies everywhere below.

- **On #425, #406 and #605:** `408-change` conflicts in two places, both from #405: `docs/spec.md:1025`, the row on `review-queue`, and `scripts/human/inbox.mjs:7`, the imports. `issue-408/claim-notes.md`, step 3, says how to solve them.
- **After #409**, its place since D-174: the same two and `docs/setup.md:247`. Tried on the tree after #615.
- **#419 after #408**, tried on an older tree without #405, because #408 applies only there: real conflicts in `docs/overhaul/log.md` and `docs/spec.md`; `docs/setup.md` refuses too and merges with `-3`. `issue-408/tools/edits-for-419.txt` has the 19 edits of D-168 as old and new texts.

The trees at the claims after #408 differ from all of these: compare the diff, not the tree.

## Beside the row
- **#599:** `issue-599/change.diff` on 0abd0f29 gives `daa049bae5df`. Its claim starts from `main` after #426.
- **#613** starts after the landing: `issue-426/613/`, its port to the end of the older row with #419 and #408. On 0abd0f29 its tests apply, but `613-change.diff` does not: one place at `scripts/gate/dependency-lane.mjs:28`, because the merged #405 counts a linked issue only when its text names `PR #N`.
- **#389 and #427** rest on that older end too: `issue-426/389/389.patch`, `issue-426/427/427.patch`. `issue-426/tools/final-tree.sh` builds that tree and stops at #609 until its patch is repaired. The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`. None of these was tried again here.
