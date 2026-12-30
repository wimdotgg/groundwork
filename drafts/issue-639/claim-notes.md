# #639, a project's own files: at the claim

> **2026-12-30: #636, #333 and #638 are on `main` (da239175), and this task is claimed by `p409-1` since 07:37Z, PR #657: the PR wins over this file.** Take `tests.diff`, `change.diff` and **`docs-after-636.diff`**, in which the row of `human/inbox.mjs` is put together already; `docs.diff` no longer applies. That is the PR at 1c4b1064, and **Kimi failed it at 07:53:54Z (D-198):** `scripts/look-files.mjs` accepts a `kept-files.json` that `kit-update` refuses, which is repaired in the PR; and which spellings of `CODEOWNERS` GitHub reads is measured in the drill repository. So these patches are not the final change, their patch id `c2e0eaa65b12dd4f3b7edb024c7186cb40bb643e` is not the final one, and the owner's yes for it is void: the coordinating session asks again. Visit 2 of #389 is over. Keep the PR a draft until it may merge: the lane `merge` takes it within minutes after the approval.

By `p409-1`, 2026-12-29 (D-188, D-190). A standalone Bug on `main`, `size:M`, after #638, before #427 and so before #428. Title: `fix(gate): read the CODEOWNERS that GitHub reads, and a project's own files as its own`. Protected paths, so the owner approves the PR.

**Ready to claim:** built, tested and reviewed in advance on the tree of #638 (`../issue-638/claim-notes.md`, `../trees.md`).

**When:** `claim 639` works when #638 has merged. The approval is step 2.7, the last of visit 2 of #389, or another day (`../shared/owner-steps/389-switch-on.md`). Then: push, PR, checks, the review by another session, up to date with `main`, then the link for the owner. After the merge `main` is synced into `epic/334`, once #389 has closed and before the work on #427.

- **Patches:** `git apply --index tests.diff`, commit, keep the failing run; then `change.diff` and `docs.diff` together, commit. The issue numbers are filled in.
- **#636 has merged,** and it changed the row of `human/inbox.mjs` in section 13 of `docs/spec.md` too: hence the new docs patch.
- **Which docs patch counts:** `docs-after-636.diff`. The PR goes to `main`, and #427 reaches `main` only with #440. `docs.diff` is its form from before #636; `docs-after-427.diff` only shows #427 the words after both changes.
- **Size:** 313 changed lines (226 added, 87 removed), 19 files. `scripts/lib/fixtures/checkout.mjs` is no longer changed here and is out of Touches: #638 brings its two helpers.
- **Tests:** 3,410 of 3,410 on Windows; the guard ran 2,668 tests in 451 s. Kimi read the final diff: no findings; it did not run the guard or the full suite.
- **Beyond the order:** `inbox`, the file named by `kit-update`, `docs/setup.md`, two sentences in `docs/spec.md`, and one test that failed on a project's own questions in our PR template. Same cause, or needed for the guard.
- **#427** ports its parts in `docs/setup.md` and `docs/spec.md` after this Bug is synced (D-190).
- Proofs and design: `report.md`; older runs: `checks.md`.
