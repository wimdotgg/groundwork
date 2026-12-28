# #408: runbook of the lane drills

Draft of 2026-12-28, against the rebuilt #404, #598, #601, #590 and #406 and the contract of #405. None has merged and nothing here has run. `[GAP ...]` marks what only a merged task or a run can fill in; the list is in `claim-notes.md`. **Compare every row with the merged code at the claim.**

- `D` = `wimdotgg/groundwork-drill`, `W` = `node scripts/agent/token.mjs exec --`, always from a clone of the drill. `SHA` = the full current head. `$D` is for reading only: type the repository name.
- **S1** holds #408, starts sweeps by hand and records. **S2**, a separate top-level session, claims and builds the drill tasks. **S3**, another one, reviews. No session reviews its own PR.
- The owner's visits V1 to V3 stand in `sitting.md`. No other step needs the owner.
- **One lane is drilled at a time (D-168).** The variable names three lanes, then five, but only one of them has a ready PR. S3's review is the switch: a PR it has not reviewed is refused by Gate, so no lane takes it. The release lane needs no such review; its switch is the owner's approval. In `groundwork` itself #389 still switches the lanes on one by one.
- **Before each step S1 lists the open PRs:** `W gh pr list --repo $D --json number,title,isDraft,mergeStateStatus,reviews,autoMergeRequest`. A PR that another named lane could take is turned to draft by S2 first, and is made ready in its own section.
- One write to `main` at a time; the next step starts when the last one is read back.
- 15 minutes before an owner approval nobody pushes to that PR: Gate counts every head of that time as seen by the owner.
- **Brake of the agents,** without the owner: S2 turns the PRs to draft (`W gh pr ready PR --repo $D --undo`) and closes the release PR. Then ask the owner to delete `GATE_SWEEP_LANES`. Use it when an unnamed lane writes, a PR merges red, unreviewed or unapproved, a write lands outside the drill, or a secret value shows in a log.

## What starts a lane

| Start | By | Covers |
|---|---|---|
| Every finished run of `gate` | nobody; event `workflow_run` | a review, an approval, finished checks, a push to `main`. Starts a light `gate-sweep` and `release-sweep` |
| Every finished run of `release-please` | nobody; `workflow_run` | `release-sweep` only |
| `W gh workflow run gate-sweep.yml --repo $D --ref main` | S1 | a full sweep: a resolved thread, a missing signal, "no lane is on" |
| `W gh workflow run release-sweep.yml --repo $D --ref main` | S1 | only when no event came within ten minutes; record that |
| Schedule | GitHub, often hours late | the net. No step waits for it |

Naming a lane starts nothing, but any sweep after it may act at once, also a scheduled one or one that waits already. In a row marked **E** nobody starts anything: record the run of `gate`, the run it started with its event, and the times. If S1 or the schedule started the run that wrote, the lane is proven and its start by an event is not: repeat the row with another small docs PR, or for the release lane with P2.

## Read before and after every step

```sh
W gh api repos/$D/commits/main --jq .sha
W gh pr view PR --repo $D --json headRefOid,baseRefName,mergeStateStatus,mergeable,author,reviews,statusCheckRollup,autoMergeRequest,mergedAt,mergedBy
W gh pr view PR --repo $D --json comments --jq '.comments[]|{login:.author.login,createdAt,body}'
W gh run list --repo $D --workflow gate-sweep.yml --limit 5 --json databaseId,event,status,conclusion,createdAt,updatedAt,url
W gh run view RUN --repo $D --log
```

`choose` prints one line per open PR: chosen, or skipped with the reason. `act` runs only when `choose` handed over a step, and prints what was written. A light sweep has no job of `sweep` and posts no Gate result.

## 0. Prepare, before V1 (no owner)

