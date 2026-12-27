# Your page: the lanes, one at a time (practice repository only)

What this proves: approved work finishes by itself, and only as far as you switched it on. Everything happens in **groundwork-drill**. `groundwork` is not touched.

- **Visit 1** at the computer when an import is needed, else like the others. **Visits 2 to 8** from the phone's browser (not the GitHub app).
- The keys and their places are there since the visits of #401. The agent checks what it can read of them before it calls you.
- Come only when the agent writes that a visit is ready. Between visits it needs from an hour up to half a day; nothing breaks if you come later.
- The agent fills in every `<...>`. If a page looks different from what stands here, stop and tell it.
- **"Approve"** always means: open the link → **Files changed** → **Submit review** (top right) → **Approve** → **Submit review**. If the page says something changed since you looked, look again first. Never press Merge: that is what is being tested.
- **"Set the lane to X"** always means: [Environments](https://github.com/wimdotgg/groundwork-drill/settings/environments) → **main** → under Environment variables edit **GATE_SWEEP_LANES** → value `X` → save. The address must say **groundwork-drill**.
- **What starts by itself:** once an hour the lanes that stand in that field do their work, and no others. A new value takes the place of the old one. An approval alone starts nothing.

| Lane | Does by itself |
|---|---|
| `update` | brings one approved pull request that is behind up to date |
| `sync` | opens a pull request that brings `main` into an Epic, and merges it |
| `merge` | merges approved green pull requests |
| `dependency` | merges small dependency updates, and a big one only after your approval |
| `release` | merges a release pull request that you approved; then the version is published |

| Visit | What | Clicks, about |
|---|---|---|
| 1 | New version, two lists; rules only if they differ | 9 to 29 |
| 2 | One approval, first lane | 11 |
| 3 | One answer, two approvals, one variable, next lane | 22 |
| 4 | Next lane | 5 |
| 5 | One approval, next lane | 9 |
| 6 | One approval, next lane | 9 |
| 7 | One approval, next lane, pause one job | 13 |
| 8 | Switch everything off | 15 |
| Together | | about 95 to 115 |

## Visit 1 (5 to 15 minutes)

**1. Approve the new version.** [Open the PR](https://github.com/wimdotgg/groundwork-drill/pull/<REFRESH>/files) → **Submit review** → paste these lines exactly → **Approve** → **Submit review**:
```
<the size and integrity lines, exactly as Gate printed them>
```
You see: **Gate** turns green after a few minutes. The agent merges.

**2. Import the rules.** Only when the agent writes "import needed". It compares every field first; when nothing differs, this step falls away.
- The agent has put `main.json` and `epic-branches.json` in the folder **groundwork-visit** inside your **Downloads** folder. The folder is missing: tell the agent first.
- GitHub takes no file whose name exists, so the old one steps aside first. Open [main](https://github.com/wimdotgg/groundwork-drill/settings/rules/<MAIN>), make the name `main-old` → **Save changes**. The same with [epic-branches](https://github.com/wimdotgg/groundwork-drill/settings/rules/<EPIC>): `epic-branches-old`. Change nothing else: both stay **Active**.
- [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset** → the file → **Create**. Once per file. Before **Create**, look at the bypass list: **main** has Organization admin, for pull requests only; **epic-branches** has nobody. Write "imported". Old and new both apply now; a pause is safe.
- When the agent writes "the new rules are right": in the row of **main-old** → **...** → **Delete ruleset** → confirm. The same with **epic-branches-old**. Delete nothing whose name does not end in `-old`.
- "Name must be unique": that old ruleset still has its old name. Rename it and import the file again.

You see in **main**: <no merge queue, branches must be up to date>, **Gate** from **wimdotgg-release**.

**3. Read two lists.** Always, also without an import: the agent cannot see them. In [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) open **main** and **epic-branches** and tell the agent what stands under "Bypass list".
You see: **main** has Organization admin, **epic-branches** has nobody.

## Visit 2

**1.** Approve [the plan](https://github.com/wimdotgg/groundwork-drill/pull/<PLAN>/files) of the practice Epic.
**2.** [Environments](https://github.com/wimdotgg/groundwork-drill/settings/environments) → **main** → **Add environment variable** → name `GATE_SWEEP_LANES` → value `update` → **Add variable**.
You see: one more variable. From now on the App brings approved work up to date.

## Visit 3

**1.** [Open the question](https://github.com/wimdotgg/groundwork-drill/issues/<QUESTION>) → write `Option A` → **Comment**. Leave the label on.
**2.** Approve [the finished Epic](https://github.com/wimdotgg/groundwork-drill/pull/<LANDING>/files).
**3.** Approve [the small release](https://github.com/wimdotgg/groundwork-drill/pull/<P1>/files). Look at version <x.y.z> and its one line of notes.
**4.** [New repository variable](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions/new) → name `GATE_MODE` → value `active` → **Add variable**. The release job reads it there; the other jobs have it in their files.
**5.** Set the lane to `release`.
You see within two hours: [a new release](https://github.com/wimdotgg/groundwork-drill/releases) by wimdotgg-release.

## Visit 4

Set the lane to `sync`.
You see later: a PR "sync epic/<E> with main" that opened and merged by itself.

## Visit 5

**1.** Approve [the Epic](https://github.com/wimdotgg/groundwork-drill/pull/<LANDING>/files) again. Why again: somebody had to solve a conflict by hand, and that takes your approval away on purpose.
**2.** Set the lane to `merge`.
You see within two hours: the Epic's PR is merged, by wimdotgg-release.

## Visit 6

**1.** Approve [the big dependency update](https://github.com/wimdotgg/groundwork-drill/pull/<DC>/files). It goes to a new main version, so it asks you. The two small ones do not.
**2.** Set the lane to `dependency`.
You see later: this update merged by itself.

## Visit 7

**1.** Approve [the Epic's release](https://github.com/wimdotgg/groundwork-drill/pull/<P2>/files), version <x.y.z>.
**2.** Set the lane to `release`.
**3.** [Actions, gate-sweep](https://github.com/wimdotgg/groundwork-drill/actions/workflows/gate-sweep.yml) → **...** → **Disable workflow**. Why: the agent has to show that a stopped job is noticed. That takes four hours.

## Visit 8 (four hours or more after visit 7)

**1.** The same [page](https://github.com/wimdotgg/groundwork-drill/actions/workflows/gate-sweep.yml) → **Enable workflow**.
**2.** Environments → **main** → delete the variable **GATE_SWEEP_LANES**.
You see: it is gone. Nothing merges by itself any more.
**3.** [Repository variables](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions) → **GATE_MODE** → delete. It is not there: skip this. Leave **GROUNDWORK_READY**.
**4.** [The practice Epic](https://github.com/wimdotgg/groundwork-drill/issues/<E>) → **Close issue**.
**5.** Read the two rows of numbers (your clicks and waiting, before and after) that the agent shows you, and answer "right" or what is wrong. The agent links your answer.

## If something goes wrong

- At any moment: delete **GATE_SWEEP_LANES**. From the next run on the App writes nothing. A run that has already started may finish its one step.
- Stronger: [Actions](https://github.com/wimdotgg/groundwork-drill/actions) → **gate-sweep** → **...** → **Disable workflow**, and the same with **release-sweep**. The App then starts nothing by itself; its check on pull requests goes on.
- Rules back: import the exported files the agent links, as in visit 1.
- The key may have been seen: App page → **Credentials** → **Key pairs** → delete the newest one, then tell the agent.

## If a probe of #401 failed

- **The sweep (A8):** in visit 1 "main" keeps its merge queue. Visit 2 sets `merge` instead of `update`; visits 4 and 5 fall away; visit 6 is only the approval, no lane. For the two releases do as in the next line, whatever happened to A10.
- **The releases (A10):** in visits 3 and 7 no lane and no `GATE_MODE` is set for the release: approve it, then press **Merge** there yourself.
