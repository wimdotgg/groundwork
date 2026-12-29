# Handoff of epic #334, 2026-12-29

For the next coordinating session, on this computer or another. It replaces nothing on GitHub: live GitHub and the code win, then #334, then this file, then `RESUME.md`, then handovers and READMEs. Times are UTC. State read at 2026-12-29T13:56Z.

## 1. In one minute

- groundwork is rebuilt on the branch `epic/334` (`e94cba8e`). `main` (`ea455381`, `v0.11.1`) is unchanged until the landing #426. 131 of 144 planned tasks are done; stages 0 to 5 are closed.
- **The owner stopped new work on 2026-12-27 at about 20:52Z and resumed it on 2026-12-28 at about 08:57Z (D-162).** Their login needs a new yes each time; one is open, for the clean-up after the merge of #419: an agent deletes the new key of the release App and `GATE_MODE` in `gw-fresh-419`, until 2026-12-30, 18:00Z.
- Claimed: #419, draft PR #637, session `p419-1`, since 2026-12-29, 10:06Z. Visit 1 of the owner is done: both Apps are public, and installed on `gw-fresh-419` alone. Visit 2 is done too, on 2026-12-29 in two parts, 12:33Z and 12:54Z, by an agent on the owner's words, the key too, by a one-time exception of the owner for that one key. #419 has a new criterion, AC14: the drill has to accept GitHub's real answer to the forbidden tag (D-186). Steps 1 to 5 of the drill are proven live with it; step 6 failed for a fault of the drill, which AC15 repairs (D-189). The merge is expected by 20:00Z.
- #408 merged on 2026-12-29 at 10:01Z (PR #634) and closed stage 5: all five lanes are proven live in the drill repository and off again. The merges of 2026-12-28 stand in section 4.
- **All of On and its drill is merged; live it is not proven until #419.** That is the last task before the landing. After it the way to `main` is free: #426, #389 with #613, #427. The papers for these (four visits with 54 clicks: 14, 15, 17 and 8), read again on the merged #408 with the draft of #419 (D-184), those of stage 6D (D-171) and the draft of #599 (D-173) are reviewed. #636, three repairs of the inbox, is a Bug on `main` after the landing (D-180, D-183), and so is #638, the installed tests that fail in other projects (D-185, D-187). From here the work is claims one after another, and sittings of the owner.

## 2. How to resume

**Work has been resumed.** The coordinating session is the same as before; its thread watches the others every 30 minutes. This section is for the case that it is lost.

**On this computer.** Open a session in the main checkout and send `/overseer --resume epic-334`. The new session reads "Where things stand" in #334, this file, and the section "Resume point" in `.artifacts/epic-334/overseer/decisions.md` of the main checkout. That file is not on GitHub; it holds the thread ids, the recipe for restarting a thread and every decision of the board (ADR-75 to ADR-171). It rebinds the board to itself (`board.mjs rebind`), tells the old coordinating thread that it has the role, and switches on a watch of its own every 30 minutes.

**The owner's standing words for the way of working** (they hold until the epic closes): fast mode for `overseer` and `orchestrate`; every message that starts a session begins with `$orchestrate default fast`, with `$loop delivery` per task; at most 4 claimed tasks, one that only waits for the owner does not count; the coordinating session grants, the sessions claim; a start message is the order, without ACK and GO (D-139); a task that only waits for the owner is never cancelled (D-140); tests, reviews and checks are never skipped, and a reviewer is from another vendor than the writer; all decisions within the epic's limits are the coordinating session's, each recorded (entry of 2026-12-25 in Decisions); plain words to the owner, what they have to do first.

**The owner's login (D-155):** ask before every use, for exactly named steps, with the choices "an agent does it in your signed-in browser" or "I walk you through it". One yes is open, for the clean-up after the merge of #419 (section 1). Only the coordinating session asks.

**On another computer:** #334, this file, `shared/how-to-work.md`, then one handover per line of work. Start new sessions; the T3 threads do not exist there. #419 can be taken over when its lease has ended (4 hours after the last comment of the agent account on PR #637).

## 3. First steps after "resume", in this order

Every decision up to D-189 stands in #334 and in `shared/decisions-for-the-owner-2.md`; the next free number is D-190.

