> **#401 has merged on 2026-12-28 at 12:08Z as 2e2e7e17 (PR #616). This folder is history.** The records are `docs/overhaul/probes/stage-5.md` and `stage-6.md` on `epic/334`; the copies here are older. All three visits are done: never repeat one.

# Let the release App work in the practice repository

What this proves: the release App can check, update, merge and release on its own. The tests run in the practice repository **groundwork-drill**. Two things reach further: part A changes the App, which `groundwork` uses too, and parts B and C also prepare one place for the key in **groundwork**. That switches nothing on there, and it saves you a second key and a computer visit at the landing (#426).

| Visit | Where | Your time | Clicks | Then the agent needs |
|---|---|---|---|---|
| 1 | **Computer** | about 17 minutes in four parts, stop after any | 66, or 69 if you pick repositories one by one | about 45 minutes |
| 2 | **Computer** | about 13 minutes | 43 | about 90 minutes |
| 3 | Phone | 3 minutes | 6 | done |

**Why three:** GitHub may ask for the App's check only after the App has posted one, and that needs visit 1. The second release exists only after the first one is out.
Use the browser. Every pause is safe, also overnight. The agent writes when a visit can start, reads everything back itself, and merges; you merge nothing.

**Stop and tell the agent** when a page shows something other than "You see", or when you cannot find a button. GitHub may ask for your password once per visit; that is normal.

## Visit 1 (computer): the App and its key

**Visit 1 is done, parts A to D (2026-12-27). Do not repeat any of it: go on with visit 3.** Its text stays here for "Undo" and "Taking everything back".

Four parts. Each stands alone: stop after any of them and go on another day. The order is free, only C needs B. The agent merges the setup only when all four are done.
**Two repositories appear here.** `groundwork-drill` is for practice, `groundwork` is the real one. Every link opens the right one; look at the address before you type.

### Part A, done: two more permissions (about 3 minutes, 9 or 12 clicks)

**A1.** [The App's permissions](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions) → **Repository permissions** → **Actions: Read-only** → **Checks: Read and write** → **Save changes**.
You see, before you save: Actions read-only; Checks, Contents, Issues and Pull requests read and write; Metadata read-only; nothing else.

**A2.** [Installations](https://github.com/organizations/wimdotgg/settings/installations) → **Configure** beside wimdotgg-release → **Review request** → **Accept new permissions**.
Then look at "Repository access" on the same page. **All repositories**: leave it, done. **Only select repositories**: add **groundwork-drill** → **Save**, and leave the ones that are there.
You see: no request left, and both groundwork and groundwork-drill covered.

Write **"A done"**.
Undo: take groundwork-drill out of the list if you added it, and save. Then set both permissions of A1 back to **No access** and save.

### Part B, done: three places for the key (about 7 minutes, 29 clicks)

The steps are the same three times: open the link → the name → **Configure environment** → under "Deployment branches and tags" choose **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**. The rule is `main` every time, no reviewers. For a variable: **Add environment variable** → name → value → **Add variable**. The value is `Iv23liaJleQs0W1ikljd` both times; it is not secret.

| | The address says | Name | Then add the variable |
|---|---|---|---|
| **B1** | [groundwork-**drill**](https://github.com/wimdotgg/groundwork-drill/settings/environments/new) | `main` | none |
| **B2** | [groundwork-**drill**](https://github.com/wimdotgg/groundwork-drill/settings/environments/new) | `release` | `RELEASE_APP_CLIENT_ID` |
| **B3** | [groundwork](https://github.com/wimdotgg/groundwork/settings/environments/new), the real one | `main` | `KEEPER_APP_CLIENT_ID` |

You see: [the drill](https://github.com/wimdotgg/groundwork-drill/settings/environments) lists **main** and **release**; [groundwork](https://github.com/wimdotgg/groundwork/settings/environments) lists **admin**, **main** and **release**. In groundwork you never open **admin** or **release**: they are in use.

Write **"B done"** and go on when the agent answers "B is right": it reads the names and branch rules in both repositories. No answer within a few minutes: stop here, C can wait.
Undo: on the drill's list **Delete** at `main` and `release`; on groundwork's list **Delete** at `main` only.

### Part C, done: the key (about 5 minutes, 19 clicks; do this part in one go)

Done: each of the three places below holds its key. Two are in the practice repository, one is in the real one. In `groundwork` never open **admin** or **release**: they are in use, and **release** looks almost the same.
The key file exists only during this part. Never paste its text into a chat, a comment or a file; it goes into the three fields below and nowhere else.

**C1.** [The App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** on the left → **Key pairs** → **New key**, once. A file downloads. Open it with Notepad and copy everything.

**C2.** Three times: open the list → the environment → **Add environment secret** → name → paste → **Add secret**.

| The address says | Environment | Name of the secret | Afterwards the page shows |
|---|---|---|---|
| [groundwork-**drill**](https://github.com/wimdotgg/groundwork-drill/settings/environments) | `main` | `KEEPER_APP_KEY` | 1 secret, no variable |
| [groundwork-**drill**](https://github.com/wimdotgg/groundwork-drill/settings/environments) | `release` | `RELEASE_APP_KEY` | 1 secret, and `RELEASE_APP_CLIENT_ID` |
| [groundwork](https://github.com/wimdotgg/groundwork/settings/environments), the real one | `main` | `KEEPER_APP_KEY` | 1 secret, and `KEEPER_APP_CLIENT_ID` |

A page shows anything else, for example a second secret: you are in the wrong place. Nothing breaks while you look. Delete the secret you just added there and add it in the right place. If you changed a secret that was already there, stop and tell the agent.

**C3. Delete the key file now**, as soon as the three pages look like the table and before you leave the computer: close Notepad, then Shift+Delete on the file. Nobody needs it again; for a later mistake you make a new key.

Write **"C done"** and the names you saw, page by page, for example "drill main: KEEPER_APP_KEY". The agent cannot read them.
You see on the App's page: one key more than before; the old one keeps working.
Undo: on the App's page delete the **newest** key; all three copies are then dead. Never the older one: `groundwork` releases with it. After that delete the three secrets, or leave them: they open nothing.

### Part D, done: three approvals (about 3 minutes, 9 clicks; the phone is fine)

All three are in the practice repository groundwork-**drill**. Each time: open the link, look, then **Submit review** → **Approve** → **Submit review**.

| Open | What you approve | You see that it is right |
|---|---|---|
| [The setup](https://github.com/wimdotgg/groundwork-drill/pull/112/files) | The release App takes over the check **Gate** in the practice repository, and three test workflows are added that only start by hand. **Starts by itself:** the regular check of Gate, every hour | 16 files. In `gate.yml`, green lines with `environment: main` and `client-id: Iv23liaJleQs0W1ikljd`. The key itself appears nowhere, only its name |
| [Plan X](https://github.com/wimdotgg/groundwork-drill/pull/115/files) | One practice Epic with one small task | One new file, `docs/plans/109.md`, with one task, #113 |
| [Plan Y](https://github.com/wimdotgg/groundwork-drill/pull/116/files) | A second practice Epic, whose landing becomes the second test release | One new file, `docs/plans/110.md`, with one task, #114 |

You see after each: "approved these changes". Before it a red **Gate** or **Gate (epic)** is normal: it waits for you. On the two plans an older red **Gate** stays; it does not count there.
Nothing changes at once. The agent merges the plans soon, and the setup only after another test run in the practice repository. You merge nothing.

Write **"D done"**.
Undo before the merge: **Submit review** → **Request changes**. Once the setup is merged, write **"back"** and follow "Taking everything back".

## Visit 2 (computer): the rules

**Visit 2 is done (2026-12-27). Do not repeat any of it: go on with visit 3.** Its text stays here for "Undo" and "Taking everything back".

Start when the agent writes "visit 2 ready". Your files are in `Downloads\groundwork-visit`.

**What changes in this visit:** in the practice repository, `main` and the Epic branches accept only a **Gate** from the release App, `main` loses its merge queue, and release tags can be made only by the release App and never moved or deleted. **Starts by itself:** nothing. The real `groundwork` is not touched.

**2.1 Rename two rulesets, then import four files.** GitHub takes no file whose name exists already, so the two old ones step aside first.
Open [old main](https://github.com/wimdotgg/groundwork-drill/settings/rules/30628001): in the name field make **main** into `main-old` → **Save changes**. Then [old epic-branches](https://github.com/wimdotgg/groundwork-drill/settings/rules/30631692): `epic-branches-old` → **Save changes**. Change nothing else: both stay **Active**, so no branch is without rules.
Then [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset** → double-click the file → **Create**. Once per file, in the order of their numbers.

| File | You see before **Create** |
|---|---|
| `1-main.json` | Bypass list: **Organization admin**, set to **Allow for pull requests only**, and nobody else. No merge queue. "Require branches to be up to date" is on. Required check: **Gate** |
| `2-epic-branches.json` | Bypass list: empty. Required check: **Gate (epic)** |
| `3-release-tag-creation.json` | Bypass list: only **wimdotgg-release**, always allowed |
| `4-release-tag-immutability.json` | Bypass list: empty |

The agent cannot read the bypass lists. If one differs, do not press **Create**: stop and tell the agent.
You see after it: six rulesets, all **Active**: four new ones, **main-old** and **epic-branches-old**. Old and new both apply now, so nothing merges until 2.3 is done. A pause here is safe.
Write **"imported"** and go on with 2.2.
"Name must be unique": that old ruleset still has its old name. Rename it and import the file again. Any other error: stop and send the agent its text.
Undo: write **"back"**. The agent answers which rulesets to delete and which to rename.

**2.2 Approve five pull requests**, each with **Submit review** (top right) → **Approve** → **Submit review**. GitHub renamed the first button; it was "Review changes".

| Open | What you approve | You see that it is right | Starts by itself |
|---|---|---|---|
| [Template](https://github.com/wimdotgg/groundwork-drill/pull/137/files) | A corrected comment in the pull request template | One file, one line | nothing |
| [Dependency](https://github.com/wimdotgg/groundwork-drill/pull/141/files) | A newer version of one GitHub Action | One file, `issue-format.yml`, one line | nothing new |
| [Epic X](https://github.com/wimdotgg/groundwork-drill/pull/121/files) | The landing of the first practice Epic | Two files: a plan and a note | nothing |
| [Epic Y](https://github.com/wimdotgg/groundwork-drill/pull/124/files) | The landing of the second practice Epic | Two files: a plan and a note | nothing |
| [Release](https://github.com/wimdotgg/groundwork-drill/pull/143/files) | The first test release, 0.11.2 | `version.txt` says 0.11.2, and the notes hold one bug fix | nothing: the agent publishes it later |

You see after each: "approved these changes". **Gate** is red on all five until you approve: that is part of the test. On Epic X it stays red a while longer, because the test of another agent still hangs below that Epic; that is no fault of yours.
Nothing merges while you do this. After "visit 2 done" the agent lets the release App update and merge these five; that is what this visit tests.
Undo before the merge: the same button → **Request changes**.

**2.3 Delete the two old rulesets**, when the agent has written "the new rules are right". It reads them while you do 2.2.
First open [main-old](https://github.com/wimdotgg/groundwork-drill/settings/rules/30628001) and [epic-branches-old](https://github.com/wimdotgg/groundwork-drill/settings/rules/30631692) and look: the name ends in `-old`, and the source of the required check is **GitHub Actions**. Anything else: delete nothing and tell the agent.
Then on [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules), in the row of **main-old**: **...** → **Delete ruleset** → confirm. The same in the row of **epic-branches-old**.
You see: four rulesets, all **Active**, none with `-old`.
Undo: see "Taking everything back", numbers 1 to 3.

Write **"visit 2 done"**. The agent may ask for Epic X or Y once more. Then one safety rule did not hold; it says so and sends the link.

## Visit 3 (phone): the second release

Start when the agent sends the link.

**What changes in this visit:** the practice repository publishes its second test release, 0.12.0, through its own release workflow. **Starts by itself, from 3.1 on:** that workflow, at every merge into `main` of the practice repository; and after 3.2, once the agent lets the App merge, the release. The real `groundwork` is not touched.

**3.1 Switch the release workflow on.** [New variable of the repository](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions/new) → name `GROUNDWORK_READY` → value `true` → **Add variable**. The address must say **groundwork-drill**. `groundwork` already has a variable of this name and releases with it. If GitHub says the name exists, you are there: change and delete nothing, and open the link again. If GitHub took it in `groundwork`, stop and tell the agent.
You see: `GROUNDWORK_READY` under repository variables.
From now on every merge into `main` of the practice repository starts its own release workflow: it opens or updates a release PR, and publishes a release when such a PR was merged. It still merges nothing, and nothing is deployed.
Undo: [Variables](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions) → `GROUNDWORK_READY` → **Delete**.

**3.2 Approve [the second release](https://github.com/wimdotgg/groundwork-drill/pull/146/files)**, after 3.1: **Submit review** → **Approve** → **Submit review**.
You see: version 0.12.0, its notes hold one feature. **Gate** turns green and the App merges. Some minutes later there are [two releases](https://github.com/wimdotgg/groundwork-drill/releases), v0.11.2 and v0.12.0, both by wimdotgg-release.
If the page says the content changed since you looked, look again before you approve.
Undo before the merge: **Request changes**. After it nothing needs undoing: it is a practice release.

## Taking everything back

Nothing here is part of the plan. **Everything stays** for the lane drills of #408, which use the same setup: the environments, the secrets, the variables, the permissions and the rules. The place in `groundwork` stays for the landing (#426).
**After #426 has landed, ask the agent before you undo A, B or C:** `groundwork` then depends on the same environment, key and permissions.
Only if you want it gone earlier (46 clicks), at the computer:
1. If 3.1 is done, do its undo first. Then write **"back"**.
   **Only if visit 2 stopped in the middle:**
   - You have deleted neither old ruleset: wait for the agent's answer. It names every new ruleset to delete, and which old ones get their names **main** and **epic-branches** again. Delete first, then rename. Then approve the PR below and go on with number 4; numbers 2 and 3 fall away.
   - You have deleted one of the two: delete the other one as in 2.3, then go on here as usual.
   The agent sends one PR that puts the old check back. Approve it as in part D and wait until the agent writes "old check is back". If visit 2 has not begun, go on with number 4: the old rules are still there. After visit 2 this PR still merges, under the new rules; then nothing merges until number 2 is done. That is safe.
2. The same way as in 2.1 and 2.3, with the files `1-main.json` and `2-epic-branches.json` from the folder `back`: open the links <NEW-MAIN> and <NEW-EPIC> from the agent and add `-new` to each name, save, then import the two files. The bypass lists before **Create** are the same as in 2.1. Write **"imported"**. When the agent answers "old rules are back", look at the two links once more: the name ends in `-new`, and the source of the check is **wimdotgg-release**. Then delete these two from their rows in the list.
   You see: one **main**, with a merge queue, and one **epic-branches**, both Active, none with `-new`.
3. On the same page, in the row of **release-tag-creation**: **...** → **Delete ruleset** → confirm. The same in the row of **release-tag-immutability**.
4. The undo lines of parts C, B and A, in this order. Without A the App also keeps the two new permissions in `groundwork`.

**If you think anybody saw the key:** do the undo of part C at once, then tell the agent. The place in `groundwork` then needs a new key too.

## Why these permissions

| Permission of the App | Why | New? |
|---|---|---|
| Checks: read and write | Post the check **Gate** | yes |
| Actions: read-only | Read which environments exist and how they are protected | yes |
| Contents, Pull requests, Issues: read and write | Merge, tag and release; update and open pull requests; label them | no |
| Metadata: read | Always there | no |

The agent will not ask for any other permission during these visits, also when a test shows that one is missing.
A permission belongs to the App, not to one repository: after part A the App can also post checks in `groundwork`. No workflow there does so today. The real switch needs the same permission, so it does not come back later. The place in `groundwork` is not used by any workflow on its `main` until #426, and only the branch `main` may use it.
