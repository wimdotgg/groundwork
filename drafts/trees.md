# The row of drafts from #404 to #615, and #425, with every tree

State 2026-12-28, 13:50 SAST. Base: `epic/334` at bb712135, tree `803c98ba1ac9`. Then `git apply --index <patch>`, one commit per patch, in the order of `order.txt`, which is the order of the merges. Paths are from `drafts/`. Every patch was applied from these files on that base, without `--3way`, with these trees.

The row is new from #404 on: a finished `gate` starts the sweep (D-167), the skip for workflow files is gone (D-161), On is repaired (D-160, D-165), and #620 is in it. Use no older patch. `row-differences.md` says what changed per task, `issue-texts.md` what has to change on GitHub.

With #401 or #408 in between, the trees at the claims differ: compare the diff, not the tree. Older rows are in the history of this branch; the last one is in d50cb0d.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Changed | Tests in this row |
|---|---|---|---|---|---|---|---|
| 1 | #404 | 400, 6 | `issue-404/`: `404-tests`, `404-change` | 909c75d79100 | ba94e79ea20f | by s5-3 | 785 of 785, by s5-3 |
| 2 | #598 | 399, 9 | `issue-598/`: `598-tests`, `598-change` | 234b1ad725ff | 1e97e2264ba0 | by s5-3 | 795 of 795, by s5-3 |
| 3 | #601 | 388, 8 | `issue-601/`: `601-tests`, `601-change` | b8f83decc9d9 | b374a4a3d386 | by s5-3 | 804 of 804, by s5-3 |
| 4 | #590 | 395, 5 | `issue-590/`: `590-tests`, `590-change` | 1e82a88da82c | 212919270039 | by s5-3 | full suite 3,290 of 3,290, by s5-3 |
| 5 | #405 | 397, 15 | `issue-405/`: `405-tests`, `405-change` | fe1c676c18d5 | caa30b726059 | yes | **full suite 3,301 of 3,301** |
| 6 | #406 | 400, 6 | `issue-406/`: `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | ff138077afdb (a1), 620455dfcadc (b1) | 71a289e30ef5 (a2), 63b2ec10aa24 (b2) | by p406-1 | 159 of 159 |
| 7 | #409 | 400, 17 | `issue-409/`: `409-tests`, `409-change` | 2c191a84e198 | 4fe550d5bd38 | yes | 749 of 749 |
| 8 | #620 | 226, 16 | `issue-620/`: `tests`, `change` | 95400df101b7 | 2908f76f30a5 | context | 294 of 294 |
| 9 | #416 | 400, 3 | `issue-416/1-416` |  | 750f6de99f6a | by p416-1 | 16 of 16 |
| 10 | #604 | 400, 10 | `issue-604/2-604` |  | b23a8e6a2c15 | by p416-1 | 345 of 345 |
| 11 | #605 | 399, 2 | `issue-605/3-605` |  | 3ff29bd69e2d | by p416-1 | 7 of 7 |
| 12 | #609 | 400, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | 8613ca0aae5a | 404bb946838c | by p416-1, D-170 | 27 of 27 |
| 13 | #615 | 400, 3 | `issue-609/drafts/`: `3-new-tests`, `4-new-change` | 271fa233cb90 | 7f8227218bbf | by p416-1, D-170 | 32 of 32 |
|  | #425 last | 400, 9 | `issue-425/`: `425-tests`, `425-change` | f444f6ff23f3 | bebae0895705 | context | **full suite 3,395 of 3,395** |

"Changed" compares with the row in d50cb0d; "context" means that only surrounding lines or line numbers moved. A test count without "full suite" is the tests that the patch touches, with those of the modules it changes. Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409.

## Other orders
None has a conflict. Every order of the whole row ends in `bebae0895705`.

| Order | Trees | Tests |
|---|---|---|
| #425 right after #405 (tests, change) | 191873e02835, fd29210469ef | touched files and lanes 111 of 111 |
| then #406 (b2), #409, #620 | 88be20654570, faf0d395833b, 0b3cce72b884 | none |
| then #416, #604, #605, #609, #615 | 1dc28bd9d67b, 97aa87c9f67e, 0fffb64ddd47, f6241d639ffc, bebae0895705 | the last is the end of the row: full suite |
| #425 after #406 (tests, change), then as above | 54f21c534d4a, 88be20654570 | none |
| #425 after #409 (tests, change), then as above | 8bc40ea106bd, faf0d395833b | none |
| A10 of #401 fails: `a1`, `a2` and `fallback-if-a10-fails.diff` of #406 | c99fb7efbcdb | none |
| then #409, #620, … #615, #425 | facec212ea0c, ab4d9774808c, 11344b21b7dd, 1349f1d4ef5c | `look-files.test.mjs` after #409: 19 of 19 |

## Beside the row
Both were applied from these files on 2026-12-28, without `--3way`, with these trees.

| Task | Lines, files | Base | Patches | Tree after the tests | Tree after the change | Tests |
|---|---|---|---|---|---|---|
| #408 | 319, 12 | bb712135 with #404, #598, #601, #590 and the four patches of #406, tree b9d0de9c5e7d; #405 is not in it | `issue-408/`: `408-tests`, `408-change` | 5f811845c1e6 | 6d79ecdfe2bb | full suite 3,333 of 3,333 |
| #419 | 200, 5 | the end of the row, tree bebae0895705 | `issue-419/419.patch` | | 4dace98be39b | the 19 test files that name one of these documents: 634 of 634 checks in 18 of them and 47 of 47 in the last; rehearsal 32 of 32; full suite at the claim |

Expected at the claim of #408: a small conflict with #405 in the imports of `scripts/human/inbox.mjs` and in one row of `docs/spec.md`. #408 merges before #419 and changes `docs/spec.md` too, so #419 can meet conflicts there; `issue-408/tools/edits-for-419.txt` has the 19 edits of D-168 as old and new texts.

#613 (`issue-405/7a`, `7b`) starts after the landing; `issue-405/changes-for-613.md` says how to port it.
