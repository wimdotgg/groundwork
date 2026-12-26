# Resume epic #334

**The owner lifted the pause on 2026-12-26 at about 10:50Z ("The pause is lifted."). Work runs again**, in fast mode, with at most 4 claimed tasks. One coordinating session grants the claims; read the live claims from GitHub.

State of 2026-12-26T16:45Z. Where texts differ: live GitHub and the code first, then the issue, then this file, then the handovers and the READMEs of the drafts. Those were saved at about 10:00Z, during the pause: where they speak of an open decision, the pause, or an order of #399 before #564, this file is right.

Read this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start.

- `epic/334` is 632827a4, `main` is ea455381. 107 of 144 planned tasks are done; count again on GitHub.
- Merged since the pause: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575. Claimed: #395 (PR #608) and #600 (PR #610).
- Dependabot's PR #333 is open too. Nobody touches it before #570 is on `main` with #426 (D-98).
- Gate, the new single merge check, is merged in parts and switched off. The old three checks decide.
- Stages 0 to 4A are closed. Stages 4B, 5 and 6A to 6D are open.
- Newer than the folders here, and only in the worktrees of the first computer: the draft of #395 (s4b-6), and the drafts of #416, #604 and #605 (p416-1).

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s4b-6 | #395, #564, #578 | #395 claimed; #564 and #578 rebuilt and reviewed | `handover/s4b-6.md` | #564: #395. #578: #564 |
| p575-1 | #600 | claimed, PR #610; reviewed | the PR | nothing |
| s4b-11 | #399 | reviewed, needs a rebuild | `handover/s4b-11.md` | #396, #575, #578 |
| s5-3 | #594, #404, #598, #601, #590 | all written and reviewed | `handover/s5-3.md` | #594: #399, #600. #404: #401, #594. Then one after the other |
| none yet | #396 | record, runbook and owner list reviewed | `issue-396/README.md` | #395 |
| none yet | #401, with the probes of the former #420 | reviewed runbooks and owner page | `issue-401/README.md` | #396 |
| none yet | #406 | reviewed draft | `issue-406/README.md` | #405; the release lane also needs #401 |
| p409-1 | #409 | written and reviewed | `issue-409/handover.md` | #408 |
| p416-1 | #416, #604, #605, #609 | the first three written, in review | the issues | #416: #404, #598. Then one after the other; the second drill also needs #399 |

## Order

1. Side by side: #600 and #395.
2. After #395: #564, then #578. Beside them #396, the rehearsal in the practice repository, then #401.
3. #399 after #396, #575 and #578, then #400, which closes stage 4B.
4. #594 after #399 and #600. Then #404 (also after #401), #598, #601 and #590, in that order.
5. #405 (also after #400), #406, then #408 and #409. #416 after #598, then #604 and #605; #609 after #605, #399 and #409.

The rest of #416: #604 (the subcommand `gw on`), then #605 (the first drill), then #609 (the second drill, also after #399) (D-127, D-129, D-131). #434 deletes both first parts of the admin runner; #435 is folded into it (D-131).

`next` does not offer every task: some sit under closed stages (#336, #338) or in a stage they do not belong to (#594, #600). Name the number in the order.
No release may carry #395 without #564, #578 and #399 (D-112).

## Decisions

None is open. The eight that stood here are decided by the coordinating session under the owner's delegation; the full sentences are in `shared/decisions-for-the-owner-2.md`.

| Old number | Decided | Record |
|---|---|---|
| 1 | #404 is split into #594, #404, #598, #601 and #590 | D-108, D-115, D-119, D-124 |
| 2 | An approval survives a clean merged `sync/E`: #588, in the place of the not planned #378, after #572 and before #396 and #426 | D-109, `decision-2/`, merged |
| 3 | Children into `epic/E` stay out of the sweep | D-110 |
| 4 | #401 answers three of the four questions; GitHub's documentation settles the one about the extra approval | D-110, `issue-401/extra-questions.md` |
| 5 | #576 refuses a leftover worktree on another branch and deletes nothing | D-106, merged |
| 6 | #415 never writes to an open install PR, it prints the label command; a run that finds one always ends with exit 1 | D-106, D-116, merged |
| 7 | #415: a branch created seconds before the push is a known limit | D-106, merged |
| 8 | #395, #564, #578, #399; the links are turned on GitHub | D-112, `decision-8/` |

## What only the owner can do

Now: nothing.

| When | Step | List |
|---|---|---|
| #396, the next one | rehearse the switch: one visit at the computer, two on the phone | `shared/owner-steps/396-rehearsal.md` |
| #401 | let the release App work in the practice repository | `issue-401/sitting.md` |
| before #426 | environment `main` and its key, two steps | end of `shared/owner-steps/389-switch-on.md` |
| #426, after a practice PR with the final tree has passed CodeQL (D-121) | the landing of `epic/334` on `main`: labels `size-exception` and `integrity-exception`, approve (D-114) | end of `shared/owner-steps/389-switch-on.md`, then the PR |
| #389 | switch Gate on, 7 steps | `shared/owner-steps/389-switch-on.md` |

Later owner steps (the conversion in stage 6C) stand in the issues; the older list `shared/owner-steps.md` helps to find them, but parts of it are out of date.

## What is proven, and what is not

- Every draft needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.
- The handovers of s4b-6 and s5-3 are current; the other four are from the pause.

Finished drafts, base and what the claim still needs:

| Task | Files | Base | The claim still needs |
|---|---|---|---|
| #564 | `issue-564/564-decision.diff` | applies after #395 on 632827a4 | AC2 and AC7 changed for the 30 most recent PRs (D-102); no line free of 400 |
| #578 | `issue-578/578-rebuilt.diff` (replaces `578.diff`) | applies after #564 on 632827a4 | the PR texts named in the handover |
| #594 | `issue-594/`: tests, then change | `epic/334` 7764cde with #570, #571, #392, #393, #559 and #395 | rebuild after #399 and #600; spec text for #408 and log entry |
| #404 | `issue-404/404-tests.diff`, `404-change.diff` | #594 | the same, and the results of #401 |
| #598 | `issue-598/` | #404 | the same; it carries the ruleset without a merge queue |
| #601 | `issue-601/` | #598 | the same |
| #590 | `issue-590/` | #601 | the same; run its proof with the live `clean-update.mjs`; two lines in `gate-sweep.yml` |
- The drafts of #388, #392, #570, #571, #393, #559, #395, #564, #578 and #399 were stacked in this order on ff438840 (`decision-8/report-proposed.md`). With the repair of the test data of #571 the full suite passed after #395, #564, #578 and #399. #572, #575, #576, #552, #415 and #588 were not in that stack, and nobody outside reviewed the merges made by hand. Since then s4b-6 has rebuilt its five drafts on the newer epic with #572 and #588: 3,199 of 3,199, and Kimi passed them.

Conflicts known in that order, for the folders here:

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
| `issue-401/` | drafts for #401; where they name #420, read #401 (D-127) |
| `issue-406/` | the draft of #406: patches, contract, notes for its claim |
| `issue-409/` | the draft of #409: patch, evidence, findings, text for its PR. Start with `handover.md` |
| `issue-575/part-b.patch` | an older draft of #600; PR #610 replaces it |
| `issue-594/`, `issue-598/`, `issue-601/`, `issue-590/` | the drafts of the sweep, with `issue-404/`; base and order in the table above |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-131 in plain words, for the summary at the end. New ones continue at D-132.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed. Its row about `findCleanUpdates` and `sync/E` is repaired by #588, merged.
- `README.md`: which folders are live and which are history.
