# Switch Gate on

Four short visits. Use the browser, not the GitHub app. The agent writes when a visit can start; every pause is safe, also overnight.
Stop and tell the agent when a page shows something other than "You see".

Done before: the App may post checks (#401), and environment `main` holds its key (#401). The agent starts only when it has checked what it can see of both.
Tested before, in the practice repository (#401): each new result of the App counts, also after a review, a new title, and a close and reopen (D-156). The App does not need the permission **Workflows: Read and write**.
Not tested: a merge queue with results of the App, and a run on the schedule that posts with the App's key.
**About the sweep:** GitHub starts it on a schedule, but often hours late or not at all: 2 runs in the first 14 planned hours of the practice repository. So the agent starts the first run by hand each time, and you never wait for the schedule.

## Visit 1 (phone): one approval and the trial run

Start when the agent sends the link for 1.2.

**1.1** [Environments](https://github.com/wimdotgg/groundwork/settings/environments) → **main**. Only look, and tell the agent.
You see: no `GATE_SWEEP_LANES`. If it is there, stop.

**1.2** A small clean-up for Gate (#613); its files need your approval since the landing: `<LINK PR 613/files>` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges. **Starts by itself:** nothing; the change works only once Gate and its helpers are on.
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back"; it sends a PR that reverts it.

**1.3** [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → **New repository variable** → name `GATE_MODE` → value `shadow` → **Add variable**.
You see: `GATE_MODE` with `shadow`. **Starts by itself:** Gate judges every open pull request, when something changes on it or when the sweep runs, and writes only a check named `Gate (shadow)`. Nothing is blocked or merged by it. You need not wait for the merge of 1.2. The agent now starts the sweep by hand and repeats it until it is clean.
Undo: delete `GATE_MODE`.

## Visit 2 (phone): Gate answers, the old checks still decide

**2.1** [The same page](https://github.com/wimdotgg/groundwork/settings/variables/actions) → pencil at `GATE_MODE` → `active` → **Update variable**.
**Starts by itself:** Gate now writes its real result on every pull request, and the sweep looks for missing results and for settings that differ. The agent starts its first run by hand. It merges nothing.
You see, after that run: an issue **Settings drift**. Leave it open and follow none of its steps. The switch in visit 3 repairs what it lists.
Undo: delete `GATE_MODE`. No rule has changed yet.

**2.2** [PR 333](https://github.com/wimdotgg/groundwork/pull/333) → comment exactly `@dependabot rebase`. Do not press "Update branch".
You see, after some minutes: a red check **Gate**. That is right: reviews are still missing.

## Visit 3: the switch

Start when the agent writes "Gate passed a PR" and sends the link of the first run. Plan about 15 minutes, some of them waiting.

**3.0** First a run that only reads: `<LINK CHECK RUN>` → compare in the summary of `plan`: **Op** `check`; **Target** groundwork; **Ref** none; **Args** `{}`. One differs: do not approve, tell the agent. Then → **Review deployments** → tick **admin** → **Approve and deploy**.
You see: the run finishes, perhaps red. Red is expected here: it means "something differs". It changes nothing, so there is no undo.
The agent now sends a list of everything the switch will change, and the link for 3.1. Expected: the required checks of two rulesets, the merge queue if the agent says so, and perhaps small settings. Something on the list you do not want: do not approve 3.1, tell the agent.

**3.1** `<LINK RUN>` → read the summary of `plan` and compare four entries: **Op** `apply-settings`; **Target** groundwork; **Ref** `<LANDING_SHA>`; **Args** `{}`. One differs: do not approve, tell the agent. Then → **Review deployments** → tick **admin** → **Approve and deploy**.
You see: a green run. From now on Gate decides. **Starts by itself:** GitHub refuses a merge without Gate's yes. Nothing merges by itself yet; that is visit 4.
Undo: tell the agent "back". It sends you a second run. The same four entries, but **Args** holds `"requiredChecks": "old"`. Approve it, and the old checks decide again.

**3.2** [PR 333](https://github.com/wimdotgg/groundwork/pull/333/files) → **Submit review** → **Approve** → **Submit review**.
You see: **Gate** turns green, and the agent merges. If the agent wrote that PR 333 cannot be saved, skip this.
Undo before the merge: **Request changes**.

**3.3** [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → open each of the five → read its **Bypass list** to the agent. Change nothing.

| Ruleset | You see |
|---|---|
| main | Organization admins, for pull requests only |
| epic-branches | nobody |
| issue-branches | nobody |
| release-tag-creation | only wimdotgg-release |
| release-tag-immutability | nobody |

**3.4** `<LINK ISSUE "Settings drift">`, when the agent writes that the sweep has read the new rules. → **Close issue**.
You see: closed. You need not compare its rows marked `unreadable`: the check at the end of 3.1 read those settings, and you read the bypass lists in 3.3. It opens again only for something new. If the agent names a row that is still `differ`, `missing` or `extra`, leave it open.
Undo: **Reopen issue**.

## Visit 4 (phone), up to four times: the helpers

[Environments](https://github.com/wimdotgg/groundwork/settings/environments) → **main** → variable `GATE_SWEEP_LANES` (the first time: **Add environment variable**) → this value:

| Time | Value | The helper |
|---|---|---|
| 1 | `merge` | merges approved green PRs |
| 2 | `merge,update` | updates one PR that is behind |
| 3 | `merge,update,sync` | brings `main` into an Epic |
| 4 | `merge,update,sync,dependency` | handles Dependabot |

**Starts by itself:** when the sweep runs, the helpers that you have named here, and no others. The agent starts the first run of each helper by hand; after that GitHub starts it on the schedule, sometimes hours late.
Until the old checks are taken out (#397), a release pull request beside which one of them is red waits (D-158).

When the agent says that a test of these helpers failed in #401, skip this visit. Otherwise it writes after each clean run. It may leave a helper out and send another value; take the agent's. Never add `release` here.
Undo: put the previous value back. All off: delete the variable.

## If something goes wrong

- Before 3.1: delete `GATE_MODE`. Nothing else has changed.
- After 3.1: tell the agent "back", and approve the run it sends, with `"requiredChecks": "old"` under **Args** and the same **Ref** as in 3.1. When that run is green, delete `GATE_SWEEP_LANES` first and `GATE_MODE` second.
- If that run is red: [Rules](https://github.com/wimdotgg/groundwork/settings/rules) → in **main** and in **epic-branches** replace the required check by **Check**, **PR metadata** and **pr-size**, each with source **GitHub Actions** → **Save changes**. Then the two deletions.
- The issue **Settings drift** opens again after a way back: that is right, because the old checks are not what the files say. Do not follow its import steps. After you have deleted `GATE_MODE`, close it.
