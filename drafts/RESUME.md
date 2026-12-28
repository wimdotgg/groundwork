# Resume epic #334

**Work runs again since 2026-12-28, about 08:57Z, on the owner's word (D-162). State and next steps: `HANDOFF.md`.** This file keeps the lists of drafts, files and conflicts. Where another file here says that no new work may start, or speaks of a pause, this line wins.

State of 2026-12-28T10:01Z. Where texts differ: live GitHub and the code first, then the issue, then `HANDOFF.md`, then this file, then the handovers and the READMEs of the drafts. Many of those were saved at about 10:00Z, during the first pause: where they speak of an open decision, the pause, or an order of #399 before #564, this file is right.

The coordinating session reads `HANDOFF.md`, then this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start, but the order of the coordinating session.

- `epic/334` is bb712135, `main` is ea455381. 115 of 144 planned tasks are done; count again on GitHub.
- Merged since the first pause: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, #396, #399, #594, #400. Claimed: #401 (PR #616), which waits for visit 3 of the owner.
- Why drill PRs stayed `BLOCKED` although Gate had passed them is known (D-156): `shared/blocked-prs.md`. The second half of the proof ran on 2026-12-27, every result as planned, so that condition of #389 is met.
- Dependabot's PR #333 is open too. Nobody touches it before #570 is on `main` with #426 (D-98).
- Gate, the new single merge check, is merged in parts and switched off. The old three checks decide.
- Stages 0 to 4B are closed. Stages 5 and 6A to 6D are open.
- Not written yet: the new texts of stage 6D and the texts of #427 for the documents.

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s5-3 | #404, #598, #601, #590 | #594 has merged. #404 is new on it (D-157) and the whole row behind it is built again on bb712135, reviewed and tested | `trees.md`, then `claim-notes.md` in the folder of the task | #404: #401. The drafts are being changed: a finished run of Gate starts the sweep (D-167). Then one after the other |
| p401-1 | #401, with the probes of the former #420 | claimed, PR #616; visits 1 and 2 are done, A8, A15 and A18 are answered (D-154, D-155) | `issue-401/handover.md` | the owner for visit 3 |
| p405-1 | #405, #613 | #405 rebuilt on the five sweep drafts, reviewed, touched tests passed; #613 written on the older #405, with a list for its port | `issue-405/README.md` | #405: #590. #613: #426 |
| p406-1 | #406 | rebuilt on the rebuilt #405, reviewed, touched tests passed; the start by a finished run (D-167) is written and comes here with the next batch | `issue-406/README.md` | #405; the release lane also needs #401 |
| p408-1 | #408 | first draft with marked gaps; one repair in the runbook waits for a fourth review at the claim | `handover/p408-1.md` | #406 |
| p409-1 | #409 | rebuilt on the rebuilt #405 and #406, reviewed, full suite passed; it knows the lines of `gate-sweep.yml` from all five tasks and `release-sweep.yml` (D-147) | `issue-409/README.md` | #408 |
| p409-1 | #620, `claim` in a project with its own PR template | new, reviewed, full suite passed (D-163, D-166) | `issue-620/claim-notes.md` | #409 |
| p416-1 | #416, #604, #605, #609, #615 | all written, reviewed and tested; rebuilt on the rebuilt #409. **#604 and #615 are being repaired** (D-160), and AC2 of #416 gets the rule on the prefix (D-165) | `issue-416/handover.md`; for #609 and #615 `issue-609/handover.md` | #416: #404, #598. Then one after the other; #609 also needs #409 and #620 |
| p419-1 | #419 | written and reviewed, with marked gaps; its small project also gets a ruleset and a PR template of its own (D-160) | `handover/p419-1.md` | #409, #620, #416, #615 |
| p425-1 | #425 | rebuilt on the rebuilt #405, reviewed, full suite passed; its job `drift` must not run on `workflow_run` (D-167), not in the draft yet | `issue-425/README.md` | #401, #404; and #405, because it rests on it |
| p426-1 | #426, #613, #389, #427 | papers ready: runbook, trial landing, notes for each claim, three pages for the owner | `handover/p426-1.md`, then `issue-426/order.md` | #426: #419, #425. Then #613, #389 (steps 8.17 and 8.18 of #401 are clean), #427, which also needs #620 |
| p428-1 | #428, #429, #430, #431 | papers ready: findings, decisions for the owner, runbook, ten visits | `handover/p428-1.md`, then `stage-6c/README.md` | #427, #615 and `wianvdm/winzelle-projects#129` |
| p434-1 | #397, #434, #436, #438, #440 | rehearsed in scratch clones, with the former #437 in #436 (D-163): scripts for the deletions, sizes, tests that go; the new texts are only listed | `handover/p434-1.md`, then `stage-6d/README.md` | #397: #431. Then one after the other |

## Order

1. #401, claimed: visit 3 of the owner, then its merge.
2. #404 after #401, then #598, #601 and #590, in that order.
3. #405, #406, then #408 and #409. #620 after #409 and before #609 and #419 (D-163). #416 after #598, then #604 and #605; #609 after #605, #409 and #620, then #615.
4. #425 after #405.
5. After #419 and #425: #426, #613, #389 and #427, one after the other, with a sync after #426 and after #613 (`issue-426/order.md`).
6. Stage 6C: #428 to #431. Then stage 6D: #397, #434, #436, #438, #440 (D-147, D-163).

