# #639, a project's own files: at the claim

> 2026-12-29: the landing #426 is on `main` (9fde843e), so it blocks this no longer. #650 (D-194) changes two lines of `scripts/look-files.test.mjs` first; the patches here apply after it too (tried on 924562f8, only applied).

By p409-1, 2026-12-29 (D-188, D-190). A standalone Bug on `main`, `size:M`, after #426 and #638, before #427 and so before #428. Title: `fix(gate): read the CODEOWNERS that GitHub reads, and a project's own files as its own`. Protected paths, so the owner approves the PR.

**When:** #638 is approved in step 2.6 of visit 2 of #389 and merges minutes later; `claim 639` works only after that. The approval is step 2.7, the last of that visit (`../shared/owner-steps/389-switch-on.md`), and the owner waits for it. So before the visit starts, in a scratch checkout of `main` with the patches of #599 and #638: build the change with its port, run the suite and the guard, have it reviewed. After the merge of #638: claim, push, PR, checks, the review by another session, up to date with `main`, then the link for the owner. After the merge `main` is synced into `epic/334`, once #389 has closed and before the work on #427.

**Which docs patch counts:** `docs.diff`. The PR goes to `main`, and #427 reaches `main` only with #440. `docs-after-427.diff` is not applied here: it shows #427 the words after both changes. It would count here only if, against the order, #427 were in the tree first, and it would then need a small port, because #427 corrects its sentence on the CODEOWNERS lines itself.

- **Patches:** `git apply --index tests.diff`, commit, keep the failing run; then `change.diff` and `docs.diff`, commit. Base: #613, #599 and #638. #636 comes before or after; when it is in the tree with its edits of the spec, as the order plans, the second part of `docs.diff` does not apply: both change the row of `human/inbox.mjs` in section 13. Put its words in by hand (tried on 61f544e7).
- **Size:** 327 changed lines (240 added, 87 removed), 20 files with the docs patch. That is the file limit.
- **At the claim:** put `#639` for `#NNN` (`git grep -n "#NNN" -- scripts`: three test titles and one comment). The issue text has its numbers already; the patches are saved as they were tested.
- **Port:** #638 gets `t.diagnostic` lines at its own claim (D-187), next to these changes in `checkout.mjs` and `look-files.test.mjs`. `isProject(t)` and `isNotOurs(t, file)` here do that job. If #638 has built its own helper, use that one and drop these two.
- **Beyond the order:** `inbox`, the file named by `kit-update`, `docs/setup.md`, two sentences in `docs/spec.md`, and one test that failed on a project's own questions in our PR template. Same cause, or needed for the guard.
- **#427** said in its draft of `docs/setup.md` that "the kit's own tests fail" without the CODEOWNERS lines. #638 makes that false, and #427 corrects it itself (D-190). After this Bug is synced, #427 ports its parts in `docs/setup.md` and `docs/spec.md`.
- **Trees, tests and review:** `checks.md`. Proofs and design: `report.md`.
