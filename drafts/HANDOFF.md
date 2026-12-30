# Handoff of epic #334, 2026-12-30

For the next coordinating session, on this computer or another. It replaces nothing on GitHub: live GitHub and the code win, then #334, then this file, then `RESUME.md`, then handovers and READMEs. Times are UTC. State read at 2026-12-30T07:58Z.

## 1. In one minute

- **The rebuilt groundwork is on `main`** since 2026-12-29, 16:30Z: the landing #426, PR #642, `9fde843e`, 222 files and 37,351 changed lines, on the owner's own decision. `main` is `da239175` now and green, with #613, #650, #599, #636, #333 and #638 on top; `epic/334` is `2310876e`, synced up to #613 (PR #654). The newest release is still `v0.11.1`. 134 of 144 planned tasks are done; stages 0 to 5 and 6A are closed.
- **Gate decides alone since 2026-12-29T19:06:50Z,** on the owner's own decision: `main` requires `Gate`, `epic/*` requires `Gate (epic)`, both from the release App (5796650), up to date, without a merge queue. The old checks still run and may be red beside it. **Four lanes are on since 2026-12-30, 07:15Z,** also on the owner's own decision: `GATE_SWEEP_LANES` = `merge,update,sync,dependency` in the environment `main`, without `release`. #389 is closed.
- **Any PR of ours to `main` that is ready, green and up to date merges within minutes,** without a session and, for ordinary work, without a question to the owner. Their approval is still needed for protected files, exceptions, major updates by Dependabot, plans, landings and releases. A PR that must wait stays a draft. Nobody touches the release PR #645 (0.12.0) before #427. To stop all lanes: the owner deletes `GATE_SWEEP_LANES`.
- **The owner stopped new work on 2026-12-27 at about 20:52Z and resumed it on 2026-12-28 at about 08:57Z (D-162).** Their login needs a new yes each time. **No yes is open.** The one for #639 ended unused on 2026-12-30: Kimi failed the head it was meant for (D-198), so the owner is asked again. For #638 the same yes was used at 07:29:12Z.
- **#419 merged on 2026-12-29 at 14:36Z** (PR #637, 61f544e7; 397 lines, 19 files, passed by Kimi) and closed stage 6A. `gw drill` said "passed" at 14:10Z in `wianvdm/gw-fresh-419`, run from 157cc011. The key made for it and `GATE_MODE` there are deleted, on the owner's yes.
- #408 merged on 2026-12-29 at 10:01Z (PR #634) and closed stage 5: all five lanes are proven live in the drill repository and off again. The merges of 2026-12-28 stand in section 4.
- **The way from here:** #639 and D-197, then #427 with the release: one visit with 8 clicks. Before the landing came two Bugs that are not counted: #640, the CodeQL alerts (D-191), and #643, what the first release must not lack (D-192). On `main` after the landing, each a task of its own beside the 144: #613 (D-193), #650 (D-194), #599, #636 (D-180, D-183) and #638, all merged, with #638 (D-185, D-187) and #639 (D-188, D-190). From here the work is claims one after another, and sittings of the owner.

## 2. How to resume

**Work has been resumed.** The coordinating session is the same as before; its thread watches the others every 30 minutes. This section is for the case that it is lost.

**On this computer.** Open a session in the main checkout and send `/overseer --resume epic-334`. The new session reads "Where things stand" in #334, this file, and the section "Resume point" in `.artifacts/epic-334/overseer/decisions.md` of the main checkout. That file is not on GitHub; it holds the thread ids, the recipe for restarting a thread and every decision of the board (ADR-75 on). It rebinds the board to itself (`board.mjs rebind`), tells the old coordinating thread that it has the role, and switches on a watch of its own every 30 minutes.

**The owner's standing words for the way of working** (they hold until the epic closes): fast mode for `overseer` and `orchestrate`; every message that starts a session begins with `$orchestrate default fast`, with `$loop delivery` per task; at most 4 claimed tasks, one that only waits for the owner does not count; the coordinating session grants, the sessions claim; a start message is the order, without ACK and GO (D-139); a task that only waits for the owner is never cancelled (D-140); tests, reviews and checks are never skipped, and a reviewer is from another vendor than the writer; all decisions within the epic's limits are the coordinating session's, each recorded (entry of 2026-12-25 in Decisions); plain words to the owner, what they have to do first.

**The owner's login (D-155):** ask before every use, for exactly named steps, with the choices "an agent does it in your signed-in browser" or "I walk you through it". None is open; #639 needs a new one (section 1). Only the coordinating session asks.