The rest of #416: #604 (the subcommand `gw on`), then #605 (the first drill), then #609 (`gw drill`) and #615 (the forbidden merges, the first possible "passed") (D-127, D-129, D-131, D-143). #434 deletes both first parts of the admin runner; #435 is folded into it (D-131).

After #426 and before #389 comes #613, a standalone Chore on `main` outside the stages: it closes the issue of a closed or replaced dependency update (D-136).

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

Done: the three visits of the rehearsal #396, and visits 1 and 2 of #401 (D-154, D-155). Next: visit 3 of #401. No yes is open. **Who does a step** (D-155): for each part that needs the owner's login the coordinating session asks first: an agent does exactly the named steps in the browser the owner has signed in to, or the owner is walked through them. A yes covers only those steps, and no answer is a no. No other session uses that login by itself or asks for it. `AGENTS.md` forbids acting under the owner login and stays the rule for every session; projects get it unchanged. D-155 is the owner's own exception for this epic: it holds only for a step for which the owner said yes in the coordinating session, passed on with their words. No session stops over the difference.

| When | Step | List |
|---|---|---|
| #396 | done: visits 1 to 3 | none |
| #401, **next** | let the release App work in the practice repository. Left: visit 3 (6 clicks, also from the phone) | `issue-401/sitting.md`, "Visit 3" |
| #408, only after the fourth review of its papers | try each lane in the practice repository: at most eight short visits, the first perhaps at the computer | `issue-408/sitting.md` |
| #419 | a small public project of the owner's own: four visits, the first and third at the computer | `issue-419/sitting.md` |
| #426, after a practice PR with the final tree has passed CodeQL (D-121) | the landing of `epic/334` on `main`, one visit: read four pages, labels `size-exception` and `integrity-exception`, approve (D-114) | `shared/owner-steps/426-landing.md` |
| #613 and #389 | switch Gate on, four short visits: approve #613 and set `shadow`; `active`; the switch; the helpers one by one | `shared/owner-steps/389-switch-on.md` |
| #427 | let the release go, one visit; then one minute for the lane `release` | `shared/owner-steps/427-release.md` |
| #428 to #431 | convert `winzelle-projects`: ten visits, about 278 clicks by a first estimate; the questions in `stage-6c/decisions.md` come first, and are asked only when the stage is next and nothing else is left (D-164) | `stage-6c/visits.md` |
| #397, #434, #436 | stage 6D, on each PR: a size and an integrity exception; #436 also names the two test files of the former #437 | the PR, with `stage-6d/tests-gone.md` |
| #438 | a size exception | the PR |
| #440 | the last landing: both exceptions and the approval; afterwards delete the Actions policy `protected-labels-events` by hand | the PR; note in #397 |

The older list `shared/owner-steps.md` is partly out of date.

## What is proven, and what is not

- Every draft needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.
- The handovers of s4b-6, s4b-11, s5-3, p400-1, p401-1, p405-1, p406-1, p408-1, p416-1, p419-1, p425-1, p426-1, p428-1 and p434-1 are from after the first pause; the other three in `handover/` are from that pause.

**One row of drafts.** The drafts of #404, #598, #601, #590, #405, #406, #409, #416, #604, #605, #609 and #615 apply in this order, each on the one before, and #425 at any place after #405. The base is `epic/334` bb712135, where #594 and #400 have merged. The whole row was built again on 2026-12-27 in the evening (D-156, D-157). Trees and tests are in `trees.md`, the patches in order in `order.txt`. #401 and #408 merge in between and are not in that row. Each claim runs the full suite. What changed on 2026-12-27: `row-differences.md`.

Finished drafts, base and what the claim still needs:

