# Handoff of epic #334, 2026-12-28

For the next coordinating session, on this computer or another. It replaces nothing on GitHub: live GitHub and the code win, then #334, then this file, then `RESUME.md`, then handovers and READMEs. Times are UTC. State read at 2026-12-28T14:51Z.

## 1. In one minute

- groundwork is rebuilt on the branch `epic/334` (`0abd0f29`). `main` (`ea455381`, `v0.11.1`) is unchanged until the landing #426. 123 of 144 planned tasks are done; stages 0 to 4B are closed.
- **The owner stopped new work on 2026-12-27 at about 20:52Z and resumed it on 2026-12-28 at about 08:57Z (D-162).** Their login needs a new yes each time; none is open.
- Claimed: #605, draft PR #628, session `p416-1`, #406, draft PR #629, session `p406-1`, and #425, draft PR #630, session `p425-1`. On 2026-12-28 #401 merged at 12:08Z, all its probes passed; #404 at 12:28Z, #598 at 13:01Z, #601 at 13:28Z, #416 at 13:36Z, #590 at 14:02Z, #604 at 14:29Z and #405 at 14:40Z.
- 7 code drafts wait for their claim or are in it: #605, #406, #425, #409, #620, #609 and #615. They were tried on each other on `0abd0f29`: all apply except those of #609 and #615, which need small repairs (`trees.md`). The full suite passed at the end of the row before the last merges, 3,395 of 3,395; on the new trees it has not run. The drafts of #408 and #419 are rebuilt and reviewed too, with three and two visits of the owner, and so are the papers from the landing to the release (four visits, D-172), those of stage 6D (D-171) and the draft of #599 (D-173). From here the work is claims one after another, and sittings of the owner.

## 2. How to resume

**Work has been resumed.** The coordinating session is the same as before; its thread watches the others every 30 minutes. This section is for the case that it is lost.

**On this computer.** Open a session in the main checkout and send `/overseer --resume epic-334`. The new session reads "Where things stand" in #334, this file, and the section "Resume point" in `.artifacts/epic-334/overseer/decisions.md` of the main checkout. That file is not on GitHub; it holds the thread ids, the recipe for restarting a thread and every decision of the board (ADR-75 to ADR-151). It rebinds the board to itself (`board.mjs rebind`), tells the old coordinating thread that it has the role, and switches on a watch of its own every 30 minutes.

**The owner's standing words for the way of working** (they hold until the epic closes): fast mode for `overseer` and `orchestrate`; every message that starts a session begins with `$orchestrate default fast`, with `$loop delivery` per task; at most 4 claimed tasks, one that only waits for the owner does not count; the coordinating session grants, the sessions claim; a start message is the order, without ACK and GO (D-139); a task that only waits for the owner is never cancelled (D-140); tests, reviews and checks are never skipped, and a reviewer is from another vendor than the writer; all decisions within the epic's limits are the coordinating session's, each recorded (entry of 2026-12-25 in Decisions); plain words to the owner, what they have to do first.

**The owner's login (D-155):** ask before every use, for exactly named steps, with the choices "an agent does it in your signed-in browser" or "I walk you through it". No yes is open. Only the coordinating session asks.

**On another computer:** #334, this file, `shared/how-to-work.md`, then one handover per line of work. Start new sessions; the T3 threads do not exist there. #605, #406 and #425 can be taken over when their leases have ended (4 hours after the last comment of the agent account on PR #628, #629 and #630).

## 3. First steps after "resume", in this order

Every decision up to D-174 stands in #334 and in `shared/decisions-for-the-owner-2.md`. The next free number is D-175.

