# Switch Gate on

> **Both visits are done; this page is a record.** Visit 1: 2026-12-29, 19:02Z to 19:18Z. Visit 2: 2026-12-30, 06:52Z to 07:15Z, the page as used. The owner decided each time, an agent did the clicks on that decision, and the identity checks, in 1.1 and in 2.3, were the owner's. #648 merged at 06:54:32Z, #653 at 07:05:05Z, #333 at 07:15:23Z. For 2.6 and 2.7 the owner chose one yes with the condition. It was used for #638 at 07:29:12Z; for #639 it ended unused (D-198); after a new question #639 was approved at 09:11:48Z. **Still of use:** "All helpers off at once" and "If something goes wrong".

Two visits in the browser, not the GitHub app. Phone or computer.

| Visit | Your time | Clicks | Starts when the agent writes |
|---|---|---|---|
| 1. The switch | done on 2026-12-29 | | |
| 2. The helpers | about 35 minutes: 5 of yours, the rest waiting | 11, and 2 pages to open | "visit 2 is ready" |

**You may stop after every step, also overnight;** each step says how it is then and how to go back. Go on only when the agent has answered.
Stop and tell the agent when a page shows something other than "You see".
GitHub may ask you to confirm who you are, most likely in 1.1, where you change a setting; it can happen at any step. If an agent does the clicks for you, do that in the browser inside T3 Code: a confirmation in your own Chrome or Edge does not count there.

**You or an agent.** With your yes for visit 1, an agent can do every click of 1.1 to 1.4 in the browser where you are signed in. The confirmation of who you are stays yours. Your yes covers these four steps only and ends after 1.4.
**Only you judge:** whether the switch goes on after the list in 1.2, and whether #613 may change Gate's own files in 1.4.

Done before: Gate has judged every open pull request for a trial since the landing. With the App's key it gave a right "passed" and a right "refused" for `main`, and a right "refused" for an Epic; the agent writes "visit 1 is ready" only when the right "passed" for an Epic is there too.

## Visit 1: the switch

> Done on 2026-12-29, 21:02 to 21:18 SAST. An agent clicked on your yes; you confirmed who you are once, in 1.1. The way back was not needed. The steps stay here for the record.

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
**Wait about 10 minutes** for "the new rules are right, #613 can go". The agent has read every field, the bypass lists too, and has watched #651. #651 did not merge by itself in the ten minutes.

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
- **Nothing merges by itself** until you name the helpers in visit 2.

## Visit 2: the helpers, one after the other

> Needs a new yes: that of visit 1 has ended.

A helper finishes approved work without a session. You switch them on one at a time, and the agent reads after each one that it did only its own job.

**You or an agent.** With your yes, an agent can do every click in the browser where you are signed in. If GitHub asks who you are, that stays yours.
**Only you judge:** whether pull requests may merge without anybody present, and the new versions of the actions in 2.5.
**The helpers need no timetable of GitHub.** Each finished judgement of Gate starts them, also after a merge. The hourly run only catches what makes no such event: a changed issue, a judgement that crashed, a pull request in conflict while nothing else happens, the report on settings. If GitHub never starts it, those wait until an agent starts the run by hand.

**Undo stops later work only,** in every step. What has merged stays merged, and the agent takes it out with a pull request if you say so.

**2.1** Moved: it is now the first half of 2.5.

