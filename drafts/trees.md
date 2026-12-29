# The drafts that are left: #408, #419, #599, #613 and #636, with every tree

State 2026-12-29T05:12Z. Base: the branch of #408 at 620f4c6c, tree `fbf331151e3c`, which holds `epic/334` 0eb997bf, tree `88ab51cc7106`. From there skip the two entries of #408 in `order.txt` and apply those of #419, #613 and #636 in its order, each with `git apply --index <patch>`; each of their trees holds the rows above it. #599 goes on `epic/334` 0eb997bf alone, without the other rows. Paths are from `drafts/`. Every patch but those of #408 was tried from these files on 2026-12-29, all but #599 on that head, the newest one.

| # | Task | Patches | Tree after the tests | Tree after the change | Applies |
|---|---|---|---|---|---|
| 1 | #408, claimed, PR #634 | its branch `issue/408` | | fbf331151e3c | the older patches in `issue-408/` (`408-tests`, `408-change`; trees 301c02117168 and 00d349ecac6b on 0eb997bf) are not used |
| 2 | #419 | `issue-419/`: `419-tests.patch`, `419.patch` | 978137ef5b9d | 5ad3f22bad80 | yes |
| 3 | #613, after #426 | `issue-426/613/`: `613-tests.patch`, `613-change.patch` | fb49d256e3e8 | 2035af987aae | yes; on 0eb997bf alone too, trees a67c15acae7f and 81672b9d2b54 |
| 4 | #636, after #426 and #613 | `issue-636/`: `tests.diff`, `change.diff` | 94a3243c32fe | f78a51490c86 | yes; two edits of the spec in `edits-spec.txt` come on top |
| 5 | #599, after #426 | `issue-599/change.diff` | | d94154a224e5 | yes; this tree is on 0eb997bf alone |

**Tests:** the full suite passed on the older head 22ec921e of `issue/408`, tree `ccf1455871ee`: 3,403 of 3,403; with #419 on it, tree `f7fac93760ec`, 3,408 of 3,408; with #419 and #613, tree `919052f8d697`, 3,410 of 3,410. Since that head only `docs/overhaul/log.md` has changed. No test ran on the trees in the table. Each claim runs the full suite on its own.

- **#408:** its branch has 397 lines in 17 files at 620f4c6c. `p408-1` saves them here itself.
- **#419:** the conflict of the morning in `docs/spec.md` is solved, and the three edits of `issue-419/edits-for-419.txt` are in the patch.
- **#613:** built again on the merged #405, 245 lines in 4 files. With the tests alone 5 of 37 are red in `lanes.test.mjs`. The last repair is reviewed on the live PR (`issue-426/613/claim-notes.md`).
- **#389 and #427** rest on the end of an older row with #419 and #408: `issue-426/389/389.patch`, `issue-426/427/427.patch`. On the tree of #419 above, 5ad3f22bad80, `389.patch` applies; `427.patch` does not, in `docs/setup.md`, which its claim solves. Beside them lie exact edits in no patch: `edits-for-389.txt` and `edits-for-427.txt` from #408 (D-180), `edits-from-419.txt` from #419 (D-181). Those for #427 fit on 620f4c6c and on the end of the row; those for #389 were tried on 22ec921e. `issue-426/tools/final-tree.sh` builds the tree of the landing: from `origin/issue/408` until that has merged, then from `epic/334`. The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`; they were not tried again here.