| Task | Files | Base | The claim still needs |
|---|---|---|---|
| #404 | `issue-404/`: `404-tests.diff`, then `404-change.diff` | `epic/334` bb712135 | suite; the results of #401; spec text for #408 with `issue-408/spec-differences.md`; the log entry is there; 400 lines, none free |
| #598 | `issue-598/`: `598-tests.diff`, then `598-change.diff` | #404 | the same; it carries the ruleset without a merge queue; 393 lines, 7 free |
| #601 | `issue-601/`: `601-tests.diff`, then `601-change.diff` | #598 | the same; 392 lines |
| #590 | `issue-590/`: `590-tests.diff`, then `590-change.diff` | #601 | the same; run its proof with the live `clean-update.mjs`. `issue-405/5c-590-fixture.diff` is inside, do not apply it again; 383 lines |
| #406 | `issue-406/`: `a1`, `a2`, `b1`, `b2`; when A10 fails `a1`, `a2` and the fallback | #405 | the result of A10; the full suite; 400 lines, none free |
| #405 | `issue-405/`: `405-tests.diff`, then `405-change.diff` | #590 | compare with the merged tasks, #400 above all; suite; `issue-405/pr-lines.md` for the PR; 399 lines, 1 free |
| #613 | `issue-405/`: 7a, then 7b | the older #405 (59ba574), then `main` after #426 | the port in `issue-405/changes-for-613.md`, suite, reading of the port; about 149 lines |
| #409 | `issue-409/`: `409-tests.diff`, then `409-change.diff` | #406; the same patches when A10 fails | the wider Touches in `issue-409/claim-notes.md`; read the merged #408 for new lines in the Gate workflows; suite; AC1 and AC2 again; 400 lines, none free |
| #620 | `issue-620/`: `tests.diff`, then `change.diff` | #409 | compare with the changed drafts of #416 to #615; suite; 226 lines, 16 files |
| #416 | `issue-416/1-416.diff` | #409 | compare with the merged tasks, reading of what changed, full suite; `issue-416/pr-notes.md` for the PR |
| #604 | `issue-604/2-604.diff` | #416 | first the repair of its way back, which can name a project's own rulesets (D-160); then the same; 394 lines, 6 free |
| #605 | `issue-605/3-605.diff` | #604 | the same |
| #609 | `issue-609/drafts/`: 1, then 2 | #605; the whole order is in `trees.md` | the same; 400 lines, none free |
| #615 | `issue-609/drafts/`: 3, then 4 | #609 | first the repair of D-160: "N of N required status checks are expected" counts, and the way back names only the rulesets of On; the sentence of AC4 in `docs/adopt.md`: no lane of the sweep before "passed" (D-148, words in `issue-609/claim-notes.md`); then the same; 398 lines, 2 free |
| #425 | `issue-425/`: `425-tests.diff`, then `425-change.diff`; a third patch for one result of A18 | #405; also applies on #406 and on #409 | the wider Touches in `issue-425/claim-notes.md`, the new import steps there (D-153), the result of A18, suite; 400 lines, none free |
| #408 | `issue-408/408.patch` | `epic/334` db512a5; conflicts in three documents on bb712135 | the steps in `issue-408/claim-notes.md`: rebuild on the merged lanes, three notices in `inbox.mjs`, fourth review, drills; about 300 lines |
| #419 | `issue-419/419.patch` | `epic/334` db512a5 with `issue-419/0-base-409-docs.diff` | the steps in `issue-419/claim-notes.md`: the spec sentences from #408, the sitting, the gaps; 131 lines |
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
| `row-differences.md`, `0-repair-gate-3.diff` | files: what the rebuild of 2026-12-27 changed and why, and the repair of Gate from #396, merged with #396: do not apply it |
| `decision-8/` | the proof for the order of #399, with the patches rebuilt on the way |
| `issue-396/` | the papers of #396 from before its drill; history since it merged, `docs/overhaul/cutover-gate.md` and `gates/stage-4b.md` on `epic/334` win: gate record, runbook, agent steps, notes for the claim, and the test changes for the practice repository |
| `issue-400/` | history since #400 merged: its draft, its steps at the claim, and the reading of stage 5 behind D-145 |
| `issue-401/` | the papers of #401 for three visits, with the raw results in `evidence/`. Start with `handover.md` |
| `issue-406/` | the draft of #406: patches, a fallback when A10 fails, contract, notes for its claim. Start with `README.md` |
| `issue-408/` | the first draft of #408: patch, runbook of the lane drills, owner page, spec text for the sweep tasks |
| `issue-409/` | the draft of #409: tests, change, notes for its claim, text for its PR. Start with `README.md` |
| `issue-620/` | the draft of #620: tests, change, text of the issue, notes for its claim. Start with `claim-notes.md` |
| `issue-405/` | the drafts of #405 and #613, the used fixture of #590, contract and notes. Start with `README.md` |
| `issue-416/`, `issue-604/`, `issue-605/` | the drafts of On: rules, command, first drill. Start with `issue-416/handover.md` |
| `issue-419/` | the draft of #419: patch, owner page, runbook, and the documents of #409 with their conflict solved |
| `issue-609/` | the drafts of #609 and #615; `patches/` there is history. Start with `handover.md` |
| `issue-425/` | the draft of #425: tests, change, contract, notes for the PR. Start with `README.md` |
| `issue-426/` | the papers of the landing #426, of #613, #389 and #427. Start with `order.md` |
| `stage-6c/` | the papers of the conversion: findings, decisions for the owner, runbook, visits, tools, evidence. Start with `README.md` |
| `stage-6d/` | the rehearsal of the clean-up: scripts, sizes, tests that go, sentences that become wrong. Start with `README.md` |
| `issue-575/part-b.patch` | an older draft of #600, merged with PR #610 |
| `issue-594/`, `issue-404/`, `issue-598/`, `issue-601/`, `issue-590/` | the rebuilt drafts of the sweep. Each has its `README.md` with the tree before and after; the steps for all five are in `issue-594/claim-notes-common.md` |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-167 in plain words, for the summary at the end. New ones continue at D-168.
- `shared/blocked-prs.md`: why practice PRs stayed blocked although Gate had passed them, and both halves of the experiment.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed. Its row about `findCleanUpdates` and `sync/E` is repaired by #588, merged.
- `README.md`: which folders are live and which are history.
