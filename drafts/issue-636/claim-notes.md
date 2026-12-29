# #636, three inbox repairs: at the claim

By p408-1, 2026-12-28 (D-180); the third repair by rec-1, 2026-12-29 (D-183). A standalone Bug on `main`, after #426 and #613, before #427, no protected path.

- **Base of the patches:** `epic/334` e94cba8e, which holds the merged #408, tree `cb745571aea5`. With the tests `263644057920`, with the change `a5a3a2f23b4a`; on top of #613 `f56a4d377ac9` and `843b23416de0`. 4 files, 59 added, 12 removed.
- **Order:** `git apply --index tests.diff`, commit, keep the failing run; then `change.diff`.
- **Proven** in scratch clones on that base: tests alone 73 of 75 (the two new tests fail), with the change 75 of 75, over `scripts/human/*.test.mjs`. Not run: the full suite on this tree, and any live reading of a draft plan PR. Live on 2026-12-28 in the drill, with the first two repairs in: Epics 109 and 110 (approved plans, no label) stood under "Epics to accept" with the owner's step.
- **The third repair (AC4):** the sweep opened issue 199 of the drill for Dependabot's PR 196 and put `Closes #199` on top of its text (07:10:32Z on 2026-12-29). An agent made the PR a draft (07:21Z). Dependabot rebuilt the branch and wrote the text anew (09:09:57Z), without that line. The sweep puts it back only for a ready PR, so the issue stood under "Untrusted reports to triage". Now the marker in the issue counts while the PR closes nothing. The name of the marker is written in `inbox.mjs` too, because `scripts/gate/dependency-lane.mjs` does not export it and is a protected path.
- **Without it** the owner still sees plan steps of an agent under "Waiting on the owner", and does not see an Epic that lacks only the label.
- **#397** takes the second repair out again together with `PR metadata`: `ACCEPT_STEP` and its use in `planItem`, the last two cases of the new test, and the line for `issues/70/timeline` in `inbox.test.mjs`. If #397 has merged first, leave these out from the start. `isAccepted` stays while `legacyEpics` exists.
- The new test in `status.test.mjs` still carries the number `#408`; give it the number of this issue at the claim. The one in `inbox.test.mjs` has it already. The other `#408` tests there belong to #408.
- Spec text: `edits-spec.txt`, two edits in the row of `human/inbox.mjs` (13). It is no protected path and stands in Touches.
- **When** (confirmed on 2026-12-29; GitHub blocks it by #426 and #613): the PR opens after the switch in #389 and after the merge of #613 (`../issue-426/order.md`: until the switch only #599, #613 and #333 are open to `main`). #613 changes `docs/spec.md` too. After the merge `main` is synced into `epic/334`, once #389 has closed and before the work on #427 starts.
- Both spec edits find their old text once on that base.
- **Review:** Kimi read the third repair on 2026-12-29 together with the issue text. The first two were not reviewed as a patch of their own: the claim has all of it read by another vendor.
- **#638** changes `scripts/human/inbox.test.mjs` too, in another place: any order (D-187).
- **#639** changes `scripts/human/inbox.mjs`, its test and `docs/spec.md` too; the patches of both apply in any order (tried on 61f544e7). Both change the row of `human/inbox.mjs` in section 13 of `docs/spec.md`: the two edits here still fit after `docs.diff` of #639, but `docs.diff` does not apply after them.
