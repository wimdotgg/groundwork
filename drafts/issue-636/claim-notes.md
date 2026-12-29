# #636, two inbox repairs: at the claim

By p408-1, 2026-12-28 (D-180). A standalone Bug on `main`, after #426, before #427, no protected path.

- **Base of the patches:** cbf653df1dd23b823677bb4f578a651deacf2254 on `issue/408`, tree 1a2ae5fc0af09aed047d77b74c8ebdcdd067742a. Tests: tree 654d784eb71392ff7f7a105994476f78263d0453. Change: tree c5dce76f8e2c13798de919444f759ff213956093. 4 files, 41 added, 8 removed.
- **Order:** `git apply --index tests.diff`, commit, keep the failing run; then `change.diff`.
- **Proven** in a scratch clone: tests alone 73 of 74 (the one new test fails), with the change 74 of 74, over `scripts/human/*.test.mjs`. Not run: the full suite on this tree, and any live reading of a draft plan PR. Live on 2026-12-28 in the drill, with both repairs in: Epics 109 and 110 (approved plans, no label) stood under "Epics to accept" with the owner's step.
- **Without it** the owner still sees plan steps of an agent under "Waiting on the owner", and does not see an Epic that lacks only the label.
- **#397** takes the second repair out again together with `PR metadata`: `ACCEPT_STEP` and its use in `planItem`, the last two cases of the new test, and the line for `issues/70/timeline` in `inbox.test.mjs`. If #397 has merged first, leave these out from the start. `isAccepted` stays while `legacyEpics` exists.
- The new test in `status.test.mjs` still carries the number `#408`; give it the number of this issue at the claim. The other `#408` test there belongs to #408.
- Spec text: `edits-spec.txt`, two edits in the row of `human/inbox.mjs` (13). It is no protected path and stands in Touches.
- **When** (confirmed on 2026-12-29; GitHub blocks it by #426 and #613): the PR opens after the switch in #389 and after the merge of #613 (`../issue-426/order.md`: until the switch only #599, #613 and #333 are open to `main`). #613 changes `docs/spec.md` too. After the merge `main` is synced into `epic/334`, once #389 has closed and before the work on #427 starts.
- **Tried again on 2026-12-29** on `issue/408` 620f4c6c, tree `fbf331151e3c`: both patches apply, trees `3a7556724a64` and `2b17ddd3d735`, and with the drafts of #419 and #613 before them `94a3243c32fe` and `f78a51490c86`; both spec edits find their old text once. No test ran on these trees.
- **Not reviewed as a patch of its own:** the claim has all of it read by another vendor.
