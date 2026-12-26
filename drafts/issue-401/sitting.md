# Let the release App work in the practice repository

What this proves: the release App can check, update, merge and release on its own. Everything happens in **groundwork-drill**. Only steps 1.1 and 1.2 touch the App itself, which `groundwork` uses too.

| Visit | Where | Your time | Clicks | Then the agent needs |
|---|---|---|---|---|
| 1 | **Computer** | about 17 minutes | 48, or 51 if you pick repositories one by one | about 45 minutes |
| 2 | **Computer** | about 10 minutes | 33; 39 if GitHub keeps both copies of a name, 43 if it refuses the names | about 90 minutes |
| 3 | Phone | 3 minutes | 6 | done |

**Why three:** GitHub may ask for the App's check only after the App has posted one, and that needs visit 1. The second release exists only after the first one is out.
Use the browser. Every pause is safe, also overnight. The agent writes when a visit can start, reads everything back itself, and merges; you merge nothing.

**Stop and tell the agent** when a page shows something other than "You see", or when you cannot find a button. GitHub may ask for your password once per visit; that is normal.

## Visit 1 (computer): the App and its key

**1.1 Two more permissions.** [The App's permissions](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions) → **Repository permissions** → **Actions: Read-only** → **Checks: Read and write** → **Save changes**.
You see, before you save: Actions read-only; Checks, Contents, Issues and Pull requests read and write; Metadata read-only; nothing else.
Undo: set both back to **No access** and save.

**1.2 Accept them.** [Installations](https://github.com/organizations/wimdotgg/settings/installations) → **Configure** beside wimdotgg-release → **Review request** → **Accept new permissions**.
Then look at "Repository access" on the same page. **All repositories**: leave it, done. **Only select repositories**: add **groundwork-drill** → **Save**, and leave the ones that are there.
You see: no request left, and groundwork-drill covered.
Undo: take groundwork-drill out of the list and save. If it says "All repositories", leave it.

**1.3 Two protected places for the key.** Twice the same steps, once with the name `main` and once with the name `release`:
[New environment](https://github.com/wimdotgg/groundwork-drill/settings/environments/new) → the name → **Configure environment** → under "Deployment branches and tags" choose **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**. The rule is `main` both times.
You see on each page: one rule, `main`. No reviewers. Leave both pages open for 1.4.
Undo: [Environments](https://github.com/wimdotgg/groundwork-drill/settings/environments) → **Delete** at `main` and at `release`.

**1.4 The key.** Never paste it into a chat, a comment or a file. It goes into two fields on GitHub, both named below.
[The App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → Private keys → **Generate a private key**, once. A file downloads. Open it with Notepad and copy everything.
- On the page of `main`: **Add environment secret** → name `KEEPER_APP_KEY` → paste as value → **Add secret**.
- On the page of `release`: **Add environment secret** → name `RELEASE_APP_KEY` → paste the same text → **Add secret**. Then **Add environment variable** → name `RELEASE_APP_CLIENT_ID` → value `Iv23liaJleQs0W1ikljd` (not secret) → **Add variable**.

Close Notepad and delete the downloaded file for good (Shift+Delete).
You see: at `main` one secret; at `release` one secret and one variable. On the App's page one key more than before; the old one keeps working.
Undo: on the App's page delete the **newest** key; both copies are then dead. Never the older one: `groundwork` releases with it.

**1.5 Approve three pull requests:** [the setup](https://github.com/wimdotgg/groundwork-drill/pull/<S>/files), [plan X](https://github.com/wimdotgg/groundwork-drill/pull/<PLAN-X>/files), [plan Y](https://github.com/wimdotgg/groundwork-drill/pull/<PLAN-Y>/files). Each: **Review changes** → **Approve** → **Submit review**.
You see: "approved these changes". Each plan is one new file under `docs/plans/`.
Undo before the merge: **Review changes** → **Request changes**.

Write **"visit 1 done"**.
Undo all of visit 1 while the setup is not merged: the undo lines of 1.4, 1.3, 1.2 and 1.1, in this order. Once it is merged, write **"back"** first. The agent sends one PR that puts the old check back. Approve it, wait until the agent writes "old check is back", then the same four lines.

## Visit 2 (computer): the rules

Start when the agent writes "visit 2 ready". Your files are in `Downloads\groundwork-visit`.

**2.1 Import four files.** [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset** → double-click the file → **Create**. Once per file, in the order of their numbers.

| File | You see before **Create** |
|---|---|
| `1-main.json` | Bypass list: the organization admin. No merge queue. "Require branches to be up to date" is on. Required check: **Gate** |
| `2-epic-branches.json` | Bypass list: empty. Required check: **Gate (epic)** |
| `3-release-tag-creation.json` | Bypass list: only **wimdotgg-release** |
| `4-release-tag-immutability.json` | Bypass list: empty |

<!-- The agent keeps the one line that #396 found and deletes the other two. -->
- You see after it: four rulesets, all **Active**, each name once.
- After it **main** and **epic-branches** each stand twice. Delete the old ones: [old main](https://github.com/wimdotgg/groundwork-drill/settings/rules/<OLD-MAIN>), [old epic-branches](https://github.com/wimdotgg/groundwork-drill/settings/rules/<OLD-EPIC>) → **...** → **Delete ruleset** → confirm. Then you see four rulesets, each name once.
- GitHub refuses the names **main** and **epic-branches**. Before the import open [old main](https://github.com/wimdotgg/groundwork-drill/settings/rules/<OLD-MAIN>) and [old epic-branches](https://github.com/wimdotgg/groundwork-drill/settings/rules/<OLD-EPIC>), add `-old` to each name and save. After the import delete these two. Then you see four rulesets, each name once.

If GitHub shows an error instead, stop and send the agent its text.
Undo: see "Taking everything back", numbers 1 to 3. Do not delete a ruleset before number 1 is done.

**2.2 Approve five pull requests**, each with **Review changes** → **Approve** → **Submit review**:
- [a comment in the PR template](https://github.com/wimdotgg/groundwork-drill/pull/<F1>/files)
- [a dependency update](https://github.com/wimdotgg/groundwork-drill/pull/<F5>/files): one line in `issue-format.yml`
- [Epic X](https://github.com/wimdotgg/groundwork-drill/pull/<X>/files) and [Epic Y](https://github.com/wimdotgg/groundwork-drill/pull/<Y>/files): one plan and one note each
- [the first release](https://github.com/wimdotgg/groundwork-drill/pull/<R1>/files): version 0.11.2, its notes hold one bug fix

You see: "approved these changes". **Gate** on the release is red until you approve: that is part of the test.
Undo before the merge: **Request changes**.

Write **"visit 2 done"**. The agent may ask for Epic X or Y once more. Then one safety rule did not hold; it says so and sends the link.

## Visit 3 (phone): the second release

Start when the agent sends the link.

**3.1 Switch the release workflow on.** [New variable of the repository](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions/new) → name `GROUNDWORK_READY` → value `true` → **Add variable**. The address must say **groundwork-drill**.
You see: `GROUNDWORK_READY` under repository variables.
From now on every merge into `main` of the practice repository starts its own release workflow: it opens or updates a release PR, and publishes a release when such a PR was merged. It still merges nothing, and nothing is deployed.
Undo: [Variables](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions) → `GROUNDWORK_READY` → **Delete**.

**3.2 Approve [the second release](https://github.com/wimdotgg/groundwork-drill/pull/<R2>/files)**, after 3.1: **Review changes** → **Approve** → **Submit review**.
You see: version 0.12.0, its notes hold one feature. **Gate** turns green and the App merges. Some minutes later there are [two releases](https://github.com/wimdotgg/groundwork-drill/releases), v0.11.2 and v0.12.0, both by wimdotgg-release.
If the page says the content changed since you looked, look again before you approve.
Undo before the merge: **Request changes**. After it nothing needs undoing: it is a practice release.

## Taking everything back

Nothing here is part of the plan. **Everything stays** for the lane drills of #408, which use the same setup: both environments, both secrets, the variables, the permissions and the rules. Only if you want it gone earlier (36 clicks; 42 if names stand twice, 46 if GitHub refuses them), at the computer:
1. If 3.1 is done, do its undo first. Then write **"back"**. The agent sends one PR that puts the old check back. Approve it as in 1.5 and wait until the agent writes "old check is back". Until number 2 is done nothing merges; that is safe.
2. [Rules](https://github.com/wimdotgg/groundwork-drill/settings/rules): import `1-main.json` and `2-epic-branches.json` from the folder `back` as in 2.1. The agent sends the links <NEW-MAIN> and <NEW-EPIC> of the two rulesets to replace.
<!-- The agent keeps the same one of three lines as in 2.1. -->
   - Nothing else to do: the import replaces them.
   - **main** and **epic-branches** each stand twice: open the two links → **...** → **Delete ruleset** → confirm.
   - GitHub refuses the names: before the import open the two links, add `-new` to each name and save. After the import delete these two.
   You see: one **main**, with a merge queue, and one **epic-branches**, both Active. The agent reads them and writes "old rules are back".
3. On the same page open **release-tag-creation** → **...** → **Delete ruleset** → confirm. The same with **release-tag-immutability**.
4. The undo lines of 1.4, 1.3, 1.2 and 1.1, in this order. Without them the App also keeps the two new permissions in `groundwork`.

**If you think anybody saw the key:** do the undo of 1.4 at once, then tell the agent.

## Why these permissions

| Permission of the App | Why | New? |
|---|---|---|
| Checks: read and write | Post the check **Gate** | yes |
| Actions: read-only | Read which environments exist and how they are protected | yes |
| Contents, Pull requests, Issues: read and write | Merge, tag and release; update and open pull requests; label them | no |
| Metadata: read | Always there | no |

The agent will not ask for any other permission during these visits, also when a test shows that one is missing.
A permission belongs to the App, not to one repository: after 1.2 the App can also post checks in `groundwork`. No workflow there does so today. The real switch needs the same permission, so it does not come back later. The environment and the key for `groundwork` are part of #426.
