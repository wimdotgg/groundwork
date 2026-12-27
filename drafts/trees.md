# The row of drafts from #404 to #615 on the merged #594, with every tree

**2026-12-27, 21:30 SAST: #594 has merged as f8227739, tree `1b32c1ebac77`** (398 lines: three texts softened at the claim). #404 is new on it (ADR-131, `unstable` merges): 400 lines, tree after the tests `ac64da094b08`, after the change `6ba326a44931`. Every row from #598 on is old: `598-tests.diff` conflicts in `lanes.test.mjs`, so #598, #601 and #590 are rebuilt after #404, and all trees behind them change.

**2026-12-27T20:01Z: `s5-3` is building the row again on f8227739 plus the new #404, without a claim.** Until its result is saved here, the table below is history from #594 on, except that its patches still show the content of each task. Use no patch and no tree from #598 on.

**#400 has merged after it as bb712135, tree `803c98ba1ac9`,** documents only. The patches of #404 apply there without a conflict: `ec122a8c847a` after the tests, `72e6ac2a611b` after the change.

Older state, 2026-12-27T19:05Z. Base: `epic/334` at 6d14a50c, tree `161e90d5d760`: #396 has merged with its repair of Gate (D-151), and #399 with Gate in the kit. Then `git apply --index <patch>`, one commit per patch, in this order, which is the order of the merges. Paths are from `drafts/`. All of it was applied again on that base, without `--3way`, with these trees.

**#399 is merged and out of the row; `0-repair-gate-3.diff` is merged too: apply neither.** The merged #399 is its draft and one sentence more, in `docs/spec.md` 13.1 (`gate-folder` may end its caller); 383 lines. The patches are the ones of 15:01Z, only the trees are new. The tests ran before both merges, on the same code without the two documents of #396 and without that sentence. With #400, #401 and #408 in between, the trees at the claims differ again: compare the diff, not the tree. Older trees are in the commits 9a3110b8 (on b285611) and f1953fa3 of this branch, older patches in 7000195b.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Changed | Tests, before #396 and #399 merged |
|---|---|---|---|---|---|---|---|
| 1 | #594, merged as f8227739 with 398 lines | 394, 6 | `issue-594/`: `594-tests`, `594-change` | 118469f90760 | aae7add6b322 | yes | touched 830 of 830 |
| 2 | #404, replaced: 400 lines, trees above | 391, 6 | `issue-404/`: `404-tests`, `404-change` | b1f6a86b6452 | b22e0e8883e2 | tests | touched 839 of 839 |
| 3 | #598 | 392, 7 | `issue-598/`: `598-tests`, `598-change` | c57f096369cf | 2001ee301695 | yes | touched 847 of 847 |
| 4 | #601 | 392, 8 | `issue-601/`: `601-tests`, `601-change` | ee0789a506d9 | 427fbec30fb0 | yes | touched 855 of 855 |
| 5 | #590 | 382, 5 | `issue-590/`: `590-tests`, `590-change` | 7c9af6d6ed9c | e8f238278cdf | carried lines | full suite 3,288 of 3,288 |
| 6 | #405 | 399, 15 | `issue-405/`: `405-tests`, `405-change` | 38145b2aec2c | ac3ac00b4017 | one test row | touched 1,204 of 1,204 |
| 7 | #406 | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | 439916a38fc1 (a1), 374b4d10ea7b (b1) | 50b9eb4960a4 (a2), b68f261be6da (b2) | yes, b1 and b2 | touched 1,035 of 1,035 |
| 8 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | 8b1b2c0434da | b19d493d7dc1 | no | full suite 3,344 of 3,344 |
| 9 | #416 | 383, 3 | `issue-416/1-416` | | 9af511f84bf8 | fixture | touched 1,281 of 1,281 |
| 10 | #604 | 394, 10 | `issue-604/2-604` | | cec4c03a366d | no | touched 1,221 of 1,221 |
| 11 | #605 | 370, 2 | `issue-605/3-605` | | 484089de01e5 | no | touched 1,227 of 1,227 |
| 12 | #609 | 399, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | 4bd3c353dbf6 | 7bffc177a04a | yes | touched 902 of 902 |
| 13 | #615 | 399, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | db133a09c100 | f37dd0d0ea89 | tests | full suite 3,374 of 3,374 |
| | #425 last | 400, 9 | `issue-425/`: `425-tests`, `425-change` | 0e62e96b6143 | 4ca65898a008 | no | full suite 3,383 of 3,383 |

"Changed" compares with the older patches: `row-differences.md` says what. Kimi read every change: pass, no findings. "Touched" is every test of `scripts/gate`, the settings, check, inbox and review-queue tests, and what the task touches.

## Other orders
None has a conflict.

| Order | Tree | Tests |
|---|---|---|
| #425 right after #405 | 477f2dbca129; with the A18 switch f3da9e7fb396 | touched 907 of 907, without the switch |
| #425 after #406, then #409 | 96dc0afe6fa7, then 9abc23bc1a09 | the second: next row |
| #425 right after #409 | 9abc23bc1a09 | touched 908 of 908 |
| then #416, #604, #605, #609, #615 | 7612060eca17, efa723144ebe, 2d7c21784cff, 54dfe4e5b41a, 4ca65898a008 | the last: full suite, above |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | 2ae91c737b89 | none |
| then #409, then #425 | d9e7db23348f, f0c2c80352a1 | none |

## Two drafts beside the row
#400 has merged as bb712135; `issue-400/400-draft.diff` is history. `issue-408/408.patch` conflicts on bb712135 in `docs/spec.md`, `docs/workflow.md` and `docs/overhaul/log.md`. Its claim rebuilds it anyway.
