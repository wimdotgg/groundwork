> **Done on 2026-12-30, 16:04Z to 16:06Z,** by an agent on the yes of the owner. The drill passed at 17:45Z, and the copy is deleted. Nobody does these steps again.

# Visit 2: switch groundwork on in the copy

The copy `wianvdm/gw-copy-428` now holds groundwork, and one small pull request has passed the new check, **Gate**. This visit makes Gate the rule. **Your real project `winzelle-projects` is not touched in any step.**

**Computer, about 10 minutes.** About 29 clicks. No key in this visit.

## Who clicks?

- **A.** An agent does exactly the steps below in the browser you are signed in to, and nothing else. That includes your approval in step 2.4, given in your name. The record says that an agent did it. You enter a password or code if GitHub asks for one.
- **B.** You do the steps yourself. The agent goes along, one step at a time.

No answer means no, and nothing happens. **Stop** when a page shows something other than "You see". The address always says **gw-copy-428**.

## The steps

**2.1 Bring in three rules.** (13 clicks)
The files are in **Downloads**, folder **gw-copy-428** (not in its folder `project`).
[Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **New ruleset** → **Import a ruleset** → the file → **Create**. In this order:

| File | You see before **Create** |
|---|---|
| `epic-branches.json` | **groundwork-epic-branches**, Active, bypass list empty, required check **Gate (epic)** |
| `issue-branches.json` | **groundwork-issue-branches**, Active, bypass list empty, no required check |
| `main.json`, the last one | **groundwork-main**, Active, bypass list empty, required check **Gate** |

You see at the end: six rules, all Active. The three old ones, `main`, `release-tag-creation` and `release-tag-immutability`, are unchanged.
**Starts by itself:** each rule holds as soon as it is there. From now on nothing gets into `main` of the copy without Gate.
Way back: open the rule → Enforcement status → **Disabled** → **Save changes**. Only names that begin with `groundwork-`.

**2.2 Try the way back once.** (6 clicks)
**groundwork-main** → Enforcement status → **Disabled** → **Save changes**. Tell the agent "off" and wait for "read", about a minute. Then the same field → **Active** → **Save changes**.
You see: Active again. Do not leave it on Disabled.

**2.3 Let groundwork's release app make version tags.** (6 clicks)
[Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **release-tag-creation** → Bypass list → **Add bypass** → `wimdotgg-release`; the list takes it at once → **Save changes**.
You see: one entry in the list, `wimdotgg-release`.
Way back: the bin beside the entry → **Save changes**.

**2.4 Approve one change.** (4 clicks)
[Its changes](https://github.com/wianvdm/gw-copy-428/pull/19/files) → **Submit review** → **Approve** → **Submit review**.
You see before it: one file, `release-please.yml`, three lines: the place `main`, and the ID and key of groundwork's release app instead of the old one. Gate waits only for this approval, because the file is protected. In the copy this workflow is switched off, so nothing is released.
You see after it: "approved these changes". **Starts by itself:** Gate judges again; the agent then merges the change. Nothing else is merged into the copy before that. If the change should need a new version all the same, your approval ends, and you are asked again.
Way back before the merge: the same button → **Request changes**. After it: the agent takes the change back.

**Tell the agent "visit 2 done".** It reads everything back and then runs the test of the rules, about three hours without you. It tries what must be refused: a merge without Gate, a forged Gate, a version tag by the wrong app, a missing signal.

**If it writes "not passed":** the three rules whose names begin with `groundwork-` are set to **Disabled**, no others, also if a message names others. An agent does that only if your yes covers it, see below.

## What stays afterwards

Six rules, one entry in a bypass list and one merged change, all in the copy. The last visit deletes the copy, and all of it goes with it.

## A yes covers (answer A)

Only on `wianvdm/gw-copy-428`:
1. the import of `epic-branches.json`, `issue-branches.json` and `main.json`, once each;
2. `groundwork-main` to Disabled and back to Active, once;
3. one entry, `wimdotgg-release`, in the bypass list of `release-tag-creation`;
4. one approval of pull request 19 at the head `74d3f6ca84da2b1686b43af3a8a6d426892b97cd`, and only when Gate lacks nothing but this approval;
5. only if the test ends with "not passed": the three `groundwork-` rules to Disabled.

**Not covered:** any other approval, any key, deleting anything, `winzelle-projects`, the last visit. The yes ends with step 2.4; point 5 ends when the test has said "passed".