**On another computer:** #334, this file, `shared/how-to-work.md`, then one handover per line of work. Start new sessions; the T3 threads do not exist there. A claimed task can be taken over when its lease has ended (4 hours after the last comment of the agent account on its PR).

## 3. First steps after "resume", in this order

Every decision up to D-198 stands in #334 and in `shared/decisions-for-the-owner-2.md`; the next free number is D-199.

Done since the owner resumed: the answer on the late sweep (a finished run of Gate starts it, D-167); the place and the issue of the task on `claim` (#620, D-163, with #437 moved into #436); the drafts of `s5-3`, `p405-1`, `p406-1`, `p409-1`, `p416-1` and `p425-1` rebuilt as one row, with their issue texts on GitHub; the papers of `p408-1` and `p419-1`, with theirs; the answer of `p416-1` on #615 (D-170), in the drafts of #609 and #615; visit 3 and the merge of #401; the merges of #404, #598, #601, #416, #590, #604, #405, #406, #605, #425, #409, #620, #609, #615, #408, #419, #640, #643, the landing #426, #613, #650, #599, #636, #333 and #638, and #389 with both visits; the draft of #599 (D-173); the new place of #409 before #408, with links and texts (D-174); the papers of `p426-1` (landing to release, D-172) and `p434-1` (stage 6D, D-171), with their issue texts and links.

1. **#639 (`p409-1`).** Claimed since 07:37Z, PR #657, draft. The change built in advance is in it, 3,425 of 3,425 on Windows and Linux, but Kimi failed the head 1c4b1064 at 07:53:54Z (D-198). Left: the repair of `scripts/look-files.mjs`, which accepts a `kept-files.json` that `kit-update` refuses; a measurement in the drill repository of which spellings of `CODEOWNERS` GitHub reads; suite and review again. Then the coordinating session asks the owner again, with the final patch id; after the approval the lane `merge` takes the PR. **Then one sync of `main` into `epic/334`,** by `p426-1`.
2. **The texts on `main` (D-197, `p425-1`, no claim).** The release is cut from `main`, but #427 lands on `epic/334` and reaches `main` only with #440. So somebody first lists what `main` says wrongly since the switch (merge queue, enqueue, three checks). The result is a small Bug on `main` or another base for #427; the coordinating session decides.
3. **`427.patch`** is the older form, from before #643: three of its nine files do not apply on the landed tree, and two of these leave the task (D-192). `p426-1` rebuilds it once, after the one sync that brings #650, #599, #636, #333, #638 and #639 (`issue-426/427/claim-notes.md`).
4. **#427 and the release,** prepared by `p426-1`, one visit, 8 clicks: `release` added to the lanes, a wait until #645 is up to date and `Gate` on that head lacks only the owner, then the approval of that head; all on one UTC day. During it no other PR to `main` may be ready, because the lanes would merge it.
5. **Do not ask the owner about `winzelle-projects`** (Open question 5 in #334) before stage 6C is next and nothing else is left (D-164). Of stage 6D only #397 can go before it, and does (D-171, `order-6d/answer.md`).

## 4. What was done, 2026-12-26 to 2026-12-30

40 tasks merged into `epic/334`: #552, #388, #576, #392, #570, #591, #571, #423, #572, #415, #390, #588, #393, #559, #575, #600, #395, #564, #578, and since the evening of 2026-12-26 #396 (PR 611), #399 (617), #594 (618) and #400 (619), and on 2026-12-28 #401 (616), #404 (621), #598 (622), #601 (623), #416 (624), #590 (625), #604 (626), #405 (627), #406 (629), #605 (628), #425 (630), #409 (631), #620 (632), #609 (633) and #615 (635), and on 2026-12-29 #408 (634) and #419 (637). After these two Bugs that are not counted, #640 (641) and #643 (644), and the landing #426 on `main` (642), synced back with PR 646. Then on `main` #613 (647) and #650 (651), and into `epic/334` the PR of #389 (649) and the sync after #613 (654). On 2026-12-30 on `main`, by the lanes: #599 (648), #636 (653), the update #333 and #638 (656).

What came out of it:
- **The lanes (#389, visit 2, 2026-12-30, 06:52Z to 07:15Z).** One after the other, each did only its own job: `merge` took #648 at 06:54:32Z, `update` and `merge` took #653 at 07:05:05Z, `sync` had nothing to do, `dependency` took #333 at 07:15:23Z and closed #655. Two runs rightly held back because the head had just moved; the next one finished. #333 took 5 min 47 s from the approval to the merge, and the approval was carried over to the updated head. GitHub asked once for the owner's identity. The page as used: `shared/owner-steps/389-switch-on.md`; the record: the last comments of #389.
- **Runs by schedule** came at 22:43Z on 2026-12-29 and 03:32Z on 2026-12-30, far less often than every hour. No lane needs them. A changed issue or Epic, a crashed judgement and the report on settings wait for one, or for a full sweep by hand.
- **The switch (#389, visit 1).** The list before the apply showed exactly the four expected rows, and the apply changed them in one run of about 3 minutes; the queue left `main` with it. #613 merged on `Gate` alone, PR #649 on `Gate (epic)` alone. The PR of #650, armed while an old check blocked it, was free from 19:07Z and had not started at 19:17Z: an armed merge does not start when a rule goes; disarm, then merge or arm again (D-151). GitHub asked once for the owner's identity, at `GATE_MODE`.
- **The landing (#426).** One squash on `main`, the tree of `epic/334`; the queue took it at the first try; its revert gives the old `main` exactly. In a PR of that size GitHub sends files without text (46 of 222), so the green check of the tests did not cover them; Kimi ran it on the complete text: 0 problems. Two labels in one second left a cancelled run that blocked the PR until it was rerun. Record and lines for the last landing: `issue-426/426/result.md`.
- **On works in a project that is not ours (#419).** In `gw-fresh-419` the install replaced nothing of the project, Gate passed a PR only after a review from another session and a plan only after the owner's approval, and `gw drill` proved all its steps. It found two faults of the drill, repaired as AC14 and AC15, and that installed tests fail in other projects (#638, #639).
- **Rehearsal of the switch (#396).** Gate alone decided merges in the drill, refused what it should, and the way back was walked once. A ruleset cannot be imported over a live name: rename, import, read back, delete (D-153).
- **Fault 1, repaired in #396:** Gate left its "waiting" check unfinished beside its verdict.
- **Fault 2, cause found and shown on purpose (D-156):** a check made with the workflow token sits in the run of another workflow and stops counting when that workflow runs again on the commit. The release App has one place per head, and its result keeps counting: 5 of 5 on an Epic branch, 1 of 1 on `main`. `shared/blocked-prs.md`.
- **#401 with the release App as keeper:** it updates and merges approved PRs with the old approval and review, also when they change a workflow, and needs no Workflows permission. It cannot update a landing directly; after a clean `sync/E` it merges one the same way. An approved release PR that is behind reads `BEHIND`; the App updates and merges it, and the real `release-please.yml` published and tagged `v0.12.0`. Tags cannot be moved or forged. A reusable workflow pinned by SHA runs on three systems. A token that only reads cannot see 33 settings fields.
- **The sweep:** a scheduled run does happen, but only 3 in 17 planned hours (D-161). A PR beside a red check that does not decide reads `unstable`; #404 merges it (D-157). All five parts for PRs, landings and dependency updates (#404, #598, #601, #590, #405) are merged and on in `groundwork` since 2026-12-30; the lane for releases (#406) is off until #427.
- **Papers:** the landing, the switch and the release (`issue-426/`, read again on 2026-12-29 with a new trial landing, and patches for #389, #427 and #613), stage 6D rehearsed with its guides (`stage-6d/`, order in `order-6d/`), stage 6C tried against the public project (`stage-6c/`), and the drafts of #408 and #419, rebuilt on 2026-12-28, #419 once more on the merged On.
- **Live in the drill repository on 2026-12-28 and 2026-12-29 (#408):** all five lanes, started by events: `merge` and `update` for standalone PRs, `sync` with a landing, `dependency` up to a major update in a workflow file, `release` with `v0.12.1` and `v0.13.0`. The owner decided that stage 6A may close although the clicks do not fall (D-182). On 2026-12-28 the release App updated the approved release PR 173, the approval still counted, merged it, and published `v0.12.1` at 17:48Z. A full sweep refused three PRs, each for its own reason, and wrote the issue "Settings drift" (179). CodeQL read the refresh PR 177, 107 files: one alert, in a test, repaired in #408 (D-177).
- **The lane `sync`, live there by events only:** the App opened PR 189 from `sync/110` at 21:51Z on 2026-12-28 and merged it at 21:55Z; the landing kept the owner's approval and its review. On 2026-12-29 a conflict made it stop with one comment on the landing and no PR, as planned. A sync that changed no file (PR 192) was refused by Gate and closed; since #419 Gate lets such a PR pass (D-181).
- **`gw status` read a passed Gate as failed** for a check of a private App, because GraphQL does not name that App; repaired in #408 (D-179).
- **The owner's login** was used by agents for visit 3 of #396 with one approval more, for the three visits of #401 with one approval more, for the three visits of #408, for the two visits of #419 and its clean-up, for the landing #426 with `GATE_MODE` = `shadow`, for the two visits of #389 with the approvals of #613 and #333, for the approval of #638, each on the owner's order and each ended (D-152, D-154, the lines below D-155). The records say so.

## 5. Sessions

T3 threads are titled `overseer:epic-334:<name>`; their ids stand in the local board. At 2026-12-30T07:58Z `p409-1` works on #639, `p426-1` prepares the release, `p425-1` lists the texts on `main` (D-197), and `rec-1` writes this batch; the others are idle. A settled thread wakes when it gets a message. **Delete no thread and no worktree.** Restart a session clean before each new task, never while it holds a claim.

| Name | Line | State | Its next task |
|---|---|---|---|
| `p401-1` | #401 | finished, merged | none |
| `s5-3` | #404, #598, #601, #590, #636 | finished, all five merged | none; it knows what #397 takes out of #636 |
| `p405-1` | #405, #613 | finished, both merged, and the sync after #613 (PR #654) | none |
| `p406-1` | #406 | finished, merged | none |
| `p408-1` | #408 | finished, merged | none |
| `p409-1` | #409, #620, #650, #638, #639 | the first four merged, #638 with PR #656 | #639, claimed, PR #657, draft; never restart it clean while it holds the claim |
| `p416-1` | #416, #604, #605, #609, #615 | finished, all five merged; its handover is `issue-609/after-merge.md` | none |
| `p419-1` | #419 | finished, merged, cleaned up | none; it knows `gw drill` and the small project, for #434 |
| `p425-1` | #425, #599 | finished, both merged; its answer on a pass that is out of date is D-196 | no claim: the list for D-197 |
| `p426-1` | #426, #389, #427 | the landing and both visits of #389 are done; no claim | the approval of #639 after a new yes of the owner; the one sync; the one rebuild of `427.patch` and the release visit |
| `p428-1` | stage 6C | papers ready | #428 |
| `p434-1` | stage 6D | finished: order, scripts and texts, reviewed | CLAIM 397 after #427 |
| `rec-1` | writes #334, issue notes and this branch | wrote nine batches on 2026-12-29, and on 2026-12-30 the one with the lanes | when an order comes |
| `p396-1`, `s4b-11`, `p400-1`, `p-blocked` | #396, #399, #400, the blocked PRs | finished, nothing left | none |

If a thread with a claim dies: its lease ends 4 hours after the last comment of the agent account on its PR. A new session, named by the coordinating session, then takes the task over with its own id (`claim N`, then `resume N`). It reads the `## State` of the PR and the draft folder.

## 6. The drill repository

`wimdotgg/groundwork-drill` stands in a safe state, with every lane off since 2026-12-29: `GATE_SWEEP_LANES` is deleted. Rulesets: `main` 30653299 and `epic-branches` 30653362 ask only for Gate from the release App (App 5796650); `release-tag-creation` 30653390, `release-tag-immutability` 30653400 and, since 2026-12-29, `issue-branches` 30772134. No merge queue. Environments `main` and `release`. `GATE_MODE` is `active`. The newest test release is `v0.13.0`. `GROUNDWORK_READY` is set, so every merge into its `main` starts `release-please`. Four settings that differed from the files are set right since that day: Dependabot alerts, security updates, push protection, and no approvals by Actions. `GATE_MODE`, `GROUNDWORK_READY` and the keys were to stay until #389, which has closed; whether they go now is not decided here.

No PR is open. Open issues: Epics 2, 35, 109 and 110; 147, which the owner has answered; 179 "Settings drift", whose rows are all decided and which the owner may close. An open group PR of Dependabot hides major updates of actions.

`wianvdm/gw-fresh-419` is the small project of #419: public, a small project with the install of groundwork merged since 2026-12-29 (its PR 8), the environment `main`, its own ruleset `project-main`, and both Apps installed. The five rulesets of groundwork are active since that day, and its drill has passed. Its key and `GATE_MODE` are deleted since the merge of #419, so Gate posts nothing there and nothing merges until #434 sets both again (`stage-6d/README.md`). Left over, to go with the repository: the branch `epic/15`, the PRs 5, 9 and 19 and the issue "Settings drift" (20). Nobody touches it before #434.

## 7. Not proven yet

- **The way back of the switch:** `apply-settings` with the old checks is tested in code, and its reads were compared with the live rules on 2026-12-29 with every write held back: it would write exactly two rulesets. It was never run live. The drill walked the way back by import.
- The first release that the App merges in `groundwork` (#427), and the way back of `epic/*` after #397 on GitHub: tried in a scratch clone only (D-171).
- `gw drill` on a copied control repository (#438).
- 10.5 of #401: a tag forged through GitHub Actions is refused, but GitHub names no rule. The drill of On got the same answer in `gw-fresh-419` and counts it since #419 under strict conditions (AC14, D-186).
- Whether a closed PR stays mergeable for longer: 13 seconds after closing, a merge went through (drill PR 215, D-196); it is being tried. That GitHub merges on a check by the commit alone is assumed, not tested.
- The issue forms on GitHub itself since the landing; what `release-please` does with its PR after a revert.
- Stage 6C in `winzelle-projects` itself: only Look ran live. Install, import, live Gate and the drill have run in the small project of #419; there the pick-up of an old issue and a release were not tried.
- **The lane `sync` in `groundwork` with a real landing,** and the lane `dependency` opening an issue itself: both ran in the drill only. The issue of #333 (#655) was opened by hand. The closing of an issue whose update was closed or replaced (#613) has not come up live.
- All click counts of pages not walked yet are read, not clicked.
- **That GitHub merges a PR without a changed file** (D-181, AC13 of #419): PR 192 of the drill was `MERGEABLE`, and only Gate held it. If GitHub refuses, the lane `sync` leaves one comment and stops at that head.
- **GitHub's exact words for a merge with a missing signal** where the project requires a check of its own: the drill of #419 was refused there, but it does not print the answer. #428 saves it, with "N of N required status checks".
- Which spellings of `CODEOWNERS` GitHub reads: only the exact names stand in its documentation (#639, D-198). A new real install into a project with #638 and #639 comes in stage 6C.
- No second vendor has read the results of phase 2, the last repairs in the papers of stage 6C (named in `stage-6c/README.md`), the last changes in `stage-6d/tools/440-tests.mjs`, the change of `stage-6c/tools/project-commit.mjs` for D-166, which has not run either, and changed numbers in the older papers of stage 6D. The claims read them. The repairs after round 3 in the guides of #438 and the conflict in `docs/adopt.md` were read by Kimi on 2026-12-28: pass, no findings.

## 8. Where everything is

On `drafts/334`: this file; `RESUME.md` (every draft, its files and what its claim needs); `trees.md` and `order.txt` (the row); `row-differences.md`; `shared/how-to-work.md` (rules for every session); `shared/decisions-for-the-owner.md` and `-2.md` (every decision in plain words, for the summary at the end); `shared/blocked-prs.md` with both halves of the experiment; `shared/open-points.md` (small gaps without a task); `shared/owner-steps/`; `handover/`; `issue-<n>/`; `stage-6c/`; `stage-6d/`; `order-6d/` (why #397 goes before stage 6C).

Only on the owner's computer, in `.artifacts/epic-334/overseer/` of the main checkout: `board.json` and `board.md` (every row with its reports in `tasks/`), `decisions.md` (Resume point and ADRs), `resume/` (texts of visits, old batches; nothing in them is still owed). In the worktrees under `.t3/worktrees/groundwork/`: the full raw evidence of #401, merged (`p401-1`) and of the experiment (`p-blocked`), and the working copies of the drafts. The worktree of `p406-1` holds old patches with the owner's private mail address, and `p428-1` holds copies of issue texts of the project beside its papers: never save those.

## 9. Rules that cost time when forgotten

- Every GitHub command in full: `node scripts/agent/token.mjs exec -- gh ...`. A refusal of the full form is a refusal of the action. A push stands alone on its line, without a word that begins with `+` or `-f`.
- Saved patches with `git apply --index`, never `git am`. Author and committer checked before each push.
- One Evidence row per criterion; body complete before ready; list the open PRs into `epic/334` before ready and before the merge.
- At most 2 test groups per session; `steps.test.mjs` takes 7 to 8 minutes; the edit-guard timing tests no longer fail under load where #599 is in the tree: on `main`, not yet on `epic/334`.
- Kimi has 4 places, shared with other projects of the owner. Gemini may review too.
- A PR to `main` that is ready merges by itself: keep it a draft until it may. Do not update or merge by hand what a lane does.
- `gh pr merge` in a repository with a merge queue arms a PR instead of refusing. `groundwork` has no queue since the switch.
- In the drill with the stand-in: no label, title edit or reopening on a PR that Gate has passed.

- Two labels on one PR: one after the other, not in the same second. A cancelled run can block the PR; rerun it.
- A push starts CodeQL, a change of base or "ready" does not. A sweep gives no verdict on a PR that has no result of Gate yet and changed in the last 30 minutes, as long as one can still come.
