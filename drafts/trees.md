# The draft that is left: #639, with its trees

State 2026-12-30T07:58Z. Base: `main` da239175, tree `8459629430c9`, with #613, #650, #599, #636, #333 and #638. Paths are from `drafts/`; each patch goes in with `git apply --index <patch>`, one after the other. The trees were made by applying only.

| # | Task | From | Tree after the tests | Tree after the change |
|---|---|---|---|---|
| done | #638, PR #656, on 26ce6fea | `issue-638/`: `tests.diff`, `change.diff` | a1295200208d | 8459629430c9, the tree of `main` now |
| 1 | #639 | `issue-639/`: `tests.diff`, `change.diff`, `docs-after-636.diff` | 9a06a2644a8c | 4740046f4923, with the documents 78d41c6be8f6 |

**Patch ids of the complete changes** (`git diff origin/main...HEAD | git patch-id --stable`): #638 `2111f1117f4c3c71731d2507c0d17e475ef0a955`; #639 `c2e0eaa65b12dd4f3b7edb024c7186cb40bb643e`. The owner's yes of 2026-12-30 named these two. That for #638 is used; that for #639 is void, and **its patch id is not final**: the repair of D-198 changes it.

**`docs.diff` of #639 is the form from before #636** and does not apply in `docs/spec.md` any more: both change the row of `human/inbox.mjs`. `docs-after-636.diff` holds its words on the merged #636.

**Tests:** #638 3,422 of 3,422 in `ci` on Linux at b484cddc, its guard 26 s. #639 by `p409-1` on Windows, on the tree before #636 and #333: 3,410 of 3,410, the guard 2,668 tests in 451 s. At 1c4b1064, the same change on `main` da239175: 3,425 of 3,425 on Windows and Linux. Kimi failed that head for two other reasons (D-198).

- **#427:** `427.patch` is the older form (`issue-426/427/claim-notes.md`); it is rebuilt once, after the sync that brings #639.
- The trees on `main` ec2cfdb8, before #599, #636 and #333, are in commit 3af22a42 of this branch; those on the landed tree 924562f8 in 01ba68d9, and those before the landing, on 61f544e7, in 3e688a8f.
- The texts of stage 6D rest on the end of an older row: `stage-6d/README.md`; they were not tried again here.
