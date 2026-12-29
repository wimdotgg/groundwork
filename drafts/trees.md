# The drafts that are left: #613, #599, #638, #639 and #636, with every tree

State 2026-12-29T15:11Z. Base: `epic/334` 61f544e7, tree `a4fd6bea13f9`, which holds the merged #408 and #419. Paths are from `drafts/`; each patch goes in with `git apply --index <patch>`, one row after the other. Tried from these files on 2026-12-29, only applied; no test ran on these trees. #640 comes before them all (D-191) and changes `scripts/ci/pr-metadata.test.mjs`, as #638 does, and `scripts/groundwork/drill-merges.test.mjs`: every tree below moves with its merge.

| # | Task | Patches | Tree after the tests | Tree after the change |
|---|---|---|---|---|
| 1 | #613, after #426 | `issue-426/613/`: `613-tests.patch`, `613-change.patch` | 3061809113ce | 4ee2a9bf3081 |
| 2 | #599, after #426 | `issue-599/change.diff` | | b8daf5a486e0; on the base alone de0007c61b79 |
| 3 | #638, after #426, #613 and #599 | `issue-638/`: `tests.diff`, `change-after-613.diff` | 1d210fe4eadf | 2429b943df4c |
| 4 | #639, after #426 and #638 | `issue-639/`: `tests.diff`, `change.diff`, `docs.diff` | 623c6d53839b | 684a85a7e1db, with the documents 83b8fdbf55f7 |
| 5 | #636, after #426 and #613 | `issue-636/`: `tests.diff`, `change.diff` | 02b0b3db98d7 | 125653064e9b; two edits of the spec in `edits-spec.txt` come on top |

Once those two edits are in the tree, `docs.diff` of #639 does not apply in `docs/spec.md`: both change the row of `human/inbox.mjs`. #636 may also come right after row 2 (33fb30dc7c6d, 167602fee6e9); #638 and #639 then give the same last tree, 125653064e9b. On the base alone it applies too (c3eeb985b6a2, a90f2d549919).

**Tests:** the full suite passed on the base, 3,403 of 3,403 (PR #634). On the older head 22ec921e of `issue/408` it passed with #419, 3,408 of 3,408, and with #419 and #613, 3,410 of 3,410. For #636 only `scripts/human/*.test.mjs` ran, 75 of 75. For #638, on the head e6ae535f of #419 with #613 and #636, 3,419 of 3,419, without #599. For #639, on that tree with #638: no failure (`issue-639/checks.md`). #419 passed with 3,409 of 3,409 on its last code. Each claim runs the full suite on its own.

- **#613:** 245 lines in 4 files. With the tests alone 5 of 37 are red in `lanes.test.mjs`. The last repair is reviewed on the live PR (`issue-426/613/claim-notes.md`).
- **#389 and #427** rest on the head e6ae535f of #419, tree `cbb385410876`: with `389.patch` `74a234bdb6d0`, with `427.patch` on that `216a6e44138f`; the full suite passed there, 3,408 of 3,408, on a tree that differs in two lines of `docs/overhaul/cutover-gate.md`. On 61f544e7 `389.patch` applies, tree `cbebf9c4f203`; of `427.patch` the log entry does not, the other six files do. `p426-1` rebuilds it on 61f544e7. On a tree with #639 its parts in `docs/setup.md` and `docs/spec.md` do not apply either: one more port after that sync.
- The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`; they were not tried again here.
