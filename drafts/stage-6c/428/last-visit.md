# The last visit: take groundwork out, then delete the copy

**Done on 2026-12-30, 17:59Z to 18:14Z, both parts.**

The practice is over. This visit first shows that everything can be taken back, and then deletes the copy `wianvdm/gw-copy-428`. **Your real project `winzelle-projects` is not touched in any step.**

**Computer, about 10 minutes in two parts, with a wait of about an hour between them.** About 31 clicks.

## Who clicks?

- **A.** An agent does exactly the steps below in the browser you are signed in to, and nothing else. The record says so. You enter a password or code if GitHub asks for one; before it deletes a repository, GitHub usually does.
- **B.** You do the steps yourself. The agent goes along, one step at a time.

No answer means no, and the copy simply stays. **Stop** when a page shows something other than "You see".

## Part 1: switch the rules off

**5.1 Three rules off.** (9 clicks)
[Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **groundwork-main** → Enforcement status → **Disabled** → **Save changes**. The same for **groundwork-epic-branches** and **groundwork-issue-branches**. No others.
You see: these three say Disabled; `main`, `release-tag-creation` and `release-tag-immutability` stay Active.
Way back: the same field → **Active** → **Save changes**.

**5.2 The entry out of the list.** (3 clicks)
**release-tag-creation** → Bypass list → the bin beside `wimdotgg-release` → **Save changes**.
You see: "Bypass list is empty".
Way back: **Add bypass** → `wimdotgg-release`; the list takes it at once → **Save changes**.

**5.3 The switch out.** (3 clicks)
[Variables](https://github.com/wianvdm/gw-copy-428/settings/variables/actions) → `GATE_MODE` → the bin → confirm. The other variable stays.
You see: `GATE_MODE` is gone.
Way back: add it again with the value `active`.

**Tell the agent "off".** It takes the release change and the install back, in two pull requests that it merges itself, as the project's own rules allow. Then it compares the files, the old issues, the rules, the labels and the settings with the state before. **Wait for "proof saved", about an hour.** Part 2 comes only after that line. If it writes "difference" instead, nothing is deleted, and you are asked again.

## Part 2: delete

**5.4 The copy out of both apps.** (6 clicks)
[Your installations](https://github.com/settings/installations) → **wimdotgg-agent** → **Configure** → the cross beside `gw-copy-428` → **Save**. The same for **wimdotgg-release**.
You see for each: only `gw-fresh-419`. Remove nothing else.
Way back, only before 5.5: the same page → **Select repositories** → `gw-copy-428` → **Save**.

**5.5 Delete the copy.** (6 clicks)
[Its settings](https://github.com/wianvdm/gw-copy-428/settings) → Danger Zone → **Delete this repository** → follow the questions → type `wianvdm/gw-copy-428` → **Delete this repository**. Before the last click the page must say **gw-copy-428**.
You see: the repository is gone. **This cannot be undone.** Its secret, variables, rules, issues and pull requests go with it. What was tried is on record in `groundwork`.

**5.6 Delete the key of the copy.** (4 clicks)
[Keys of the release app](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/key_pairs) → the key made in step 1.6 of visit 1, known by its fingerprint → **Delete** → confirm.
You see: the two older keys are left. **They stay:** `groundwork` works with them.
**This cannot be undone,** and it is what we want: the key is dead everywhere at once.

## What stays afterwards

Nothing on your account but the two apps, still for `gw-fresh-419`. The agent deletes the folder `gw-copy-428` in your Downloads and its own copies.

## A yes covers (answer A)

1. On `wianvdm/gw-copy-428`: `groundwork-main`, `groundwork-epic-branches` and `groundwork-issue-branches` to Disabled; the entry `wimdotgg-release` out of the bypass list of `release-tag-creation`; the variable `GATE_MODE` deleted.
2. Only after "proof saved": `gw-copy-428` out of the lists of `wimdotgg-agent` and `wimdotgg-release`; **the deletion of the repository `wianvdm/gw-copy-428`**; the deletion of the one key of `wimdotgg-release` that was made in step 1.6.

**Not covered:** deleting anything else, any other key, creating a key, `winzelle-projects`, `gw-fresh-419`, and part 2 when the comparison shows a difference.