**2.2** [Environment main](https://github.com/wimdotgg/groundwork/settings/environments/32310914723/edit) → **Add environment variable** → name `GATE_SWEEP_LANES` → value `merge` → **Add variable**.
You see: `GATE_SWEEP_LANES` with `merge`.
**Starts by itself:** from now on a pull request to `main` that is ready, green and up to date is merged within minutes, without a session, and without a question to you unless it touches protected files. Those of Dependabot wait for 2.5, releases for a later helper. The first one is [#648](https://github.com/wimdotgg/groundwork/pull/648), which needs no approval of yours. When several are ready, it takes the oldest first, one in each run; the others are then behind and wait for the next helper.
Undo: the bin beside `GATE_SWEEP_LANES` → confirm.
**If you stop here:** this helper goes on working, the others stay off.
**Wait about 5 minutes** for "clean, #648 is merged".

**2.3** The same page → pencil at `GATE_SWEEP_LANES` → `merge,update` → **Update variable**.
You see: `merge,update`.
**Starts by itself:** the helper brings one pull request that is behind up to date, Gate judges it again, and the first helper merges it. Here that is [#653](https://github.com/wimdotgg/groundwork/pull/653), three small repairs of your inbox and the status list; it is behind already.
Undo: put `merge` back.
**If you stop here:** both helpers go on working.
**Wait about 8 minutes** for "clean, #653 is merged".

**2.4** The same → `merge,update,sync`.
You see: `merge,update,sync`.
**Starts by itself:** nothing now. This helper brings `main` into an Epic whose landing you have approved, and there is none today. So this step only shows that nothing wrong happens; the helper did its work in the practice repository.
Undo: put `merge,update` back.
**If you stop here:** the three go on working.
**Wait about 3 minutes** for "clean".

**2.5** First the new versions of five actions: [#333, files](https://github.com/wimdotgg/groundwork/pull/333/files) at `d1cfc8e3e2635bf3d48e6c81874f77801308ef4a` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". Nothing merges yet.
Undo: **Submit review** → **Request changes** → **Submit review**.
Then the page of 2.2 → pencil → `merge,update,sync,dependency` → **Update variable**.
You see: `merge,update,sync,dependency`. Never add `release` here.
**Starts by itself:** the helper brings #333 up to date and merges it, one step after the other. A plain update keeps your approval. For later updates of Dependabot it also opens the issue; for this one the agent did it (#655), because Dependabot takes no command from the agent. If #333 comes into conflict with `main`, the helper writes a comment and stops there, and the agent takes over.
Undo: put `merge,update,sync` back.
**If you stop here:** all four helpers are on. That is the end of visit 2. In the weeks after, GitHub can offer big updates of these actions; each is a pull request that needs your approval.
**Wait about 15 minutes** for "clean, #333 is merged". You need not stay for it.

**2.6** and **2.7** are no part of this visit. They are the approvals of two repairs, #638 and #639, 3 clicks each. #638 can open only after 2.2, #639 only when #638 has merged, so their pull requests do not exist yet. What they will change is fixed already.

| | What changes | Undo |
|---|---|---|
| **2.6** #638 | Only tests. The tests that groundwork installs into a project no longer fail because that project has other settings, issues or owners. A new test proves it by installing into such a project | The agent sends a pull request that takes it out. If #639 is in already, that one goes out first |
| **2.7** #639 | Gate, your inbox and the update command find the list of file owners in every place where GitHub looks for it, and treat a project's own workflows and forms as its own. In groundwork itself nothing changes for you. It touches the code of Gate, so it deserves the closer look | The agent sends a pull request that takes it out. #638 can stay |

**You choose:** one yes now for both, with a condition, or a short question for each when it is ready.
**The condition:** an agent approves the pull request of #638 or #639 only when it goes to `main` and is up to date with it, its complete change has the fingerprint of the one that was reviewed, a second agent has passed exactly this version, and Gate lacks nothing but your approval. If one of these is not so, it approves nothing and asks you. That can happen: the new test has not run on GitHub's computers yet, and if it is too slow there, the repair changes the fingerprint.

**All helpers off at once:** the bin beside `GATE_SWEEP_LANES` → confirm. No new work starts then. A run that is already at work may still finish what it had chosen, at most one step for each helper.

## If something goes wrong

| What you see | What you do | Time |
|---|---|---|
| Anything odd before 1.3 | Delete `GATE_MODE`. Nothing else has changed | 1 minute |
| The run of 1.3 is red | Nothing. The agent reads the rules first: most faults leave the old checks in force | 5 minutes |
| After 1.3 Gate says no although all is right, or yes too early | Tell the agent "back" and approve the run it sends: **Args** `{"requiredChecks":"old"}`, the same **Ref** as in 1.3. When it is green, delete `GATE_SWEEP_LANES` first, if it exists, and `GATE_MODE` second | 5 minutes |
| After 1.3 Gate says nothing at all | The agent starts it by hand once. Still nothing after 30 minutes: the same way back. It works without Gate and without Gate's key | 35 minutes |
| A helper merges or updates something wrong | Delete `GATE_SWEEP_LANES`: no helper starts new work; a run already at work may finish its chosen steps. Gate stays. The agent takes a wrong merge out with a pull request and repairs a wrong update or issue link | 2 minutes |
| The way back is red too, or GitHub's Actions are down | [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → in **main** and in **epic-branches** replace the required check by **Check**, **PR metadata** and **pr-size**, each with source **GitHub Actions** → **Save changes**. Then the two deletions | 10 minutes |
| GitHub itself is down | Wait. Nothing merges, and nothing is lost | |

- **The way back to the old checks has never been run here for real.** Its code was run against the live rules with every write held back, and it would put exactly the old three checks back and change nothing else. If the run fails all the same, the row with the rules by hand still works.
- Open pull requests stay open in every case. After the way back, one that is up to date and has its old checks green can merge at once. The merge queue does not come back, and nothing needs it.
- If the agent writes that the run could not read a bypass list: [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → open each of the five and read its **Bypass list** to the agent. Expected: **main** organization admins, for pull requests only; **release-tag-creation** only wimdotgg-release; the other three nobody.
