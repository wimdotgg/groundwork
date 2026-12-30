# #639, a project's own files: at the claim

> **Merged on 2026-12-30 at 09:19:34Z, PR #657, 6508ae7d, by the lane `merge`: the PR counts, and this folder is history.** The patches here are the change before its repairs: Kimi failed three heads, each finding was right, and the fourth round passed 63d40ec2. The merged change has 392 lines in 19 files and the patch id `11285290d690d89d3c126bd6130fa787d744dde9`. New in it: `CODEOWNERS` in any letter case, as GitHub reads it (D-199); a link and two spellings in one place are refused; Look reads `kept-files.json` with the check of `kit-update`. An agent gave the owner's approval at 09:11:48Z on their condition. The same gap in the installer: `../bug-installer-codeowners/` (D-201).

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
