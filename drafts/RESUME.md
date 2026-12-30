# Resume epic #334

**Work runs again since 2026-12-28, about 08:57Z, on the owner's word (D-162). State and next steps: `HANDOFF.md`.** This file keeps the lists of drafts, files and conflicts. Where another file here says that no new work may start, or speaks of a pause, this line wins.

State of 2026-12-30T15:00Z. Where texts differ: live GitHub and the code first, then the issue, then `HANDOFF.md`, then this file, then the handovers and the READMEs of the drafts. Many of those were saved at about 10:00Z, during the first pause: where they speak of an open decision, the pause, or an order of #399 before #564, this file is right.

The coordinating session reads `HANDOFF.md`, then this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start, but the order of the coordinating session.

- **The landing is on `main`:** 9fde843e since 2026-12-29, 16:30Z (#426, PR #642). `main` is `6bbedf0a` and green, the commit of the newest release, `v0.12.1`, out since 2026-12-30, 13:43:56Z. On top of the landing it has #613, #650, #599, #636, #638, #639, #658, #662, #665 and #667, #333 and the releases; `epic/334` is `2bc68b80`, synced at 13:57:58Z (PR #670), with #397. 136 of 144 planned tasks are done; count again on GitHub.
- Merged since the first pause: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, #396, #399, #594, #400, #401, #404, #598, #601, #416, #590, #604, #405, #406, #605, #425, #409, #620, #609, #615, #408, #419, #640, #643, #426, #613, #650, #599, #636, #389, #638, #639, #658, #427, #397, #662, #665, #667. Claimed: #428 by `p428-1` (PR #671, draft). No other PR is open.
- Why drill PRs stayed `BLOCKED` although Gate had passed them is known (D-156): `shared/blocked-prs.md`. The second half of the proof ran on 2026-12-27, every result as planned, so that condition of #389 is met.
- Dependabot's PR #333 merged on 2026-12-30 by the lane `dependency`. The release PR #645 (0.12.0) merged that day at 10:39:09Z by the lane `release`. Since the lane `release` is on, every approval of a release PR is a release: an agent gives one only on the owner's yes for that very version.
- Gate, the single merge check, decides alone since 2026-12-29T19:06:50Z: `Gate` on `main`, `Gate (epic)` on `epic/*`. The old three checks still run beside it on `main` and decide nothing; on `epic/334` they are gone since #397. There is no merge queue. The lanes `merge`, `update`, `sync` and `dependency` are on since 2026-12-30, 07:15Z, and `release` since 10:31Z: a PR to `main` that is ready, green and up to date merges within minutes, so one that must wait stays a draft.
- Stages 0 to 5, 6A and 6B are closed. Stages 6C and 6D are open.

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s5-3 | #404, #598, #601, #590; #636 | all merged (PR #621, #622, #623, #625, #653) | the PRs; `issue-636/` is history | nothing |
| p401-1 | #401, with the probes of the former #420 | merged on 2026-12-28, PR #616; A8, A10, A15 and A18 passed | `docs/overhaul/probes/stage-5.md` and `stage-6.md` on `epic/334` | nothing |
| p405-1 | #405, #613 | both merged (PR #627, #647) | the PRs; `issue-426/613/` is history | nothing |
| p406-1 | #406 | merged on 2026-12-28, PR #629; the lane `release` is on since 2026-12-30, 10:31Z | the PR; the folder is history | nothing |
| p408-1 | #408 | merged on 2026-12-29, PR #634; stage 5 is closed | the PR and the entry of stage 5 in `docs/overhaul/log.md`; the folder is history | nothing |
| p409-1 | #409, #620; #650; the Bugs #638, #639 and #662 | all six merged (PR #631, #632, #651, #656, #657, #663) | the PRs; `issue-638/`, `issue-639/` and `bug-installer-codeowners/` are history | nothing |
| p416-1 | #416, #604, #605, #609, #615 | all merged on 2026-12-28 (PR #624, #626, #628, #633, #635) | `issue-609/after-merge.md` | nothing |
| p419-1 | #419 | merged on 2026-12-29, PR #637; stage 6A is closed, the drill has passed in `gw-fresh-419` | the PR and the entry of stage 6A in `docs/overhaul/log.md`; the folder is history | nothing |
| p425-1 | #425, #599; the Bug #658 | all three merged (PR #630, #648, #659) | the PRs | nothing |
| p426-1 | #426, #389, #427; the Bugs #665 and #667 | all closed: the landing, the switch, the release (PR #642, #649, #661), the Bugs (PR #666, #669) and the release 0.12.1 (PR #668) | the last comments of the issues; `issue-426/` is history | nothing |
| p428-1 | #428, #429, #430, #431 | papers renewed on 2026-12-30 for `v0.12.1`: findings, the owner's four questions with their answers (D-209), decisions, runbook with one rehearsal, eight visits (D-208) | `stage-6c/README.md`, then `428/visit-1.md` and `findings.md` there; `handover/p428-1.md` is from 2026-12-28; for the drill `issue-609/after-merge.md` | #428: nothing (D-209). #429 to #431: `wianvdm/winzelle-projects#129` |
| p434-1 | #397, #434, #436, #438, #440 | #397 is merged (PR #664). The others come after stage 6C (D-171). Rehearsed in scratch clones up to #440, with the former #437 in #436 (D-163), reviewed: scripts, sizes, tests that go, guides, gate record, log entry, with marked gaps | `handover/p434-1.md`, then `stage-6d/README.md` | #434: #431. Then one after the other |

## Order

1. Done on 2026-12-30: the three small Bugs with the release 0.12.1 (D-204, D-206), #397, and the sync after them (PR #670).
2. Stage 6C: #428 to #431. Then #434 with the gate of stage 6D, #436, #438, #440 (D-147, D-163).

On is merged as a whole: #416 and #604 (`gw on`), #605, #609 (`gw drill`) and #615 (the forbidden merges, the first possible "passed"); it has passed live with #419 (D-127, D-129, D-131, D-143). #434 deletes both first parts of the admin runner; #435 is folded into it (D-131).

#613, a standalone Chore on `main` outside the stages, closes the issue of a closed or replaced dependency update (D-136). It merged on 2026-12-29 as the first PR to `main` on Gate alone (D-172).

#636, a standalone Bug on `main` outside the stages, held three repairs of the inbox (D-180, D-183). It merged on 2026-12-30 with PR #653, by the lanes, and so did #599 with PR #648.

#638, a standalone Bug on `main` outside the stages, makes the installed tests pass whatever a project's settings are (D-185, D-187). It touches protected test paths, so the owner approved its PR, #656. It merged on 2026-12-30 at 07:31:31Z.

#639, the second of that kind, lets Gate, the inbox and `kit-update` read the `CODEOWNERS` that GitHub reads, and Look judge a project's own `release-sweep.yml` (D-188, D-190). It touches `scripts/gate/`, so the owner approved its PR too, #657. It merged on 2026-12-30 at 09:19:34Z.

#658, a standalone Bug on `main` outside the stages, put right what the texts there said wrongly since the switch (D-197, D-200). It merged on 2026-12-30 at 09:36:37Z with PR #659.

`next` does not offer every task: some sit under closed stages (#336, #338) or in a stage they do not belong to (#397). Name the number in the order.
#395, #564, #578 and #399 are merged. No release may carry #395 without the other three (D-112); the landing #426 has brought all four to `main`.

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

Done: the three visits of the rehearsal #396 and the three of #401 (D-154, D-155). The three of #408 and the two of #419 are done too, with the clean-up after its merge, the landing #426 with `shadow`, and the two visits of #389 with the approvals of #613 and #333, all on the owner's own decision. So are the approvals of #638, #639 and #658. The release visit of #427 is done as well. So are the approvals of #662, #665, #667 and #397 and of the release 0.12.1. No yes is open: the last ones, five on 2026-12-30, are used; they ended with the approval of the release 0.12.1 at 13:41:53Z. The owner answered the four questions about `winzelle-projects` on 2026-12-30, each time as recommended (D-209): practise on the copy now and convert after `wianvdm/winzelle-projects#129`; agents merge what passes; groundwork's release App makes the releases; 400 lines and 20 files. Next: the visits of #428 on the copy, each asked for by itself. Since the lane `release` is on, every approval of a release PR is a release: an agent gives one only on the owner's yes for that very version. **An exception is a line in the approving review, never a label** (D-200): `size-exception: LINES/FILES`, `integrity-exception: PATH`. **Who does a step** (D-155): for each part that needs the owner's login the coordinating session asks first: an agent does exactly the named steps in the browser the owner has signed in to, or the owner is walked through them. A yes covers only those steps, and no answer is a no. No other session uses that login by itself or asks for it. `AGENTS.md` forbids acting under the owner login and stays the rule for every session; projects get it unchanged. D-155 is the owner's own exception for this epic: it holds only for a step for which the owner said yes in the coordinating session, passed on with their words. No session stops over the difference.

| When | Step | List |
|---|---|---|
| #396 | done: visits 1 to 3 | none |
| #401 | done: visits 1 to 3 | none |
| #408 | done: visits 1 to 3 | none |
| #419 | done: visits 1 and 2, and the clean-up of the key and `GATE_MODE` | none |
| #426 | done on 2026-12-29: the landing and `shadow`, 14 clicks | none |
| #389 | done: visit 1 on 2026-12-29, visit 2 on 2026-12-30, 11 clicks each | `shared/owner-steps/389-switch-on.md`, a record; its table "If something goes wrong" still counts |
| #638 | done on 2026-12-30: approved at 07:29:12Z | none |
| #639, #658 | done on 2026-12-30: approved at 09:11:48Z and 09:33:24Z | none |
| #427 | done on 2026-12-30: the lane `release` and the approval of #645 at 10:37:23Z | `shared/owner-steps/427-release.md`, a record |
| #662, #665, #667 | done on 2026-12-30: approved at 13:11:13Z, 13:10:42Z and 13:33:30Z | the PRs |
| Release 0.12.1 | done on 2026-12-30: approved at 13:41:53Z, published at 13:43:56Z | PR #668 |
| #397 | done on 2026-12-30: ten exception lines in the approving review of PR #664 at 13:12:01Z | none |
| #428 to #431 | the four answers are in (D-209). Practise on the copy with #428, visits 1, 2 and 5, about 142 clicks; after `wianvdm/winzelle-projects#129` convert the project, visits 6 to 10, about 91 | `stage-6c/visits.md` |
| #434, before its gate | the small project of #419 once more: a new key of the release App, about 9 clicks, and `GATE_MODE` again, 4; after #434 9 clicks of clean-up | `stage-6d/README.md`; `issue-419/sitting.md`, "Clean up, after #434" |
| #434, #436 | stage 6D, on each PR: a size and an integrity exception, as lines in the approving review; #436 also names the two test files of the former #437 | the PR, with `stage-6d/tests-gone.md` |
| #438 | a size exception, as a line in the approving review | the PR |
| #440 | the last landing: the approval, with both exceptions as lines in that review; afterwards delete the Actions policy `protected-labels-events` by hand | the PR; note in #397 |

The older list `shared/owner-steps.md` is partly out of date.

## What is proven, and what is not

- Every draft needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.
- The handovers of s4b-6, s4b-11, s5-3, p400-1, p401-1, p405-1, p406-1, p408-1, p416-1, p419-1, p425-1, p426-1, p428-1 and p434-1 are from after the first pause; the other three in `handover/` are from that pause.

**What is left of the drafts:** nothing for `main`. For #434, #436, #438 and #440: `stage-6d/`, and `trees.md` on what fits. Each claim runs the full suite. What the rebuilds changed: `row-differences.md`.

Finished drafts, base and what the claim still needs:

| Task | Files | Base | The claim still needs |
|---|---|---|---|
| #389 | closed; PR #649 and the comment of 2026-12-30 on the issue; `issue-426/389/` is history | | nothing |
| #427 | closed; PR #661 and the comment of 10:44Z on the issue; `issue-426/427/` is history | | nothing |
| #434, #436, #438, #440 | `stage-6d/tools/`, `stage-6d/438/438-guides.diff` | the tree with #397 | the order in `stage-6d/README.md`, the gaps, and the notes per task; the guides of #438 are ported at its claim (`trees.md`) |
| #397 | merged with PR #664; `stage-6d/397/` and `stage-6d/tools/*397*` are history | | nothing |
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
| `trees.md` | a file: the trees of the drafts that are left on the landed tree, each patch, and what conflicts |
| `issue-texts.md` | a file: the exact old and new texts of #405, #409, #425 and #408 of 2026-12-28, on GitHub since then. Those of the other tasks: `shared/late-sweep-issue-texts.md`, `issue-406/issue-text.md`, `issue-609/texts/2026-12-28.md`, `issue-609/texts/2026-12-28-b.md`, `issue-408/issue-text.md`, `issue-419/issue-text.md`, and of 2026-12-29 `issue-419/issue-text-d181.md` |
| `row-differences.md`, `0-repair-gate-3.diff` | files: what the rebuilds of 2026-12-27 and 2026-12-28 changed and why, and the repair of Gate from #396, merged with #396: do not apply it |
| `decision-8/` | the proof for the order of #399, with the patches rebuilt on the way |
| `issue-396/` | the papers of #396 from before its drill; history since it merged, `docs/overhaul/cutover-gate.md` and `gates/stage-4b.md` on `epic/334` win: gate record, runbook, agent steps, notes for the claim, and the test changes for the practice repository |
| `issue-400/` | history since #400 merged: its draft, its steps at the claim, and the reading of stage 5 behind D-145 |
| `issue-401/` | history since #401 merged: its papers for three visits, with the raw results in `evidence/` |
| `issue-406/` | history: the draft of #406, merged with PR #629 |
| `issue-408/` | history since #408 merged with PR #634: its draft, runbook of the lane drills, owner page. `live-steps-389.md` is history too, #389 is closed |
| `issue-409/` | history: the draft of #409, merged with PR #631 |
| `issue-620/` | history: the draft of #620, merged with PR #632 |
| `issue-405/` | history: the draft of #405, merged with PR #627, which wins, and older patches of #613 |
| `issue-416/`, `issue-604/`, `issue-605/` | history: On, its rules, command and first drill, all merged |
| `issue-599/` | history: the draft of #599 (D-173), merged with PR #648; the scripts of its runs |
| `issue-636/` | history: the draft of #636 (D-180, D-183), merged with PR #653. `claim-notes.md` says what #397 takes out again |
| `issue-638/` | history: the draft of #638 (D-185, D-187), merged with PR #656 |
| `issue-639/` | history: the draft of #639 (D-188, D-190) from before its repairs, merged with PR #657, which wins |
| `bug-installer-codeowners/` | history: the first draft of #662, merged with PR #663, which wins (D-201, D-204) |
| `issue-419/` | history since #419 merged with PR #637: two patches, an owner page for each visit, runbook, the small project and its ruleset, the rehearsal. Of use for #428 and #434: `sitting.md`, `visit-2.md`, `runbook.md` and `tools/` |
| `issue-609/` | history: the drafts of #609 and #615, merged with PR #633 and #635. Current for the live runs of #428, #431 and #434: `after-merge.md`, `drill-outputs.md`, `on-outputs.md` |
| `issue-425/` | history: the draft of #425, merged with PR #630 |
| `issue-426/` | the papers of the landing #426 (`426/result.md`), of #613 and #389, and of #427 with the release, all done: history. For the last landing #440: `426/result.md` and `426/runbook.md` |
| `stage-6c/` | the papers of the conversion: findings, decisions for the owner, runbook, visits, tools, evidence. Start with `README.md` |
| `stage-6d/` | the clean-up: scripts, guides, gate record, log entry, sizes, tests that go. Its part for #397 is merged. Start with `README.md` |
| `order-6d/` | why #397 goes before stage 6C and nothing else does (D-171), with the issue texts and the proof of the links. Start with `answer.md` |
| `issue-575/part-b.patch` | an older draft of #600, merged with PR #610 |
| `issue-594/`, `issue-404/`, `issue-598/`, `issue-601/`, `issue-590/` | history: the drafts of the sweep, all merged |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-209 in plain words, for the summary at the end. New ones continue at D-210.
- `shared/blocked-prs.md`: why practice PRs stayed blocked although Gate had passed them, and both halves of the experiment.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed. Its row about `findCleanUpdates` and `sync/E` is repaired by #588, merged.
- `README.md`: which folders are live and which are history.
