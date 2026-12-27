# The row of drafts from #399 to #615 on the repaired Gate, with every tree

State 2026-12-27T17:58Z. Base: `epic/334` at b285611, tree `c33c8ee59e61`: #396 has merged, with its repair of Gate (D-151). Then `git apply --index <patch>`, one commit per patch, in this order, which is the order of the merges. Paths are from `drafts/`. All of it was applied again on that base, without `--3way`, with these trees.

**`0-repair-gate-3.diff` is merged: do not apply it.** The merged #396 is that patch and two documents, `docs/overhaul/cutover-gate.md` and `docs/overhaul/gates/stage-4b.md`; nothing else differs. The patches are the ones of 15:01Z, only the trees are new. The tests ran before the merge, on the same code without these two documents. With #400, #401 and #408 in between, the trees at the claims differ again: compare the diff, not the tree. The trees of 15:01Z are in commit f1953fa3 of this branch, older patches in 7000195b.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Changed | Tests, before the merge of #396 |
|---|---|---|---|---|---|---|---|
| 1 | #399 | 381, 15 | `issue-399/claim/`: `399-tests`, `399-change` | 59117a094ecb | 72611f1363ca | context only | full suite 3,246 of 3,246 |
| 2 | #594 | 394, 6 | `issue-594/`: `594-tests`, `594-change` | f731d5fce248 | 3156671363f8 | yes | touched 830 of 830 |
| 3 | #404 | 391, 6 | `issue-404/`: `404-tests`, `404-change` | 66ada2dd7300 | 30d3939236fc | tests | touched 839 of 839 |
| 4 | #598 | 392, 7 | `issue-598/`: `598-tests`, `598-change` | df5ce49e1b13 | ad19bfc37a6b | yes | touched 847 of 847 |
| 5 | #601 | 392, 8 | `issue-601/`: `601-tests`, `601-change` | 8e51c84c3bee | af7af99bba31 | yes | touched 855 of 855 |
| 6 | #590 | 382, 5 | `issue-590/`: `590-tests`, `590-change` | e588566dce12 | 6764782fb192 | carried lines | full suite 3,288 of 3,288 |
| 7 | #405 | 399, 15 | `issue-405/`: `405-tests`, `405-change` | 60e87b1e8696 | 4690a2f995d0 | one test row | touched 1,204 of 1,204 |
| 8 | #406 | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | ccb3c3035acb (a1), b33b36916d08 (b1) | 221d7382d900 (a2), 3aa7bfcf5a76 (b2) | yes, b1 and b2 | touched 1,035 of 1,035 |
| 9 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | 5cffe56c157a | 054f2ada2890 | no | full suite 3,344 of 3,344 |
| 10 | #416 | 383, 3 | `issue-416/1-416` | | 50e99fc00ddf | fixture | touched 1,281 of 1,281 |
| 11 | #604 | 394, 10 | `issue-604/2-604` | | 3d2a9baf5175 | no | touched 1,221 of 1,221 |
| 12 | #605 | 370, 2 | `issue-605/3-605` | | a5ba254d853d | no | touched 1,227 of 1,227 |
| 13 | #609 | 399, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | 6abf9d0cb843 | 9074c4446b49 | yes | touched 902 of 902 |
| 14 | #615 | 399, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | d8810c28506f | 67d05ca84743 | tests | full suite 3,374 of 3,374 |
| | #425 last | 400, 9 | `issue-425/`: `425-tests`, `425-change` | 4a6f0c887e4a | 7dd8fadd5ff2 | no | full suite 3,383 of 3,383 |

"Changed" compares with the older patches: `row-differences.md` says what. Kimi read every change: pass, no findings. "Touched" is every test of `scripts/gate`, the settings, check, inbox and review-queue tests, and what the task touches.

## Other orders
None has a conflict.

| Order | Tree | Tests |
|---|---|---|
| #425 right after #405 | 6f6274edb66c; with the A18 switch 800998a865b9 | touched 907 of 907, without the switch |
| #425 after #406, then #409 | c04075be76d8, then f8c07ed824fe | the second: next row |
| #425 right after #409 | f8c07ed824fe | touched 908 of 908 |
| then #416, #604, #605, #609, #615 | 690d8eee6839, 6c2cab49ad8c, 7c0358f53e04, 0902d194386f, 7dd8fadd5ff2 | the last: full suite, above |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | 7d05a30b6421 | none |
| then #409, then #425 | feb96c67d9f7, a7a7e0cf20d4 | none |
