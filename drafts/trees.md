# The drafts that are left: #419, #613, #636, #599 and #638, with every tree

State 2026-12-29T13:56Z. Base: `epic/334` e94cba8e, tree `cb745571aea5`, which holds the merged #408. Paths are from `drafts/`; each patch goes in with `git apply --index <patch>`. Every patch was tried from these files on 2026-12-29.

| # | Task | Patches | Tree after the tests | Tree after the change | Applies |
|---|---|---|---|---|---|
| 1 | #419, claimed, PR #637 | `issue-419/`: `419-tests.patch`, `419.patch`; its branch wins | ebf00be6ca74 | none | the tests yes; `419.patch` conflicts in `docs/overhaul/log.md` alone, because #408 filled its entry there |
| 2 | #613, after #426 | `issue-426/613/`: `613-tests.patch`, `613-change.patch` | 547a793f7c5e | 4157497586d6 | yes, on the base alone |
| 3 | #636, after #426 and #613 | `issue-636/`: `tests.diff`, `change.diff` | f56a4d377ac9 | 843b23416de0 | yes, on row 2; on the base alone too, trees 263644057920 and a5a3a2f23b4a; two edits of the spec in `edits-spec.txt` come on top |
| 4 | #599, after #426 | `issue-599/change.diff` | | f006df9ebe41 | yes, on the base alone |
| 5 | #638, after #426, #613 and #599 | `issue-638/`: `tests.diff`, `change-after-613.diff` | e0c3b5990abb | 3013cf5af702 | yes, on the base with row 2 and row 4 (tree 4d409aac922d); then #636: 3b6326a3332d and fe2b453d1082. Its other orders: `issue-638/checks.md` |

**Tests:** the full suite passed on the base, 3,403 of 3,403 (PR #634). On the older head 22ec921e of `issue/408` it passed with #419, 3,408 of 3,408, and with #419 and #613, 3,410 of 3,410. For #636 only `scripts/human/*.test.mjs` ran, 75 of 75. For #638, on the head e6ae535f of #419 with #613 and #636, 3,419 of 3,419, without #599. Each claim runs the full suite on its own.

- **#613:** 245 lines in 4 files. With the tests alone 5 of 37 are red in `lanes.test.mjs`. The last repair is reviewed on the live PR (`issue-426/613/claim-notes.md`).
- **#389 and #427** rest on the head e6ae535f of #419, tree `cbb385410876`: with `389.patch` `74a234bdb6d0`, with `427.patch` on that `216a6e44138f`; the full suite passed there, 3,408 of 3,408, on a tree that differs in two lines of `docs/overhaul/cutover-gate.md`. On the base alone `389.patch` applies; `427.patch` does not, in `docs/overhaul/log.md` and `docs/spec.md`, because the entry and the sentences of #419 are not there yet. All exact edits are in the two patches; the lists beside them are for a moved base (D-184). On the newer head 18ea9662 of #419 `389.patch` applies, tree `217f8722cfbb`; of `427.patch` the log entry does not, the other six files do. It is rebuilt after the merge of #419.
- The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`; they were not tried again here.
