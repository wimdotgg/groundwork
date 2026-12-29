# #638, installed tests on fixtures: at the claim

> 2026-12-29: the landing #426 is on `main` (9fde843e), so it blocks this no longer. #650 (D-194) changes two lines of `scripts/look-files.test.mjs` first; the patches here apply after it too (tried on 924562f8, only applied).

By p409-1, 2026-12-29 (D-185, D-187). A standalone Bug on `main`, `size:M`, after #426, #599 and #613, before #427. Title: `fix(tests): installed tests pass whatever the project's own settings are`. Protected paths, so the owner approves the PR.

**When:** #599 merges in step 2.2 of visit 2 of #389, and `claim 638` works only after that. The approval is step 2.6 of that visit; #639 follows it in 2.7 (`../shared/owner-steps/389-switch-on.md`). So before the visit starts, in a scratch checkout of `main` with the patch of #599: build the change, run the suite and the guard, have it reviewed. After 2.2: claim, push, PR, checks, the review by another session. **Bring the PR up to date with `main` before the owner is asked,** also after #333 has merged in 2.5. After the merge `main` is synced into `epic/334`, once #389 has closed and before the work on #427.

- **Patches:** `git apply --index tests.diff`, commit, keep the failing run; then the change, commit.
  - `change-after-613.diff` when #613 is in the tree. That is the planned order.
  - `change.diff` when it is not. Both have the same added and removed lines; only the lines around them in `scripts/gate/lanes.test.mjs` differ, where #613 adds an import.
- **Size:** 294 changed lines (250 added, 44 removed), 20 files. That is the file limit: one more file needs a cut or `size-exception`.
- **At the claim:** put `#638` for `#NNN` in the new test titles (`git grep -n "#NNN" -- scripts`). The issue text has it already; the patches are saved as they were tested.
- **#636** touches `scripts/human/inbox.test.mjs` too, in another place: any order. **#427** touches none of these files.
- **`kit-update.mjs:452`** tells a project that "the kit's tests and Gate expect" the lines in `CODEOWNERS`. After this change only Gate does. It is production text and not in Touches; #639 corrects it.
- **Trees, tests and review:** `checks.md`. Causes per test, design and alternatives: `report.md`.
- **Silent green in a project (D-187):** where a check asserts nothing in a project, the test must say so with `t.diagnostic("not checked here: <file> is the project's own")`, so nobody reads the green as a proof. It covers every early return listed in `report.md`, section 3 (after the table of files): `token`, `failure-alert`, `release`, `issue-format`, `sweep`, and the parts of `adoption` and `look-files` that `isKitFile` leaves out. The patches do not do this yet: add it at the claim, inside the 20 files.
- **The time of the guard on Linux:** read it at the first run of the PR. The job `scripts` stops after 10 minutes, and the guard took 147 to 396 s with `CI=1` on a Windows machine. Too close to the limit: do not leave tests out, ask the coordinating session.
- **#639 builds on this** (D-190): it extends the guard and `checkout.mjs`, and brings `isProject(t)` and `isNotOurs(t, file)`, which print such a diagnostic. Building the helper here with these names keeps its port small.
