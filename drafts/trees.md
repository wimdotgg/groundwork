# The row of drafts from #404 to #615, with every tree

State 2026-12-27, 22:45 SAST. Base: `epic/334` at bb712135, tree `803c98ba1ac9`: #594 and #400 have merged. Then `git apply --index <patch>`, one commit per patch, in this order, which is the order of the merges. Paths are from `drafts/`. All of it was applied on that base, without `--3way`, with these trees. `order.txt` lists the patches in this order.

The row was built again after D-157 (#404 merges `unstable`) and D-156 (why GitHub kept the drill PRs blocked). `row-differences.md` says what changed per task. All patches from #598 on are new or have new context: use no older one.

**Tests:** the full suite at the end of the row ran on exactly the tree below. The other runs came before #400 merged: the same code without its documents and with an older wording of one sentence in `inbox.mjs`, whose tests ran again at #598 (47 of 47). The run after #590 also had an older comment in `review-queue.mjs`. With #401 or #408 in between, the trees at the claims differ again: compare the diff, not the tree.

Older rows are in the commits afe8193 (on 6d14a50c), 9a3110b8 (on b285611) and f1953fa3 of this branch. #594 and #399 are merged, and so is `0-repair-gate-3.diff`: apply none of them.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Changed | Tests of this rebuild |
|---|---|---|---|---|---|---|---|
| 1 | #404 | 400, 6 | `issue-404/`: `404-tests`, `404-change` | ec122a8c847a | 72e6ac2a611b | yes | four touched files 77 of 77 |
| 2 | #598 | 393, 8 | `issue-598/`: `598-tests`, `598-change` | 21d3a28c42ab | 1a17f5211fee | yes | touched 848 of 848 |
| 3 | #601 | 392, 8 | `issue-601/`: `601-tests`, `601-change` | e29952b0fea0 | faaf10d849af | two lines | touched 856 of 856 |
| 4 | #590 | 383, 5 | `issue-590/`: `590-tests`, `590-change` | 8a51c2809af2 | 0da8a8a8d105 | yes | full suite 3,289 of 3,289 |
| 5 | #405 | 399, 15 | `issue-405/`: `405-tests`, `405-change` | 7a20549d9caf | 03bf2bd604a1 | carried lines | touched 1,205 of 1,205 |
| 6 | #406 | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | dae442b619b2 (a1), fae537389231 (b1) | 3febc09acf87 (a2), 9acfd84f3dbd (b2) | one line in b2 | touched 1,036 of 1,036 |
| 7 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | 5c19af982b65 | be71bc0589f4 | no | full suite 3,345 of 3,345 |
|  | #620 after #409 | 226, 16 | `issue-620/`: `tests`, `change` | 6bb8990c999f | 1ef94f84afea | new, 2026-12-28 | full suite 3,352 of 3,352 |
| 8 | #416 | 383, 3 | `issue-416/1-416` |  | 276406fc7ce4 | no | touched 1,282 of 1,282 |
| 9 | #604 | 394, 10 | `issue-604/2-604` |  | 6e80c9dd2799 | no | touched 1,222 of 1,222 |
| 10 | #605 | 370, 2 | `issue-605/3-605` |  | c35902b02b24 | no | touched 1,228 of 1,228 |
| 11 | #609 | 400, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | f5c2a5719d21 | e90622eb4ebd | yes | touched 903 of 903 |
| 12 | #615 | 398, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | 480ee5b37c99 | 1433faa11517 | tests | with #425: next row |
|  | #425 last | 400, 9 | `issue-425/`: `425-tests`, `425-change` | 22b6578f2e40 | be013abbd286 | one comment | full suite 3,384 of 3,384, at the end of the row |

#620 is new and not in `order.txt`. The trees of the rows from #416 on are without it; those with it stand in `issue-620/claim-notes.md`, where every later patch applied without a conflict and no tests ran. The drafts of #404 to #590, #406 and #416 to #615 are being changed (D-160, D-165, D-167): new rows come with the next batch.

"Changed" compares with the older patches: `row-differences.md` says what. Kimi read every change: pass, no findings. "Touched" is every test of `scripts/gate`, the settings, check, inbox and review-queue tests, and what the task touches.

## Other orders
None has a conflict.

| Order | Tree | Tests |
|---|---|---|
| #425 right after #405 | e33110428f52; with the A18 switch 62c4f04a3216 | none in this rebuild |
| #425 after #406, then #409 | b3134fe4dd6f, then e9e08e763e42 | the second: next row |
| #425 right after #409 | e9e08e763e42 | none in this rebuild |
| then #416, #604, #605, #609, #615 | e65219beea8d, 7f27b5568264, 357a440ff879, 34690aa3856f, be013abbd286 | the last: full suite, above |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | d2f608e77710 | none |
| then #409, then #425 | 4e2ac6cf5061, db8556cee399 | none |

## Two drafts beside the row
#400 has merged as bb712135; `issue-400/400-draft.diff` is history. `issue-408/408.patch` conflicts on bb712135 in `docs/spec.md`, `docs/workflow.md` and `docs/overhaul/log.md`. Its claim rebuilds it anyway.
