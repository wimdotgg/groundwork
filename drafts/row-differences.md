# What differs from the reviewed drafts, per changed task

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
- Not proven without GitHub: that `mergeable_state` is `clean` for an armed PR whose auto-merge did not start, and what GitHub answers when both merge at once. #401 and #408 show it; the drill row is 5.6 in `issue-408/lane-drills.md`.
