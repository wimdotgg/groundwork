# Handoff of epic #334, 2026-12-29

For the next coordinating session, on this computer or another. It replaces nothing on GitHub: live GitHub and the code win, then #334, then this file, then `RESUME.md`, then handovers and READMEs. Times are UTC. State read at 2026-12-29T19:37Z.

## 1. In one minute

- **The rebuilt groundwork is on `main`** since 2026-12-29, 16:30Z: the landing #426, PR #642, `9fde843e`, 222 files and 37,351 changed lines, on the owner's own decision. `main` is `ec2cfdb8` now, with #613 and #650 on top; `epic/334` is `2310876e`, synced up to #613 (PR #654). The newest release is still `v0.11.1`. 133 of 144 planned tasks are done; stages 0 to 5 and 6A are closed.
- **Gate decides alone since 2026-12-29T19:06:50Z,** on the owner's own decision: `main` requires `Gate`, `epic/*` requires `Gate (epic)`, both from the release App (5796650), up to date, without a merge queue. The old checks still run and may be red beside it. No lane is on. Next is visit 2 of #389 (21 clicks), prepared by `p426-1`: **ask the owner as soon as it is ready,** not after a proof that the visit does not need.
- **Until visit 2 is over nothing merges to `main` but what the plan names:** #599 (PR #648) and #636 by the lanes, and #333. Nobody touches the release PR #645 (0.12.0) before #427.
- **The owner stopped new work on 2026-12-27 at about 20:52Z and resumed it on 2026-12-28 at about 08:57Z (D-162).** Their login needs a new yes each time; none is open.
- **#419 merged on 2026-12-29 at 14:36Z** (PR #637, 61f544e7; 397 lines, 19 files, passed by Kimi) and closed stage 6A. `gw drill` said "passed" at 14:10Z in `wianvdm/gw-fresh-419`, run from 157cc011. The key made for it and `GATE_MODE` there are deleted, on the owner's yes.
- #408 merged on 2026-12-29 at 10:01Z (PR #634) and closed stage 5: all five lanes are proven live in the drill repository and off again. The merges of 2026-12-28 stand in section 4.
- **The way from here:** visit 2 of #389, then #427: two visits with 29 clicks (21 and 8). Before the landing came two Bugs that are not counted: #640, the CodeQL alerts (D-191), and #643, what the first release must not lack (D-192). On `main` after the landing, each a task of its own beside the 144: #613 (D-193) and #650 (D-194), both merged, #599, #636 (D-180, D-183), #638 (D-185, D-187) and #639 (D-188, D-190). From here the work is claims one after another, and sittings of the owner.

## 2. How to resume

**Work has been resumed.** The coordinating session is the same as before; its thread watches the others every 30 minutes. This section is for the case that it is lost.

**On this computer.** Open a session in the main checkout and send `/overseer --resume epic-334`. The new session reads "Where things stand" in #334, this file, and the section "Resume point" in `.artifacts/epic-334/overseer/decisions.md` of the main checkout. That file is not on GitHub; it holds the thread ids, the recipe for restarting a thread and every decision of the board (ADR-75 on). It rebinds the board to itself (`board.mjs rebind`), tells the old coordinating thread that it has the role, and switches on a watch of its own every 30 minutes.

**The owner's standing words for the way of working** (they hold until the epic closes): fast mode for `overseer` and `orchestrate`; every message that starts a session begins with `$orchestrate default fast`, with `$loop delivery` per task; at most 4 claimed tasks, one that only waits for the owner does not count; the coordinating session grants, the sessions claim; a start message is the order, without ACK and GO (D-139); a task that only waits for the owner is never cancelled (D-140); tests, reviews and checks are never skipped, and a reviewer is from another vendor than the writer; all decisions within the epic's limits are the coordinating session's, each recorded (entry of 2026-12-25 in Decisions); plain words to the owner, what they have to do first.

**The owner's login (D-155):** ask before every use, for exactly named steps, with the choices "an agent does it in your signed-in browser" or "I walk you through it". None is open. Only the coordinating session asks.

**On another computer:** #334, this file, `shared/how-to-work.md`, then one handover per line of work. Start new sessions; the T3 threads do not exist there. A claimed task can be taken over when its lease has ended (4 hours after the last comment of the agent account on its PR).

## 3. First steps after "resume", in this order

