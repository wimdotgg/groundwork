# The row of drafts from #399 to #615 on the repaired Gate, with every tree

State 2026-12-27T15:01Z. Base: `epic/334` at db512a5, then `0-repair-gate-3.diff`, which lies beside this file: the repair of Gate from #396 (D-151), tree `e73874c9f9cf`. Then `git apply --index <patch>`, one commit per patch, in this order, which is the order of the merges. Paths are from `drafts/`. All of it was applied again when saved here, without `--3way`, with these trees.

**Once #396 has merged, leave `0-repair-gate-3.diff` out:** `epic/334` then holds the repair. The record files of #396 are not in this base. With them, and with #400, #401 and #408 in between, the trees at the claims differ: compare the diff, not the tree. This list replaces the one of 00:23Z; the older patches are in commit 7000195b of this branch.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Changed | Tests on that tree |
|---|---|---|---|---|---|---|---|
| 1 | #399 | 381, 15 | `issue-399/claim/`: `399-tests`, `399-change` | b0353b03d43e | 5c1e5b78e2e4 | context only | full suite 3,246 of 3,246 |
| 2 | #594 | 394, 6 | `issue-594/`: `594-tests`, `594-change` | bb073ae1fe81 | 6c5e79ceb9a8 | yes | touched 830 of 830 |
| 3 | #404 | 391, 6 | `issue-404/`: `404-tests`, `404-change` | 6ca1d352a7a4 | 73673394510e | tests | touched 839 of 839 |
| 4 | #598 | 392, 7 | `issue-598/`: `598-tests`, `598-change` | e4736461da1c | c3546618d79a | yes | touched 847 of 847 |
| 5 | #601 | 392, 8 | `issue-601/`: `601-tests`, `601-change` | b9f42844a75b | ffbcff104cc5 | yes | touched 855 of 855 |
| 6 | #590 | 382, 5 | `issue-590/`: `590-tests`, `590-change` | 469cc0a558c6 | 467b866a0fc5 | carried lines | full suite 3,288 of 3,288 |
| 7 | #405 | 399, 15 | `issue-405/`: `405-tests`, `405-change` | dd391529379f | 3a2d11deb021 | one test row | touched 1,204 of 1,204 |
| 8 | #406 | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | 2c11ec8f4231 (a1), 26fe85dab8ab (b1) | 7fc48663e85c (a2), c188014b5383 (b2) | yes, b1 and b2 | touched 1,035 of 1,035 |
| 9 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | eb17c38c0460 | 076e6acbdc3e | no | full suite 3,344 of 3,344 |
| 10 | #416 | 383, 3 | `issue-416/1-416` | | da46cb9b802c | fixture | touched 1,281 of 1,281 |
| 11 | #604 | 394, 10 | `issue-604/2-604` | | f56f1ece0cb8 | no | touched 1,221 of 1,221 |
| 12 | #605 | 370, 2 | `issue-605/3-605` | | 7803c72118f9 | no | touched 1,227 of 1,227 |
| 13 | #609 | 399, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | e6b784eab1cd | eef9ca729ab1 | yes | touched 902 of 902 |
| 14 | #615 | 399, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | 5ac122e792b1 | ef722cfec78d | tests | full suite 3,374 of 3,374 |
| | #425 last | 400, 9 | `issue-425/`: `425-tests`, `425-change` | 2fd25b93e00f | 4da024684faf | no | full suite 3,383 of 3,383 |

"Changed" compares with the older patches: `row-differences.md` says what. Kimi read every change: pass, no findings. "Touched" is every test of `scripts/gate`, the settings, check, inbox and review-queue tests, and what the task touches.

## Other orders
None has a conflict.

| Order | Tree | Tests |
|---|---|---|
| #425 right after #405 | c405f5962fb0; with the A18 switch d71c4a2664bc | touched 907 of 907, without the switch |
| #425 after #406, then #409 | 5294596d094e, then 269e938c0f8d | the second: next row |
| #425 right after #409 | 269e938c0f8d | touched 908 of 908 |
| then #416, #604, #605, #609, #615 | ccc94d62a490, 77f80e51f94c, 2419d396cfc1, 4d9aae2c6f6f, 4da024684faf | the last: full suite, above |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | fe95ff9c756d | none |
| then #409, then #425 | 190ac11c346e, eb196e7cd824 | none |
