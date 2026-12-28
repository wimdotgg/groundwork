# Resume epic #334

**Work runs again since 2026-12-28, about 08:57Z, on the owner's word (D-162). State and next steps: `HANDOFF.md`.** This file keeps the lists of drafts, files and conflicts. Where another file here says that no new work may start, or speaks of a pause, this line wins.

State of 2026-12-28T13:24Z. Where texts differ: live GitHub and the code first, then the issue, then `HANDOFF.md`, then this file, then the handovers and the READMEs of the drafts. Many of those were saved at about 10:00Z, during the first pause: where they speak of an open decision, the pause, or an order of #399 before #564, this file is right.

The coordinating session reads `HANDOFF.md`, then this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start, but the order of the coordinating session.

- `epic/334` is accbdfde, `main` is ea455381. 118 of 144 planned tasks are done; count again on GitHub.
- Merged since the first pause: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, #396, #399, #594, #400, #401, #404, #598. Claimed: #601 (PR #623) and #416 (PR #624).
- Why drill PRs stayed `BLOCKED` although Gate had passed them is known (D-156): `shared/blocked-prs.md`. The second half of the proof ran on 2026-12-27, every result as planned, so that condition of #389 is met.
- Dependabot's PR #333 is open too. Nobody touches it before #570 is on `main` with #426 (D-98).
- Gate, the new single merge check, is merged in parts and switched off. The old three checks decide.
- Stages 0 to 4B are closed. Stages 5 and 6A to 6D are open.

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s5-3 | #404, #598, #601, #590 | rebuilt on 2026-12-28: a finished run of Gate starts the sweep (D-167), no skip for workflow files (D-169); reviewed and tested; #404 and #598 are merged, **#601 is claimed**, PR #623 | `trees.md`, then `claim-notes.md` in the folder of the task | #601: nothing. Then #590, whose patch needs one context line (`trees.md`) |
| p401-1 | #401, with the probes of the former #420 | merged on 2026-12-28, PR #616; A8, A10, A15 and A18 passed | `docs/overhaul/probes/stage-5.md` and `stage-6.md` on `epic/334` | nothing |
| p405-1 | #405, #613 | #405 rebuilt on the new sweep drafts, reviewed, full suite passed; the port of #613 is in `issue-426/613/` | `issue-405/README.md` | #405: #590. #613: #426 |
| p406-1 | #406 | rebuilt with the start by a finished run of `gate` or `release-please` (D-167), reviewed, full suite passed | `issue-406/README.md` | #405; A10 has passed, so the lane ships |
| p408-1 | #408 | rebuilt on 2026-12-28 for lanes that an event starts (D-167) and three visits (D-168); reviewed, full suite passed | `issue-408/claim-notes.md` | #406 |
| p409-1 | #409 | rebuilt with the row, reviewed; Look knows the new lines of `gate-sweep.yml` and `release-sweep.yml` | `issue-409/README.md` | #408 |
| p409-1 | #620, `claim` in a project with its own PR template | in the row right after #409, reviewed (D-163, D-166) | `issue-620/claim-notes.md` | #409 |
| p416-1 | #416, #604, #605, #609, #615 | **#416 is claimed**, PR #624; the rest rebuilt on 2026-12-28 with the repairs of D-160, D-165 and D-170, reviewed, full suite passed | `issue-416/handover.md`; for #609 and #615 `issue-609/handover.md` and `issue-609/claim-notes.md` | #416: nothing. Then one after the other; #609 also needs #409 and #620 |
| p419-1 | #419 | rebuilt on 2026-12-28: a small project with a ruleset and a PR template of its own (D-160), the 19 spec edits from #408 (D-168), two visits; rehearsed without GitHub, reviewed | `issue-419/claim-notes.md` | #408, #409, #620, #416, #615 |
| p425-1 | #425, #599 | the draft of #599 is being written and comes here later. #425 rebuilt with the row: it compares in a full sweep only (D-167), and the import steps of D-153 are in; reviewed, full suite passed | `issue-425/README.md` | #405, because it rests on it |
| p426-1 | #426, #613, #389, #427 | papers rebuilt on 2026-12-28 for four visits (D-172), reviewed: runbook, trial landing with all drafts, patches for #389, #427 and #613, notes for each claim, three pages for the owner | `handover/p426-1.md`, then `issue-426/order.md` | #426: #419, #425. Then #389 with #613 inside it, then #427, which also needs #620 |
| p428-1 | #428, #429, #430, #431 | papers ready: findings, decisions for the owner, runbook, ten visits | `handover/p428-1.md`, then `stage-6c/README.md` | #427, #397, #615 and `wianvdm/winzelle-projects#129` |
| p434-1 | #397, #434, #436, #438, #440 | #397 goes before stage 6C, the others after it (D-171). Rehearsed in scratch clones up to #440, with the former #437 in #436 (D-163), reviewed: scripts, sizes, tests that go, guides, gate record, log entry, with marked gaps | `handover/p434-1.md`, then `stage-6d/README.md` | #397: #427. #434: #397 and #431. Then one after the other |