Every decision up to D-196 stands in #334 and in `shared/decisions-for-the-owner-2.md`; the next free number is D-197.

Done since the owner resumed: the answer on the late sweep (a finished run of Gate starts it, D-167); the place and the issue of the task on `claim` (#620, D-163, with #437 moved into #436); the drafts of `s5-3`, `p405-1`, `p406-1`, `p409-1`, `p416-1` and `p425-1` rebuilt as one row, with their issue texts on GitHub; the papers of `p408-1` and `p419-1`, with theirs; the answer of `p416-1` on #615 (D-170), in the drafts of #609 and #615; visit 3 and the merge of #401; the merges of #404, #598, #601, #416, #590, #604, #405, #406, #605, #425, #409, #620, #609, #615, #408, #419, #640, #643, the landing #426, #613 and #650, and the PR of #389; the draft of #599 (D-173); the new place of #409 before #408, with links and texts (D-174); the papers of `p426-1` (landing to release, D-172) and `p434-1` (stage 6D, D-171), with their issue texts and links.

1. **Visit 2 of #389 (`p426-1`).** Visit 1 is done: `active` 19:02:41Z, `check` 52592119955 with exactly the four expected rows, apply 52592640278 green, Gate alone since 19:06:50Z. PR #649 merged as `6fcd89e3`; the task stays open for the lanes. Before visit 2: #333 brought up to date with `main`, linked, green and reviewed; #648 up to date right before step 2.2; #636 ready, for the lane `update`; a new yes of the owner. The visit does not wait for a sweep by schedule: each finished run of Gate starts one. #638 opens only after the merge of #648, #639 after that of #638, so 2.6 and 2.7 may come on another day. The session of #389 is still revising the page, for example to put the approval of #333 right before 2.5; the newest one comes with the question (`shared/owner-steps/389-switch-on.md`).
2. **`427.patch`** is the older form, from before #643: three of its nine files do not apply on the landed tree, and two of these leave the task (D-192). `p426-1` rebuilds it once, after the sync that brings #639 (`issue-426/427/claim-notes.md`).
3. **Claimed beside #389:** #599 (`p425-1`, PR #648, ready and passed by Kimi) stays open and unarmed until the lane `merge` takes it in visit 2. #636 (`s5-3`, draft PR #653) since 19:22Z, for the lane `update`. **Not claimed yet, but built and reviewed in advance by `p409-1`:** #638 (`issue-638/`), claimed when #599 has merged, approved in step 2.6; #639 (`issue-639/`), claimed when #638 has merged, approved in step 2.7.
4. **Do not ask the owner about `winzelle-projects`** (Open question 5 in #334) before stage 6C is next and nothing else is left (D-164). Of stage 6D only #397 can go before it, and does (D-171, `order-6d/answer.md`).

## 4. What was done, 2026-12-26 to 2026-12-29

40 tasks merged into `epic/334`: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, and since the evening of 2026-12-26 #396 (PR 611), #399 (617), #594 (618) and #400 (619), and on 2026-12-28 #401 (616), #404 (621), #598 (622), #601 (623), #416 (624), #590 (625), #604 (626), #405 (627), #406 (629), #605 (628), #425 (630), #409 (631), #620 (632), #609 (633) and #615 (635), and on 2026-12-29 #408 (634) and #419 (637). After these two Bugs that are not counted, #640 (641) and #643 (644), and the landing #426 on `main` (642), synced back with PR 646. Then on `main` #613 (647) and #650 (651), and into `epic/334` the PR of #389 (649) and the sync after #613 (654).

What came out of it:
- **The switch (#389, visit 1).** The list before the apply showed exactly the four expected rows, and the apply changed them in one run of about 3 minutes; the queue left `main` with it. #613 merged on `Gate` alone, PR #649 on `Gate (epic)` alone. The PR of #650, armed while an old check blocked it, was free from 19:07Z and had not started at 19:17Z: an armed merge does not start when a rule goes; disarm, then merge or arm again (D-151). GitHub asked once for the owner's identity, at `GATE_MODE`.
- **The landing (#426).** One squash on `main`, the tree of `epic/334`; the queue took it at the first try; its revert gives the old `main` exactly. In a PR of that size GitHub sends files without text (46 of 222), so the green check of the tests did not cover them; Kimi ran it on the complete text: 0 problems. Two labels in one second left a cancelled run that blocked the PR until it was rerun. Record and lines for the last landing: `issue-426/426/result.md`.
- **On works in a project that is not ours (#419).** In `gw-fresh-419` the install replaced nothing of the project, Gate passed a PR only after a review from another session and a plan only after the owner's approval, and `gw drill` proved all its steps. It found two faults of the drill, repaired as AC14 and AC15, and that installed tests fail in other projects (#638, #639).
- **Rehearsal of the switch (#396).** Gate alone decided merges in the drill, refused what it should, and the way back was walked once. A ruleset cannot be imported over a live name: rename, import, read back, delete (D-153).
- **Fault 1, repaired in #396:** Gate left its "waiting" check unfinished beside its verdict.
- **Fault 2, cause found and shown on purpose (D-156):** a check made with the workflow token sits in the run of another workflow and stops counting when that workflow runs again on the commit. The release App has one place per head, and its result keeps counting: 5 of 5 on an Epic branch, 1 of 1 on `main`. `shared/blocked-prs.md`.
- **#401 with the release App as keeper:** it updates and merges approved PRs with the old approval and review, also when they change a workflow, and needs no Workflows permission. It cannot update a landing directly; after a clean `sync/E` it merges one the same way. An approved release PR that is behind reads `BEHIND`; the App updates and merges it, and the real `release-please.yml` published and tagged `v0.12.0`. Tags cannot be moved or forged. A reusable workflow pinned by SHA runs on three systems. A token that only reads cannot see 33 settings fields.
- **The sweep:** a scheduled run does happen, but only 3 in 17 planned hours (D-161). A PR beside a red check that does not decide reads `unstable`; #404 merges it (D-157). All five parts for PRs, landings and dependency updates (#404, #598, #601, #590, #405) are merged and switched off, and so is the lane for releases (#406).
- **Papers:** the landing, the switch and the release (`issue-426/`, read again on 2026-12-29 with a new trial landing, and patches for #389, #427 and #613), stage 6D rehearsed with its guides (`stage-6d/`, order in `order-6d/`), stage 6C tried against the public project (`stage-6c/`), and the drafts of #408 and #419, rebuilt on 2026-12-28, #419 once more on the merged On.
- **Live in the drill repository on 2026-12-28 and 2026-12-29 (#408):** all five lanes, started by events: `merge` and `update` for standalone PRs, `sync` with a landing, `dependency` up to a major update in a workflow file, `release` with `v0.12.1` and `v0.13.0`. The owner decided that stage 6A may close although the clicks do not fall (D-182). On 2026-12-28 the release App updated the approved release PR 173, the approval still counted, merged it, and published `v0.12.1` at 17:48Z. A full sweep refused three PRs, each for its own reason, and wrote the issue "Settings drift" (179). CodeQL read the refresh PR 177, 107 files: one alert, in a test, repaired in #408 (D-177).
- **The lane `sync`, live there by events only:** the App opened PR 189 from `sync/110` at 21:51Z on 2026-12-28 and merged it at 21:55Z; the landing kept the owner's approval and its review. On 2026-12-29 a conflict made it stop with one comment on the landing and no PR, as planned. A sync that changed no file (PR 192) was refused by Gate and closed; since #419 Gate lets such a PR pass (D-181).
- **`gw status` read a passed Gate as failed** for a check of a private App, because GraphQL does not name that App; repaired in #408 (D-179).
- **The owner's login** was used by agents for visit 3 of #396 with one approval more, for the three visits of #401 with one approval more, for the three visits of #408, for the two visits of #419 and its clean-up, for the landing #426 with `GATE_MODE` = `shadow`, for visit 1 of #389 with the approval of #613, each on the owner's order and each ended (D-152, D-154, the lines below D-155). The records say so.

## 5. Sessions

T3 threads are titled `overseer:epic-334:<name>`; their ids stand in the local board. At 2026-12-29T19:37Z `p426-1` prepares visit 2 of #389, `s5-3` works on #636, `p425-1` waits with its open PR of #599, `p409-1` waits for the claim of #638, and `rec-1` writes this batch; the others are idle. A settled thread wakes when it gets a message. **Delete no thread and no worktree.** Restart a session clean before each new task, never while it holds a claim.

| Name | Line | State | Its next task |
|---|---|---|---|
| `p401-1` | #401 | finished, merged | none |
| `s5-3` | #404, #598, #601, #590, #636 | the first four merged; holds the claim of #636, draft PR #653 | #636: ready for the lane `update` in visit 2; never restart it clean while it holds the claim |
| `p405-1` | #405, #613 | finished, both merged, and the sync after #613 (PR #654) | none |
| `p406-1` | #406 | finished, merged | none |
| `p408-1` | #408 | finished, merged | none |
| `p409-1` | #409, #620, #650, #638, #639 | the first three merged; #638 (D-185, D-187) and #639 (D-188, D-190) are built and reviewed in advance | CLAIM 638 when #599 has merged, CLAIM 639 when #638 has |
| `p416-1` | #416, #604, #605, #609, #615 | finished, all five merged; its handover is `issue-609/after-merge.md` | none |
| `p419-1` | #419 | finished, merged, cleaned up | none; it knows `gw drill` and the small project, for #434 |
| `p425-1` | #425, #599 | #425 is merged; holds the claim of #599, PR #648, ready, passed by Kimi | leaves the PR open and unarmed until visit 2; its answer on a pass that is out of date is D-196 |
| `p426-1` | #426, #389, #427 | the landing and visit 1 of #389 are done; holds the claim of #389, its PR #649 has merged | up to the message that visit 2 is ready; later the one rebuild of `427.patch`; never restart it clean while it holds the claim |
| `p428-1` | stage 6C | papers ready | #428 |
| `p434-1` | stage 6D | finished: order, scripts and texts, reviewed | CLAIM 397 after #427 |
| `rec-1` | writes #334, issue notes and this branch | wrote nine batches on 2026-12-29, the last with the switch | when an order comes |
| `p396-1`, `s4b-11`, `p400-1`, `p-blocked` | #396, #399, #400, the blocked PRs | finished, nothing left | none |

If a thread with a claim dies: its lease ends 4 hours after the last comment of the agent account on its PR. A new session, named by the coordinating session, then takes the task over with its own id (`claim N`, then `resume N`). It reads the `## State` of the PR and the draft folder.

## 6. The drill repository

`wimdotgg/groundwork-drill` stands in a safe state, with every lane off since 2026-12-29: `GATE_SWEEP_LANES` is deleted. Rulesets: `main` 30653299 and `epic-branches` 30653362 ask only for Gate from the release App (App 5796650); `release-tag-creation` 30653390, `release-tag-immutability` 30653400 and, since 2026-12-29, `issue-branches` 30772134. No merge queue. Environments `main` and `release`. `GATE_MODE` is `active`. The newest test release is `v0.13.0`. `GROUNDWORK_READY` is set, so every merge into its `main` starts `release-please`. Four settings that differed from the files are set right since that day: Dependabot alerts, security updates, push protection, and no approvals by Actions. `GATE_MODE`, `GROUNDWORK_READY` and the keys stay until #389.

No PR is open. Open issues: Epics 2, 35, 109 and 110; 147, which the owner has answered; 179 "Settings drift", whose rows are all decided and which the owner may close. An open group PR of Dependabot hides major updates of actions.

`wianvdm/gw-fresh-419` is the small project of #419: public, a small project with the install of groundwork merged since 2026-12-29 (its PR 8), the environment `main`, its own ruleset `project-main`, and both Apps installed. The five rulesets of groundwork are active since that day, and its drill has passed. Its key and `GATE_MODE` are deleted since the merge of #419, so Gate posts nothing there and nothing merges until #434 sets both again (`stage-6d/README.md`). Left over, to go with the repository: the branch `epic/15`, the PRs 5, 9 and 19 and the issue "Settings drift" (20). Nobody touches it before #434.

## 7. Not proven yet

- **The way back of the switch:** `apply-settings` with the old checks is tested in code, and its reads were compared with the live rules on 2026-12-29 with every write held back: it would write exactly two rulesets. It was never run live. The drill walked the way back by import.
- The time of the guard of #638 on Linux: its job stops after 10 minutes, and on Windows it took 439 seconds, with #639 451. Its first run shows it.
- The first release that the App merges in `groundwork` (#427), and the way back of `epic/*` after #397 on GitHub: tried in a scratch clone only (D-171).
- `gw drill` on a copied control repository (#438).
- 10.5 of #401: a tag forged through GitHub Actions is refused, but GitHub names no rule. The drill of On got the same answer in `gw-fresh-419` and counts it since #419 under strict conditions (AC14, D-186).
- **A sweep by schedule in `groundwork`:** none seen yet. When none has come by 2026-12-30T06:00Z, that counts as a fault.
- Whether a closed PR stays mergeable for longer: 13 seconds after closing, a merge went through (drill PR 215, D-196); it is being tried. That GitHub merges on a check by the commit alone is assumed, not tested.
- The issue forms on GitHub itself since the landing; what `release-please` does with its PR after a revert.
- Stage 6C in `winzelle-projects` itself: only Look ran live. Install, import, live Gate and the drill have run in the small project of #419; there the pick-up of an old issue and a release were not tried.
- The closing of an update's issue by the sweep (#613): off until the lane `dependency` is on. No lane has run in `groundwork` yet.
- All click counts of pages not walked yet are read, not clicked.
- **That GitHub merges a PR without a changed file** (D-181, AC13 of #419): PR 192 of the drill was `MERGEABLE`, and only Gate held it. If GitHub refuses, the lane `sync` leaves one comment and stops at that head.
- **GitHub's exact words for a merge with a missing signal** where the project requires a check of its own: the drill of #419 was refused there, but it does not print the answer. #428 saves it, with "N of N required status checks".
- #638 and #639 on Linux, and on a tree with #636 and #333. On Windows both passed the full suite on `main` with #613, #650 and #599.
- No second vendor has read the results of phase 2, the last repairs in the papers of stage 6C (named in `stage-6c/README.md`), the last changes in `stage-6d/tools/440-tests.mjs`, the change of `stage-6c/tools/project-commit.mjs` for D-166, which has not run either, and changed numbers in the older papers of stage 6D. The claims read them. The repairs after round 3 in the guides of #438 and the conflict in `docs/adopt.md` were read by Kimi on 2026-12-28: pass, no findings.

## 8. Where everything is

On `drafts/334`: this file; `RESUME.md` (every draft, its files and what its claim needs); `trees.md` and `order.txt` (the row); `row-differences.md`; `shared/how-to-work.md` (rules for every session); `shared/decisions-for-the-owner.md` and `-2.md` (every decision in plain words, for the summary at the end); `shared/blocked-prs.md` with both halves of the experiment; `shared/open-points.md` (small gaps without a task); `shared/owner-steps/`; `handover/`; `issue-<n>/`; `stage-6c/`; `stage-6d/`; `order-6d/` (why #397 goes before stage 6C).

Only on the owner's computer, in `.artifacts/epic-334/overseer/` of the main checkout: `board.json` and `board.md` (every row with its reports in `tasks/`), `decisions.md` (Resume point and ADRs), `resume/` (texts of visits, old batches; nothing in them is still owed). In the worktrees under `.t3/worktrees/groundwork/`: the full raw evidence of #401, merged (`p401-1`) and of the experiment (`p-blocked`), and the working copies of the drafts. The worktree of `p406-1` holds old patches with the owner's private mail address, and `p428-1` holds copies of issue texts of the project beside its papers: never save those.

## 9. Rules that cost time when forgotten

- Every GitHub command in full: `node scripts/agent/token.mjs exec -- gh ...`. A refusal of the full form is a refusal of the action. A push stands alone on its line, without a word that begins with `+` or `-f`.
- Saved patches with `git apply --index`, never `git am`. Author and committer checked before each push.
- One Evidence row per criterion; body complete before ready; list the open PRs into `epic/334` before ready and before the merge.
- At most 2 test groups per session; `steps.test.mjs` takes 7 to 8 minutes; the edit-guard timing tests fail under load until #599 has merged (visit 2 of #389), run that file alone.
- Kimi has 4 places, shared with other projects of the owner. Gemini may review too.
- `gh pr merge` in a repository with a merge queue arms a PR instead of refusing. `groundwork` has no queue since the switch.
- In the drill with the stand-in: no label, title edit or reopening on a PR that Gate has passed.

- Two labels on one PR: one after the other, not in the same second. A cancelled run can block the PR; rerun it.
- A push starts CodeQL, a change of base or "ready" does not. A sweep gives no verdict on a PR that has no result of Gate yet and changed in the last 30 minutes, as long as one can still come.
