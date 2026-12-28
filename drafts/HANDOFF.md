# Handoff of epic #334, 2026-12-28

For the next coordinating session, on this computer or another. It replaces nothing on GitHub: live GitHub and the code win, then #334, then this file, then `RESUME.md`, then handovers and READMEs. Times are UTC. State read at 2026-12-28T12:01Z.

## 1. In one minute

- groundwork is rebuilt on the branch `epic/334` (`bb712135`). `main` (`ea455381`, `v0.11.1`) is unchanged until the landing #426. 115 of 144 planned tasks are done; stages 0 to 4B are closed.
- **The owner stopped new work on 2026-12-27 at about 20:52Z and resumed it on 2026-12-28 at about 08:57Z (D-162).** Their login needs a new yes each time; none is open.
- One task is claimed: #401, PR #616, session `p401-1`. All three visits of the owner are done; it goes on alone to its merge.
- 14 code drafts are written, reviewed and fit on each other: #404 to #615 with #620, and #425. All were rebuilt on 2026-12-28; the full suite passed at the end of the row, 3,395 of 3,395. The drafts of #408 and #419 are rebuilt and reviewed too, with three and two visits of the owner. After #401 the work is claims one after another, and sittings of the owner.

## 2. How to resume

**Work has been resumed.** The coordinating session is the same as before; its thread watches the others every 30 minutes. This section is for the case that it is lost.

**On this computer.** Open a session in the main checkout and send `/overseer --resume epic-334`. The new session reads "Where things stand" in #334, this file, and the section "Resume point" in `.artifacts/epic-334/overseer/decisions.md` of the main checkout. That file is not on GitHub; it holds the thread ids, the recipe for restarting a thread and every decision of the board (ADR-75 to ADR-146). It rebinds the board to itself (`board.mjs rebind`), tells the old coordinating thread that it has the role, and switches on a watch of its own every 30 minutes.

**The owner's standing words for the way of working** (they hold until the epic closes): fast mode for `overseer` and `orchestrate`; every message that starts a session begins with `$orchestrate default fast`, with `$loop delivery` per task; at most 4 claimed tasks, one that only waits for the owner does not count; the coordinating session grants, the sessions claim; a start message is the order, without ACK and GO (D-139); a task that only waits for the owner is never cancelled (D-140); tests, reviews and checks are never skipped, and a reviewer is from another vendor than the writer; all decisions within the epic's limits are the coordinating session's, each recorded (entry of 2026-12-25 in Decisions); plain words to the owner, what they have to do first.

**The owner's login (D-155):** ask before every use, for exactly named steps, with the choices "an agent does it in your signed-in browser" or "I walk you through it". No yes is open. Only the coordinating session asks.

**On another computer:** #334, this file, `shared/how-to-work.md`, then one handover per line of work. Start new sessions; the T3 threads do not exist there. #401 can be taken over when its lease has ended (4 hours after the last comment of the agent account on PR #616).

## 3. First steps after "resume", in this order

Every decision up to D-170 stands in #334 and in `shared/decisions-for-the-owner-2.md`. The next free number is D-171.

