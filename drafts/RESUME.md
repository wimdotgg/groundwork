# Resume epic #334

**Work runs again since 2026-12-28, about 08:57Z, on the owner's word (D-162). State and next steps: `HANDOFF.md`.** This file keeps the lists of drafts, files and conflicts. Where another file here says that no new work may start, or speaks of a pause, this line wins.

State of 2026-12-29T17:55Z. Where texts differ: live GitHub and the code first, then the issue, then `HANDOFF.md`, then this file, then the handovers and the READMEs of the drafts. Many of those were saved at about 10:00Z, during the first pause: where they speak of an open decision, the pause, or an order of #399 before #564, this file is right.

The coordinating session reads `HANDOFF.md`, then this file, then one handover file per line of work. A thread reads its handover, then its issue, then the draft folders named there. Nothing else is needed to start, but the order of the coordinating session.

- **The landing is on `main`:** 9fde843e since 2026-12-29, 16:30Z (#426, PR #642). `epic/334` is 924562f8, with the same files. 133 of 144 planned tasks are done; count again on GitHub.
- Merged since the first pause: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, #396, #399, #594, #400, #401, #404, #598, #601, #416, #590, #604, #405, #406, #605, #425, #409, #620, #609, #615, #408, #419, #640, #643, #426. Claimed: #389 (PR #649), #613 (PR #647), #599 (PR #648, ready, stays open), #650 (PR #651, ready).
- Why drill PRs stayed `BLOCKED` although Gate had passed them is known (D-156): `shared/blocked-prs.md`. The second half of the proof ran on 2026-12-27, every result as planned, so that condition of #389 is met.
- Dependabot's PR #333 belongs to the session of #389 and merges in visit 2, after #650. The release PR #645 (0.12.0) waits for #427: nobody touches it.
- Gate, the new single merge check, is on `main` and runs in `shadow` since 2026-12-29, about 16:34Z: it writes only `Gate (shadow)`. The old three checks decide until visit 1 of #389. No lane is on.
- Stages 0 to 5 and 6A are closed. Stages 6B to 6D are open.

Get the files: `git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts | tar -x -C .artifacts`

## Lines of work

| Line | Tasks | State | Read | Waits for |
|---|---|---|---|---|
| s5-3 | #404, #598, #601, #590 | all merged on 2026-12-28 (PR #621, #622, #623, #625); the sweep for PRs and landings is complete and switched off | the PRs; the folders are history | nothing |
| p401-1 | #401, with the probes of the former #420 | merged on 2026-12-28, PR #616; A8, A10, A15 and A18 passed | `docs/overhaul/probes/stage-5.md` and `stage-6.md` on `epic/334` | nothing |
| p405-1 | #405, #613 | #405 is merged, PR #627; #613 is claimed, PR #647, ready, repaired and passed by Gemini (D-193) | the PR, which wins over `issue-426/613/` | #613: visit 1 of #389 |
| p406-1 | #406 | merged on 2026-12-28, PR #629; the release lane is switched off | the PR; the folder is history | nothing |
| p408-1 | #408 | merged on 2026-12-29, PR #634; stage 5 is closed | the PR and the entry of stage 5 in `docs/overhaul/log.md`; the folder is history | nothing |
| p409-1 | #409, #620; #650; the Bugs #638 and #639 | the first two merged on 2026-12-28 (PR #631, #632); #650 is claimed, PR #651, ready, to be armed for the switch (D-195); the drafts of #638 (D-185, D-187) and #639 (D-188, D-190) are ready | `issue-638/claim-notes.md`, then `issue-639/claim-notes.md` | #650: visit 1 of #389. #638: #613 and #599. #639: #638. The last two before #427 |
| p416-1 | #416, #604, #605, #609, #615 | all merged on 2026-12-28 (PR #624, #626, #628, #633, #635) | `issue-609/after-merge.md` | nothing |
| p419-1 | #419 | merged on 2026-12-29, PR #637; stage 6A is closed, the drill has passed in `gw-fresh-419` | the PR and the entry of stage 6A in `docs/overhaul/log.md`; the folder is history | nothing |
| p425-1 | #425, #599 | #425 is merged, PR #630. #599 is claimed, PR #648, ready and passed by Kimi (D-173) | the PR | #599: visit 2 of #389 |
| p426-1 | #426, #389, #427 | **the landing is done.** #389 is claimed, draft PR #649. Papers of 2026-12-29 (D-184), reviewed; three visits are left | `handover/p426-1.md`, then `issue-426/order.md`; for the landing `issue-426/426/result.md` | #389: a right pass in `shadow` for `epic/*`. Then #427, which #613, #636, #638 and #639 block too |
| p428-1 | #428, #429, #430, #431 | papers ready: findings, decisions for the owner, runbook, ten visits | `handover/p428-1.md`, then `stage-6c/README.md`; for the drill `issue-609/after-merge.md` | #427, #397, #639 and `wianvdm/winzelle-projects#129` |
| p434-1 | #397, #434, #436, #438, #440 | #397 goes before stage 6C, the others after it (D-171). Rehearsed in scratch clones up to #440, with the former #437 in #436 (D-163), reviewed: scripts, sizes, tests that go, guides, gate record, log entry, with marked gaps | `handover/p434-1.md`, then `stage-6d/README.md` | #397: #427. #434: #397 and #431. Then one after the other |

## Order

1. #389 with #613 inside it, then #427, with a sync after #613 (`issue-426/order.md`). #650 is armed before the switch and merges after it, before #333 (D-194, D-195). #599 in visit 2. #636 on `main` after #613 and before #427, with a sync. #638 on `main` after #613 and #599, approved in visit 2 of #389, then #639 on `main` after #638, approved at the end of the same visit; both before #427. One sync can bring all three.
2. #397 (D-171). Then stage 6C: #428 to #431. Then #434 with the gate of stage 6D, #436, #438, #440 (D-147, D-163).

On is merged as a whole: #416 and #604 (`gw on`), #605, #609 (`gw drill`) and #615 (the forbidden merges, the first possible "passed"); it has passed live with #419 (D-127, D-129, D-131, D-143). #434 deletes both first parts of the admin runner; #435 is folded into it (D-131).

#613, a standalone Chore on `main` outside the stages, closes the issue of a closed or replaced dependency update (D-136). It merges right after the switch in #389, as the first PR to `main` on Gate alone (D-172).

#636, a standalone Bug on `main` outside the stages, holds three repairs of the inbox: two left #408 for its size limit (D-180), the third was found in its drills (D-183). It touches no protected path.

#638, a standalone Bug on `main` outside the stages, makes the installed tests pass whatever a project's settings are (D-185, D-187). It touches protected test paths, so the owner approves its PR.

#639, the second of that kind, lets Gate, the inbox and `kit-update` read the `CODEOWNERS` that GitHub reads, and Look judge a project's own `release-sweep.yml` (D-188, D-190). It touches `scripts/gate/`, so the owner approves its PR too.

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

Done: the three visits of the rehearsal #396 and the three of #401 (D-154, D-155). The three of #408 and the two of #419 are done too, with the clean-up after its merge, and the landing #426 with `shadow`, on the owner's own decision. Now: nothing, until the coordinating session asks for visit 1 of #389 (15 clicks), on 2026-12-30 at the earliest. No yes is open. **Who does a step** (D-155): for each part that needs the owner's login the coordinating session asks first: an agent does exactly the named steps in the browser the owner has signed in to, or the owner is walked through them. A yes covers only those steps, and no answer is a no. No other session uses that login by itself or asks for it. `AGENTS.md` forbids acting under the owner login and stays the rule for every session; projects get it unchanged. D-155 is the owner's own exception for this epic: it holds only for a step for which the owner said yes in the coordinating session, passed on with their words. No session stops over the difference.

| When | Step | List |
|---|---|---|
| #396 | done: visits 1 to 3 | none |
| #401 | done: visits 1 to 3 | none |
| #408 | done: visits 1 to 3 | none |
| #419 | done: visits 1 and 2, and the clean-up of the key and `GATE_MODE` | none |
| #426 | done on 2026-12-29: the landing and `shadow`, 14 clicks | none |
| #389 with #613 | switch Gate on, two visits: `active`, the switch and #613 (15 clicks); #333, the helpers one by one and the approvals of #638 and #639 (21 clicks) | `shared/owner-steps/389-switch-on.md` |
| #427 | let the release go, one visit, 8 clicks: the lane `release` and the approval | `shared/owner-steps/427-release.md` |
| #397, before stage 6C | a size and an integrity exception on its PR | the PR, with `stage-6d/397/claim-notes.md` |
| #428 to #431 | convert `winzelle-projects`: ten visits, about 278 clicks by a first estimate; the questions in `stage-6c/decisions.md` come first, and are asked only when the stage is next and nothing else is left (D-164) | `stage-6c/visits.md` |
| #434, before its gate | the small project of #419 once more: a new key of the release App, about 9 clicks, and `GATE_MODE` again, 4; after #434 9 clicks of clean-up | `stage-6d/README.md`; `issue-419/sitting.md`, "Clean up, after #434" |
| #434, #436 | stage 6D, on each PR: a size and an integrity exception; #436 also names the two test files of the former #437 | the PR, with `stage-6d/tests-gone.md` |
| #438 | a size exception | the PR |
| #440 | the last landing: both exceptions and the approval; afterwards delete the Actions policy `protected-labels-events` by hand | the PR; note in #397 |

The older list `shared/owner-steps.md` is partly out of date.

## What is proven, and what is not

- Every draft needs, after its claim: a rebuild on the live epic, the full suite, and an outside reading of what changed.
- The handovers of s4b-6, s4b-11, s5-3, p400-1, p401-1, p405-1, p406-1, p408-1, p416-1, p419-1, p425-1, p426-1, p428-1 and p434-1 are from after the first pause; the other three in `handover/` are from that pause.

**What is left of the drafts:** #613 and #599 are PRs now. #638, #639 and #636 apply on them in this order, on the landed tree 924562f8. #636 may come earlier; then the row of `human/inbox.mjs` in `docs/spec.md` is put together by hand, because `docs.diff` of #639 fails there. Each claim runs the full suite. Trees are in `trees.md`, the patches in order in `order.txt`. What the rebuilds changed: `row-differences.md`.

Finished drafts, base and what the claim still needs:

| Task | Files | Base | The claim still needs |
|---|---|---|---|
| #599 | PR #648; `issue-599/change.diff` is the same change | `main` 9fde843e | nothing; it waits for visit 2 of #389 |
| #613 | PR #647, 266 lines in 4 files; the two patches in `issue-426/613/` are older | `main` 9fde843e | repaired and passed by Gemini (D-193); left is the owner's approval |
| #636 | `issue-636/`: `tests.diff`, then `change.diff`, then the three edits of `edits-spec.txt` (the third is D-196) and the three of `edits-readme.txt` | `epic/334` e94cba8e; applies on 924562f8 too | after the switch and #613: the number of the issue in one new test, the full suite and a review; 84 lines in 6 files; `issue-636/claim-notes.md` |
| #638 | `issue-638/`: `tests.diff`, then `change-after-613.diff` (`change.diff` only without #613) | #419 at e6ae535f with #613; applies on 924562f8 too | after #613 and #599: the number of the issue in the new tests, `t.diagnostic` where a test checks nothing in a project, the full suite, the time of the guard on Linux, a review, the owner's approval; 294 lines, 20 files; `issue-638/claim-notes.md` |
| #639 | `issue-639/`: `tests.diff`, `change.diff`, then `docs.diff` (not `docs-after-427.diff`) | #638 with #613; applies on 924562f8 with both and #599 | after #638: `#639` in the new tests, the small port to the `t.diagnostic` lines of #638, the full suite, a review, the owner's approval; 327 lines, 20 files; `issue-639/claim-notes.md` |
| #389 | claimed, PR #649; `issue-426/389/389.patch` | the head e6ae535f of #419; applies on 924562f8 too | the live record, 19 marked gaps; 69 lines, 2 files; the PR wins |
| #427 | `issue-426/427/427.patch`, the older form (D-192) | 61f544e7, before #643 | On 924562f8 three files do not apply: `scripts/gw.mjs` and `scripts/groundwork/on.test.mjs` fall away, `docs/setup.md` needs a port without the hunk "Until #426 lands". The other six apply. Then the port after #639, the sentence on the CODEOWNERS lines in the words of D-190, 29 marked gaps; about 225 lines in 7 files; `issue-426/427/claim-notes.md` |
| #397, #434, #436, #438, #440 | `stage-6d/tools/`, `stage-6d/438/438-guides.diff` | the end of the row | the order in `stage-6d/README.md`, the gaps, the notes per task |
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
| `issue-408/` | history since #408 merged with PR #634: its draft, runbook of the lane drills, owner page. `live-steps-389.md` is still of use for #389 |
| `issue-409/` | history: the draft of #409, merged with PR #631 |
| `issue-620/` | history: the draft of #620, merged with PR #632 |
| `issue-405/` | history: the draft of #405, merged with PR #627, which wins, and older patches of #613 |
| `issue-416/`, `issue-604/`, `issue-605/` | history: On, its rules, command and first drill, all merged |
| `issue-599/` | the draft of #599 (D-173), now PR #648; notes and the scripts of its runs |
| `issue-636/` | the draft of #636 (D-180, D-183): three repairs of the inbox. Start with `claim-notes.md` |
| `issue-638/` | the draft of #638 (D-185, D-187): the installed tests on fixtures, and a guard. Start with `claim-notes.md` |
| `issue-639/` | the draft of #639 (D-188, D-190): a project's own files are read as its own. Start with `claim-notes.md` |
| `issue-419/` | history since #419 merged with PR #637: two patches, an owner page for each visit, runbook, the small project and its ruleset, the rehearsal. Of use for #428 and #434: `sitting.md`, `visit-2.md`, `runbook.md` and `tools/` |
| `issue-609/` | history: the drafts of #609 and #615, merged with PR #633 and #635. Current for the live runs of #428, #431 and #434: `after-merge.md`, `drill-outputs.md`, `on-outputs.md` |
| `issue-425/` | history: the draft of #425, merged with PR #630 |
| `issue-426/` | the papers of the landing #426 (done: `426/result.md`), of #613, #389 and #427. Start with `order.md` |
| `stage-6c/` | the papers of the conversion: findings, decisions for the owner, runbook, visits, tools, evidence. Start with `README.md` |
| `stage-6d/` | the clean-up: scripts, guides, gate record, log entry, sizes, tests that go. Start with `README.md` |
| `order-6d/` | why #397 goes before stage 6C and nothing else does (D-171), with the issue texts and the proof of the links. Start with `answer.md` |
| `issue-575/part-b.patch` | an older draft of #600, merged with PR #610 |
| `issue-594/`, `issue-404/`, `issue-598/`, `issue-601/`, `issue-590/` | history: the drafts of the sweep, all merged |

## Also worth knowing

- `shared/how-to-work.md`: how threads work, report, review and merge.
- `shared/decisions-for-the-owner-2.md`: D-43 to D-196 in plain words, for the summary at the end. New ones continue at D-197.
- `shared/blocked-prs.md`: why practice PRs stayed blocked although Gate had passed them, and both halves of the experiment.
- `shared/open-points.md`: small gaps without a task, and texts that are still owed. Its row about `findCleanUpdates` and `sync/E` is repaired by #588, merged.
- `README.md`: which folders are live and which are history.
