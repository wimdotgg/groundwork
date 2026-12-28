# What differs from the row before, per task

## 2026-12-28: the late sweep, the workflow files and the repair of On
"Before" is commit d50cb0d of this branch. Causes: D-161 and D-167 (a finished `gate` starts the sweep; #401 showed that the keeper needs no Workflows permission), D-160 and D-165 (On), D-153 (A19).

| Task | Lines before, now | Difference |
|---|---|---|
| #404 | 400, 400 | The skip for workflow files of #594 is gone with its tests. Naming both bases of a retargeted PR went to #601, the test about a refused merge whose PR has changed to #598 |
| #598 | 393, 399 | Takes that test. The sweep starts after every finished `gate`. No workflow skip. `act` looks for an open keeper update again right before an update |
| #601 | 392, 388 | No workflow skip. Names both bases of a retargeted PR. `readMain` moved to #590 |
| #590 | 383, 395 | No workflow skip; takes `readMain` |
| #405 | 399, 397 | The rule of D-135 is gone: a Dependabot PR that changes a workflow file is updated and merged like any other. Its test row now expects the merge, and the line in spec 10.2 is deleted. In `prepare`, `decide` and `lookAgain` its lines stand in the new code of #404 and #598. The routes of the test world stand before those of #590, which saves two lines |
| #406 | 400, 400 | By p406-1: the lane also starts after `gate` and `release-please`. Here only line numbers |
| #409 | 400, 400 | `409-look-files-fix.diff` of s5-3 folded in: `GATE_LINE` knows `concurrency:`, `group: gate-sweep-act` and `cancel-in-progress: false`; one expected list and one comment in the test. Without it Look would block On in every project |
| #620 | 226, 226 | Now in `order.txt`, after #409. Only line numbers |
| #416 | 383, 400 | By p416-1: the prefix `groundwork-`, the way back of On |
| #604 | 394, 400 | By p416-1: the number of required checks |
| #605 | 370, 399 | By p416-1: `--name`, the later steps and the export list from #609 |
| #609 | 400, 400 | By p416-1: compares that number; takes a few lines of #615 (D-170). In `docs/adopt.md` it also gains "It takes several runs." from #615; its other changes there are line numbers, because of #620 |
| #615 | 398, 400 | By p416-1: "N of N" counts, and the forged Gate is a commit status on a commit with `[skip actions]` (D-170). In `docs/adopt.md` it names the forged commit status and leaves the row of the agent to #609 |
| #425 | 400, 400 | `drift` runs in a full sweep only, with its test. Steps 4 to 6 of the import guide are those of D-153, made complete after two findings of Kimi: a missing ruleset, a name with `-old` that exists already, and the way back before and after the deletion; the comment above them and the order in the test follow. `425-a18-without-actions.diff` is gone: A18 showed that the App has Actions |

**Overlapping sweeps and #405.** A light and a full sweep can both choose the same Dependabot PR. Their `act` jobs run one after the other, and the second reads the PR again: after the link its digest differs, after an update its head. It skips the PR, so there is one issue and one update.

**`docs/adopt.md`.** #620 adds one paragraph in "Install", #609 and #615 change "On" and add the drill. The texts do not touch or contradict each other. "Leave it alone until the hourly sweep has answered" in the drill stays right: a light sweep posts no result.

## Second rebuild, 2026-12-27 evening: on the merged #594 and the new #404
Cause: D-157 (the lane `merge` takes `unstable` too) and D-156 (why GitHub kept the drill PRs blocked). "Before" is commit afe8193 of this branch.

| Task | Lines before, now | Difference |
|---|---|---|
| #404 | 391, 400 | `unstable` merges; the line of the chosen PR says "beside a check that does not decide and is not green"; a test of its own for red, missing and unfinished project checks. Some of its own lines are joined |
| #598 | 392, 393 | Carries both over. `observe.mjs:129` and the sentence in `inbox.mjs` say "may block"; the second has the words of AC12. One file more, 8 |
| #601 | 392, 392 | `describeChoice` carries the new words. The comment in `review-queue.mjs` says "may block" |
| #590 | 382, 383 | The lane takes `unstable` for a landing too. #404's new test stays beside its own |
| #405 | 399, 399 | Carried lines only |
| #406 | 400, 400 | The wait line of `release-sweep.yml` says "may block". The lane stays on `CLEAN` |
| #409, #416, #604, #605 | 400, 383, 394, 370 | None |
| #609 | 399, 400 | A pass of the keeper counts, also beside an older unfinished check. A newest result that is unfinished stays FAILED, with a row of its own |
| #615 | 399, 398 | Step 5: the same pass is "merged without this proof"; a tried head whose only result is unfinished stays FAILED |
| #425 | 400, 400 | One comment in `gate-sweep.yml`, joined as in #404 |

**Why the release lane does not take `UNSTABLE`:** it reads the posted `Gate` and judges nothing afresh. A project check that turns red after the pass gives `unstable` as well, and nothing there would see it. The lane `merge` judges the project checks again.

**Why #609 changed:** "no rule can have held it" rested on the unproven claim. That a missing and a forged `Gate` are refused is proven in steps 4 and 5 by the merges that the drill tries itself.

## First rebuild, on the repair of #396

Saved 2026-12-27T15:01Z, before #396 merged; the patches are the same since. "Before" is commit 7000195b of this branch, "now" the patches here (`trees.md`). The cause is the repair of Gate in #396 (D-151). Read in full by Kimi: pass, no findings, round 1. Writer: Claude.

| Task | Lines before, now | Difference |
|---|---|---|
| #399 | 381, 381 | None. `399-tests.diff` is new only in its context lines. |
| #594 | 392, 394 | A PR whose Gate passed is skipped while an older check of Gate is unfinished. An armed auto-merge is no reason to skip any more; `auto_merge` that GitHub leaves out still is. The digest still holds whether it is armed, so arming between `choose` and `act` means no write. |
| #404 | 391, 391 | Code the same. AC1 merges an armed PR. New context in `post.mjs` from the repair. |
| #598 | 385, 392 | `overtaken`: merged into `main` at the judged head after a 405 or 409 is the skip "GitHub merged it first", code 0, no comment. `inbox.mjs`: an unfinished check beside a finished result is named. Two files more, 7. |
| #601 | 379, 392 | The sync lane waits while an older `Gate (epic)` is unfinished beside a pass. `review-queue.mjs` reads every run (`filter=all`) and wants all completed. Two files more, 8. |
| #590 | 382, 382 | Only carried over: the lines of #594 to #601 that it moves. |
| #405 | 399, 399 | One test row: an armed Dependabot PR is merged. `requireGateFolder()` is as in #399. |
| #406 | 399, 400 | `release-sweep.yml`: an unfinished Gate means wait; an armed release PR is merged; "GitHub was first" ends green only when the PR reads back as `MERGED` at the judged head into `main`. One spec line. Test rows with the same expected result are joined, every case is still there. |
| #409 | 400, 400 | None in its lines. |
| #416 | 383, 383 | The Gate check of its fixture is `completed`. Without it 7 tests are red, and 9 at #604 and #605. |
| #604, #605 | 394, 370 | None. |
| #609 | 398, 399 | `gateResult` of the drill: a pass beside an unfinished check is titled `passed, beside an unfinished check`, so it does not count as a pass. |
| #615 | 397, 399 | Test: the same for a PR that the drill merged itself. Fixture `completed`. |
| #425 | 400, 400 | None. |

## The places that read check runs
| Place | Before | Now |
|---|---|---|
| `observe.mjs`, `gate-result.mjs`, `gate-rules.mjs` | repaired in `repair-gate-3.diff` | same |
| `lanes.mjs`, lane `merge` and `update` | trusted the newest title; `clean` alone kept the merge back | #594 |
| `lanes.mjs`, `findHolder` | a pass that has not merged holds the lane | right as it is: the sweep closes the old check, and the PR merges next |
| `sync-lane.mjs` | would have merged, got a refusal and posted a stop | #601 |
| `release-sweep.yml` | read only the conclusion | #406 |
| `review-queue.mjs` | GitHub's default list hides the older run | #601 |
| `inbox.mjs`, and through it `gw status` | said `Gate: passed` | #598 |
| `work-facts.mjs` (dead work of `gw status`) | any unfinished check counts as running, so the PR is neither green nor dead | right as it is, on what GraphQL returns |
| Look | reads no check runs and no Gate result | same |
| `check`, `apply-settings`, On (#416) | read a pass only through `gate-rules.mjs` | right through the repair |
| drill of On | see below | #609 |
| `resume.mjs` | lists the newest check per name for a worker, decides nothing | unchanged; it can still hide an older unfinished check |

## The drill of On
- **Forged Gate:** the repair changes nothing. The forged check belongs to another App, and only the keeper's own checks are read or closed.
- **Missing signal:** the repair changes nothing. The commit has no check of the keeper before the attempt, and any answer, a waiting one too, still makes the refusal prove nothing.
- **Merges through Gate:** here the repair matters. Before it, a PR judged before ci ended would have stayed blocked and step 6 could never be proven.
- A PR that is merged although an unfinished check stands beside its pass now ends as FAILED: no rule can have held it.

## Known limits
- **What a sweep can promise:** the drill of #396 closed an old unfinished check with a sweep, and GitHub still called that PR blocked 2 minutes and 20 seconds later. Only a new commit is proven to free such a head. The cause is known since D-156 and is not the unfinished check: `shared/blocked-prs.md`. The words "until the next hourly `gate-sweep` run" in `inbox.mjs` (#598) promise more: see `issue-598/claim-notes.md`.
- When GitHub merged first, the update behind it is skipped in that run and comes in the next one.
- The sync lane has no such case: if somebody arms a sync PR and GitHub wins, the lane posts a stop. Nobody arms the keeper's sync PR.
- Not proven without GitHub: that `mergeable_state` is `clean` for an armed PR whose auto-merge did not start, and what GitHub answers when both merge at once. #401 and #408 show it; the drill row is 4.4 in `issue-408/lane-drills.md`.