Done since the owner resumed: the answer on the late sweep (a finished run of Gate starts it, D-167); the place and the issue of the task on `claim` (#620, D-163, with #437 moved into #436); the drafts of `s5-3`, `p405-1`, `p406-1`, `p409-1`, `p416-1` and `p425-1` rebuilt as one row, with their issue texts on GitHub; the papers of `p408-1` and `p419-1`, with theirs; the answer of `p416-1` on #615 (D-170), in the drafts of #609 and #615; visit 3 and the merge of #401; the merges of #404, #598, #601, #416, #590, #604, #405, #406, #605, #425, #409, #620, #609, #615 and #408; the draft of #599 (D-173); the new place of #409 before #408, with links and texts (D-174); the papers of `p426-1` (landing to release, D-172) and `p434-1` (stage 6D, D-171), with their issue texts and links.

1. **#419 (`p419-1`) is claimed.** It holds AC11 (D-176), AC12 (D-177) and AC13 (D-181); AC14 (D-186) is new. AC14 is built: 399 lines in 20 files at 83096ab4, so no file and only one line is free. The full suite passed with AC14, 3,409 of 3,409, and Kimi had no finding in its code. Both visits are done. Steps 1 to 5 of the drill are proven live. AC15 (D-189) is built too: the drill accepts the `Co-authored-by` lines that GitHub adds to a squash. Left: step 6 of the drill, the full suite, the other gaps, the review of the last head, the merge. The sitting runs on the head of `issue/419`, because `epic/334` gets AC11, AC14 and AC15 only with its merge. **After the merge, not before, `p419-1` deletes the new key of the release App, never the two older ones, and `GATE_MODE` in `gw-fresh-419`;** the yes ends on 2026-12-30, 18:00Z.
2. **After #419, next for the owner is the landing.** CLAIM 426 for `p426-1`, then the order in #334. When #419 has merged, `p426-1` counts the landing again (37,282 lines with #419 at 18ea9662) and rebuilds `427.patch`, whose log entry no longer applies, and a practice PR with the final tree goes through CodeQL before the owner is asked. The look at four settings of `groundwork` itself (D-183) is step 2 of the owner's page; no agent can read them.
3. **#599** has its draft in `issue-599/`. Its claim is right after the landing; GitHub blocks it by #426 until then. **#613** (`issue-426/613/`): before the owner is asked, another vendor reviews the live PR and reads its closing step whole. #636 (`issue-636/`) comes later: after the switch in #389 and after #613, which blocks it, and before #427 (`issue-426/order.md`). **#638** (`issue-638/`) is blocked by #599 and #613: `p409-1` builds it on #599 and has it reviewed before visit 2 of #389, claims it when #599 has merged there, and the owner approves it in step 2.6. A second Bug (D-188), without an issue yet, comes before #428.
4. **Do not ask the owner about `winzelle-projects`** (Open question 5 in #334) before stage 6C is next and nothing else is left (D-164). Of stage 6D only #397 can go before it, and does (D-171, `order-6d/answer.md`).

## 4. What was done, 2026-12-26 to 2026-12-29

39 tasks merged into `epic/334`: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, and since the evening of 2026-12-26 #396 (PR 611), #399 (617), #594 (618) and #400 (619), and on 2026-12-28 #401 (616), #404 (621), #598 (622), #601 (623), #416 (624), #590 (625), #604 (626), #405 (627), #406 (629), #605 (628), #425 (630), #409 (631), #620 (632), #609 (633) and #615 (635), and on 2026-12-29 #408 (634).

What came out of it:
- **Rehearsal of the switch (#396).** Gate alone decided merges in the drill, refused what it should, and the way back was walked once. A ruleset cannot be imported over a live name: rename, import, read back, delete (D-153).
- **Fault 1, repaired in #396:** Gate left its "waiting" check unfinished beside its verdict.
- **Fault 2, cause found and shown on purpose (D-156):** a check made with the workflow token sits in the run of another workflow and stops counting when that workflow runs again on the commit. The release App has one place per head, and its result keeps counting: 5 of 5 on an Epic branch, 1 of 1 on `main`. `shared/blocked-prs.md`.
- **#401 with the release App as keeper:** it updates and merges approved PRs with the old approval and review, also when they change a workflow, and needs no Workflows permission. It cannot update a landing directly; after a clean `sync/E` it merges one the same way. An approved release PR that is behind reads `BEHIND`; the App updates and merges it, and the real `release-please.yml` published and tagged `v0.12.0`. Tags cannot be moved or forged. A reusable workflow pinned by SHA runs on three systems. A token that only reads cannot see 33 settings fields.
- **The sweep:** a scheduled run does happen, but only 3 in 17 planned hours (D-161). A PR beside a red check that does not decide reads `unstable`; #404 merges it (D-157). All five parts for PRs, landings and dependency updates (#404, #598, #601, #590, #405) are merged and switched off, and so is the lane for releases (#406).
- **Papers:** the landing, the switch and the release (`issue-426/`, read again on 2026-12-29 with a new trial landing, and patches for #389, #427 and #613), stage 6D rehearsed with its guides (`stage-6d/`, order in `order-6d/`), stage 6C tried against the public project (`stage-6c/`), and the drafts of #408 and #419, rebuilt on 2026-12-28, #419 once more on the merged On.
- **Live in the drill repository on 2026-12-28 and 2026-12-29 (#408):** all five lanes, started by events: `merge` and `update` for standalone PRs, `sync` with a landing, `dependency` up to a major update in a workflow file, `release` with `v0.12.1` and `v0.13.0`. The owner decided that stage 6A may close although the clicks do not fall (D-182). On 2026-12-28 the release App updated the approved release PR 173, the approval still counted, merged it, and published `v0.12.1` at 17:48Z. A full sweep refused three PRs, each for its own reason, and wrote the issue "Settings drift" (179). CodeQL read the refresh PR 177, 107 files: one alert, in a test, repaired in #408 (D-177).
- **The lane `sync`, live there by events only:** the App opened PR 189 from `sync/110` at 21:51Z on 2026-12-28 and merged it at 21:55Z; the landing kept the owner's approval and its review. On 2026-12-29 a conflict made it stop with one comment on the landing and no PR, as planned. A sync that changed no file (PR 192) was refused by Gate and closed; #419 lets such a PR pass (D-181).
- **`gw status` read a passed Gate as failed** for a check of a private App, because GraphQL does not name that App; repaired in #408 (D-179).
- **The owner's login** was used by agents for visit 3 of #396 with one approval more, for the three visits of #401 with one approval more, for the three visits of #408 and for visit 1 of #419, each on the owner's order and each ended (D-152, D-154, the lines below D-155). The records say so.

## 5. Sessions

T3 threads are titled `overseer:epic-334:<name>`; their ids stand in the local board. At 2026-12-29T13:56Z `p419-1` works on #419, `p409-1` drafts a second Bug (D-188) without a claim, and `rec-1` writes this batch; the others are idle. A settled thread wakes when it gets a message. **Delete no thread and no worktree.** Restart a session clean before each new task, never while it holds a claim.

| Name | Line | State | Its next task |
|---|---|---|---|
| `p401-1` | #401 | finished, merged | none |
| `s5-3` | #404, #598, #601, #590 | finished, all four merged | none |
| `p405-1` | #405, #613 | #405 is merged; the port of #613 is ready, its last repair unread | CLAIM 613 beside #389 |
| `p406-1` | #406 | finished, merged | none |
| `p408-1` | #408 | finished, merged | none |
| `p409-1` | #409, #620, #638 | both merged; the draft of the Bug #638 is ready (D-185, D-187); drafts a second one (D-188) | CLAIM 638 when #599 has merged, before #427 |
| `p416-1` | #416, #604, #605, #609, #615 | finished, all five merged; its handover is `issue-609/after-merge.md` | none |
| `p419-1` | #419 | holds the claim, PR #637; both visits are done, steps 1 to 5 of the drill are proven | step 6 with AC15, the suite, the other gaps, the review of the last head, the merge, then the clean-up; never restart it clean while it holds the claim |
| `p425-1` | #425, #599 | #425 is merged; the draft of #599 is ready | CLAIM 599 right after #426 |
| `p426-1` | #426, #389, #427 | papers read again on 2026-12-29, reviewed (D-184) | CLAIM 426 after #419 |
| `p428-1` | stage 6C | papers ready | #428 |
| `p434-1` | stage 6D | finished: order, scripts and texts, reviewed | CLAIM 397 after #427 |
| `rec-1` | writes #334, issue notes and this branch | wrote six batches on 2026-12-29, the last with #638, D-185 and D-187 to D-189 | when an order comes |
| `p396-1`, `s4b-11`, `p400-1`, `p-blocked` | #396, #399, #400, the blocked PRs | finished, nothing left | none |

If a thread with a claim dies: its lease ends 4 hours after the last comment of the agent account on its PR. A new session, named by the coordinating session, then takes the task over with its own id (`claim N`, then `resume N`). It reads the `## State` of the PR and the draft folder.

## 6. The drill repository

`wimdotgg/groundwork-drill` stands in a safe state, with every lane off since 2026-12-29: `GATE_SWEEP_LANES` is deleted. Rulesets: `main` 30653299 and `epic-branches` 30653362 ask only for Gate from the release App (App 5796650); `release-tag-creation` 30653390, `release-tag-immutability` 30653400 and, since 2026-12-29, `issue-branches` 30772134. No merge queue. Environments `main` and `release`. `GATE_MODE` is `active`. The newest test release is `v0.13.0`. `GROUNDWORK_READY` is set, so every merge into its `main` starts `release-please`. Four settings that differed from the files are set right since that day: Dependabot alerts, security updates, push protection, and no approvals by Actions. `GATE_MODE`, `GROUNDWORK_READY` and the keys stay until #389.

No PR is open. Open issues: Epics 2, 35, 109 and 110; 147, which the owner has answered; 179 "Settings drift", whose rows are all decided and which the owner may close. An open group PR of Dependabot hides major updates of actions.

`wianvdm/gw-fresh-419` is the small project of #419: public, a small project with the install of groundwork merged since 2026-12-29 (its PR 8), the environment `main`, its own ruleset `project-main`, and both Apps installed. The five rulesets of groundwork are active since that day; steps 1 to 5 of the drill are proven there. Its branch `epic/15` is left over and goes with the repository. After the merge of #419 its key and `GATE_MODE` go, so until #434 sets both again Gate posts nothing there; #434 needs a new key (`stage-6d/README.md`). Nobody but `p419-1` touches it.

## 7. Not proven yet

- The key of the release App in `groundwork` itself: the first shadow sweep of #389 shows it. In the drill it works.
- That a scheduled run posts with that key: the scheduled runs so far had nothing to post.
- That GitHub takes the merge queue out of `main` with the switch: the closing `check` of #389 shows it. A queue with results of the release App never exists here (D-172).
- The time of the guard of #638 on Linux: its job stops after 10 minutes, and on Windows it took 147 to 396 seconds. Its first run shows it.
- The first release that the App merges in `groundwork` (#427), and the way back of `epic/*` after #397 on GitHub: tried in a scratch clone only (D-171).
- `gw drill` on a copied control repository (#438).
- That the admin App's token can read what the `check` run before the switch needs; it can only work in public repositories, and a refusal stops the switch before anything changes (#389).
- 10.5 of #401: a tag forged through GitHub Actions is refused, but GitHub names no rule. The drill of On got the same answer in `gw-fresh-419`; AC14 of #419 counts it under strict conditions (D-186).
- An armed PR whose auto-merge does not start after a rule is taken away (D-151): the drill of #408 did not show it, so #389 arms one harmless PR.
- That a rerun of `pr-metadata`, cancelled at once, leaves the docs PR of #389 blocked by an old check alone (D-184). If it does not read `BLOCKED`, it is not armed and the coordinating session decides.
- The way back of #389 through `apply-settings` with the old checks: tested in code, never run live. The drill walked it by import.
- CodeQL on the whole difference: it was quiet on the 107 files of the refresh of the drill repository. The full list of alerts is closed to the agent App, so #426 can still show some in code that the drill repository already had.
- Stage 6C: only Look ran live. Install, On and pick-up ran on recorded answers and a stand-in; the import, live Gate, the drill and a release were not tried.
- The drift report (#425) in `groundwork`: in the drill repository the workflow's own account wrote the issue, and its token could not read 32 rows. #389 shows it here.
- `claim` in a project that keeps its own PR template (#620): #419 shows it.
- All click counts of pages not walked yet are read, not clicked.
- That GitHub merges a PR without a changed file (D-181): PR 192 of the drill was `MERGEABLE`, and only Gate held it. If GitHub refuses, the lane `sync` leaves one comment and stops at that head.
- Of the drafts: the tests of the other merge orders. GitHub's words for a forged Gate beside a missing check, and that a workflow `on: create` starts there (D-170): #419 shows both, with the other points of `issue-609/after-merge.md`. Whether GitHub gives the agent App the bypass field on a personal account (D-176, AC11 of #419): the sitting of #419. "N of N required status checks" against live GitHub with checks of a project's own: #428, and #419 with its extra ruleset.
- No second vendor has read the results of phase 2, the last repairs in the papers of stage 6C (named in `stage-6c/README.md`), the last changes in `stage-6d/tools/440-tests.mjs`, the change of `stage-6c/tools/project-commit.mjs` for D-166, which has not run either, and changed numbers in the older papers of stage 6D. The claims read them. The repairs after round 3 in the guides of #438 and the conflict in `docs/adopt.md` were read by Kimi on 2026-12-28: pass, no findings.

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
