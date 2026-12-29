# The drafts that are left: #638 and #639, with every tree

State 2026-12-29T19:37Z. Base: `main` ec2cfdb8, tree `48655b02d362`, with #613 and #650. Paths are from `drafts/`; each patch goes in with `git apply --index <patch>`, one row after the other. `p409-1` built and tested them on this tree with #599; the trees here were made again by applying only.

| # | Task | From | Tree after the tests | Tree after the change |
|---|---|---|---|---|
| 1 | #599, PR #648 | its change against `main` | | 3e3f7d0f3dfd |
| 2 | #638, after #599 | `issue-638/`: `tests.diff`, `change.diff` | b3444e2c7626 | 4771443bdf8f |
| 3 | #639, after #638 | `issue-639/`: `tests.diff`, `change.diff`, `docs.diff` | 00f9ebcf93f0 | 1a4e0652bdfc, with the documents 9f14e2bb247a |

**With #636 first, as planned** (PR #653 at 4d539ede, still a draft: when it changes, these trees move): after #636 b65653c5457c, #599 7630095184b7, #638 3da391ccbbc6 and 137c5ff445be, #639 c2c3b6b8460b and b92acf283f3b. `docs.diff` of #639 then does not apply in `docs/spec.md`: both change the row of `human/inbox.mjs`, so put its words in by hand. #333 changes workflow files and was not in any of these trees.

**Tests by `p409-1`, on Windows:** rows 1 and 2 3,407 of 3,407, the guard 2,665 tests in 439 s; with row 3 3,410 of 3,410, the guard 2,668 tests in 451 s; `edit-guard` 11 of 11. With the tests alone the new ones fail, as they should. Nothing ran on Linux.

- **#427:** `427.patch` is the older form (`issue-426/427/claim-notes.md`); it is rebuilt once, after the sync that brings #639.
- The trees on the landed tree 924562f8, with the older patches, are in commit 01ba68d9 of this branch; those before the landing, on 61f544e7, in commit 3e688a8f.
- The texts of stage 6D rest on the end of an older row: `stage-6d/README.md`; they were not tried again here.
