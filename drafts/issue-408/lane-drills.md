# #408: runbook of the lane drills

Draft of 2026-12-26 against `epic/334` db512a5. Nothing has run. The lane code (#594, #404, #598, #601, #590, #405, #406) is not merged: log lines and orders below come from its drafts. **Compare each step with the merged code at the claim.** `[GAP ...]` marks a fact that is still to come.

- `D` = `wimdotgg/groundwork-drill`, `W` = `node scripts/agent/token.mjs exec --`, always from a clone of the drill. `SHA` = the full current head. Commands are written out with `$D` for reading only: type the repository name.
- Sessions: **S1** holds #408 and only reads and records. **S2**, a separate top-level session, claims and builds the drill tasks. **S3**, another one, reviews. A session never reviews its own PR.
- Owner visits V1 to V8 stand in `sitting.md`. No other step needs the owner.
- One lane is named at a time. One write to `main` at a time; the next step starts when the last one is read back.
- 15 minutes before an owner approval nobody pushes to that PR: Gate counts every head of that time as seen by the owner.
- Stop at once and ask for `GATE_SWEEP_LANES` to be emptied when: a lane that is not named writes, a PR merges red, unreviewed or unapproved, a write lands outside the drill, or a secret value shows in a log.

## Which branch of this runbook

| Result of #401 | What runs here |
|---|---|
| A8 passed | Lanes 1 to 6 as written |
| A8 passed, but the keeper may not write PRs with workflow changes (8.8 to 8.10) | The same. Every PR that changes or would bring in `.github/workflows/` is skipped with that reason: note one such line. No drill PR here touches a workflow |
| **A8 failed** | Section 0, "If A8 failed" in place of sections 1 to 6, then 7 and 8. The lane `release` falls away too, also when A10 passed: with a queue GitHub refuses its merge |
| A10 passed | Lane 3 as written |
| **A10 failed** | Lane 3 is replaced by "If A10 failed"; #406 then has only the first-push scan |

## Read before and after every step

```sh
W gh api repos/$D/commits/main --jq .sha
W gh pr view PR --repo $D --json headRefOid,baseRefName,mergeStateStatus,mergeable,author,reviews,statusCheckRollup,autoMergeRequest,mergedAt,mergedBy
W gh pr view PR --repo $D --json comments --jq '.comments[]|{login:.author.login,createdAt,body}'
```

A sweep by hand (the hourly one does the same):

```sh
W gh workflow run gate-sweep.yml --repo $D
W gh run list --repo $D --workflow gate-sweep.yml --limit 1 --json databaseId,event,status,conclusion,url
W gh run view RUN --repo $D --log
```

The job `choose` prints one line per open PR: chosen, or skipped with the reason. The job `act` runs only when `choose` handed over a step and prints what was written. Another sweep may be running by the schedule (minute 17): wait for it first.

## 0. Prepare (S1, S2; before V1)

1. #404, #598, #601, #590, #405, #406 and #403 are closed as completed; #401 has a result for A8 and A10; the drill is free.
2. **Before any write (AC1):** export and check. Save each output with its time.
   ```sh
   W gh api repos/$D/rulesets --jq '.[]|[.id,.name,.target,.enforcement,.updated_at]|@tsv'
   W gh api repos/$D/rulesets/ID
   W gh label list --repo $D --limit 100 --json name,color,description
   W gh api repos/$D --jq '{allow_auto_merge,allow_merge_commit,allow_squash_merge,allow_rebase_merge,allow_update_branch,delete_branch_on_merge}'
   W gh api repos/$D/environments --jq '.environments[]|{name,deployment_branch_policy}'
   ```
   The agent's token does not see bypass lists: the owner reads them in V1. Settings check: compare every field with the files at the refresh commit, one row per field: match, differ or unreadable. Each `differ` is repaired by the refresh or by V1, or gets a reason.
3. S2 opens the refresh PR: a drill Chore, branch `issue/N` from the drill's `main`, tree = the current `epic/334` plus the drill's own documents, minus the three probe workflows of #401. **Kept from the drill:** the two lines of the setup PR S of #401, the mode `active` and the client ID of the keeper, in every Gate workflow that reads them. The drill has neither as a variable. The job `act` of the lanes is new and needs the same client ID line. This variant costs the owner nothing; setting both as variables instead would cost about 10 clicks. Read the merged #401 first. In the same PR, because these paths are protected:
   - `.github/dependabot.yml`: a second block, `npm` in `/docs/drill-408/deps`, no groups, no cooldown;
   - `docs/drill-408/deps/package.json` and its lock file with three small packages without dependencies and without advisories: one a patch behind, one a minor, one a major.
   Never force. If `main` of the drill has commits that `epic/334` contradicts, stop: the issue then asks for a new repository.
4. Full suite, `scripts/verify`, `actionlint` and `zizmor` on that tree. S3 reviews. Gate then names what only the owner can lift: the size and, if it asks for it, each integrity path. Copy these lines, exactly as Gate prints them, into V1.
5. **Release setup,** there since the visits of #401: environment `release` with `RELEASE_APP_KEY` and `RELEASE_APP_CLIENT_ID`, and the repository variable `GROUNDWORK_READY` = `true` (set in its visit 3). Check before V1: the environment and its branch rule are readable; the variable shows by its effect, because `release-please.yml` on `main` no longer ends `skipped`; a missing key fails its token step.
6. **Two variables the drill does not have:** `GATE_SWEEP_LANES`, of the environment `main` (V2), and `GATE_MODE`, as a **repository** variable (V3). `release-sweep.yml` reads the second in the `if` of its first job, so the mode in the files does not reach it. V8 removes both.

**V1.** The owner approves the refresh and reads the bypass lists. Then S2 merges it (`W gh pr merge PR --repo $D --auto --squash`). Read back (AC1): no rule `merge_queue`; `strict_required_status_checks_policy` true; only `squash`; `Gate` from 5796650; code-owner review on; `CODEOWNERS` unchanged. Compare every field with the landed `main.json` and `epic-branches.json` on a fresh read. Nothing differs: that read-back is AC1, without an import. One field differs: the owner imports.

7. **All lanes off (AC1, #404 AC8):** `GATE_SWEEP_LANES` does not exist yet. One sweep: `choose` says that no lane is on, `act` does not run, nothing is written.
8. S2 creates Epic **E** (two children of type Feature with one new docs file each: C, and C2 for section 7; the plan names both), `epic/E` and the ready `plan/E` PR; S3 has nothing to do there. S2 also creates the standalone tasks of the table. Titles and bodies pass `validateTaskBody`.

| PR | Change | For |
|---|---|---|
| U1 | one new docs file, armed | update, armed |
| U2 | one new docs file, not armed, `fix` | update, unarmed; the patch release |
| U3 | the first line of `docs/drill-408/line.md` | conflict |
| R0 to R3 | one new docs file each: failing test, no review, review of an older head, draft | refusals |
| M1, M2 | one new docs file each | merge unarmed, armed |

Only docs under `docs/drill-408/`, so none of these needs the owner.

## 1. Lane `update`: behind base, conflict, missing signal

**Start:** V2 done (`GATE_SWEEP_LANES` = `update`, plan approved). U1, U2, U3 are ready, reviewed by S3 and pass Gate. S2 then merges one PR that adds another first line to `docs/drill-408/line.md`: all three are behind, U3 in conflict.

| # | Command or event | Must be seen |
|---|---|---|
| 1.1 | Sweep | Of the PRs that are behind, only the oldest, U1, gets a new head. Its parents: the old head, then a commit of `main`; author `wimdotgg-release[bot]`. U2: "one PR at a time". Nothing merges in this run |
| 1.2 | Sweep before U1's Gate answers | No update: U1 holds the lane |
| 1.3 | Wait | Fresh `Gate` on the new head, passed, with the review of S3 on the older head. GitHub's auto-merge merges U1: armed, without a queue |
| 1.4 | Sweep | U2 is updated and passes. It stays open, because the lane `merge` is off. S2 merges it: `W gh pr merge PR --repo $D --squash --match-head-commit SHA` |
| 1.5 | Sweep | U3: one comment with the cause and `say: continue #U3`, head unchanged, run green |
| 1.6 | Sweep again | No second comment; U3 is passed over |
| 1.7 | S2 runs `resume`, merges `origin/main` in by hand, pushes; S3 reviews | The new head is judged as usual: the stop held only for the old one |
| 1.8 | **Missing signal:** S2 opens a PR that deletes `.github/workflows/gate-signal.yml` and `ci.yml`, then a sweep | A failing `Gate` from 5796650 that names the missing signal and how to restore the file. Never merged, closed at the end |

**Undo:** the owner empties the variable. An update adds only a merge commit, so nothing has to be taken back; close a PR that should not go on.

## 2. Standalone refusals (any lane)

R0 to R3 are open and behind or current; run one sweep while `update` is named and one while `merge` is named, and read their lines. **Must be seen:** each is skipped with its own reason, no head changes, none merges (AC2). For R2, S2 pushes one commit after the review: Gate refuses the review of the older head.

## 3. Lane `release`

**Start:** after 1.4 `release-please.yml` has opened release PR **P1** by `wimdotgg-release[bot]`: the next patch version, notes with only U2. S2 has merged the approved plan, opened the landing **L** (`epic/E` to `main`) as a draft, and merged C and C2 into `epic/E` with the chained command of `AGENTS.md`; L is now ready with a `## Release notes` section and reviewed by S3.

| # | Command or event | Must be seen |
|---|---|---|
| 3.1 | Read P1 before V3. Nobody arms P1, so that only the keeper can have merged it. The release lane merges an armed PR that is `CLEAN` too | Gate refuses and names only the owner's approval, no second-agent review |
| 3.2 | **V3:** the owner approves P1 and L, sets the repository variable `GATE_MODE` = `active`, then the lane to `release` | A run of `release-sweep` before V3 is skipped |
| 3.3 | S2 merges one docs PR | P1 is `BEHIND`; its notes do not change |
| 3.4 | When `release-please.yml` has finished: `W gh workflow run release-sweep.yml --repo $D` | P1 updated by the keeper, not merged in this run; approval still counts |
| 3.5 | After a green Gate, the same command | P1 merged by the keeper; the run names the follow-on run |
| 3.6 | `W gh release view TAG --repo $D --json tagName,author,isDraft,isPrerelease,body`, `git ls-remote --tags https://github.com/wimdotgg/groundwork-drill.git TAG` | Tag and release by `wimdotgg-release[bot]`, on the merge commit of P1 |
| 3.7 | `W gh run list --repo $D --event release --limit 3` | A `deploy` run, skipped, because the drill does not deploy |

If the hourly run (minute 47) merges P1 before 3.3, the update is shown with P2 in lane 6. That nobody can move or delete a tag was proven in A10 (#401, 10.5); it is linked, not repeated.

**If A10 failed:** `release-sweep.yml` does not exist and lane `release` is never named. V3 has no lane for it: the owner approves P1 and merges it on its page; today's path makes tag and release. Record: owner-published releases stay. `lanes.mjs` then still says that a release PR waits for lane `release` (#406); correct that line in the PR of #408.

**Undo:** the owner empties the variable. An unwanted release: the owner deletes the release; the tag stays, because the tag rules forbid its deletion.

## 4. Lane `sync`: the Epic

**Start:** V4 (`sync`). L is approved, passes Gate and is behind since 3.5.

| # | Command or event | Must be seen |
|---|---|---|
| 4.1 | Sweep | `sync/E` with one merge commit by the keeper, parents: head of `epic/E`, then `main`; one PR `sync/E` into `epic/E` by the keeper. `epic/E` itself is unchanged |
| 4.2 | After `Gate (epic)`: sweep | Merged as a merge commit. L is current, keeps the approval of V3 and the review of S3; Gate passes |
| 4.3 | S2 merges a PR to `main` that changes the same line as C | L is behind and in conflict |
| 4.4 | Sweep | One comment on L with the cause and `say: continue #E`; no branch, no PR |
| 4.5 | S2 makes `sync/E` by hand, lists the file under `## Conflicts`, merges it with `--merge` (spec 7.1). S3 reviews L again | Gate now asks for a fresh owner approval: a conflict solved by hand voids it |

**Undo:** the owner empties the variable. A finished sync stays: it holds only `main`. A `sync/E` that the lane left open: close its PR and delete the branch.

## 5. Lane `merge`: landing, standalone

**Start:** V5 (`merge`, and the fresh approval of L). L is current and is the only PR ready to merge: the lane takes the oldest one, and any other merge would put L behind again. So S2 has merged or closed U3 before.

| # | Command or event | Must be seen |
|---|---|---|
| 5.1 | Sweep | L merged by the keeper: one squash, subject = its title and number, body = exactly its Release notes, perhaps with `Co-authored-by` lines of GitHub |
| 5.2 | S2: `W node scripts/agent/release.mjs E --merged --session ID` | The Epic handover; E stays open |
| 5.3 | M1 and M2 ready, reviewed, current; M2 armed: `W gh pr merge PR --repo $D --auto --squash` | M2 merges by itself, without a queue. M1 is behind now |
| 5.4 | S2 updates M1 with `W gh pr update-branch PR --repo $D`. Gate recomputes this clean merge, whoever made it, so the review of S3 still counts. After its Gate: sweep | M1, never armed, merged by the keeper. With M2 this is B12: both ways, no queue |
| 5.5 | Read the lines of R0 to R3 in the same log | Section 2 |
| 5.6 | A PR is armed while a rule blocks it, then the rule goes, then a sweep (D-151). **[GAP: only the owner can take a rule away. Decide at the claim which rule, and into which visit its clicks go]** | GitHub starts nothing by itself; the keeper merges it |
| 5.7 | An approved, reviewed and current PR with a red check that neither `checks.required` nor the rules of `main` name; read `mergeStateStatus`; sweep (D-157). **[GAP: choose the check at the claim; the old `PR metadata` can serve while it still runs]** | `UNSTABLE`; the keeper merges it, and its line says that a check which does not decide is not green |

**Undo:** the owner empties the variable. A merged PR is taken back by a revert PR, like any other.

## 6. Lane `dependency`, then the Epic release

**Start:** the three npm PRs of `dependabot[bot]` are open: DA (patch), DB (minor), DC (major). S3 has reviewed all three; DC has the owner's approval from V6 (`dependency`). Whether Dependabot looks right after the refresh is not documented: check for the PRs from the refresh on. None after two days: tell the overseer; a copy by the agent App is no proof here.

| # | Command or event | Must be seen |
|---|---|---|
| 6.1 | Before V6: read DC's Gate | It names the missing issue and the owner's approval |
| 6.2 | Three sweeps | One Chore issue per run, by the keeper, `Closes #N` on top of each PR body; the approval of DC still counts, because no head moved |
| 6.3 | One more sweep | No fourth issue: `W gh issue list --repo $D --state all --search "in:title take the update of PR" --json number,title,author` |
| 6.4 | Sweeps, one after each Gate | DA merged; DB behind, updated. No merge without a review of the current head |
| 6.5 | S2 merges a PR that changes DB's version line | DB in conflict after the keeper's update, so Dependabot does not rebuild it: one comment with its own WHY and NEXT (D-149): wait for Dependabot, or the owner comments `@dependabot recreate`. Record whether Dependabot already obeys the command in this comment |
| 6.6 | Sweeps | DC updated, approval kept, merged |
| 6.7 | `W node scripts/agent/review-queue.mjs --session ID` for S3 | Release PR P2 is not listed |

`majorApproval: off` is not drilled: the fixtures of #405 cover it, and it would cost one more protected PR.

**Epic release:** `release-please.yml` has opened **P2** after 5.1: the next minor version, notes with L. V7 approves it and sets `release`; then 3.4 to 3.7 again.

**Undo:** the owner empties the variable; an issue the lane opened stays as a record or is closed as not planned.

## 7. `gw status` (AC5)

Run `node scripts/gw.mjs status` and `--json` in the drill clone when each state exists; the order must be notices, answered, dead work, owner waits, and each item stands once.

| Item | How it comes about | Ready |
|---|---|---|
| Answered | S2 asks a question on a drill issue, label `needs-decision`, `release --decision`. The owner answers in V3 | after V3 |
| `stale-draft` | S2 claims a task and leaves it. Then the claim of the next task needs another session id | 4 h |
| `branch-without-pr` | A second session runs `claim` and is stopped before the PR; if that cannot be timed, push `issue/N` with a claim commit | 4 h |
| `stalled-pr` | R0, red and ready | 4 h after its last event |
| `stalled-green-child` | C2, green, left unmerged for four hours between V2 and V3. It merges before L is marked ready | before V3 |
| `approved-landing` | L between V3 and 5.1; when A8 failed, between V3 and F8 | 4 h after V3 |
| Never listed | An issue without a branch, an unanswered question, P1 before V3 (only under owner waits) | any time |
| GitHub outage | `GITHUB_API_URL=http://127.0.0.1:9 node scripts/gw.mjs status`: a closed port on this computer, so nothing is sent. Seen on 2026-12-26: `github-unreachable`, the local branches, exit 1 | any time |
| Sweep down | V7 disables `gate-sweep`; four hours later the notice names it. V8 enables it again | 4 h after V7 |

A real outage in the middle of a lane cannot be made on purpose. The fixtures of #404, #598 and #590 cover it; say so in the log.

## 8. First push with a secret in the older commit (C12, AC3)

`ci.yml` runs on a push to `main` only, so an ordinary first push starts no scan. S2:

1. From the drill's `main`, branch `probe/first-push`. Commit 1: `ci.yml` with `probe/first-push` under `push.branches`, and `docs/drill-408/secret.txt` with one synthetic value that gitleaks finds. Commit 2: deletes that file.
2. Before the push, prove both locally with the pinned gitleaks: `-1 HEAD` finds nothing, the whole range finds commit 1.
3. Push both at once: `W git push origin probe/first-push`. **Must be seen:** `before` is 40 zeroes, `security / gitleaks` is red and names commit 1, without printing the value.
4. If GitHub's push protection refuses the push: record it, never bypass it, take another synthetic form. Save run, SHAs and output, then `W git push origin --delete probe/first-push`.

## If A8 failed

`main.json` keeps the queue and strict updates off; V1 imports that file unless the live rules already equal it. In place of sections 1 to 6, in this order. "Enqueue" is `W gh pr merge PR --repo $D --auto --squash` by S2, for a PR that S3 has reviewed and Gate has passed.

| # | Step | Must be seen |
|---|---|---|
| F1 | V2: the owner approves the plan and names `merge`. S2 merges the plan, opens the landing L (`epic/E` to `main`) as a draft with a `## Release notes` section, then merges C and C2 with the chained command, marks L ready, and S3 reviews its head | Both tasks closed; C2 only after its four hours (section 7). Before V3 Gate refuses L only for the missing owner approval |
| F2 | U2 is ready, green and not armed; sweep | "No lane works in this run: `main` has a merge queue". `act` does not run, nothing is written |
| F3 | Enqueue U1, U2, M1 and M2 | Each merges through the queue with `Gate` on the merge group. Agents still enqueue (AC2) |
| F4 | R0 to R3: try to enqueue each | Refused, each for its own reason |
| F5 | 1.8, the missing signal | As there |
| F6 | U2 has made the patch release P1. V3: the owner answers the question, approves L and P1, and merges P1 | Tag and release by today's path; no lane, no `GATE_MODE` |
| F7 | L is behind: S2 makes `sync/E` by hand (spec 7.1), merges it with `--merge` | Clean sync, so the approval of V3 and the review of S3 still count. Then L stays unmerged until four hours after V3, and `gw status` shows it as `approved-landing` (section 7) before F8 |
| F8 | Enqueue L with `--subject "TITLE (#PR)" --body "NOTES"`; then `release.mjs E --merged` | One squash; the queue drops the notes (7.1 item 8) |
| F9 | S2 opens and links a Chore for DA, DB and DC. S3 reviews, V6 approves DC. Enqueue all three | Merged; DC only after the approval |
| F10 | V7: the owner approves and merges P2, the Epic release | As F6 |

V4 falls away, and V5 too: no conflict is made here. The log names the fallback: the sweep only reports, agents enqueue.

## Clean up

After V8: close U3, R0 to R3, the missing-signal PR, and DB when it is still open, with their issues; delete `probe/first-push` and leftover `sync/E`. The owner has removed both variables, `GATE_SWEEP_LANES` and `GATE_MODE`; the mode in the files stays `active`, and `GROUNDWORK_READY` stays. One ruleset per name. Keep the drill and its key until #389 has finished: it is the place to repeat a step.

## Owner time (AC6)

S1 reads it from timestamps, the owner confirms it in V8. For one ordinary PR and one Epic, before and after:
- **Clicks:** approvals, merges, labels and comments by the owner's account in the timeline.
- **Waiting:** from the moment only the owner was missing (last check or review) to their act, and from there to the merge.
- **Before:** [GAP: which PR and which Epic of the time before the sweep; proposal: PR #320 is a release PR and does not count, so take one protected-path PR on `main` and drill Epic #43]. **After:** M1 and E.
- Falls neither clicks nor waiting, Stage 6A waits for an owner decision (D408 in `drafts/shared/owner-steps.md`).