1. #404, #598, #601, #590, #405, #406 and #403 are closed as completed, drill PR 146 and the clean-up of #401 are through, `v0.12.0` is out, and `GROUNDWORK_READY` is set.
2. **Before any write (AC1):** save each output with its time.
   ```sh
   W gh api repos/$D/rulesets --jq '.[]|[.id,.name,.target,.enforcement,.created_at,.updated_at]|@tsv'
   W gh api repos/$D/rulesets/ID
   W gh label list --repo $D --limit 100 --json name,color,description
   W gh api repos/$D --jq '{allow_auto_merge,allow_merge_commit,allow_squash_merge,allow_rebase_merge,allow_update_branch,delete_branch_on_merge}'
   W gh api repos/$D/environments --jq '.environments[]|{id,name,deployment_branch_policy}'
   ```
   Compare every field with the landed files: match, differ or unreadable. Read on 2026-12-28: `main` (30653299) and `epic-branches` (30653362) equal the files after #598 in every field the App can read, so **no import is needed**. Bypass lists are unreadable for the App. They were seen on the import forms on 2026-12-27 (step 0.4 of #401), and `updated_at` of both rulesets is still the second of their creation. If it has moved by then, or one field differs, V1 takes its extra part.
3. **`sweep-down`** (AC5): section 7, at any time before V3.
4. **The Epic:** use Epic 109. Its plan (PR 115) was approved on 2026-12-27 and `epic/109` still holds that version, so the owner approves no plan. S2 brings `main` into `epic/109` through `sync/109` (spec 7.1), opens the draft landing **L** (`epic/109` to `main`, title `feat(...)`, `## Release notes`), and creates two children under Epic 109, each one new docs file: C (Feature) and C2 (Chore, `docs`). C also puts its own first line into `docs/drill-408/epic-line.md`, which S2 has put on `main` before. Merge both with the chained command of `AGENTS.md`; C2 only after its four hours as `stalled-green-child` (section 7). Then L becomes ready. **S3 does not review L yet.** If Gate refuses the second landing of Epic 109, take a new Epic: its plan needs one more approval, in a visit before V1.
5. **The patch release P1:** S2 merges one `fix` PR (docs only, reviewed by S3). `release-please.yml` opens P1 by itself. Nobody arms it.
   **One UTC day:** the text of a release PR holds the date, and `release-please` pushes a new head when the text changes. So the first run after 00:00 UTC (02:00 SAST) ends the owner's approval of P1. On the day of V1 S1 first runs `W gh workflow run release-please.yml --repo $D --ref main`, checks the date in P1, and waits for Gate and the 15 minutes. V1 comes before 20:00 SAST. Between the approval and the merge of P1 only the refresh starts `release-please`; nobody else merges or starts it. **A new head appears on P1 all the same:** the approval is gone. S1 waits for Gate and the 15 minutes and asks the owner for one approval more, on the same day.
6. **The refresh PR:** a drill Chore, branch `issue/N` from the drill's `main`, tree = the current `epic/334` plus the drill's own documents, minus the three probe workflows of #401. Kept: mode `active` and the client ID of the keeper in every Gate workflow that reads them, now also in the job `act`; the two owner clicks for each variable are saved. `release-sweep.yml` stays untouched and reads the repository variable. In the same PR, because the paths are protected:
   - `.github/dependabot.yml`: a second block, `npm` in `/docs/drill-408/deps`, daily, no groups, no cooldown, commit prefix `build` as in the first block (so its PRs pass Gate and stay out of the notes); there `package.json` and its lock file with three small packages without dependencies or advisories, one a patch behind, one a minor, one a major;
   - more starts per hour (D-161): `cron: '2,17,32,47 * * * *'` in `gate-sweep.yml` and the same text in its test in `scripts/gate/sweep.test.mjs`. Drill only.
   Never force. If the drill's `main` has commits that `epic/334` contradicts, stop: the issue then asks for a new repository.
7. Full suite, `scripts/verify`, `actionlint` and `zizmor` on that tree. S3 reviews the refresh. Copy the size and integrity lines, exactly as Gate prints them, into V1.
8. **V1 is ready when** the refresh and P1 are refused only for the owner, L for the owner and the missing second-agent review, and none got a push in 15 minutes. Read once that `mergeStateStatus` of P1 is `BLOCKED`, not worse.

