# Rehearse the switch in the practice repository

Practice repository only (`groundwork-drill`); nothing here touches `groundwork`. One sitting at the computer, with a short visit on the phone before and after it. They cannot be one: an approval counts only for a finished version, and some versions exist only after the visit before.

| Visit | Where | Your time | Then the agent needs |
|---|---|---|---|
| A | Phone | 2 minutes | about 45 minutes |
| B | **Computer**, because files move | 10 minutes, plus one wait of about 20 minutes in the middle | about 45 minutes |
| C | Phone | 5 minutes | done |

Use the browser, not the GitHub app. The agent fills in every `<...>` and tells you when a visit can start.

## Visit A

**A1.** [Open the PR](https://github.com/wimdotgg/groundwork-drill/pull/<N1>) → **Labels** → tick **size-exception**.
You see: after a minute **pr-size** is green.

**A2.** [Open its changes](https://github.com/wimdotgg/groundwork-drill/pull/<N1>/files) → **Review changes** → **Approve** → **Submit review**.
You see: every check green; the agent merges.
Undo before the merge: remove the label, or Review changes → **Request changes**.

## Visit B

**B1. Save the old rules.** [Open the rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → at **main**: **...** → **Export ruleset**. The same at **epic-branches**.
You see: two files in your downloads. Rename them `old-main.json` and `old-epic-branches.json`. They are your way back.

**B2. Approve two PRs**, each with **Review changes** → **Approve** → **Submit review**:
[Gate on](https://github.com/wimdotgg/groundwork-drill/pull/<N2>/files) (two lines, `shadow` becomes `active`) and [the plan](https://github.com/wimdotgg/groundwork-drill/pull/<N3>/files) of the practice Epic.
Then [open the Epic](https://github.com/wimdotgg/groundwork-drill/issues/<N4>) → **Labels** → tick **accepted**.
You see: both PRs merge, still on the old checks.
Undo before the merge: **Request changes**, and untick the label.

**Wait about 20 minutes, until the agent writes "go".** By then Gate has passed a PR while the old checks still decide.

**B3. Download three files.** Open each, then the download arrow at the top right:
[main](https://github.com/wimdotgg/groundwork-drill/blob/main/.github/groundwork/rulesets/main.json), [epic-branches](https://github.com/wimdotgg/groundwork-drill/blob/main/.github/groundwork/rulesets/epic-branches.json), [drill-wrong-app](https://github.com/wimdotgg/groundwork-drill/blob/main/docs/drill-396/drill-wrong-app.json).

**B4. Import them.** [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset** → choose the file → **Create**. Once per file.
You see: **main** requires **Gate**, **epic-branches** requires **Gate (epic)**, and a third ruleset is called **drill-wrong-app**.
- A name stands twice: **keep the one you have just imported**. Open the other one → **...** → **Delete ruleset**. Here the other one requires Check, PR metadata and pr-size.
- GitHub refuses because the name exists: open the old one, rename it, for example to `main-old`, save, import again, then delete `main-old`.

Tell the agent which of the two happened, or that neither did. This is one of the questions of the rehearsal.
Undo: see "If something goes wrong" at the end.

**B5. Remove the trap.** When the agent writes "refused": open **drill-wrong-app** → **...** → **Delete ruleset**.
You see: only **main** and **epic-branches** are left.
Why: it asked for Gate from the wrong App, so a good PR had to stop. Now that PR merges.

**B6. Practise the way back.** Import `old-epic-branches.json` as in B4.
If the name stands twice: keep the one that requires **Check, PR metadata and pr-size**, delete the one that requires **Gate (epic)**.
You see: one **epic-branches**, which requires Check, PR metadata and pr-size. Wait until the agent writes "read".
Then import the new **epic-branches** from B3 once more. If the name stands twice: this time keep the one that requires **Gate (epic)** and delete the other.
You see: one **main** (Gate) and one **epic-branches** (Gate (epic)).

## Visit C

For each PR: open it → **Review changes** → paste the lines if there are any → **Approve** → **Submit review**. Paste them exactly. Do not edit a review afterwards, or it no longer counts; submit a new one instead.

**C1.** [The landing](https://github.com/wimdotgg/groundwork-drill/pull/<N5>/files), without text.
You see: **Gate** turns green and it merges.

**C2.** [A PR that is too large and deletes a test](https://github.com/wimdotgg/groundwork-drill/pull/<N6>/files), with these two lines:
```
size-exception: <LINES>/<FILES>
integrity-exception: docs/drill-396/keep.test.mjs
```
You see: **Gate** turns green. It does not merge; the agent closes it.

**C3.** [A second one like it](https://github.com/wimdotgg/groundwork-drill/pull/<N7>/files), with the wrong lines on purpose:
```
size-exception: 1/1
integrity-exception: docs/drill-396/other.test.mjs
```
You see: **Gate** stays **red**. That is right.

**C4.** When C1 has merged and the agent has posted the result: [the Epic](https://github.com/wimdotgg/groundwork-drill/issues/<N4>) → **Close issue**.
Undo: **Reopen issue**.

## If something goes wrong
- Before B4: tell the agent "back". It opens a PR that sets the mode to `shadow`, which you approve. The old checks still decide.
- From B4 on: import `old-main.json` and `old-epic-branches.json` as in B4. Then delete every ruleset that requires **Gate** or **Gate (epic)**: the new **main**, the new **epic-branches** and **drill-wrong-app**, as far as they are there. What stays is one **main** and one **epic-branches**, each with Check, PR metadata and pr-size. The old checks decide again.
- A page asks for a key, or for a setting that is not on this list: stop and tell the agent.
