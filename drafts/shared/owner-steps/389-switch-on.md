# Switch Gate on

Two visits in the browser, not the GitHub app. Phone or computer.

| Visit | Your time | Clicks | Starts when the agent writes |
|---|---|---|---|
| 1. The switch | about 30 minutes, most of it waiting | 15 | "the trial run gave the right answers, #613 is reviewed" |
| 2. The helpers, and two repairs | about 25 minutes, most of it waiting; then a wait before 2.6 and one of about an hour before 2.7 | 21 | "the switch is recorded, PR `<333>` is reviewed, and #638 and #639 are built and reviewed, or 2.6 and 2.7 come on another day" |

**You may stop after every step, also overnight;** each step says how it is then and how to go back. Go on only when the agent has answered. Visit 2 may follow visit 1 at once.
Stop and tell the agent when a page shows something other than "You see".
GitHub may ask you to confirm who you are. If an agent does the clicks for you, do that in the browser inside T3 Code: a confirmation in your own Chrome or Edge does not count there.

Done before: the trial run (`GATE_MODE` = `shadow`, in the visit of the landing). Before visit 1 starts it has to give, with the App's key, a right "passed" and a right "refused", both for `main` and for an Epic. On 2026-12-29 the two for `main` and the "refused" for an Epic were there.
Tested before, in the practice repository: Gate alone decides merges, and each new result of the App counts (#396, #401), and each of the helpers did its work there (#408).

> 2026-12-29: the landing is done and the trial run is on. This visit comes on 2026-12-30 at the earliest, when the coordinating session asks.

## Visit 1: the switch

**1.1** [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → pencil at `GATE_MODE` → `active` → **Update variable**.
You see: `GATE_MODE` with `active`.
**Starts by itself:** Gate writes its real result on pull requests. The old checks still decide, and nothing is merged by it. An issue **Settings drift** may appear: leave it alone, the agent looks after it.
Undo: delete `GATE_MODE`. No rule has changed yet.
**If you stop here:** the old checks decide, as today.
**Wait** for "Gate passed a PR", about 10 minutes. The agent sends the link for 1.2.

**1.2** A run that only reads: `<LINK CHECK RUN>` → compare in the summary of `plan`: **Op** `check`; **Target** `wimdotgg/groundwork`; **Ref** `none`; **Args** `{}`. One differs: do not approve, tell the agent. Then → **Review deployments** → tick **admin** → **Approve and deploy**.
You see: the run ends red. Red is right here: it means "something differs". It changes nothing, so there is no undo.
**Starts by itself:** nothing.
**If you stop here:** nothing has changed since 1.1.
**Wait** for the agent's list of everything the switch will change. Expected, and nothing else: the required checks of **main** and **epic-branches**; **main** loses its merge queue and wants branches up to date; a policy for the workflow `protected-labels`; and any of the four settings that you found different in step 2 of the landing. Something else on the list that you do not want: stop here.

**1.3** The switch: `<LINK APPLY RUN>` → compare: **Op** `apply-settings`; **Target** `wimdotgg/groundwork`; **Ref** `<LANDING_SHA>`; **Args** `{}`. One differs: do not approve, tell the agent. Then → **Review deployments** → tick **admin** → **Approve and deploy**.
You see: a green run after about 5 minutes. From now on Gate decides.
**Starts by itself:** GitHub refuses a merge without Gate's yes. Nothing else merges by itself yet.
One small pull request, a repair of one test (`<LINK PR 650>`), is left waiting on purpose, to see whether GitHub merges it by itself once the rules change. Both answers are fine.
Undo: tell the agent "back". It sends a second run with the same entries, but **Args** holds `"requiredChecks":"old"`. Approve it, and the old checks decide again.
**If you stop here:** Gate decides. PRs merge when a session merges them, not by themselves; only that small repair may.
**Wait** for "the new rules are right", a few minutes. The agent has read every field, the bypass lists too.

**1.4** The first merge under Gate, a small clean-up for Gate itself: `<LINK PR 613/files>` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes"; a few minutes later **Gate** is green, and the agent merges.
**Starts by itself:** Gate judges the PR again.
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back"; it sends a PR that reverts it.
**If Gate gives a wrong answer here,** the agent writes "back" to you and sends the run of "If something goes wrong". There is no other way out: do not use your rights as administrator to merge.
**If you stop here:** the switch is complete.

## Visit 2: the helpers, one after the other

**2.1** Updates of the actions we use: `<LINK PR 333/files, or the PR that replaced it>` → **Submit review** → **Approve** → **Submit review**.
You see: "approved these changes". Nothing merges yet: its helper comes last, in 2.5. While it is open, GitHub offers no big updates of these actions; expect some in the weeks after, each a pull request that needs your approval. The agent has had it reviewed; you need not write a comment there.
Undo: **Submit review** → **Request changes**.
**If you stop here:** the PR waits.

**2.2** [Environment main](https://github.com/wimdotgg/groundwork/settings/environments/32310914723/edit) → **Add environment variable** → name `GATE_SWEEP_LANES` → value `merge` → **Add variable**.
You see: `GATE_SWEEP_LANES` with `merge`.
**Starts by itself:** from now on an approved pull request that is green and up to date is merged within minutes, without a session. One that is behind is first brought up to date and judged again: in the practice repository 6 min 38 s from the approval to the merge. So approve only what may go. The agent has #599 ready, which needs no approval of yours: it is the first one.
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

- Before 1.3: delete `GATE_MODE`. Nothing else has changed.
- After 1.3: tell the agent "back" and approve the run it sends: **Args** `{"requiredChecks":"old"}`, the same **Ref** as in 1.3. When it is green, delete `GATE_SWEEP_LANES` first, if it exists, and `GATE_MODE` second. The merge queue does not come back, and nothing needs it.
- If that run is red: [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → in **main** and in **epic-branches** replace the required check by **Check**, **PR metadata** and **pr-size**, each with source **GitHub Actions** → **Save changes**. Then the two deletions.
- If the agent writes that the run could not read a bypass list: [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → open each of the five and read its **Bypass list** to the agent. Expected: **main** organization admins, for pull requests only; **release-tag-creation** only wimdotgg-release; the other three nobody.