## Order

1. #601, claimed, then #590.
2. #405, #406, then #408 and #409. #620 after #409 and before #609 and #419 (D-163). #416, claimed, then #604 and #605; #609 after #605, #409 and #620, then #615.
3. #425 after #405.
4. After #419 and #425: #426, #389 with #613 inside it, and #427, with a sync after #426 and after #613 (`issue-426/order.md`). #599 right after #426.
5. #397 (D-171). Then stage 6C: #428 to #431. Then #434 with the gate of stage 6D, #436, #438, #440 (D-147, D-163).

The rest of #416: #604 (the subcommand `gw on`), then #605 (the first drill), then #609 (`gw drill`) and #615 (the forbidden merges, the first possible "passed") (D-127, D-129, D-131, D-143). #434 deletes both first parts of the admin runner; #435 is folded into it (D-131).

#613, a standalone Chore on `main` outside the stages, closes the issue of a closed or replaced dependency update (D-136). It merges right after the switch in #389, as the first PR to `main` on Gate alone (D-172).

`next` does not offer every task: some sit under closed stages (#336, #338) or in a stage they do not belong to (#604, #605, #609, #615, #620). Name the number in the order.
#395, #564, #578 and #399 are merged. No release may carry #395 without the other three (D-112); the landing #426 brings all four.

## Decisions

None is open for the coordinating session. The eight that stood here are decided by the coordinating session under the owner's delegation; the full sentences are in `shared/decisions-for-the-owner-2.md`.

| Old number | Decided | Record |
|---|---|---|
| 1 | #404 is split into #594, #404, #598, #601 and #590 | D-108, D-115, D-119, D-124 |
| 2 | An approval survives a clean merged `sync/E`: #588, in the place of the not planned #378, after #572 and before #426 | D-109, `decision-2/`, merged |
| 3 | Children into `epic/E` stay out of the sweep | D-110 |
| 4 | #401 answers three of the four questions; GitHub's documentation settles the one about the extra approval | D-110, `issue-401/extra-questions.md` |
| 5 | #576 refuses a leftover worktree on another branch and deletes nothing | D-106, merged |
| 6 | #415 never writes to an open install PR, it prints the label command; a run that finds one always ends with exit 1 | D-106, D-116, merged |
| 7 | #415: a branch created seconds before the push is a known limit | D-106, merged |
| 8 | #395, #564, #578, #399; the links are turned on GitHub | D-112, `decision-8/` |

## What only the owner can do

Done: the three visits of the rehearsal #396 and the three of #401 (D-154, D-155). Now: nothing; next is visit 1 of #408. No yes is open. **Who does a step** (D-155): for each part that needs the owner's login the coordinating session asks first: an agent does exactly the named steps in the browser the owner has signed in to, or the owner is walked through them. A yes covers only those steps, and no answer is a no. No other session uses that login by itself or asks for it. `AGENTS.md` forbids acting under the owner login and stays the rule for every session; projects get it unchanged. D-155 is the owner's own exception for this epic: it holds only for a step for which the owner said yes in the coordinating session, passed on with their words. No session stops over the difference.

| When | Step | List |
|---|---|---|
| #396 | done: visits 1 to 3 | none |
| #401 | done: visits 1 to 3 | none |
| #408, after a review of what changed at its claim | try each lane in the practice repository: three visits, about 53 clicks; visits 1 and 3 count for one day only | `issue-408/sitting.md` |
| #419 | a small public project of the owner's own: two visits at the computer, 84 clicks, with a wait of about 30 minutes inside the second; 9 clicks of clean-up in a visit after #434, whose gate uses that project once more | `issue-419/sitting.md` |
| #426, after a practice PR with the final tree has passed CodeQL (D-121) | the landing of `epic/334` on `main`, one visit, 12 clicks: labels `size-exception` and `integrity-exception`, approve, and after the merge `shadow` (D-114, D-172) | `shared/owner-steps/426-landing.md` |
| #389 with #613 | switch Gate on, two visits: `active`, the switch and #613 (15 clicks); #333 and the helpers one by one (14 clicks) | `shared/owner-steps/389-switch-on.md` |
| #427 | let the release go, one visit, 9 clicks: the lane `release` and the approval | `shared/owner-steps/427-release.md` |
| #397, before stage 6C | a size and an integrity exception on its PR | the PR, with `stage-6d/397/claim-notes.md` |
| #428 to #431 | convert `winzelle-projects`: ten visits, about 278 clicks by a first estimate; the questions in `stage-6c/decisions.md` come first, and are asked only when the stage is next and nothing else is left (D-164) | `stage-6c/visits.md` |
| #434, #436 | stage 6D, on each PR: a size and an integrity exception; #436 also names the two test files of the former #437 | the PR, with `stage-6d/tests-gone.md` |
| #438 | a size exception | the PR |
| #440 | the last landing: both exceptions and the approval; afterwards delete the Actions policy `protected-labels-events` by hand | the PR; note in #397 |

The older list `shared/owner-steps.md` is partly out of date.

## What is proven, and what is not

- Every draft needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.
- The handovers of s4b-6, s4b-11, s5-3, p400-1, p401-1, p405-1, p406-1, p408-1, p416-1, p419-1, p425-1, p426-1, p428-1 and p434-1 are from after the first pause; the other three in `handover/` are from that pause.

**One row of drafts.** The drafts of #404, #598, #601, #590, #405, #406, #409, #620, #416, #604, #605, #609 and #615 apply in this order, each on the one before, and #425 at any place after #405. The base is `epic/334` 2e2e7e17, where #594, #400 and #401 have merged; the two documents of #401 change every tree and no patch. #404 and #598 have merged since (accbdfde), so the row goes on from #601; #598 changed one comment and two test names, so the trees after it are new. The whole row was built again on 2026-12-28 (D-160, D-165, D-167, D-169, D-170). Trees and tests are in `trees.md`, the patches in order in `order.txt`. #408 merges in between and is not in that row. Each claim runs the full suite. What changed: `row-differences.md`.

Finished drafts, base and what the claim still needs:

| Task | Files | Base | The claim still needs |
|---|---|---|---|
| #404 | `issue-404/`, history | `epic/334` 2e2e7e17 | nothing: merged with PR #621, exactly as drafted. Its spec text for #408 and its log entry stand in that PR |
| #598 | `issue-598/`, history | #404 | nothing: merged with PR #622. Its draft needed: Suite; the results of #401 are in it (D-169); spec text for #408 with `issue-408/spec-differences.md`, its own also with `issue-598/spec-text.md`; it carries the ruleset without a merge queue; 399 lines, 1 free |
| #601 | `issue-601/`: `601-tests.diff`, then `601-change.diff` | #598 | claimed, PR #623. Suite, a review of what changed; 388 lines, 12 free |
| #590 | `issue-590/`: `590-tests.diff`, then `590-change.diff` | #601 | one context line (`trees.md`), then the same; run its proof with the live `clean-update.mjs`. `issue-405/5c-590-fixture.diff` is inside, do not apply it again; 395 lines, 5 free |
| #406 | `issue-406/`: `a1`, `a2`, `b1`, `b2` | #405 | the full suite; 400 lines, none free |
| #405 | `issue-405/`: `405-tests.diff`, then `405-change.diff` | #590 | compare with the merged tasks, #400 above all; suite; `issue-405/pr-lines.md` for the PR; 397 lines, 3 free |
| #613 | `issue-426/613/`: `613-tests.diff`, then `613-change.diff` | the end of the row with #419 and #408, then `main` after #426 | the full suite and a review; 151 lines, 4 files; `issue-426/613/claim-notes.md` |
| #389 | `issue-426/389/389.patch` | the same end | the live record, 17 marked gaps; `issue-426/389/claim-notes.md` |
| #427 | `issue-426/427/427.patch` | the same end | 29 marked gaps, conflicts with #408, #419 and #389; `issue-426/427/claim-notes.md` |
| #397, #434, #436, #438, #440 | `stage-6d/tools/`, `stage-6d/438/438-guides.diff` | the end of the row | the order in `stage-6d/README.md`, the gaps, the notes per task |
| #409 | `issue-409/`: `409-tests.diff`, then `409-change.diff` | #406 | read the merged #408 for new lines in the Gate workflows; suite; AC1 and AC2 again; 400 lines, none free |
| #620 | `issue-620/`: `tests.diff`, then `change.diff` | #409 | suite; 226 lines, 16 files |
| #416 | `issue-416/1-416.diff` | #620 | claimed, PR #624: compare with the merged tasks, reading of what changed, full suite; `issue-416/pr-notes.md` for the PR; 400 lines, none free |
| #604 | `issue-604/2-604.diff` | #416 | the same; 400 lines, none free |
| #605 | `issue-605/3-605.diff` | #604 | the same; 399 lines, 1 free |
| #609 | `issue-609/drafts/`: 1, then 2 | #605; the whole order is in `trees.md` | the same; 400 lines, none free |
| #615 | `issue-609/drafts/`: 3, then 4 | #609 | the same; 400 lines, none free |
| #425 | `issue-425/`: `425-tests.diff`, then `425-change.diff` | #405; also applies on #406 and on #409 | suite; 400 lines, none free |
| #408 | `issue-408/`: `408-tests.diff`, then `408-change.diff` | #590 with #406, without #405 | the steps in `issue-408/claim-notes.md`: the small conflict with #405, the runbook against the merged lanes, a review of what changed, the drills, the gaps; 319 lines, about 390 with the gaps filled |
| #419 | `issue-419/419.patch` | the end of the row | the steps in `issue-419/claim-notes.md`: conflicts with #408 in `docs/spec.md`, the rehearsal again, the sitting, the gaps, suite; 200 lines, about 240 with the gaps filled |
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

## Folders added after the pause

| Folder | Holds |
|---|---|
| `decision-2/` | the proof and the patch behind #588 |
| `trees.md` | a file: the order of all drafts from #404 to #615 with #425, each patch and each tree |
| `issue-texts.md` | a file: the exact old and new texts of #405, #409, #425 and #408 of 2026-12-28, on GitHub since then. Those of the other tasks: `shared/late-sweep-issue-texts.md`, `issue-406/issue-text.md`, `issue-609/texts/2026-12-28.md`, `issue-609/texts/2026-12-28-b.md`, `issue-408/issue-text.md`, `issue-419/issue-text.md` |
| `row-differences.md`, `0-repair-gate-3.diff` | files: what the rebuilds of 2026-12-27 and 2026-12-28 changed and why, and the repair of Gate from #396, merged with #396: do not apply it |
| `decision-8/` | the proof for the order of #399, with the patches rebuilt on the way |
| `issue-396/` | the papers of #396 from before its drill; history since it merged, `docs/overhaul/cutover-gate.md` and `gates/stage-4b.md` on `epic/334` win: gate record, runbook, agent steps, notes for the claim, and the test changes for the practice repository |
| `issue-400/` | history since #400 merged: its draft, its steps at the claim, and the reading of stage 5 behind D-145 |
| `issue-401/` | history since #401 merged: its papers for three visits, with the raw results in `evidence/` |
| `issue-406/` | the draft of #406: patches, a fallback that is not needed since A10 passed, contract, notes for its claim. Start with `README.md` |
| `issue-408/` | the draft of #408: tests, change, runbook of the lane drills, owner page, spec text for the sweep tasks. Start with `claim-notes.md` |
| `issue-409/` | the draft of #409: tests, change, notes for its claim, text for its PR. Start with `README.md` |
| `issue-620/` | the draft of #620: tests, change, text of the issue, notes for its claim. Start with `claim-notes.md` |
| `issue-405/` | the drafts of #405 and #613, the used fixture of #590, contract and notes. Start with `README.md` |
| `issue-416/`, `issue-604/`, `issue-605/` | the drafts of On: rules, command, first drill. Start with `issue-416/handover.md` |
| `issue-419/` | the draft of #419: patch, owner page, runbook, the small project and its ruleset, the rehearsal. Start with `claim-notes.md` |
| `issue-609/` | the drafts of #609 and #615; `patches/` there is history. Start with `handover.md` |
| `issue-425/` | the draft of #425: tests, change, contract, notes for the PR. Start with `README.md` |
| `issue-426/` | the papers of the landing #426, of #613, #389 and #427. Start with `order.md` |
| `stage-6c/` | the papers of the conversion: findings, decisions for the owner, runbook, visits, tools, evidence. Start with `README.md` |
| `stage-6d/` | the clean-up: scripts, guides, gate record, log entry, sizes, tests that go. Start with `README.md` |
| `order-6d/` | why #397 goes before stage 6C and nothing else does (D-171), with the issue texts and the proof of the links. Start with `answer.md` |
| `issue-575/part-b.patch` | an older draft of #600, merged with PR #610 |
| `issue-594/`, `issue-404/`, `issue-598/`, `issue-601/`, `issue-590/` | the rebuilt drafts of the sweep. Each has its `README.md` with the tree before and after; the steps for all five are in `issue-594/claim-notes-common.md` |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-172 in plain words, for the summary at the end. New ones continue at D-173.
- `shared/blocked-prs.md`: why practice PRs stayed blocked although Gate had passed them, and both halves of the experiment.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed. Its row about `findCleanUpdates` and `sync/E` is repaired by #588, merged.
- `README.md`: which folders are live and which are history.
