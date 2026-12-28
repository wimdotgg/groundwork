# Your page: approved work finishes by itself (practice repository only)

What this proves: once you have approved something, it finishes by itself, and only as far as you switched it on. Everything happens in **groundwork-drill**. `groundwork` is not touched.

Three visits, about 53 clicks. Visits 1 and 3 work in the browser of your phone (not the GitHub app); for visit 2 a computer is easier.

| Visit | What | Clicks, about | Time |
|---|---|---|---|
| 1 | Two settings, three approvals | 27 | 10 minutes |
| 2 | One comment, one setting, one approval | 14 | 5 minutes |
| 3 | One approval, one answer, one setting removed | 12 | 10 minutes, half of it waiting |

- Come only when the agent writes that a visit is ready. **Visits 1 and 3 count for that day only:** come before 20:00. If you cannot, say so; the agent prepares them again for another day and you lose nothing.
- Between the visits the agent works for some hours, before visit 2 perhaps two days. Nothing breaks if you come later.
- The agent fills in every `<...>`. If a page looks different from what stands here, stop and tell it.
- **"Approve"** always means: open the link → look → **Submit review** (top right) → **Approve** → **Submit review**. If the page says something changed since you looked, look again first.
- **Never press Merge.** That it merges without you is what is being tested.
- The address must always say **groundwork-drill**.

## Visit 1

Do the steps in this order. Steps 1 and 2 start nothing.

**1. Say what may finish by itself.** [Environment main](https://github.com/wimdotgg/groundwork-drill/settings/environments/<ENV_MAIN_ID>/edit) → **Add environment variable** → name `GATE_SWEEP_LANES` → value `update,sync,release` → **Add variable**.
You see: one variable, `GATE_SWEEP_LANES`, on this page.
- `update` brings approved work up to date. `sync` does the same for a whole Epic. `release` publishes a release that you approved.

**2. Switch the release job on.** [New repository variable](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions/new) → name `GATE_MODE` → value `active` → **Add variable**.
You see: `GATE_MODE` and `GROUNDWORK_READY` in the list.

**3.** Approve [the small release](https://github.com/wimdotgg/groundwork-drill/pull/<P1>/files): version <x.y.z>, one line of notes.
You see: "Approved". Nothing merges yet.

**4.** Approve [the practice Epic](https://github.com/wimdotgg/groundwork-drill/pull/<L>/files): <n> small text files.
You see: "Approved". It stays open until after visit 2; that is right.

**5. Last: the new version of the practice repository.** [Open it](https://github.com/wimdotgg/groundwork-drill/pull/<REFRESH>/files) → **Submit review** → paste these lines exactly → **Approve** → **Submit review**:
```
<the size and integrity lines, exactly as Gate printed them>
```
You see: **Gate** turns green after a few minutes. The agent puts this one in.

**What starts by itself:** within about half an hour [the small release](https://github.com/wimdotgg/groundwork-drill/releases) is out, published by wimdotgg-release. Later the Epic is brought up to date.

**Undo:** delete `GATE_SWEEP_LANES` on the page of step 1. An approval: open the PR, **...** beside your review → **Dismiss review**.

## Visit 2

**1. Put a comment on one line.** [Open the test file](https://github.com/wimdotgg/groundwork-drill/pull/<M3>/files) → point at the line, press the **+** beside it → write `wait` → **Add single comment** (some pages call it **Comment**). Not **Start a review**.
You see: your comment under the line. Why: an open comment stops a merge, and the agent has to show what happens once it is settled.

**2. Let the rest finish by itself too.** [Environment main](https://github.com/wimdotgg/groundwork-drill/settings/environments/<ENV_MAIN_ID>/edit) → the pencil beside **GATE_SWEEP_LANES** → value `merge,update,sync,dependency,release` → **Update variable**.
You see: the new value. From now on the Epic you approved in visit 1 can merge at any moment, also before step 3. That is right.
- `merge` merges approved green work. `dependency` takes small updates of other people's packages, and a big one only after your approval.

**3.** Approve [the big package update](https://github.com/wimdotgg/groundwork-drill/pull/<DC>/files). It goes to a new main version, so it asks you. The two small ones do not.
It says **Draft**; approve it all the same.
You see: "Approved".

**What starts by itself:** your approval wakes the job, if it is not awake yet. Within about ten minutes [the Epic](https://github.com/wimdotgg/groundwork-drill/pull/<L>) from visit 1 is merged by wimdotgg-release. The test file and the package update follow later that day.

**Undo:** put the old value `update,sync,release` back, or delete the variable. What has merged, the agent takes back with a new PR.

## Visit 3

**1.** Approve [the release with the Epic](https://github.com/wimdotgg/groundwork-drill/pull/<P2>/files), version <x.y.z>.
You see: "Approved". It merges by itself; go on meanwhile.

**2.** [Open the question](https://github.com/wimdotgg/groundwork-drill/issues/<QUESTION>). It shows your clicks and your waiting, before and after. Write `right`, or what is wrong → **Comment**. Leave the label on.
You see: your comment.

**3.** Look at [the releases](https://github.com/wimdotgg/groundwork-drill/releases) until version <x.y.z> by wimdotgg-release is there, about ten minutes. Not there after 15: tell the agent and leave step 4 for later.

**4. Switch everything off.** [Environment main](https://github.com/wimdotgg/groundwork-drill/settings/environments/<ENV_MAIN_ID>/edit) → the bin beside **GATE_SWEEP_LANES** → confirm.
You see: the variable is gone. **What starts by itself from now on: nothing merges any more.** Leave the two repository variables as they are.

**Undo:** add the variable again as in visit 1. A release you do not want: open it → the bin → confirm. Its tag stays; it is protected on purpose.

## If something goes wrong

- At any moment: delete **GATE_SWEEP_LANES**. From the next run on the App merges and updates nothing. A run that has already started may finish its one step.
- Stronger: [Actions](https://github.com/wimdotgg/groundwork-drill/actions) → **gate-sweep** → **...** → **Disable workflow**, and the same with **release-sweep**.
- The key may have been seen: App page → **Credentials** → **Key pairs** → delete the newest one, then tell the agent.

## Only if the agent writes "import needed"

On 2026-12-28 the rules were already right, so this part should fall away. It adds about 20 clicks to visit 1, before step 1, and needs the computer.

- The agent has put `main.json` and `epic-branches.json` in the folder **groundwork-visit** inside your **Downloads** folder.
- GitHub takes no file whose name exists, so the old one steps aside first. Open [main](https://github.com/wimdotgg/groundwork-drill/settings/rules/<MAIN>), make the name `main-old` → **Save changes**. The same with [epic-branches](https://github.com/wimdotgg/groundwork-drill/settings/rules/<EPIC>): `epic-branches-old`. Change nothing else: both stay **Active**.
- [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset** → the file → **Create**. Once per file. Before **Create**, look at the bypass list: **main** has Organization admin, for pull requests only; **epic-branches** has nobody. Write "imported". Old and new both apply now; a pause is safe.
- When the agent writes "the new rules are right": in the row of **main-old** → **...** → **Delete ruleset** → confirm. The same with **epic-branches-old**. Delete nothing whose name does not end in `-old`.

You see in **main**: no merge queue, branches must be up to date, **Gate** from **wimdotgg-release**.

**Undo:** delete the new one and give the old one its name back.

## If the release test of #401 failed

Leave `release` out of the value in visits 1 and 2 and skip step 2 of visit 1. After you approve a release in visits 1 and 3, press **Merge** there yourself: the one place where you do. In visit 1 wait with it until the agent writes that the new version is in.
