# #638, installed tests on fixtures: at the claim

> **Merged on 2026-12-30 at 07:31:31Z, PR #656, da239175, by the lane `merge`: the PR counts, and this folder is history.** It is the change of the two patches here, patch id unchanged. On Linux the guard takes 26 s and the job `scripts` 39 to 41 s, so its 10 minutes are no risk. An agent gave the owner's approval at 07:29:12Z on their condition of that day.

By `p409-1`, 2026-12-29 (D-185, D-187). A standalone Bug on `main`, `size:M`, before #427. Title: `fix(tests): installed tests pass whatever the project's own settings are`. Protected paths, so the owner approves the PR.

**Ready to claim:** built, tested and reviewed in advance on `main` 9fde843e with the changes of #599 (2905a7b9), #613 (79ee14b8) and #650 (ca2a7a15). The merged squashes give the same tree; compare it with `../trees.md` before you apply. #636, and perhaps #333, merge first and move the tree: the suite runs again then.

**When:** `claim 638` works when #599 has merged, in step 2.2 of visit 2 of #389. The approval is step 2.6 of that visit, or another day (`../shared/owner-steps/389-switch-on.md`). After 2.2: claim, push, PR, checks, the review by another session, up to date with `main`, then the link for the owner. After the merge `main` is synced into `epic/334`, once #389 has closed and before the work on #427.

- **Patches:** `git apply --index tests.diff`, commit, keep the failing run; then `change.diff`, commit. The issue numbers are filled in.
- **Size:** 332 changed lines (277 added, 55 removed), 20 files. That is the file limit: one more file needs a cut or `size-exception`.
- **Tests:** 3,407 of 3,407 on Windows; the guard ran 2,665 tests in 439 s. Kimi read the final diff: no findings; it did not run the guard or the full suite.
- **Silent green in a project (D-187) is built in:** `isProject(t)` and `isNotOurs(t, ...files)` in `scripts/lib/fixtures/checkout.mjs` say in the test output what a project does not check. #639 uses them.
- **The time of the guard on Linux:** read it at the first run of the PR; the job `scripts` stops after 10 minutes. Over 5 minutes: first let the guard use all processors (one line), then a job of its own as a task of its own. Never raise the 10 minutes or leave tests out.
- **Not done:** the patch on a tree with #636; two extra proofs of AC3; `edit-guard` on this tree by itself.
- **#636** touches `scripts/human/inbox.test.mjs` too, in another place: any order. **#427** touches none of these files.
- Causes per test, design and alternatives: `report.md`; older runs: `checks.md`.
