# The drafts that are left: #419, #613, #636 and #599, with every tree

State 2026-12-29T10:23Z. Base: `epic/334` e94cba8e, tree `cb745571aea5`, which holds the merged #408. Paths are from `drafts/`; each patch goes in with `git apply --index <patch>`. Every patch was tried from these files on 2026-12-29.

| # | Task | Patches | Tree after the tests | Tree after the change | Applies |
|---|---|---|---|---|---|
| 1 | #419, claimed, PR #637 | `issue-419/`: `419-tests.patch`, `419.patch`; its branch wins | ebf00be6ca74 | none | the tests yes; `419.patch` conflicts in `docs/overhaul/log.md` alone, because #408 filled its entry there |
| 2 | #613, after #426 | `issue-426/613/`: `613-tests.patch`, `613-change.patch` | 547a793f7c5e | 4157497586d6 | yes, on the base alone |
| 3 | #636, after #426 and #613 | `issue-636/`: `tests.diff`, `change.diff` | f56a4d377ac9 | 843b23416de0 | yes, on row 2; on the base alone too, trees 263644057920 and a5a3a2f23b4a; two edits of the spec in `edits-spec.txt` come on top |
| 4 | #599, after #426 | `issue-599/change.diff` | | f006df9ebe41 | yes, on the base alone |

**Tests:** the full suite passed on the base, 3,403 of 3,403 (PR #634). On the older head 22ec921e of `issue/408` it passed with #419, 3,408 of 3,408, and with #419 and #613, 3,410 of 3,410. For #636 only `scripts/human/*.test.mjs` ran, 75 of 75. Each claim runs the full suite on its own.

- **#613:** 245 lines in 4 files. With the tests alone 5 of 37 are red in `lanes.test.mjs`. The last repair is reviewed on the live PR (`issue-426/613/claim-notes.md`).
- **#389 and #427** rest on the end of an older row. On the base `389.patch` applies; `427.patch` does not, in `docs/overhaul/log.md` and `docs/setup.md`, which its claim solves. Beside them lie exact edits in no patch: `edits-for-389.txt` (3) and `edits-for-427.txt` (21) from #408 (D-180), `edits-from-419.txt` (19) from #419 (D-181). All of them fit on the base.
- The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`; they were not tried again here.
