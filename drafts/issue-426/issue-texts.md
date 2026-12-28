> Written to GitHub on 2026-12-28, joined with the later notes of the same day; the live issues win. Joined differently: #389 (the armed docs PR stays allowed, the three PRs into `epic/334`, D-172 wins over "four visits"), #427 (what follows it is #397, D-171) and #334.

# Issue texts, 2026-12-28 (p426-1)

For the recorder. Every old text stood exactly once in the live body, read 2026-12-28 at about 11:45Z (`updatedAt` beside each issue). The coordinating session agreed on 2026-12-28 (D-172, which replaces the place of #613 in D-146). After posting: `plan-lint 334` once.

**Links as well, not only text:** take the blocker #613 off #389, or `claim 389` refuses while #613 is open (AC of #613 waits for the switch). Add the blocker #613 to #427. Nothing else changes: #613 stays blocked by #426, #389 by #426, #427 by #389 and #620.

```sh
node scripts/agent/token.mjs exec -- gh issue edit 389 --remove-blocked-by 613
node scripts/agent/token.mjs exec -- gh issue edit 427 --add-blocked-by 613
```

## #426, the landing (2026-12-27T17:56:55Z)

### 426.1 AC7, last sentence

Old:
````text
Before the approval the owner reads that both variables are absent; after the merge the log of the first `gate` run on `main` says "Gate is off.", and the owner reads `GATE_SWEEP_LANES` again at the start of #389.
````

New:
````text
After the merge the log of the first `gate` run on `main` says "Gate is off."; only then the owner sets `GATE_MODE` to `shadow`, in the same visit, and the first sweep prints `GATE_SWEEP_LANES` as empty.
````

### 426.2 AC8

Old:
````text
- [ ] AC8 Before the owner approves this landing, the owner reads back the real keeper, the release App widened in #401, on its permission page and on its installation, as Contents, Issues, Pull requests and Checks read/write plus Actions and Metadata read, and groundwork's `main`-only environment with `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY`, created in the first visit of #401; read-back matches every grant, name and branch restriction without exposing the key. `GATE_MODE` and `GATE_SWEEP_LANES` remain absent as AC7 requires.
````

New:
````text
- [ ] AC8 Before the owner is asked to approve, the PR holds four proofs that an agent read: the grants of the real keeper, the release App, as Contents, Issues, Pull requests and Checks read/write plus Actions and Metadata read; a check that this App posted under its installation (#401); groundwork's environment `main`, for the branch `main` only; and the record of #401 that names its secret `KEEPER_APP_KEY` and its variable `KEEPER_APP_CLIENT_ID`. The key is not exposed. That it works is proven by the first sweep in `shadow` (#389).
````

### 426.3 Verification plan, AC7, first sentence

Old:
````text
AC7: Before the approval, have the owner read back `GATE_MODE` under **Settings → Secrets and variables → Actions → Variables** and `GATE_SWEEP_LANES` under **Settings → Environments → main** and require both absent. After the merge, link
````

New:
````text
AC7: After the merge, link
````

### 426.4 Verification plan, AC8

Old:
````text
AC8: The owner reads the App permission page, installation page and environment page aloud by name; compare every name and grant. Make no off-`main` run in groundwork.
````

New:
````text
AC8: Run `node scripts/agent/token.mjs exec -- gh api apps/wimdotgg-release --jq .permissions`, the same with `repos/wimdotgg/groundwork/environments` and with `repos/wimdotgg/groundwork/environments/main/deployment-branch-policies`; link step 8.16 and visit 1 of #401. Make no off-`main` run in groundwork.
````

### 426.5 Context, line "Owner"

Old:
````text
- Owner: read back the real keeper's grants (widened in #401), its installation and groundwork's `main` environment (created in #401), confirm that both Gate controls are absent, then read the owner view, set the two labels and approve. Then follow #389's activation sitting, and leave the release PR unmerged until #427 merges.
````

New:
````text
- Owner: read the owner view, set the two labels and approve; after the merge, when the agent has written "landed, Gate is off", set `GATE_MODE` to `shadow`. Then follow #389's visits, and leave the release PR unmerged until #427 merges.
````

### 426.6 Context, end: new note

Add:
````text
**Amended 2026-12-28, one visit without readings, and `shadow` at its end** (coordinating session, under the owner's delegation, D-172)
- An agent can read all that the owner was to read: the grants and the environment by API, the installation by a check that the App has posted. `GATE_MODE` shows in the list where the owner adds it. So AC7, AC8, their verification and the owner line changed. Where an older note here lets the owner read a page before the approval, this note wins.
- `shadow` comes after the merge and after the log says "Gate is off.", so AC7 holds at the merge. It moves here from #389 and saves a visit. It blocks nothing. Way back: delete `GATE_MODE`.
- Old end of AC7: "Before the approval the owner reads that both variables are absent; after the merge the log of the first `gate` run on `main` says "Gate is off.", and the owner reads `GATE_SWEEP_LANES` again at the start of #389."
- Old AC8: "Before the owner approves this landing, the owner reads back the real keeper, the release App widened in #401, on its permission page and on its installation, as Contents, Issues, Pull requests and Checks read/write plus Actions and Metadata read, and groundwork's `main`-only environment with `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY`, created in the first visit of #401; read-back matches every grant, name and branch restriction without exposing the key. `GATE_MODE` and `GATE_SWEEP_LANES` remain absent as AC7 requires."
- Tried again in a scratch clone with all drafts: no conflict, 223 files, 37,016 lines; the revert gives the old tree of `main` exactly. This is the last PR through the merge queue of `main`: `drafts/issue-426/order.md`.
````

## #389, the switch (2026-12-28T11:29:53Z)

### 389.1 Scope, second point

Old:
````text
- Prove Gate on this PR and on PR #333 or a small standalone Chore.
````

New:
````text
- Prove Gate on this PR, on `main` with #613, then on PR #333.
````

### 389.2 AC1

Old:
````text
- [ ] AC1 #426 is closed, the sync is merged and no other PR is open into `epic/334`.
````

New:
````text
- [ ] AC1 #426 is closed and its sync is merged. Until this PR has merged, no other PR is open into `epic/334`.
````

### 389.3 AC2

Old:
````text
- [ ] AC2 A clean shadow run on this repository is recorded before any rule changes.
````

New:
````text
- [ ] AC2 Before `active` and before any rule changes, a clean shadow run on this repository is recorded, with four right verdicts that the release App posted here with the key of this repository: a pass and a refusal for a PR to `main`, and a pass and a refusal for a PR to `epic/*`.
````

### 389.4 Verification plan, AC2

Old:
````text
link the clean run and observations before changing rules.
````

New:
````text
link the clean run and the four checks `Gate (shadow)` with App and title: #613 refused only for the owner's approval, #599 or a small docs Chore passed, this PR refused as a draft without evidence, then passed. Without all four stop before `active`.
````

### 389.5 AC5

Old:
````text
- [ ] AC5 PR #333 is recovered: the owner comments `@dependabot rebase`, every commit is Dependabot's, all five updates are minor or patch, and it merges on Gate with both reviews. Otherwise its outcome is recorded and a small standalone Chore proves `main`.
````

New:
````text
- [ ] AC5 `main` is proven by #613: its PR merges on `Gate` alone, with a second-agent review and the owner's approval. PR #333, or the PR of Dependabot that replaced it, is recovered: every commit is Dependabot's or a clean update from `main` that Gate recomputes, all updates are minor or patch, and it merges on Gate with both reviews. Otherwise its outcome is recorded.
````

### 389.6 AC8

Old:
````text
- [ ] AC8 The owner reads the bypass list of every ruleset and the result is recorded; `require_extra_approval_for_unattributed_changes: true`, declared for `main` and `epic-branches` since #370, is read back live on both.
````

New:
````text
- [ ] AC8 The `check` that ends the apply is green with 0 `unreadable` rows, so the bypass list of every ruleset equals its file; if it cannot read one, the owner reads that list. `require_extra_approval_for_unattributed_changes: true`, declared for `main` and `epic-branches` since #370, is read back live on both.
````

### 389.7 Verification plan, AC3

Old:
````text
for this PR and for PR #333 (or the standalone Chore) and link both check runs with their App.
````

New:
````text
for this PR and for the PR of #613 and link both check runs with their App.
````

### 389.8 Verification plan, AC5

Old:
````text
AC5: Inspect every PR #333 commit and all five update trailers. After the owner's Dependabot rebase comment, current-head owner approval and a different-session comment review, merge it on Gate; if recovery fails, record why and run the standalone Chore proof instead.
````

New:
````text
AC5: Link the merge of #613 with its `Gate` run, review and approval. For #333: open a standalone Chore and link it in the PR body, run `node scripts/agent/token.mjs exec -- gh pr update-branch 333`, inspect every commit and all update trailers, get a different-session comment review and the owner's approval, and let the lane `dependency` merge it; if recovery fails, record why.
````

### 389.9 Verification plan, AC8

Old:
````text
AC8: The owner opens every ruleset under Settings -> Rules -> Rulesets and reads its bypass list; record each list, then read
````

New:
````text
AC8: Read the group "admin-run summary" in the log of the apply run and require a passing `check` with 0 `unreadable` rows; then read
````

### 389.10 Context, activation order 1

Old:
````text
1. Set the repository variable `GATE_MODE=shadow` under **Settings → Secrets and variables → Actions → Variables**, run the sweep once and require a clean result.
````

New:
````text
1. `GATE_MODE=shadow` is set at the end of the landing visit (#426). Update every open PR to `main` once from its base, #333 too, run the sweep by hand and require a clean result.
````

### 389.11 Context, activation order 2

Old:
````text
The old three checks still decide. The owner comments `@dependabot rebase` on PR #333, which starts a new event there. Wait for a passing `Gate (epic)` on this PR and a posted `Gate` verdict on PR #333; a refusal that only lacks reviews is a verdict.
````

New:
````text
The old three checks still decide. Wait for a passing `Gate (epic)` on this PR and a posted `Gate` verdict on the PR of #613; a refusal that lacks only the owner's approval is a verdict.
````

### 389.12 Context, activation order 4

Old:
````text
4. Merge this PR into `epic/334` on Gate alone. Prove `main` with PR #333, or with a small standalone Chore if #333 cannot be recovered.
````

New:
````text
4. Merge this PR into `epic/334` on Gate alone, without `release 389 --merged`: this task stays open until AC8. Then prove `main` with #613, and sync it into `epic/334`.
````

### 389.13 Context, paragraph on #333

Old:
````text
For PR #333, the owner comments exactly `@dependabot rebase`; never use Update branch. Require Dependabot authorship on every commit, minor/patch classification for all five updates,
````

New:
````text
For PR #333, an agent updates the branch once; Gate recomputes that update and leaves its commit out (#570). Require Dependabot authorship on every other commit, minor/patch classification for all updates,
````

### 389.14 Context, "Depends on"

Old:
````text
Depends on / unlocks: blocked by #426; unlocks #427.
````

New:
````text
Depends on / unlocks: blocked by #426; unlocks #427. #613 is ready before the switch and merges inside this task, so it does not block it.
````

### 389.15 Context, line "Owner"

Old:
````text
Owner: set `GATE_MODE` under **Settings → Secrets and variables → Actions → Variables** and `GATE_SWEEP_LANES` under **Settings → Environments → main**, approve only the checked settings apply at #426's commit, and review PR #333's current head.
````

New:
````text
Owner, two visits: `GATE_MODE` = `active` under **Settings → Secrets and variables → Actions → Variables**, the approvals of the `check` run, of the settings apply at #426's commit and of #613; then the approval of #333 and `GATE_SWEEP_LANES` under **Settings → Environments → main**, one lane after the other.
````

### 389.16 Context, end: new note

Add:
````text
**Amended 2026-12-28, two visits, #613 as the proof on `main`, and the merge queue** (coordinating session, under the owner's delegation, D-172)
- **Visits:** `shadow` is set at the end of the landing visit (#426). Visit 1: `active`, `check`, the apply, #613. Visit 2: #333 and the lanes. Every step still waits for the agent's read-back. Page: `drafts/shared/owner-steps/389-switch-on.md`; order and clicks: `drafts/issue-426/order.md`; draft of this PR: `drafts/issue-426/389/389.patch`, all on the branch `drafts/334`.
- **Four verdicts in `shadow` (AC2)** come before `active`: the key in this repository is not proven yet, and this proves it. #613 has to be open and ready by then. When #599 is not ready within a day, a standalone docs Chore without a protected path takes its place; it stays open until visit 2.
- **A wrong verdict on #613 after the switch** means the way back named under Risk, at once: no exception, no bypass.
- **#613** merges after the switch, as the first PR to `main` on Gate alone, and before the lane `dependency` goes on. It no longer blocks this task. The clean sweep in `shadow` runs after this task was claimed; the code of #613 is not in it, and changes only a lane that is still off.
- **#333** needs no comment of the owner: an agent links a Chore, then updates the branch once. The session that reviews #613 reviews it, and the lane `dependency` merges it in visit 2. In this order, because the lane `dependency` opens an issue only while every commit is Dependabot's.
- **Bypass lists:** `check` reads them with the admin App and prints its whole table into the log. The run of 2026-11-22 had 88 rows and 0 `unreadable`. So the owner reads no list, unless that run names one.
- **The open point on the merge queue is settled.** `main` keeps its queue until the apply, with the old checks required. The apply writes the ruleset in one request: Gate becomes required and the queue goes in the same moment (#598). So a queue never waits for a result of the App here. Before the apply nothing may be armed or queued. That GitHub takes the queue out is seen in the closing `check`.
- **The way back** brings the old three checks and not the queue: `main` stays strict.
- **This task stays open after its PR has merged,** until the lanes are recorded. `release 389 --merged` runs then, not with the merge.
- Where an older note here says that the owner approves #613 with `shadow`, reads that `GATE_SWEEP_LANES` is absent, comments on #333 or reads the bypass lists, this note wins.
- Old AC2: "A clean shadow run on this repository is recorded before any rule changes."
- Old AC1: "#426 is closed, the sync is merged and no other PR is open into `epic/334`."
- Old AC5: "PR #333 is recovered: the owner comments `@dependabot rebase`, every commit is Dependabot's, all five updates are minor or patch, and it merges on Gate with both reviews. Otherwise its outcome is recorded and a small standalone Chore proves `main`."
- Old AC8: "The owner reads the bypass list of every ruleset and the result is recorded; `require_extra_approval_for_unattributed_changes: true`, declared for `main` and `epic-branches` since #370, is read back live on both."
````

## #613, the closed update (2026-12-26T23:42:18Z)

### 613.1 Context, second point

Old:
````text
- Start from `main` after #426 has landed. Merge before #389 switches the lane on.
````

New:
````text
- Start from `main` after #426 has landed and synced, beside #389. Merge right after #389 has switched the rules to Gate, and before it names the lane `dependency`.
````

### 613.2 Context, note of 2026-12-26 (D-146), first point

Old:
````text
- The owner approves this PR in the same visit in which `GATE_MODE` becomes `shadow` for #389. Shadow blocks nothing; the old three checks decide. After the merge, `main` is synced into `epic/334` before #389 is claimed.
````

New:
````text
- The owner approves this PR in the visit of the switch (#389), right after the apply: it is the first merge to `main` on Gate alone. So it is open, ready, reviewed by another session and up to date before the clean sweep in `shadow`, which judges it first. After the merge, `main` is synced into `epic/334`.
````

### 613.3 Context, end: new note

Add:
````text
**Amended 2026-12-28, after the switch** (coordinating session, under the owner's delegation, D-172)
- Old text of the first point of D-146: "The owner approves this PR in the same visit in which `GATE_MODE` becomes `shadow` for #389. Shadow blocks nothing; the old three checks decide. After the merge, `main` is synced into `epic/334` before #389 is claimed."
- Why: #389 needs a small PR to prove `main`, and this one needs the owner's approval anyway. That saves a visit and a second proof PR.
- The port of the draft to the new row is ready: `drafts/issue-426/613/` on the branch `drafts/334` (151 lines, 4 files).
````

## #427, the release (2026-12-28T11:30:14Z)

### 427.1 AC1

Old:
````text
including every unreadable field's owner-verification assignment and any vendored-action fallback.
````

New:
````text
including who verified every unreadable field, on `groundwork` the green `check` of #389 and elsewhere the owner, and any vendored-action fallback.
````

### 427.2 Outcome, last sentence

Old:
````text
This issue remains open until the owner merges the release PR and the release containing #426 is published.
````

New:
````text
This issue remains open until the release PR has merged on the owner's approval and the release containing #426 is published.
````

### 427.3 AC8

Old:
````text
- [ ] AC8 This issue is closed only once the owner has merged the release PR and the release containing #426 is published.
````

New:
````text
- [ ] AC8 This issue is closed only once the release PR has merged on the owner's approval and the release containing #426 is published.
````

### 427.4 AC9

Old:
````text
- [ ] AC9 After the release of AC8 is published, the owner adds `release` to `GATE_SWEEP_LANES` in environment `main`, and one run of `release-sweep.yml` on `main` with the lane on is linked; or the lane is named as off with the reason. Before the change it is read back that the live `main` ruleset has no merge queue and requires branches to be up to date.
````

New:
````text
- [ ] AC9 After the PR of this task has merged, the owner adds `release` to `GATE_SWEEP_LANES` in environment `main` and approves the release PR in the same visit; the run of `release-sweep.yml` that merges it is linked. Or the lane is named as off with the reason, and the owner merges the release PR by hand. Before the visit it is read back that the live `main` ruleset has no merge queue and requires branches to be up to date.
````

### 427.5 Verification plan, AC8

Old:
````text
AC8: After the owner merges the release PR, inspect it and run
````

New:
````text
AC8: After the release PR has merged, inspect it, its approval and who merged it, and run
````

### 427.6 Verification plan, AC8, last sentence

Old:
````text
Leave #427 open and #428 blocked until AC9; AC9 performs the handover and closure after the lane read-back or the off decision.
````

New:
````text
AC9 performs the handover and closure.
````

### 427.7 Verification plan, AC9, first sentence

Old:
````text
AC9: Require the release of AC8 published and run `node
````

New:
````text
AC9: Before the visit run `node
````

### 427.8 Verification plan, AC9, the run

Old:
````text
Otherwise, after the owner adds `release`, run `node scripts/agent/token.mjs exec -- gh workflow run release-sweep.yml --ref main`; require that its job `release` started and, without an open release PR, wrote nothing. Then run
````

New:
````text
Otherwise, after the owner has added `release` and approved, link the run of `release-sweep.yml` that a finished `gate` started and that merged the release PR; when none has started after 15 minutes, start it with `node scripts/agent/token.mjs exec -- gh workflow run release-sweep.yml --ref main`. When the release of AC8 is published, run
````

### 427.9 Context, line "Owner"

Old:
````text
- Owner: after this PR merges, merge the held release PR when satisfied and publish the release containing #426. Supply the release link for AC8; the conversion remains blocked until then.
````

New:
````text
- Owner: after this PR merges, add `release` to `GATE_SWEEP_LANES` and approve the held release PR when satisfied; that approval is the release. The App merges and publishes; the conversion remains blocked until then.
````

### 427.10 Context, end: new note

Add:
````text
**Amended 2026-12-28, one visit for the release** (coordinating session, under the owner's delegation, D-172)
- The owner names the lane `release` and approves the release PR in one visit. The hold stays: both happen only after this PR has merged and the agent has written "release may go". The first real release then proves the lane, and the owner presses no merge button. This replaces the order in the note "the lane `release`" of 2026-12-26.
- Before the visit the agent reads the newest `Gate` on that head: refused only for the owner's approval. It cannot pass before the approval; the lane merges only after it has passed.
- The lane takes only a `CLEAN` PR (D-158). When an old check beside the release PR is red, or A10 or the drill of the lane failed, the lane stays off and the owner merges by hand.
- Approval and merge fall on one UTC day, and nothing starts `release-please` between them. So the release PR is the only open PR to `main` that is not a draft, also none that needs no owner, and no session merges or starts anything until it has merged.
- Old AC9: "After the release of AC8 is published, the owner adds `release` to `GATE_SWEEP_LANES` in environment `main`, and one run of `release-sweep.yml` on `main` with the lane on is linked; or the lane is named as off with the reason. Before the change it is read back that the live `main` ruleset has no merge queue and requires branches to be up to date."
- Documents, log entry and release text are drafted: `drafts/issue-426/427/427.patch` and `release-text.md` on the branch `drafts/334`, with marks for what only the switch can show.
- Also blocked by #613, whose merge the log names.
````

## #599, the edit guard tests (2026-12-26T20:05:54Z)

### 599.1 Context, end: new note

Add:
````text
**Added 2026-12-28, its PR also serves #389** (coordinating session, under the owner's delegation, D-172)
- Claim it right after #426 has landed. Its PR is the one to `main` that Gate has to pass in `shadow` (#389, AC2): reviewed, green, no protected path. Leave it open, ready and unarmed until #389 names the lanes. It needs a size label first.
````

## #408, one correction (2026-12-28T11:31:43Z)

### 408.1 Note of 2026-12-26 (D-146), second point

Old:
````text
- The owner approves `#613` in the same visit in which `GATE_MODE` becomes `shadow`. Both may come before `#389` is claimed.
````

New:
````text
- The owner approves `#613` in the visit of the switch, right after the apply (corrected 2026-12-28); `GATE_MODE` becomes `shadow` at the end of the landing visit of `#426`.
````

### 408.2 Same note, third point

Old:
````text
names the two approvals since 2026-12-28, but not `#613`: add that at the claim.
````

New:
````text
names the two approvals since 2026-12-28; "the proof PRs of #389" there are the PRs of `#389` and `#613`.
````

## #334, the epic (2026-12-28T11:32:12Z)

### 334.1 Where things stand, row #613

Old:
````text
Port with three small conflicts (D-149), suite, review, the owner's approval in the visit that sets `shadow` (D-146), merge before #389 is claimed.
````

New:
````text
The port is ready. Claim beside #389, suite, review; the owner's approval in the visit of the switch, as the first merge to `main` on Gate alone.
````

### 334.2 Row #389

Old:
````text
| Notes for the claim ready; the runbook is `docs/overhaul/cutover-gate.md`. The condition of D-156 is met | Read both again; start the first sweep by hand (D-161); the visits of the owner. Open: a merge queue with results of the release App | #426, #613 |
````

New:
````text
| Draft of the PR and notes ready; the runbook is `docs/overhaul/cutover-gate.md`. The condition of D-156 is met; the merge queue goes with the switch itself | Start the first sweep by hand (D-161); two visits of the owner. The task stays open after its PR has merged, until the lanes are recorded | #426 |
````

### 334.3 Row #427

Old:
````text
| Notes for the claim ready; the texts for the documents are not written | Documents, log, release text, the owner | #389, #620 |
````

New:
````text
| Documents, log entry and release text drafted, with marks for what only the switch can show | Fill the marks, review, one visit of the owner | #389, #613, #620 |
````

### 334.4 Order, 5

Old:
````text
5. #426, #613, #389 and #427, one after the other, with a sync after #426 and after #613 (`drafts/issue-426/order.md`).
````

New:
````text
5. #426, #389 with #613 inside it, and #427, with a sync after #426 and after #613 (`drafts/issue-426/order.md`).
````

### 334.5 What the owner has to do, "Later"

Old:
````text
the landing #426, one visit, also from the phone: read four pages, apply `size-exception` and `integrity-exception`, approve; switching Gate on in #389, four short visits: the approval of #613 with `shadow`, `active`, the switch, the helpers one by one; the release in #427, one visit, and one minute for the lane `release`;
````

New:
````text
the landing #426, one visit, also from the phone, 12 clicks: apply `size-exception` and `integrity-exception`, approve, and after the merge `shadow`; switching Gate on in #389, two visits: `active`, the switch and #613 (15 clicks), then #333 and the helpers one by one (14 clicks); the release in #427, one visit, 9 clicks: the lane `release` and the approval;
````

### 334.6 Steps for a session, 4

Old:
````text
For #427 only, leave the task open after its PR merges until release publication meets AC8 and AC9 has settled the lane `release`; do not claim it again, and do only AC8 and AC9.
````

New:
````text
For two tasks, leave the task open after its PR merges: #389 until its lanes are recorded, #427 until release publication meets AC8 and AC9 has settled the lane `release`; do not claim them again, and do only what is left.
````

### 334.7 Decisions, new line at the end

Add:
````text
- 2026-12-28: Fewer visits from the landing to the release: 4 with about 50 clicks instead of 10 with about 84, counted, not clicked. Agents read what the owner was to read: the App's grants, the environment, the list of changes and the bypass lists, all in API answers and in the log of `check`. `shadow` is set at the end of the landing visit, after the merge. #613 merges right after the switch and proves `main`; #333 needs no comment of the owner. The owner names the lane `release` with the approval of the held release PR, so the App makes that release. The hold until #427 has merged and the lanes one after the other stay (changes D-136 and D-146; where either puts #613 before #389, this line wins). Before the switch the App has to post four right verdicts here in `shadow`; a wrong one on #613 afterwards means the way back. A merge queue with results of the release App never exists in `groundwork`: the switch makes Gate required and takes the queue out in one request (D-172).
````