Done since the owner resumed: the answer on the late sweep (a finished run of Gate starts it, D-167); the place and the issue of the task on `claim` (#620, D-163, with #437 moved into #436); the drafts of `s5-3`, `p405-1`, `p406-1`, `p409-1`, `p416-1` and `p425-1` rebuilt as one row, with their issue texts on GitHub; the papers of `p408-1` and `p419-1`, with theirs; the answer of `p416-1` on #615 (D-170), in the drafts of #609 and #615; visit 3 and the merge of #401; the merges of #404, #598, #601, #416, #590, #604 and #405; the draft of #599 (D-173); the papers of `p426-1` (landing to release, D-172) and `p434-1` (stage 6D, D-171), with their issue texts and links.

1. **#605 (`p416-1`), #406 (`p406-1`) and #425 (`p425-1`) are claimed** and wait for nothing: suite, review of what changed, merge.
2. **After the merge of #406:** CLAIM 409 for `p409-1` (D-174), but only when the links of #408, #409 and #419 on GitHub are changed; `p409-1` is still trying to refute that order and delivers the texts. Then CLAIM 408 for `p408-1` and CLAIM 620 for `p409-1`. Restart each clean before its claim. #605 goes before #409. Then the order in #334.
3. **#599** has its draft in `issue-599/`. Its claim is right after the landing; GitHub blocks it by #426 until then.
4. **Do not ask the owner about `winzelle-projects`** (Open question 5 in #334) before stage 6C is next and nothing else is left (D-164). Of stage 6D only #397 can go before it, and does (D-171, `order-6d/answer.md`).

## 4. What was done, 2026-12-26 to 2026-12-28

31 tasks merged into `epic/334`: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, and since the evening of 2026-12-26 #396 (PR 611), #399 (617), #594 (618) and #400 (619), and on 2026-12-28 #401 (616), #404 (621), #598 (622), #601 (623), #416 (624), #590 (625), #604 (626) and #405 (627).

What came out of it:
- **Rehearsal of the switch (#396).** Gate alone decided merges in the drill, refused what it should, and the way back was walked once. A ruleset cannot be imported over a live name: rename, import, read back, delete (D-153).
- **Fault 1, repaired in #396:** Gate left its "waiting" check unfinished beside its verdict.
- **Fault 2, cause found and shown on purpose (D-156):** a check made with the workflow token sits in the run of another workflow and stops counting when that workflow runs again on the commit. The release App has one place per head, and its result keeps counting: 5 of 5 on an Epic branch, 1 of 1 on `main`. `shared/blocked-prs.md`.
- **#401 with the release App as keeper:** it updates and merges approved PRs with the old approval and review, also when they change a workflow, and needs no Workflows permission. It cannot update a landing directly; after a clean `sync/E` it merges one the same way. An approved release PR that is behind reads `BEHIND`; the App updates and merges it, and the real `release-please.yml` published and tagged `v0.12.0`. Tags cannot be moved or forged. A reusable workflow pinned by SHA runs on three systems. A token that only reads cannot see 33 settings fields.
- **The sweep:** a scheduled run does happen, but only 3 in 17 planned hours (D-161). A PR beside a red check that does not decide reads `unstable`; #404 merges it (D-157). All five parts for PRs, landings and dependency updates (#404, #598, #601, #590, #405) are merged and switched off.
- **Papers:** the landing, the switch and the release (`issue-426/`, rebuilt on 2026-12-28 with a trial landing of all drafts and patches for #389, #427 and #613), stage 6D rehearsed with its guides (`stage-6d/`, order in `order-6d/`), stage 6C tried against the public project (`stage-6c/`), and the drafts of #408 and #419, rebuilt on 2026-12-28.
- **The owner's login** was used by agents five times, each on the owner's order and each ended: visit 3 of #396 with one approval more, and of #401 visit 1, one approval more, visit 2 and visit 3 (D-152, D-154, the lines below D-155). The records say so.

## 5. Sessions

T3 threads are titled `overseer:epic-334:<name>`; their ids stand in the local board. At 2026-12-28T14:51Z `p416-1` works on #605, `p406-1` on #406 and `p425-1` on #425, `p409-1` carries #409 over and tests D-174 without a claim, and `rec-1` writes this batch; the others are idle. A settled thread wakes when it gets a message. **Delete no thread and no worktree.** Restart a session clean before each new task, never while it holds a claim.

| Name | Line | State | Its next task |
|---|---|---|---|
| `p401-1` | #401 | finished, merged | none |
| `s5-3` | #404, #598, #601, #590 | finished, all four merged | none |
| `p405-1` | #405, #613 | #405 is merged | CLAIM 613 beside #389 |
| `p406-1` | #406 | holds the claim of #406, PR #629 | the merge of #406 |
| `p408-1` | #408 | finished; draft and papers rebuilt for three visits (D-168), reviewed | CLAIM 408 after #406 and #409 (D-174) |
| `p409-1` | #409, #620 | at work without a claim: carries #409 over to 0abd0f29 and tries to refute D-174 | CLAIM 409 after #406, once the links are changed; then #620 |
| `p416-1` | #416, #604, #605, #609, #615 | #416 and #604 are merged; holds the claim of #605, PR #628 | the merge of #605; CLAIM 609 after #409 and #620 |
| `p419-1` | #419 | finished; papers rebuilt for two visits, rehearsed without GitHub, reviewed | CLAIM 419 after #408, #409, #620, #615 |
| `p425-1` | #425, #599 | holds the claim of #425, PR #630; the draft of #599 is ready | the merge of #425; CLAIM 599 right after #426 |
| `p426-1` | #426, #389, #427, the port of #613 | finished; papers rebuilt, reviewed | CLAIM 426 after #419 and #425 |
| `p428-1` | stage 6C | papers ready | #428 |
| `p434-1` | stage 6D | finished: order, scripts and texts, reviewed | CLAIM 397 after #427 |
| `rec-1` | writes #334, issue notes and this branch | wrote the seventh batch: the merges of #601, #416, #590, #604 and #405, the draft of #599, D-173 and D-174 | the texts and links of #408, #409 and #419 for D-174, when they are reviewed and ordered |
| `p396-1`, `s4b-11`, `p400-1`, `p-blocked` | #396, #399, #400, the blocked PRs | finished, nothing left | none |

If a thread with a claim dies: its lease ends 4 hours after the last comment of the agent account on its PR. A new session, named by the coordinating session, then takes the task over with its own id (`claim N`, then `resume N`). It reads the `## State` of the PR and the draft folder.

## 6. The drill repository

`wimdotgg/groundwork-drill` stands in a safe state. Its `main` is `45e3c10e`, the merge of PR 146. Rulesets: `main` 30653299 and `epic-branches` 30653362 ask only for Gate from the release App (App 5796650); `release-tag-creation` 30653390 and `release-tag-immutability` 30653400. No merge queue. Environments `main` and `release`. The sweep runs on a schedule, judges, and merges nothing. Test releases `v0.11.2` and `v0.12.0` are out. `GROUNDWORK_READY` is set since visit 3, so every merge into its `main` starts `release-please`.

PR 146 is merged, and PRs 136, 140 and 142, built to be refused, are closed. PR 1 (Dependabot) stays open. The clean-up of #401 is done. Epics 109 and 110 stay open for #408, and so do the rulesets, environments and keys. The three probe workflows leave with the refresh in #408.

## 7. Not proven yet

- The key of the release App in `groundwork` itself: the first shadow sweep of #389 shows it. In the drill it works.
- That a scheduled run posts with that key: the scheduled runs so far had nothing to post.
- That GitHub takes the merge queue out of `main` with the switch: the closing `check` of #389 shows it. A queue with results of the release App never exists here (D-172).
- The first release that the App merges in `groundwork` (#427), and the way back of `epic/*` after #397 on GitHub: tried in a scratch clone only (D-171).
- `gw drill` on a copied control repository (#438).
- That the admin App's token can read what the `check` run before the switch needs; it can only work in public repositories, and a refusal stops the switch before anything changes (#389).
- 10.5 of #401: a tag forged through GitHub Actions is refused, but GitHub names no rule.
- Dependabot itself as the author of a PR that the keeper updates and merges: #401 showed it with a PR of the same shape by the agent App; #408 drills a real one.
- The way back of #389 through `apply-settings` with the old checks: tested in code, never run live. The drill walked it by import.
- CodeQL on the whole difference: the landing PR #426 is the first full look.
- Stage 6C: only Look ran live. Install, On and pick-up ran on recorded answers and a stand-in; both Apps on a personal account, the import, live Gate, the drill and a release were not tried.
- That the issue of the drift report (#425) is written by the workflow's own account: not seen live.
- All click counts of pages not walked yet are read, not clicked.
- Of the drafts: the tests of the other merge orders. Every live run of the sweep's part for landings and the status 409 of a conflicting merge (#590), the live start of both sweeps by a finished run, two sweeps at once, and a real Dependabot PR with workflow files: #408 shows them. GitHub's words for a forged Gate beside a missing check, and that a workflow `on: create` starts there (D-170): #419 shows both. "N of N required status checks" against live GitHub with checks of a project's own: #428, and #419 with its extra ruleset.
- No second vendor has read the results of phase 2, the last repairs in the papers of stage 6C (named in `stage-6c/README.md`), the last repair in the papers of #419 (named in `issue-419/claim-notes.md`, "Review"), the last changes in `stage-6d/tools/440-tests.mjs`, the change of `stage-6c/tools/project-commit.mjs` for D-166, which has not run either, and changed numbers in the older papers of stage 6D. The claims read them. The repairs after round 3 in the guides of #438 and the conflict in `docs/adopt.md` were read by Kimi on 2026-12-28: pass, no findings.

## 8. Where everything is

On `drafts/334`: this file; `RESUME.md` (every draft, its files and what its claim needs); `trees.md` and `order.txt` (the row); `row-differences.md`; `shared/how-to-work.md` (rules for every session); `shared/decisions-for-the-owner.md` and `-2.md` (every decision in plain words, for the summary at the end); `shared/blocked-prs.md` with both halves of the experiment; `shared/open-points.md` (small gaps without a task); `shared/owner-steps/`; `handover/`; `issue-<n>/`; `stage-6c/`; `stage-6d/`; `order-6d/` (why #397 goes before stage 6C).

Only on the owner's computer, in `.artifacts/epic-334/overseer/` of the main checkout: `board.json` and `board.md` (every row with its reports in `tasks/`), `decisions.md` (Resume point and ADRs), `resume/` (texts of visits, old batches; nothing in them is still owed). In the worktrees under `.t3/worktrees/groundwork/`: the full raw evidence of #401, merged (`p401-1`) and of the experiment (`p-blocked`), and the working copies of the drafts. The worktree of `p406-1` holds old patches with the owner's private mail address, and `p428-1` holds copies of issue texts of the project beside its papers: never save those.

## 9. Rules that cost time when forgotten

- Every GitHub command in full: `node scripts/agent/token.mjs exec -- gh ...`. A refusal of the full form is a refusal of the action. A push stands alone on its line, without a word that begins with `+` or `-f`.
- Saved patches with `git apply --index`, never `git am`. Author and committer checked before each push.
- One Evidence row per criterion; body complete before ready; list the open PRs into `epic/334` before ready and before the merge.
- At most 2 test groups per session; `steps.test.mjs` takes 7 to 8 minutes; the edit-guard timing tests fail under load until #599 has merged, run that file alone.
- Kimi has 4 places, shared with other projects of the owner. Gemini may review too.
- `gh pr merge` in a repository with a merge queue arms a PR instead of refusing.
- Before #389 and in tests with the stand-in: no label, title edit or reopening on a PR that Gate has passed.
