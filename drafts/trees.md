# The row of drafts that is left: #609, #615 and #408, with every tree

State 2026-12-28T16:33Z. Base: `epic/334` at 0ee94c7a, tree `cb36a81e11da`, with #605, #425, #409 and #620 merged. Then `git apply --index <patch>`, one commit per patch, in the order of `order.txt`. Paths are from `drafts/`. Every patch was tried from these files on 2026-12-28. The row before, with its trees on 3ea34f34, is in 46006133.

**#609 (PR #633) is in work and not merged.** The row uses its saved patches; its branch wins.

| # | Task | Lines, files | Patches | Tree after the tests | Tree after the change | Applies | Tests |
|---|---|---|---|---|---|---|---|
| 1 | #609, claimed | 400, 6 | `issue-609/drafts/`: `1-609-tests`, `2-609-change` | f980846c49f6 | 5b9617cf01dd | yes | with #615, below |
| 2 | #615 | 398, 3 | `issue-609/drafts/`: `3-615-tests`, `4-615-change` | f5417971008c | 88ab51cc7106 | yes | 83 of 83: `drill-merges`, `drill`, `live-rules`, `on`, `check` and `gw` |

**No full suite ran on these trees.** It passed on the same patches before #425 had merged, 3,390 of 3,390; since then two old lines in `docs/adopt.md` differ (`issue-609/claim-notes.md`). Each claim runs its own.

## #408 stands beside them
Its patches in `issue-408/`, 319 lines in 12 files, apply right on 0ee94c7a: `e6d940c76bcf` (tests), `3a5e0bab9e54` (change). After #615 they apply too: `301c02117168`, `00d349ecac6b`. They are not in `order.txt`, because #609 and #615 need not wait for them. `p408-1` is finishing the papers in that folder, so its patches may be newer than these trees.

## #419 comes last
`issue-419/419.patch` does not apply. On 0ee94c7a it conflicts in `docs/adopt.md`, `docs/setup.md` and `docs/spec.md`; after #408 in `docs/overhaul/log.md` too. Its session builds it again: `issue-419/claim-notes.md`, first section.

## Beside the row
- **#599:** `issue-599/change.diff` applies on 0ee94c7a: `1c90ac9e022f`. Its claim starts from `main` after #426.
- **#613** starts after the landing: `issue-426/613/`. On 0ee94c7a its tests apply (`e085cb6e72a6`); `613-change.diff` applies only with `git apply --index -3`, without a conflict (`47571546a9f1`), because the merged #405 changed the lines around `scripts/gate/dependency-lane.mjs:28`: a linked issue counts only when its text names `PR #N`. Its test file passes there, 34 of 34. Nobody has reviewed that result.
- **#389 and #427** rest on the end of an older row with #419 and #408: `issue-426/389/389.patch`, `issue-426/427/427.patch`. `issue-426/tools/final-tree.sh` builds that tree and stops at `419.patch` until it is built again. The texts of stage 6D rest on the end of the older row: `stage-6d/README.md`. None of these was tried again here.
