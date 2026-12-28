> History: done on 2026-12-27. Do not use this page again. GitHub refused the names of the rulesets, so the way in use is: rename, import, read back, delete (D-153). Visit 3 was carried out by an agent on the owner's one-off order (D-152).

# Rehearse the switch in the practice repository

Only the practice repository `groundwork-drill` changes. Nothing here touches `groundwork`.

| Visit | Where | Your time | Clicks | Then the agent needs |
|---|---|---|---|---|
| 1 | Phone | 2 minutes | 8 | about 15 minutes |
| 2 | Phone | 2 minutes | 12 | about 15 minutes |
| 3 | **Computer** | about 20 minutes, up to 7 of them waiting | 49, or 61 if GitHub keeps both copies of a name | done |

**Why three:** visit 2 approves a PR that may only be written after a clean test run, and that run needs the code from visit 1 on `main`. Visit 3 needs the result of visit 2: Gate must have passed a PR before a rule may ask for it. Visit 3 also moves files, so it needs a computer.
Already at the computer? Do visits 1 and 2 there and do something else for the 15 minutes after each.

Use the browser, not the GitHub app. The agent fills in every `<...>` and writes when a visit can start. Nothing waits for you in between: every pause is safe, also overnight.

**Stop and tell the agent** when a page asks for a key or password you did not expect, when a page shows something other than "You see", or when a step names a setting you cannot find. Then click nothing more.

## Visit 1 (phone)

**1.1** [Open the PR](https://github.com/wimdotgg/groundwork-drill/pull/84) → **Labels** → tick **size-exception** → close the list.
You see: the label on the PR, and after a minute **pr-size** is green.
Undo: untick it.

**1.2** [Open its changes](https://github.com/wimdotgg/groundwork-drill/pull/84/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges.
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back"; it sends a PR that reverts it.

## Visit 2 (phone)

**2.1** [Gate on](https://github.com/wimdotgg/groundwork-drill/pull/89/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: two changed lines, `shadow` becomes `active`. More than two: stop.
Undo: **Request changes**. After the merge: tell the agent "back"; the old checks still decide.

**2.2** [The plan](https://github.com/wimdotgg/groundwork-drill/pull/87/files) of the practice Epic → **Submit review** (top right) → **Approve** → **Submit review**.
You see: one new file, `docs/plans/85.md`.
Undo: **Request changes**.

**2.3** [The Epic](https://github.com/wimdotgg/groundwork-drill/issues/85) → **Labels** → tick **accepted** → close the list.
Undo: untick it.

## Visit 3 (computer)

Start when the agent writes "ready". Your files are in `Downloads\drill-396`.

**3.1 Save the old rules.** [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → at **main**: **...** → **Export ruleset**. The same at **epic-branches**.
You see: two downloads. Leave them where they are; the agent collects them.

**3.2 Import three files.** On the same page: **New ruleset** → **Import a ruleset** → choose the file → **Create**. Once each for `1-main.json`, `2-epic-branches.json` and `3-drill-wrong-app.json`.
You see, before **Create**: the bypass list of **main** names the organization admin, the other two lists are empty. The agent cannot read these lists, so tell it if one differs.
You see, after it: **main** asks for **Gate**, **epic-branches** for **Gate (epic)**.
- A name now stands twice: delete the old one. [Old main](https://github.com/wimdotgg/groundwork-drill/settings/rules/30509851), [old epic-branches](https://github.com/wimdotgg/groundwork-drill/settings/rules/30426354) → **Delete ruleset** → confirm. If the page shows **Gate**, do not delete it: stop.
- GitHub refuses the name: open the old one with the link above, add `-old` to its name, save, and import the file again. Then delete the `-old` one with the same link.

Write **"imported"**, and "twice" or "refused" if one of the two happened. This is one of the questions of the rehearsal.
Undo: see the end.

**3.3 Two reviews with text**, while the agent works. Paste the lines exactly and do not edit a review afterwards: the lines in an edited one do not count. A mistake: submit a new review.

[Too large, and it deletes a test](https://github.com/wimdotgg/groundwork-drill/pull/97/files) → **Submit review** (top right) → paste → **Approve** → **Submit review**:
```
size-exception: 455/2
integrity-exception: docs/drill-396/keep.test.mjs
```
You see: after a minute or two **Gate** is green. The agent closes the PR later without a merge.

[A second one like it](https://github.com/wimdotgg/groundwork-drill/pull/99/files), with wrong lines on purpose:
```
size-exception: 1/1
integrity-exception: docs/drill-396/other.test.mjs
```
You see: **Gate** stays **red**. That is right.

**3.4 Remove the trap**, when the agent writes "refused". Open the link it sends (**drill-wrong-app**) → **Delete ruleset** → confirm.
Why: it asked for Gate from the wrong App, so a good PR had to stop. Now that PR merges.

**3.5 Practise the way back**, when the agent writes "merged on Gate" (about 5 minutes after 3.2).
Import `4-old-epic-branches.json` as in 3.2. Write **"old"**. If the name now stands twice, the agent sends the link of the one to delete: it must show **Gate (epic)**. If it shows anything else, do not delete it: stop.
You see: one **epic-branches**, which asks for Check, PR metadata and pr-size.
When the agent writes "read", import `2-epic-branches.json` again and write **"new"**. If the name stands twice, delete the one from the agent's link: this time it must show **Check, PR metadata and pr-size**.
You see: one **main** (Gate) and one **epic-branches** (Gate (epic)).
If GitHub refuses the name at either import: write "refused name". The agent sends the link of the **epic-branches** that is there now. Open it, add `-old` to its name, save, import the file again, then delete the `-old` one with the same link. The links in 3.2 no longer work here.

**3.6 Approve the landing**, when the agent writes "landing" (about 10 minutes after 3.2). [Open it](https://github.com/wimdotgg/groundwork-drill/pull/104/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: **Gate** turns green and it merges.
Undo before the merge: **Request changes**.

**3.7 Close the Epic**, when the agent writes "landed" (about 5 minutes later; from the phone is fine, on any later day too). [The Epic](https://github.com/wimdotgg/groundwork-drill/issues/85) → **Close issue**.
Undo: **Reopen issue**.

## If something goes wrong in visit 3
- Before 3.2: nothing to undo. The old checks still decide.
- From 3.2 on: write **"back"**. The agent puts `4-old-epic-branches.json` and `5-old-main.json` in the folder. Import both, then delete every ruleset the agent sends a link for. One **main** and one **epic-branches** stay, each with Check, PR metadata and pr-size.
- The agent is silent for 10 minutes: go away. Whatever is on the page can stay as it is; only practice PRs wait.