**V1.** The owner names `update,sync,release`, sets `GATE_MODE`, approves P1 and L, and the refresh last. The present sweep of the drill has no lanes, so the names do nothing before the refresh is on `main`. S2 then merges it: `W gh pr merge PR --repo $D --squash --match-head-commit SHA`. Read the rulesets back again.

## 1. Lane `release`, the patch release

Only P1 can be taken: L has no second-agent review, no other PR is ready. The refresh takes the place of the docs PR that had to be green before the lane is named: it merges after the naming, so P1 is behind before `release-sweep.yml` exists on `main`.

| # | Step | Must be seen |
|---|---|---|
| 1.1 | **E.** The refresh has merged | P1 `BEHIND`, notes and head unchanged. A run of `release-please`, then a `release-sweep` with event `workflow_run`: P1 updated by the keeper, not merged in this run; the approval still counts |
| 1.2 | **E.** Gate passes on the new head | A `release-sweep` right after that `gate`: P1 merged by `wimdotgg-release[bot]`; the run names the follow-on run. **`UNSTABLE` instead of `CLEAN`:** the lane waits, because a check that does not decide is red (D-158); rerun that check |
| 1.3 | `W gh release view TAG --repo $D --json tagName,author,isDraft,isPrerelease,body`, `git ls-remote --tags https://github.com/wimdotgg/groundwork-drill.git TAG` | Tag and release by `wimdotgg-release[bot]` on the merge commit of P1; the notes hold only the `fix` |
| 1.4 | `W gh run list --repo $D --event release --limit 3` | A `deploy` run, skipped, because the drill does not deploy |

That nobody can move or delete a tag was proven in #401, 10.5; it is linked, not repeated.

**Way back:** the owner takes `release` out of the variable. An unwanted release: the owner deletes the release; the tag stays, because the tag rules forbid its deletion.

