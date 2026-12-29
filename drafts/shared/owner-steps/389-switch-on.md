# Switch Gate on

> **Visit 1 is done, 2026-12-29, 19:02Z to 19:18Z, a record.** The owner decided at about 19:00Z; an agent did the clicks on that decision, and the one identity check, in 1.1, was the owner's. The list in 1.2 showed exactly the four expected changes. #651 did not merge by itself, so #647 needed no update before its approval in 1.4: that sentence is over. The way back was not run. **Next is visit 2.** The session of #389 is still revising it; the page that comes with the question counts.

Two visits in the browser, not the GitHub app. Phone or computer.

| Visit | Your time | Clicks | Starts when the agent writes |
|---|---|---|---|
| 1. The switch | about 25 minutes: 5 of yours, the rest waiting | 11, and 4 links to open | "visit 1 is ready" |
| 2. The helpers, and two repairs | about 25 minutes, most of it waiting; then a wait before 2.6 and one of about an hour before 2.7 | 21 | "the switch is recorded, PR `<333>` is reviewed, and #638 and #639 are built and reviewed, or 2.6 and 2.7 come on another day" |

**You may stop after every step, also overnight;** each step says how it is then and how to go back. Go on only when the agent has answered. Visit 2 may follow visit 1 at once.
Stop and tell the agent when a page shows something other than "You see".
GitHub may ask you to confirm who you are, most likely in 1.1, where you change a setting; it can happen at any step. If an agent does the clicks for you, do that in the browser inside T3 Code: a confirmation in your own Chrome or Edge does not count there.

**You or an agent.** With your yes for visit 1, an agent can do every click of 1.1 to 1.4 in the browser where you are signed in. The confirmation of who you are stays yours. Your yes covers these four steps only and ends after 1.4.
**Only you judge:** whether the switch goes on after the list in 1.2, and whether #613 may change Gate's own files in 1.4.

Done before: Gate has judged every open pull request for a trial since the landing. With the App's key it gave a right "passed" and a right "refused" for `main`, and a right "refused" for an Epic; the agent writes "visit 1 is ready" only when the right "passed" for an Epic is there too.

## Visit 1: the switch

