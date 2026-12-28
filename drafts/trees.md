# The drafts that are left: #408, #419, #599 and #613, with every tree

State 2026-12-28T17:47Z. Base: `epic/334` at 0eb997bf, tree `88ab51cc7106`, with #609 and #615 merged. Then `git apply --index <patch>`, in the order of `order.txt`. Paths are from `drafts/`. Every patch was tried from these files on 2026-12-28, each task alone on the base. The row before, on 0ee94c7a, is in 00033e02.

| # | Task | Patches | Tree after the tests | Tree after the change | Applies |
|---|---|---|---|---|---|
| 1 | #408, claimed, PR #634 | `issue-408/`: `408-tests`, `408-change` | 301c02117168 | 00d349ecac6b | yes; but `p408-1` has newer ones, and its branch wins |
| 2 | #419 | `issue-419/419.patch` | | | **no**: conflicts in `docs/adopt.md`, `docs/setup.md` and `docs/spec.md`; `p419-1` is building it again |
| 3 | #599, after #426 | `issue-599/change.diff` | | d94154a224e5 | yes |
| 4 | #613, after #426 | `issue-426/613/`: `613-tests`, `613-change` | 3d6689bd288c | 3eb45f6e952b | the change only with `git apply --index -3`, without a conflict |

**No test ran on these trees.** Each claim runs the full suite on its own. #615 merged with 3,400 of 3,400, so the base is green.

- **#408:** its branch has 394 lines in 16 files. `p408-1` saves them here itself.
- **#419** comes after #408; after it the old patch conflicts in `docs/overhaul/log.md` too.
- **#613:** the merged #405 changed the lines around `scripts/gate/dependency-lane.mjs:28`: a linked issue counts only when its text names `PR #N`. On 0ee94c7a its test file passed, 34 of 34. Nobody has reviewed that result.
- **#389 and #427** rest on the end of an older row with #419 and #408: `issue-426/389/389.patch`, `issue-426/427/427.patch`. `issue-426/tools/final-tree.sh` builds the tree of the landing and stops at `419.patch` until that is built again. The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`. None of these was tried again here.