**If A10 failed** (10.7 and 10.8 of #401 are open): `release-sweep.yml` does not exist and `release` is never named. The owner approves P1 in V1 and P2 in V3 and merges both there; today's path makes tag and release. The log records that owner-published releases stay. `lanes.mjs` then still says that a release PR waits for lane `release` (#406): correct that line in the PR of #408.

## 2. Lane `update`

S2 opens these from the new `main`, each a standalone Chore with one docs file under `docs/drill-408/`, so none needs the owner. S3 reviews only when a row says so.

| PR | Change | For |
|---|---|---|
| U1 | new file, armed by S2: `W gh pr merge PR --repo $D --auto --squash` | update, armed |
| U2 | new file, not armed | update, unarmed; lane `merge` off |
| U3 | the first line of `docs/drill-408/line.md` | conflict |
| T | another first line there | puts the other three behind |
| R0 to R3 | new file each: a failing test; no review; a push after the review; a draft | refusals |
| N | deletes `gate-signal.yml` and `ci.yml`; never merged | missing signal |

| # | Step | Must be seen |
|---|---|---|
| 2.1 | S3 reviews U3 while it is current | Gate passes. The light sweep says that lane `merge` is off, and writes nothing: a lane that is not named |
| 2.2 | **E.** S3 reviews T; S2 merges it with `W gh pr merge PR --repo $D --squash --match-head-commit SHA` | The push of T starts `gate` and then a sweep: one comment on U3 with WHAT, WHY and NEXT, the cause and `say: continue #U3`; head unchanged, run green |
| 2.3 | **E.** S3 reviews U1, then U2 | U1, the older one, gets a new head by the keeper: parents the old head, then `main`. U2: "one PR at a time". Nothing merges in this run |
| 2.4 | **E.** Gate passes on U1 | The review on the older head still counts. GitHub's auto-merge merges U1: armed, without a queue (B12) |
| 2.5 | **E.** The push of U1 | U2 is updated and passes. It stays open, because lane `merge` is off. S2 merges it as in 2.2 |
| 2.6 | S1 starts a full sweep; while it runs, S3 reviews R0 | Both sweeps end, none is cancelled, no two `act` jobs overlap (D-167). No second comment on U3 |
| 2.7 | S2 runs `resume` on U3, merges `origin/main` in by hand, pushes; S3 reviews | The new head is judged as usual: the stop held only for the old one. Then S2 turns U3 to draft until 4.7, or lane `update` takes it in section 3 |
| 2.8 | Read R0 to R3 in the same logs | Each skipped with its own reason, no head changed, none merged. R2: Gate refuses the review of the older head (AC2) |
| 2.9 | S1 starts a full sweep 30 minutes after N was opened | A failing `Gate` from 5796650 on N that names the missing signal and how to restore the file. N is closed at the end |

**Way back:** the owner takes the name out. An update adds only a merge commit; close a PR that should not go on.

## 3. Lane `sync`: the Epic

L has the owner's approval from V1 and is behind.

| # | Step | Must be seen |
|---|---|---|
| 3.1 | Four hours after V1, before 3.2: `gw status` | L as `approved-landing` (section 7) |
| 3.2 | **E.** S3 reviews L; Gate passes | `sync/109` with one merge commit by the keeper, parents: the head of `epic/109`, then `main`; one PR into `epic/109` by the keeper. `epic/109` itself is unchanged |
| 3.3 | **E.** `Gate (epic)` passes on it | Merged as a merge commit. L is current and keeps the approval of V1 and the review of S3. The sweep says that lane `merge` is off |
| 3.4 | **E.** S2 merges X, which changes the first line of `docs/drill-408/epic-line.md` on `main` | L behind and in conflict. One comment on L with the cause and `say: continue #109`; no branch, no PR |
| 3.5 | S2 merges a PR that takes X back | The conflict is gone. L is still left alone: the stop holds until its head changes |
| 3.6 | S2 makes a clean `sync/109` by hand and merges it with `--merge` (spec 7.1) | New head on L; the approval of V1 and the review of S3 still count, and Gate passes. No second approval |

Taking X back in 3.5 saves the owner a second approval of L. That a conflict solved by hand ends the approval is not shown here; the tests of #588 cover it.

**Way back:** the owner takes the name out. A finished sync stays: it holds only `main`. A `sync/109` that the lane left open: close its PR and delete the branch.

**V2** comes when 3.6 is read back, the three Dependabot PRs are open, and row 5.1 is done. Before it S2 turns DA, DB and DC to draft, so that lane `dependency` has no PR until section 5; an approval counts on a draft too. S2 also opens M3, one new docs file, current; S3 reviews it. The owner comments on one line of M3, names all five lanes, then approves DC.

## 4. Lane `merge`: landing, standalone, unstable, armed

| # | Step | Must be seen |
|---|---|---|
| 4.1 | The owner has named `merge`. The approval of DC right after it starts a sweep; a scheduled one may come first, and either is right | L merged by the keeper: one squash, subject = its title and number, body = exactly its Release notes, perhaps with `Co-authored-by` lines of GitHub. Record which run did it and its event. The proof of the start by an event is 4.5, not this row |
| 4.2 | Read L as it stood before 4.1 | `UNSTABLE`: `PR metadata` is red, because Epic 109 has no `accepted` label, and it neither stands in `checks.required` nor in the rules of `main`. The line of the run says "beside a check that does not decide and is not green" (D-157). If L was `CLEAN`, take a standalone PR beside such a red check: `[GAP 408-26: which check]` |
| 4.3 | `W node scripts/agent/release.mjs 109 --merged --session ID` by S2 | The Epic handover; Epic 109 stays open |
| 4.4 | **Armed while a rule blocks (D-151).** The open thread of the owner blocks M3 (`required_review_thread_resolution` in `main.json`). First read: M3 `BLOCKED`, or updated by the keeper after 4.1 and then `BLOCKED`; no lane merges it. S2 arms it: `W gh pr merge PR --repo $D --auto --squash`, then resolves the thread with `resolve-thread`. No event follows a resolved thread, so S1 starts a full sweep after ten minutes | GitHub does not start the armed merge; the keeper merges M3. **GitHub merges it by itself:** then this rule does not show the fault of D-151. Record it; #389 shows it (`live-steps-389.md`, step 5) |
| 4.5 | **E.** After M3 has merged, S2 opens M1 and M2 (one docs file each, unarmed, current); S3 reviews both, one right after the other | The review alone leads to the merge of the first (B12, unarmed). Its push leads to the update of the second and then to its merge |
| 4.6 | M5, armed by S2 before S3 reviews it, current | It merges without a queue. Record who merged it: GitHub's auto-merge, or the keeper; both can win. "GitHub merged it first" is a skip, not a stop |
| 4.7 | U3 ready again | Updated and merged like any other |

**Way back:** the owner takes the name out. A merged PR is taken back by a revert PR. An armed PR: `W gh pr merge PR --repo $D --disable-auto`. M3 holds lane `update` while it is open after an update, so nothing else starts before it has merged; close it if it does not.

## 5. Lane `dependency`

DA (patch), DB (minor) and DC (major) are the PRs of `dependabot[bot]` for `docs/drill-408/deps`. When Dependabot looks after the refresh is not documented: none after two days, tell the overseer. A copy by the agent App is no proof here.

| # | Step | Must be seen |
|---|---|---|
| 5.1 | Before V2, read Gate on DC | It names the missing issue and the owner's approval |
| 5.2 | **E.** S2 makes DA, DB and DC ready; S3 reviews none of them yet | One Chore issue per run, by the keeper, and `Closes #N` on top of each PR body. The edited body starts the next `gate`. The approval of DC still counts, because no head moved |
| 5.3 | S1 starts one more sweep: `W gh issue list --repo $D --state all --search "in:title take the update of PR" --json number,title,author` | No fourth issue |
| 5.4 | **E.** S3 reviews DA, then DB | DA merged; DB behind, updated. No merge without a review that covers the head |
| 5.5 | As soon as DB has its new head, S2 turns DB to draft, merges a PR that changes DB's version line, and marks DB ready; S1 starts a sweep | DB in conflict after the keeper's update, so Dependabot does not rebuild it: one comment with its own WHY and NEXT (D-149). Record whether Dependabot obeys the command in this comment |
| 5.6 | **E.** S3 reviews DC | DC updated, approval kept, merged |
| 5.7 | `W node scripts/agent/review-queue.mjs --session ID` for S3 | The release PR P2 is not listed |

`majorApproval: off` is not drilled: the fixtures of #405 cover it.

**Way back:** the owner takes the name out; an issue the lane opened stays as a record or is closed as not planned.

## 6. The Epic release, and all lanes off

1. `release-please.yml` has opened **P2** after 4.1: the next minor version, with L in its notes. As the last merge before V3 S2 merges a `fix` PR, so that P2 is rebuilt on the head of `main` and is current. **The rule of 0.5 holds here too:** P2 carries the date of the day of V3, no `release-please` runs between the approval and the merge, so S2 merges nothing in that time.
2. **V3.** The owner approves P2. **E:** P2 merged by the keeper, then the commands of 1.3 and 1.4 again: tag and release by `wimdotgg-release[bot]` on the merge commit of P2, the next minor version, and notes that hold L (feature), the last `fix`, and no other entry.
3. The owner answers the question of section 9, sees the release, and deletes `GATE_SWEEP_LANES`.
4. **All lanes off (AC1, #404 AC8):** M4, one docs file, is opened and reviewed only after the deletion, so it is ready, green and current. S1 starts one full sweep: "GATE_SWEEP_LANES turns on no lane", `act` does not run, M4 is untouched. S2 merges M4 with the command of 2.2.

`GATE_MODE` stays: without a lane `release-sweep` writes nothing, and the mode of the other workflows stands in the drill's files.

## 7. `gw status` (AC5)

Run `node scripts/gw.mjs status` and `--json` through `W` in the drill clone when each state exists. The order is notices, answered, dead work, owner waits, and each item stands once.

| Item | How it comes about | When |
|---|---|---|
| Sweep down | Nothing is switched off. The reader takes its time from `collectStatus({ now })`: a five-line script outside the repository calls it on the drill's real runs with the clock set 24 hours ahead. Say in the log that the clock was moved. A failed sweep that happens during the drills is the better proof: save it | any time |
| Sweep alive | After a full sweep by hand: no notice. A light sweep changes nothing | after 2.6 |
| `stalled-green-child` | C2, green and unmerged for four hours | before V1 |
| `stale-draft` | S2 claims a task and leaves it. The next claim needs another session id | 4 h |
| `branch-without-pr` | A second session runs `claim` and is stopped before the PR; if that cannot be timed, push `issue/N` with a claim commit | 4 h |
| `stalled-pr` | R0, red and ready | 4 h after its last event |
| `approved-landing` | L, between V1 and 3.2 | 4 h after V1 |
| Never listed | An issue without a branch, the unanswered question of section 9, P2 before V3 (only under owner waits) | before V3 |
| Answered | The owner's answer in V3. Keep the stale draft and the branch without a PR until then, so that one output shows the order | after V3 |
| GitHub outage | `W env HTTPS_PROXY=http://127.0.0.1:9 node scripts/gw.mjs status`: the token is fetched first, then every call goes to a closed port on this computer. The notice must name the refused connection, not a missing token. Seen on 2026-12-28: `github-unreachable`, "proxyconnect tcp: dial tcp 127.0.0.1:9", the local branches, exit 1 | any time |

**What tells that the sweep is alive:** the newest full sweep, by schedule or by hand, is green and younger than 24 hours. A light sweep does not count: it judges no head again and posts no Gate result, so it can be green while the job that judges and posts is broken. A full sweep also runs `choose` and `act`, so it covers what the light one does. Known limit: a light sweep that fails gives no notice; its red run and the comment on the PR show it.

**More starts per hour (D-161):** S1 counts the runs with event `schedule` from the refresh to V3 and notes planned and real starts and the longest gap, beside the 2 runs in the first 14 planned hours with one start per hour. If four starts an hour do not clearly shorten the longest gap, the cron line stays as it is. If they do, name the change to the overseer: the workflow is not in Touches here.

A real outage in the middle of a lane cannot be made on purpose. The tests of #404, #598 and #590 cover it; say so in the log.

## 8. First push with a secret in the older commit (C12, AC3)

`ci.yml` runs on a push to `main` only, so an ordinary first push starts no scan. S2:

1. From the drill's `main`, branch `probe/first-push`. Commit 1: `ci.yml` with `probe/first-push` under `push.branches`, and `docs/drill-408/secret.txt` with one synthetic value that gitleaks finds. Commit 2: deletes that file.
2. Before the push, prove both locally with the pinned gitleaks: `-1 HEAD` finds nothing, the whole range finds commit 1.
3. Push both at once: `W git push origin probe/first-push`. **Must be seen:** `before` is 40 zeroes, `security / gitleaks` is red and names commit 1, without printing the value.
4. If GitHub's push protection refuses the push: record it, never bypass it, take another synthetic form.

**Way back:** save run, SHAs and output, then `W git push origin --delete probe/first-push`.

## 9. Owner time (AC6)

S1 reads it from timestamps. S2 puts the two rows below into a drill issue, asks "Are these numbers right?", sets `needs-decision` and runs `release --decision`. The owner's answer in V3 confirms the numbers and is the answered item of section 7.

- **Clicks:** approvals, merges, labels and comments by the owner's account in the timeline.
- **Waiting:** from the moment only the owner was missing (last check or review) to their act, and from there to the merge.
- **Before:** `[GAP 408-22: one protected-path PR on main and drill Epic 43, both from before the sweep; PR #320 is a release PR and does not count]`. **After:** M1, and Epic 109 with L.
- If neither clicks nor waiting falls, Stage 6A waits for an owner decision.

## Clean up

After V3: close N, R0 to R3, DB when it is still open, and the stale tasks with their issues; delete `probe/first-push` and a leftover `sync/109`. Epics 109 and 110 stay open: only the owner closes an Epic, and nothing waits for it. `GATE_MODE` and `GROUNDWORK_READY` stay. Keep the drill and its keys until #389 has finished: it is the place to repeat a step.