**1.1** [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → pencil at `GATE_MODE` → `active` → **Update variable**.
You see: `GATE_MODE` with `active`.
**Starts by itself:** Gate writes its real result on pull requests. The old checks still decide, and nothing is merged by it. An issue **Settings drift** appears: leave it alone, the agent looks after it.
Undo: delete `GATE_MODE`. No rule has changed yet.
**If you stop here:** the old checks decide, as today.
**Wait about 5 minutes** for "Gate passed". The agent starts Gate over all open pull requests (about 2 minutes) and reads three results: [#648](https://github.com/wimdotgg/groundwork/pull/648) passed for `main`, [#649](https://github.com/wimdotgg/groundwork/pull/649) passed for the Epic, [#647](https://github.com/wimdotgg/groundwork/pull/647) lacks only your approval. Without a pass the switch would keep the old checks, so do not go on before this message.

**1.2** A run that only reads: [52592119955](https://github.com/wimdotgg/groundwork/actions/runs/52592119955) → compare in the summary of `plan`: **Op** `check`; **Target** `wimdotgg/groundwork`; **Ref** `none`; **Args** `{}`. One differs: do not approve, tell the agent. Then → **Review deployments** → tick **admin** → **Approve and deploy**.
You see: the run ends red. Red is right here: it means "something differs". It changes nothing, so there is no undo.
**Starts by itself:** nothing.
**If you stop here:** nothing has changed since 1.1.
**Wait about 3 minutes** for the agent's list of everything the switch will change. Expected are these four, and nothing else:
- **main** requires `Gate` instead of the three old checks, and wants branches up to date
- **main** loses its merge queue
- **epic-branches** requires `Gate (epic)` instead of the three old checks
- a new rule for the workflow `protected-labels`: only issues and pull requests can start it

Anything else on the list: stop here.

**1.3** The switch: [52592640278](https://github.com/wimdotgg/groundwork/actions/runs/52592640278) → compare: **Op** `apply-settings`; **Target** `wimdotgg/groundwork`; **Ref** `9fde843e87bbbce49e6fac2cd2c71b89d54f5583`; **Args** `{}`. One differs: do not approve, tell the agent. Then → **Review deployments** → tick **admin** → **Approve and deploy**.
You see: a green run after about 3 minutes. From now on Gate decides.
**Starts by itself:** GitHub refuses a merge without Gate's yes. Nothing else merges by itself yet, with one exception: the small repair [#651](https://github.com/wimdotgg/groundwork/pull/651) waits on purpose, to see whether GitHub merges it by itself once the rules change. Both answers are fine.
Undo: tell the agent "back". It sends a second run with the same entries, but **Args** holds `"requiredChecks":"old"`. Approve it (3 clicks, about 5 minutes with the reading), and the old checks decide again.
**If you stop here:** Gate decides. PRs merge when a session merges them, not by themselves; only #651 may.
**Wait about 10 minutes** for "the new rules are right, #613 can go". The agent has read every field, the bypass lists too, and has watched #651. If #651 merged, the agent first brings #647 up to date, about 3 minutes more. So approve in 1.4 only after this message, not before.

**1.4** The first merge to `main` under Gate, a small clean-up for Gate itself: [#647, files](https://github.com/wimdotgg/groundwork/pull/647/files) → **Submit review** (top right) → **Approve** → **Submit review**. 
**What you approve:** groundwork opens an issue for each update that Dependabot offers. When that update is merged or closed, the hourly run may close the issue itself, with a comment that says why. It closes only issues that it opened itself, that nobody edited or worked on, and that no other open pull request closes. Nothing changes at once: this is off until you name the helper `dependency` in visit 2.
You see: "approved these changes"; about 3 minutes later **Gate** is green, and the agent merges.
**Starts by itself:** Gate judges the PR again.
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back"; it sends a PR that reverts it. An issue that was closed wrongly: reopen it.
**If Gate gives a wrong answer here,** the agent writes "back" to you and sends the run of "If something goes wrong". There is no other way out: do not use your rights as administrator to merge.
**If you stop here:** the switch is complete. You need not wait for the merge.

## What changes for you from that day on

- **One check instead of three.** On a pull request you look at **Gate** (into `main`) or **Gate (epic)**. Green: the rules are kept. Red: its text says what is missing and who does what next.
- **Old checks may be red beside a green Gate.** They still run for a while and decide nothing.
- **Your approval stays yours.** Protected files, releases and landings wait for you as before. What is new: a pull request to `main` cannot merge without a review by a second agent. Until now that was only a written rule. Release pull requests are the exception: they need your approval only.
- **A new commit takes your approval away.** You approve again; a plain update from the branch it goes into does not count as new.
- **No merge queue.** A pull request has to be up to date with the branch it goes into, `main` or that of its Epic; the agent does that.
- **GitHub shows you, as administrator, a way to merge past the rules.** Do not use it, also not when Gate looks wrong or slow: tell the agent.
- **To stop a pull request at once,** turn it back to draft (**Convert to draft**, on the right under **Reviewers**). Closing it is not enough. Taking back an approval of an exception works only after Gate has judged again, a minute or so later.
- **Nothing merges by itself** until you name the helpers in visit 2, except #651.

## Visit 2: the helpers, one after the other

**2.1** Updates of the actions we use: `<LINK PR 333/files, or the PR that replaced it>` → **Submit review** → **Approve** → **Submit review**.
You see: "approved these changes". Nothing merges yet: its helper comes last, in 2.5. While it is open, GitHub offers no big updates of these actions; expect some in the weeks after, each a pull request that needs your approval. The agent has had it reviewed; you need not write a comment there.
Undo: **Submit review** → **Request changes**.
**If you stop here:** the PR waits.

**2.2** [Environment main](https://github.com/wimdotgg/groundwork/settings/environments/32310914723/edit) → **Add environment variable** → name `GATE_SWEEP_LANES` → value `merge` → **Add variable**.
You see: `GATE_SWEEP_LANES` with `merge`.
**Starts by itself:** from now on a pull request to `main` that is ready, green and up to date is merged within minutes, without a session. Those of Dependabot wait for 2.5, releases for a later helper. One that is behind is first brought up to date and judged again: in the practice repository 6 min 38 s from the approval to the merge. So approve only what may go. The agent has #599 ready, which needs no approval of yours: it is the first one.
**Wait** for "clean", about 5 minutes.

Then on the same page, pencil at `GATE_SWEEP_LANES` → the new value → **Update variable**, and wait for "clean" each time:

| Step | Value | The new helper |
|---|---|---|
| **2.3** | `merge,update` | updates one approved PR that is behind |
| **2.4** | `merge,update,sync` | brings `main` into an Epic whose landing you have approved |
| **2.5** | `merge,update,sync,dependency` | handles the updates of Dependabot; it now takes the PR of 2.1, about 10 minutes |

You see: the value you typed. **Starts by itself:** the helpers you have named, whenever Gate has finished a judgement.
If the agent leaves a helper out because its test in the practice repository failed, take the value it sends. Never add `release` here.
Undo: put the previous value back. All off: the bin beside `GATE_SWEEP_LANES` → confirm. A run that has already started may finish its one step.
**If you stop after any of these steps:** the helpers you have named go on working, the others stay off.

**2.6** A repair of groundwork's own tests (#638), so that they pass in every project. **Start when the agent writes "#638 is reviewed and up to date".** Its pull request can open only after 2.2, so this step may come a few hours after 2.5, or on another day, also from the phone.
`<LINK PR 638/files>` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes".
**Starts by itself:** Gate judges the PR again, and the helper `merge` merges it within minutes.
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back"; it sends a PR that reverts it.
**If you stop before this step:** the helpers go on working. Only the release has to wait for it.

**2.7** A repair of Gate, the inbox and the update command (#639): a project may keep its list of file owners in any place where GitHub looks. **Start when the agent writes "#639 is reviewed and up to date".** Its pull request can open only when #638 has merged, so expect about an hour after 2.6, or do it on another day, also from the phone.
`<LINK PR 639/files>` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes".
**Starts by itself:** Gate judges the PR again, and the helper `merge` merges it within minutes. From then on the new Gate decides here too; this repository keeps its list in the usual place, so nothing changes for you.
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back"; it sends a PR that reverts it.
**If you stop before this step:** the helpers go on working. Only the release has to wait for it.

## If something goes wrong

| What you see | What you do | Time |
|---|---|---|
| Anything odd before 1.3 | Delete `GATE_MODE`. Nothing else has changed | 1 minute |
| The run of 1.3 is red | Nothing. The agent reads the rules first: most faults leave the old checks in force | 5 minutes |
| After 1.3 Gate says no although all is right, or yes too early | Tell the agent "back" and approve the run it sends: **Args** `{"requiredChecks":"old"}`, the same **Ref** as in 1.3. When it is green, delete `GATE_SWEEP_LANES` first, if it exists, and `GATE_MODE` second | 5 minutes |
| After 1.3 Gate says nothing at all | The agent starts it by hand once. Still nothing after 30 minutes: the same way back. It works without Gate and without Gate's key | 35 minutes |
| The way back is red too, or GitHub's Actions are down | [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → in **main** and in **epic-branches** replace the required check by **Check**, **PR metadata** and **pr-size**, each with source **GitHub Actions** → **Save changes**. Then the two deletions | 10 minutes |
| GitHub itself is down | Wait. Nothing merges, and nothing is lost | |

- Open pull requests stay open in every case. After the way back, one that is up to date and has its old checks green can merge at once. The merge queue does not come back, and nothing needs it.
- If the agent writes that the run could not read a bypass list: [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → open each of the five and read its **Bypass list** to the agent. Expected: **main** organization admins, for pull requests only; **release-tag-creation** only wimdotgg-release; the other three nobody.
