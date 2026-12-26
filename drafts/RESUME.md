# Resume epic #334

**The owner lifted the pause on 2026-12-26 at about 10:50Z ("The pause is lifted."). Work runs again**, in fast mode, with at most 4 claimed tasks. One coordinating session grants the claims; read the live claims from GitHub.

State of 2026-12-26T12:54Z. Where texts differ: live GitHub and the code first, then the issue, then this file, then the handovers and the READMEs of the drafts. Those were saved at about 10:00Z, during the pause: where they speak of an open decision, the pause, or an order of #399 before #564, this file is right.

Read this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start.

- `epic/334` is a4f59a41, `main` is ea455381. 97 of 141 planned tasks are done; count again on GitHub.
- Merged since the pause: #552, #388, #576, #392, #570. Claimed: #415 (PR #589), #571 (PR #592) and #591 (PR #593).
- Dependabot's PR #333 is open too. Nobody touches it before #570 is on `main` with #426 (D-98).
- Gate, the new single merge check, is merged in parts and switched off. The old three checks decide.
- Stages 4A (#390), 4B, 5, 6A to 6D are open.

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s4a-c | #571, #390, #575 | #571 claimed and reviewed, one line of test data unread; #390 evidence collected; #575 no code | `handover/s4a-c.md` | #390: #571 and #591. #575: #393 |
| s4a-5 | #572, #588 | #572 written, first review runs; #588 written on the reviewed patch in `decision-2/`, the added lines unread | `handover/s4a-5.md` | #572: #571. #588: #572 |
| s6a-5 | #415 | claimed; third review, then one run in the practice repository | `handover/s6a-5.md` | nothing |
| s4b-6 | #591; drill PR of #392; #393, #559, #395, #564, #578 | #591 claimed (PR #593): five CodeQL alerts in Gate's code; #392 merged, its drill PR 76 follows #591; the others reviewed, each needs a rebuild | `handover/s4b-6.md` | #393: #391, #572 and #588, then one after the other |
| s4b-11 | #399 | reviewed | `handover/s4b-11.md` | #396, #415, #575, #578 |
| s5-3 | #404, #590 | #404 being drafted; #590 contract only | `handover/s5-3.md` | #404: #399, #401, #575. #590: #404 |
| none yet | #391, #396 | reviewed drafts up to the claim | `issue-396/README.md` | #391: #390. #396: #395, #572, #588 |
| none yet | #401 with #420 | reviewed runbooks and owner page | `issue-401/README.md` | #396 |

## Order

1. Side by side: #571, #591 and #415. After #591: the drill PR of #392.
2. After #571: #572, then #588.
3. #390 closes stage 4A after #571 and #591, then #391 (gate of stage 4B).
4. After #391 and #588: #393, #559, #395; #575 after #393.
5. #564, then #578. Beside them #396, the rehearsal in the practice repository, then #401 with #420.
6. #399 after #396, #415, #575 and #578, then #400.
7. #404 after #399, #401 and #575, then #590.

`next` does not offer every task: some sit under closed stages (#336, #338, #339). Name the number in the order.
No release may carry #395 without #564, #578 and #399 (D-112).

## Decisions

None is open. The eight that stood here are decided by the coordinating session under the owner's delegation; the full sentences are in `shared/decisions-for-the-owner-2.md`.

| Old number | Decided | Record |
|---|---|---|
| 1 | #404 is split: the sync lane is #590, in the place of the not planned #407 | D-108 |
| 2 | An approval survives a clean merged `sync/E`: #588, in the place of the not planned #378, after #572 and before #396 and #426 | D-109, `decision-2/` |
| 3 | Children into `epic/E` stay out of the sweep | D-110 |
| 4 | #401 answers three of the four questions; GitHub's documentation settles the one about the extra approval | D-110, `issue-401/extra-questions.md` |
| 5 | #576 refuses a leftover worktree on another branch and deletes nothing | D-106, merged |
| 6 | #415 never writes to an open install PR, it prints the label command; AC3 changes at its claim | D-106 |
| 7 | #415: a branch created seconds before the push is a known limit | D-106 |
| 8 | #395, #564, #578, #399; the links are turned on GitHub | D-112, `decision-8/` |

## What only the owner can do

Now: nothing.

| When | Step | List |
|---|---|---|
| after #591, when the agent sends the link | the drill PR of #392 (groundwork-drill PR 76): tick `size-exception`, approve | `shared/owner-steps/392-drill-approval.md` |
| #396 | rehearse the switch: one visit at the computer, two on the phone | `shared/owner-steps/396-rehearsal.md` |
| #401 with #420 | let the release App work in the practice repository | `issue-401/sitting.md` |
| before #426 | environment `main` and its key, two steps | end of `shared/owner-steps/389-switch-on.md` |
| #426 | the landing of `epic/334` on `main`: labels `size-exception` and `integrity-exception`, approve (D-114) | end of `shared/owner-steps/389-switch-on.md`, then the PR |
| #389 | switch Gate on, 7 steps | `shared/owner-steps/389-switch-on.md` |

Later owner steps (the conversion in stage 6C) stand in the issues; the older list `shared/owner-steps.md` helps to find them, but parts of it are out of date.

## What is proven, and what is not

- Every draft needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.
- The drafts of #388, #392, #570, #571, #393, #559, #395, #564, #578 and #399 were stacked in this order on ff438840 (`decision-8/report-proposed.md`). With the repair of the test data of #571 the full suite passed after #395, #564, #578 and #399. #572, #575, #576, #552, #415 and #588 were not in that stack, and nobody outside reviewed the merges made by hand.

Conflicts known in that order:

| Draft | Conflict |
|---|---|
| #395, #564, #399 | none |
| #570, #571 | one paragraph of `docs/spec.md` each |
| #393 | the fixture `scripts/ci/fixtures/gate-sweep.json`: take the draft's version, but keep the answer `activity?ref=refs/heads/plan/3` that #571 adds |
| #559 | `inbox.mjs` and its test, because of #573 |
| #578 | one line in `docs/setup.md` |
| #399 | also gives `inbox.mjs` and `dead-work.mjs` the check for the Gate folder: `decision-8/patches-proposed/11-399-inbox.diff` |

#564 has 400 lines and no line free: count again after #572.

## Folders added after the pause

| Folder | Holds |
|---|---|
| `decision-2/` | the proof and the patch behind #588 |
| `decision-8/` | the proof for the order of #399, with the patches rebuilt on the way |
| `issue-396/` | drafts for #391 and #396, and the test changes for the practice repository |
| `issue-401/` | drafts for #401 and #420 |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-114 in plain words, for the summary at the end. New ones continue at D-115.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed. Its row about `findCleanUpdates` and `sync/E` is now #588.
- `README.md`: which folders are live and which are history.