Done since the owner resumed: the answer on the late sweep (a finished run of Gate starts it, D-167); the place and the issue of the task on `claim` (#620, D-163, with #437 moved into #436); the drafts of `s5-3`, `p405-1`, `p406-1`, `p409-1`, `p416-1` and `p425-1` rebuilt as one row, with their issue texts on GitHub; the papers of `p408-1` and `p419-1`, with theirs; the answer of `p416-1` on #615 (D-170), in the drafts of #609 and #615; visit 3 of #401.

1. **#401 goes on alone.** Visit 3 was done on 2026-12-28 by an agent in the owner's signed-in browser, on the owner's yes ("A"): the variable `GROUNDWORK_READY` = `true` in `groundwork-drill`, and the approval of drill PR 146 at 9cc7d78a at 11:39Z. That yes has ended. The release App merged 146 at 11:41Z, and `v0.12.0` is out in the drill. Left for `p401-1`: 10.8, clean-up, last reading, suite, merge of #616. Nothing for the owner.
2. **Take in the papers of `p426-1` and `p434-1`** when they are done; they are the fifth batch for `rec-1`. `p426-1`: the papers of #426, #389 and #427. `p434-1`: which part of stage 6D can go before stage 6C, and its missing texts.
3. **After the merge of #401:** CLAIM 404, `s5-3` restarted clean (it asked for that). #404 waits for nothing else. Then the order in #334.
4. **Do not ask the owner about `winzelle-projects`** (Open question 5 in #334) before stage 6C is next and nothing else is left (D-164). Which tasks of stage 6D really need stage 6C first (#397 waits for #431 today) is what `p434-1` works out now; what does not need it goes before.

## 4. What was done, 2026-12-26 to 2026-12-28

23 tasks merged into `epic/334`: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, and since the evening of 2026-12-26 #396 (PR 611), #399 (617), #594 (618) and #400 (619).

What came out of it:
- **Rehearsal of the switch (#396).** Gate alone decided merges in the drill, refused what it should, and the way back was walked once. A ruleset cannot be imported over a live name: rename, import, read back, delete (D-153).
- **Fault 1, repaired in #396:** Gate left its "waiting" check unfinished beside its verdict.
- **Fault 2, cause found and shown on purpose (D-156):** a check made with the workflow token sits in the run of another workflow and stops counting when that workflow runs again on the commit. The release App has one place per head, and its result keeps counting: 5 of 5 on an Epic branch, 1 of 1 on `main`. `shared/blocked-prs.md`.
- **#401 with the release App as keeper:** it updates and merges approved PRs with the old approval and review, publishes a release after the owner's approval, and tags cannot be moved or forged. An approved release PR that is behind reads `BEHIND`. The updates of a PR that changes a workflow need no extra permission.
- **The sweep:** a scheduled run does happen, but only 2 in the first 14 planned hours (D-161). A PR beside a red check that does not decide reads `unstable`; #404 merges it (D-157).
- **Papers:** the landing, the switch and the release (`issue-426/`), stage 6D rehearsed (`stage-6d/`), stage 6C tried against the public project (`stage-6c/`), and the drafts of #408 and #419, rebuilt on 2026-12-28.
- **The owner's login** was used by agents five times, each on the owner's order and each ended: visit 3 of #396 with one approval more, and of #401 visit 1, one approval more, visit 2 and visit 3 (D-152, D-154, the lines below D-155). The records say so.

## 5. Sessions

T3 threads are titled `overseer:epic-334:<name>`; their ids stand in the local board. At 2026-12-28T12:01Z `p401-1` finishes #401, `p426-1` and `p434-1` are at work without a claim, and `rec-1` writes this batch; the others are idle. A settled thread wakes when it gets a message. **Delete no thread and no worktree.** Restart a session clean before each new task, never while it holds a claim.

| Name | Line | State | Its next task |
|---|---|---|---|
| `p401-1` | #401 | holds the claim, all visits done, goes on alone | the merge of #616 |
| `s5-3` | #404, #598, #601, #590 | finished, drafts rebuilt and reviewed | CLAIM 404 after #401 |
| `p405-1` | #405, #613 | finished; built the whole row again | CLAIM 405 after #590 |
| `p406-1` | #406 | finished, draft ready with the start by a finished run | CLAIM 406 after #405 |
| `p408-1` | #408 | finished; draft and papers rebuilt for three visits (D-168), reviewed | CLAIM 408 after #406 |
| `p409-1` | #409, #620 | finished, drafts ready | CLAIM 409 after #408, then #620 |
| `p416-1` | #416, #604, #605, #609, #615 | finished; D-160, D-165 and D-170 are in the drafts, reviewed | CLAIM 416 after #598 |
| `p419-1` | #419 | finished; papers rebuilt for two visits, rehearsed without GitHub, reviewed | CLAIM 419 after #408, #409, #620, #416, #615 |
| `p425-1` | #425 | finished, draft ready | CLAIM 425 after #405 |
| `p426-1` | #426, #389, #427 | at work on their papers, without a claim | CLAIM 426 after #419 and #425 |
| `p428-1` | stage 6C | papers ready | #428 |
| `p434-1` | stage 6D | at work, without a claim: what can go before stage 6C, and the missing texts | #397 |
| `rec-1` | writes #334, issue notes and this branch | wrote the fourth batch: #615, D-170, visit 3 | the fifth batch (section 3, step 2) |
| `p396-1`, `s4b-11`, `p400-1`, `p-blocked` | #396, #399, #400, the blocked PRs | finished, nothing left | none |

If the thread of `p401-1` dies: its lease ends 4 hours after the last comment of the agent account on PR #616. A new session, named by the coordinating session, then takes #401 over with its own id (`claim 401`, then `resume 401`). It reads the `## State` of PR #616, `issue-401/handover.md`, the runbook `docs/overhaul/probes/stage-5.md` on the branch `issue/401` (10.7, 10.8, Cleanup) and the raw results in `issue-401/evidence/`. All three visits are done: never repeat them. It goes on at 10.8, or where the PR says.

## 6. The drill repository

`wimdotgg/groundwork-drill` stands in a safe state. Its `main` is `45e3c10e`, the merge of PR 146. Rulesets: `main` 30653299 and `epic-branches` 30653362 ask only for Gate from the release App (App 5796650); `release-tag-creation` 30653390 and `release-tag-immutability` 30653400. No merge queue. Environments `main` and `release`. The sweep runs on a schedule, judges, and merges nothing. Test releases `v0.11.2` and `v0.12.0` are out. `GROUNDWORK_READY` is set since visit 3, so every merge into its `main` starts `release-please`.

PR 146 is merged, and PRs 136, 140 and 142, built to be refused, are closed. PR 1 (Dependabot) stays open. The rest of the clean-up is part of #401. Epics 109 and 110 stay open for #408.

## 7. Not proven yet

- The key of the release App in `groundwork` itself: the first shadow sweep of #389 shows it. In the drill it works.
- That a scheduled run posts with that key: the scheduled runs so far had nothing to post.
- A merge queue with results of the release App (#389).
- That the admin App's token can read what the `check` run before the switch needs; it can only work in public repositories, and a refusal stops the switch before anything changes (#389).
- 10.5 of #401: a tag forged through GitHub Actions is refused, but GitHub names no rule.
- A10 to its end: 10.8 and its record, in the last part of #401.
- The way back of #389 through `apply-settings` with the old checks: tested in code, never run live. The drill walked it by import.
- CodeQL on the whole difference: the landing PR #426 is the first full look.
- Stage 6C: only Look ran live. Install, On and pick-up ran on recorded answers and a stand-in; both Apps on a personal account, the import, live Gate, the drill and a release were not tried.
- That the issue of the drift report (#425) is written by the workflow's own account: not seen live.
- All click counts of pages not walked yet are read, not clicked.
- Of the drafts: the tests of the other merge orders and of the fallback when A10 fails. The live start of both sweeps by a finished run, two sweeps at once, and a real Dependabot PR with workflow files: #408 shows them. GitHub's words for a forged Gate beside a missing check, and that a workflow `on: create` starts there (D-170): #419 shows both. "N of N required status checks" against live GitHub with checks of a project's own: #428, and #419 with its extra ruleset.
- No second vendor has read the results of phase 2, the last repairs in the papers of stage 6C (named in `stage-6c/README.md`), the last repair in the papers of #419 (named in `issue-419/claim-notes.md`, "Review"), the last changes in `stage-6d/tools/440-tests.mjs`, the change of `stage-6c/tools/project-commit.mjs` for D-166, which has not run either, and changed numbers in the papers of stage 6D. The claims read them, and the owner pages of #426, #389 and #427 once more before the owner gets one.

## 8. Where everything is

On `drafts/334`: this file; `RESUME.md` (every draft, its files and what its claim needs); `trees.md` and `order.txt` (the row); `row-differences.md`; `shared/how-to-work.md` (rules for every session); `shared/decisions-for-the-owner.md` and `-2.md` (every decision in plain words, for the summary at the end); `shared/blocked-prs.md` with both halves of the experiment; `shared/open-points.md` (small gaps without a task); `shared/owner-steps/`; `handover/`; `issue-<n>/`; `stage-6c/`; `stage-6d/`.

Only on the owner's computer, in `.artifacts/epic-334/overseer/` of the main checkout: `board.json` and `board.md` (every row with its reports in `tasks/`), `decisions.md` (Resume point and ADRs), `resume/` (texts of visits, old batches; nothing in them is still owed). In the worktrees under `.t3/worktrees/groundwork/`: the full raw evidence of #401 (`p401-1`) and of the experiment (`p-blocked`), and the working copies of the drafts. The worktree of `p406-1` holds old patches with the owner's private mail address, and `p428-1` holds copies of issue texts of the project beside its papers: never save those.

## 9. Rules that cost time when forgotten

- Every GitHub command in full: `node scripts/agent/token.mjs exec -- gh ...`. A refusal of the full form is a refusal of the action. A push stands alone on its line, without a word that begins with `+` or `-f`.
- Saved patches with `git apply --index`, never `git am`. Author and committer checked before each push.
- One Evidence row per criterion; body complete before ready; list the open PRs into `epic/334` before ready and before the merge.
- At most 2 test groups per session; `steps.test.mjs` takes 7 to 8 minutes; the edit-guard timing tests fail under load (#599), run that file alone.
- Kimi has 4 places, shared with other projects of the owner. Gemini may review too.
- `gh pr merge` in a repository with a merge queue arms a PR instead of refusing.
- Before #389 and in tests with the stand-in: no label, title edit or reopening on a PR that Gate has passed.
