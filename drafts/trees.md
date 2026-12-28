# The row of drafts from #404 to #615, and #425, with every tree

State 2026-12-28, 14:20 SAST. Base: `epic/334` at 2e2e7e17, tree `675ff87c1dd9`. Then `git apply --index <patch>`, one commit per patch, in the order of `order.txt`, which is the order of the merges. Paths are from `drafts/`. Every patch was applied from these files on that base, without `--3way`, with these trees.

The row is new from #404 on: a finished `gate` starts the sweep (D-167), the skip for workflow files is gone (D-161), On is repaired (D-160, D-165), and #620 is in it. Use no older patch. `row-differences.md` says what changed per task, `issue-texts.md` what has to change on GitHub.

**The base has moved from bb712135 to 2e2e7e17 (#401).** That adds two documents, `docs/overhaul/probes/stage-5.md` and `stage-6.md`, and nothing else. So every tree here is new and no patch changed: every order below was applied again in a scratch clone, and at each step the tree without these two files is the one that stood here before. The test runs named here ran on those older trees; no test names either document.

**#404 has merged as b8f2ead1 (PR #621), exactly as drafted:** `epic/334` has the tree of row 1, `49ebf47e2002`. **#598 has merged as accbdfde (PR #622)** with one commit more than its draft, a comment and two test names: tree `849d77cde1a2`, not that of row 2. So the trees below no longer hold from #598 on. Known by `s5-3`: #601 applies unchanged, `3bb65941c353`, then `4f071f09565b`; #590 needs one context line in `590-change.diff` (line 42 = the new text of `lanes.mjs:29`), then `d5a6fcfe0093` and `5cfd8b6c4c8f`. For the others compare the diff, not the tree.

With #408 in between, the trees at the claims differ: compare the diff, not the tree. Older rows are in the history of this branch; the last one with older patches is in d50cb0d, the last trees on bb712135 are in 968b7ddd.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Changed | Tests in this row |
|---|---|---|---|---|---|---|---|
| 1 | #404 | 400, 6 | `issue-404/`: `404-tests`, `404-change` | e19a821058ff | 49ebf47e2002 | by s5-3 | 785 of 785, by s5-3 |
| 2 | #598 | 399, 9 | `issue-598/`: `598-tests`, `598-change` | 185cce00839f | e7e4b966c5a7 | by s5-3 | 795 of 795, by s5-3 |
| 3 | #601 | 388, 8 | `issue-601/`: `601-tests`, `601-change` | 35b28c56dbb4 | ae43266ddf1b | by s5-3 | 804 of 804, by s5-3 |
| 4 | #590 | 395, 5 | `issue-590/`: `590-tests`, `590-change` | 5273d072217a | ffd3e3a7ce1f | by s5-3 | full suite 3,290 of 3,290, by s5-3 |
| 5 | #405 | 397, 15 | `issue-405/`: `405-tests`, `405-change` | d88330c2c283 | fdf1a164c0a3 | yes | **full suite 3,301 of 3,301** |
| 6 | #406 | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | 9a5efa41eb82 (a1), 8d1ac5261222 (b1) | d03cc71a8e62 (a2), bfb66baf8f09 (b2) | by p406-1 | 159 of 159 |
| 7 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | 5797342f321c | 368765840892 | yes | 749 of 749 |
| 8 | #620 | 226, 16 | `issue-620/`: `tests`, `change` | 4c81f4506f4e | a869623a290c | context | 294 of 294 |
| 9 | #416 | 400, 3 | `issue-416/1-416` |  | f406aafab0ef | by p416-1 | 16 of 16 |
| 10 | #604 | 400, 10 | `issue-604/2-604` |  | c9a04ea4576d | by p416-1 | 345 of 345 |
| 11 | #605 | 399, 2 | `issue-605/3-605` |  | 43192bc11492 | by p416-1 | 7 of 7 |
| 12 | #609 | 400, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | 3681e873813e | 4eb584a9ba20 | by p416-1, D-170 | 27 of 27 |
| 13 | #615 | 400, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | e68c50edfc89 | fbac28de05ed | by p416-1, D-170 | 32 of 32 |
|  | #425 last | 400, 9 | `issue-425/`: `425-tests`, `425-change` | 085aa5c2eb2a | 63cb2b8364e3 | context | **full suite 3,395 of 3,395** |

"Changed" compares with the row in d50cb0d; "context" means that only surrounding lines or line numbers moved. A test count without "full suite" is the tests that the patch touches, with those of the modules it changes. Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409.

## Other orders
None has a conflict. Every order of the whole row ends in `63cb2b8364e3`.

| Order | Trees | Tests |
|---|---|---|
| #425 right after #405 (tests, change) | 9c660132bdea, 81edd9fd38ee | touched files and lanes 111 of 111 |
| then #406 (b2), #409, #620 | 4f3c09689f5a, 058fa137b7de, dc671905a42e | none |
| then #416, #604, #605, #609, #615 | 3429a717877a, 3dacb1711452, 25dc2d79de96, ba89bd9120ad, 63cb2b8364e3 | the last is the end of the row: full suite |
| #425 after #406 (tests, change), then as above | 3f0c87353972, 4f3c09689f5a | none |
| #425 after #409 (tests, change), then as above | 17112683c2ea, 058fa137b7de | none |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | 2cac8e8383c0 | none |
| then #409, #620, … #615, #425 | 400419742cc2, 9b89d4f7c14b, 3c5580bf67cb, c16399cfcc72 | `look-files.test.mjs` after #409: 19 of 19 |

## Beside the row
Both were applied from these files on 2026-12-28, without `--3way`, with these trees.

| Task | Lines, files | Base | Patches | Tree after the tests | Tree after the change | Tests |
|---|---|---|---|---|---|---|
| #408 | 319, 12 | 2e2e7e17 with #404, #598, #601, #590 and the four patches of #406, tree 373faef9892e; #405 is not in it | `issue-408/`: `408-tests`, `408-change` | 674ba931424b | 0cfd58a357a3 | full suite 3,333 of 3,333 |
| #419 | 200, 5 | the end of the row, tree 63cb2b8364e3 | `issue-419/419.patch` | | b97aea01144b | the 19 test files that name one of these documents: 634 of 634 checks in 18 of them and 47 of 47 in the last; rehearsal 32 of 32; full suite at the claim |

Expected at the claim of #408: a small conflict with #405 in the imports of `scripts/human/inbox.mjs` and in one row of `docs/spec.md`. #408 merges before #419 and changes `docs/spec.md` too, so #419 can meet conflicts there; `issue-408/tools/edits-for-419.txt` has the 19 edits of D-168 as old and new texts.

#613 starts after the landing: `issue-426/613/`, its port to the end of the row with #419 and #408. The patches of #389 and #427 rest there too: `issue-426/389/389.patch`, `issue-426/427/427.patch`; `issue-426/tools/final-tree.sh` builds that tree. The texts of stage 6D rest on the end of the row: `stage-6d/README.md`.
