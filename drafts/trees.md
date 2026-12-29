# The drafts that are left: #408, #419, #599, #613 and #636, with every tree

State 2026-12-29T03:40Z. Base: `epic/334` at 0eb997bf, tree `88ab51cc7106`, with #609 and #615 merged. Then `git apply --index <patch>`, in the order of `order.txt`. Paths are from `drafts/`. Every patch was tried from these files, #408 on 2026-12-28, the others again on 2026-12-29; #599 and #613 each alone on the base, #636 alone on the branch of #408.

| # | Task | Patches | Tree after the tests | Tree after the change | Applies |
|---|---|---|---|---|---|
| 1 | #408, claimed, PR #634 | `issue-408/`: `408-tests`, `408-change` | 301c02117168 | 00d349ecac6b | yes; but its branch `issue/408` is newer and wins |
| 2 | #419 | `issue-419/`: `419-tests.patch`, `419.patch` | 9b26b8cd82e3 | 4093ca0d9a5c | yes, on 0eb997bf with #408 as on its branch at b28d61ae, tree `ce2548cbcdea`; on its head 22ec921e no longer, see below |
| 3 | #599, after #426 | `issue-599/change.diff` | | d94154a224e5 | yes |
| 4 | #613, after #426 | `issue-426/613/`: `613-tests`, `613-change` | 3d6689bd288c | 3eb45f6e952b | the change only with `git apply --index -3`, without a conflict |
| 5 | #636, after #426 and #613 | `issue-636/`: `tests.diff`, `change.diff` | c9bdefe909ff | edbc2a193d2b | yes, on `issue/408` 22ec921e, tree `ccf1455871ee`; two edits of the spec in `edits-spec.txt` come on top |

**Tests:** the full suite passed on the tree of #419, 3,405 of 3,405, and on the head of `issue/408`, 3,403 of 3,403. No test ran on the trees of the others here. Each claim runs the full suite on its own.

- **#408:** its branch has 397 lines in 17 files at 22ec921e. `p408-1` saves them here itself.
- **#419:** On `issue/408` 22ec921e `419-tests.patch` applies and `419.patch` conflicts in one place of `docs/spec.md`, the list of files in section 3, because #408 gave up its lines there; they go to #427. The tree after the tests is ae9fcbf870a8. The claim of #419 solves it. On the older patches saved in `issue-408/`, `419.patch` conflicts in `docs/overhaul/log.md`; without #408 in `docs/setup.md` and `docs/spec.md` as well.
- **#613:** the merged #405 changed the lines around `scripts/gate/dependency-lane.mjs:28`: a linked issue counts only when its text names `PR #N`. On 0ee94c7a its test file passed, 34 of 34. Nobody has reviewed that result.
- **#389 and #427** rest on the end of an older row with #419 and #408: `issue-426/389/389.patch`, `issue-426/427/427.patch`. Beside them lie exact edits from #408, in no patch (D-180): `edits-for-389.txt`, `edits-for-427.txt` and `issue-419/edits-for-419.txt`; each old text stands once on 22ec921e. `issue-426/tools/final-tree.sh` builds the tree of the landing: from `origin/issue/408` until that has merged, then from `epic/334`; it stops at `419.patch` until that is brought up to date. The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`. None of these was tried again here.
