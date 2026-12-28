# Your visits for stage 6C

Ten short visits: five on a copy that you delete afterwards, five on the real `winzelle-projects`. Use the browser, not the GitHub app. The agent says when each one can start and fills in every `<...>`. Between visits everything can wait, also for days.

Before each visit the coordinating session asks you: may an agent do it in the browser you are signed in to, or do you want to be walked through it? The line **"A yes covers"** is then the whole list. Passwords, codes and the text of a key are always yours.

| Visit | For | Where | About |
|---|---|---|---|
| 1 Make the copy | #428 | Computer | 78 clicks, 35 minutes with one wait |
| 2 Switch on, first time | #428 | Computer | 29 |
| 3 Take back, first time | #428 | Any | 21 |
| 4 Switch on, second time | #428 | Computer | 26 |
| 5 Take back and delete | #428 | Any | 31 |
| 6 Look and decide | #429 | Computer | 12, and the answers |
| 7 Apps and key | #430 | Computer | 32 |
| 8 Merge the install | #430 | Phone | 8 |
| 9 Switch on | #431 | Computer | 29 |
| 10 Tidy up and first issue | #431 | Phone | 12 |

And one page for the way back on the real project, at the end; with luck you never need it. Counted from the steps, not tried. **Stop and tell the agent whenever a page shows something other than "You see".**

---

## Visit 1 (computer): make the copy

The copy is public like the original, has no secret of the project and deploys nothing.

**1.1** [New repository](https://github.com/new?owner=wianvdm&name=gw-copy-428&visibility=public) → **Add README** on → **Create repository**.
You see: `wianvdm/gw-copy-428`, Public. Tell the agent "created". It sends two links for 1.2.

**1.2** `<LINK agent App>` → check **Only select repositories** and only `gw-copy-428` → **Install**. The same with `<LINK release App>`.
You see: [your installations](https://github.com/settings/installations) list both, each with `gw-copy-428`. Tell the agent "Apps in".
**Starts by itself:** the agent fills the copy, about half an hour. Go on meanwhile.

**1.3** [Advanced Security](https://github.com/wianvdm/gw-copy-428/settings/security_analysis) → Dependency graph → **Enable**, unless it says Disable.

**1.4** [Settings](https://github.com/wianvdm/gw-copy-428/settings) → Pull Requests: **Allow merge commits** and **Allow squash merging** ticked, default squash message **Pull request title** (that leaves the text below it empty), **Allow auto-merge** ticked.

**1.5** [Release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **New key**. A file downloads. Note the start of its fingerprint; visit 5 deletes this key. Leave the page open, it shows the Client ID.

**1.6** [New environment](https://github.com/wianvdm/gw-copy-428/settings/environments/new) → `main` → **Configure environment**. In this order:
- Deployment branches and tags → **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**
- **Add environment secret** → `KEEPER_APP_KEY` → the whole text of the file → **Add secret**
- **Add environment variable** → `KEEPER_APP_CLIENT_ID` → the Client ID → **Add variable**

You see: one rule, one secret, one variable. Now delete the file and empty the bin. Visit 7 makes a new key.

**1.7** [New repository variable](https://github.com/wianvdm/gw-copy-428/settings/variables/actions/new) → `GATE_MODE` → `active` → **Add variable**. Nothing happens yet.

**1.8** When the agent writes "copy is in": [Actions](https://github.com/wianvdm/gw-copy-428/actions) → a workflow on the left → **⋯** → **Disable workflow**. Six times: `Deploy production`, `Rollback production`, `Production smoke`, `Release Please`, `Failure alert`, and the one whose name ends in `check`.
You see: each says it was disabled. One cannot be disabled: stop, tell the agent.

**1.9** [Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **New ruleset** → **Import a ruleset** → the file → **Create**. Three times, from `Downloads/gw-copy-428/project`: `main`, `release-tag-creation`, `release-tag-immutability`.
You see: three rulesets, Active, with the names of the real ones.

**Undo:** delete the repository (5.4), delete the key.
**A yes covers:** create `gw-copy-428`; install the two Apps on it alone; dependency graph and four merge settings there; environment `main` with its branch rule and the variable; the variable `GATE_MODE`; the six workflows off; three imports there. **Not:** 1.5 and the secret in 1.6. Those stay yours.

---

## Visit 2 (computer): switch on, first time

On the copy only. The agent has put three files into `Downloads/gw-copy-428`.

**2.1** [Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **New ruleset** → **Import a ruleset** → the file → look at the bypass list: **empty** → **Create**. Three times: `main.json`, `epic-branches.json`, `issue-branches.json`.
You see: six rulesets, all Active; three names begin with `groundwork-`. **Starts by itself:** the rules hold at once.

**2.2** Try the switch: **groundwork-main** → Enforcement status **Disabled** → **Save changes**. Tell the agent "off", wait for "read". Then **Active** → **Save changes**.

**2.3** [release-tag-creation](https://github.com/wianvdm/gw-copy-428/settings/rules) → Bypass list → **Add bypass** → `wimdotgg-release` → **Add selected** → **Save changes**.

**2.4** `<LINK release PR/files>` → **Submit review** → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges it when Gate has passed.

Tell the agent "visit 2 done". **Starts by itself:** the agent runs the drill, about three hours.
If it writes "not passed": set to **Disabled** only names that begin with `groundwork-`, even if the message names others.
**Undo:** visit 3.
**A yes covers:** on `gw-copy-428`: three imports, `groundwork-main` off and on once, one bypass entry, one approval of the named PR at the named head; and only if the agent writes "not passed", the three `groundwork-` rulesets to Disabled.

---

## Visit 3: take back, first time

On the copy only.

**3.1** [Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **groundwork-main** → **Disabled** → **Save changes**. The same for **groundwork-epic-branches** and **groundwork-issue-branches**. Leave the other three.
Tell the agent "off", wait for "read".

**3.2** `release-tag-creation` → Bypass list → remove `wimdotgg-release` → **Save changes**.

**3.3** Delete the three that begin with `groundwork-`: open each → **⋯** → **Delete ruleset** → confirm. The next import needs the names.

**3.4** [Branches](https://github.com/wianvdm/gw-copy-428/branches) → the bin next to `epic/<N>`, which the drill left.

You see: the three rulesets of the project, Active. **Starts by itself:** the agent takes the files back, compares everything and installs a second time, about two hours.
**Undo:** import again, as in 2.1.
**A yes covers:** on `gw-copy-428`: disable and delete the three `groundwork-` rulesets, remove one bypass entry, delete the named `epic/<N>`.

---

## Visit 4 (computer): switch on, second time

On the copy only. The agent has put three new files into `Downloads/gw-copy-428`.

**4.1** [Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **New ruleset** → **Import a ruleset** → the file → bypass list **empty** → **Create**. Three times: `main.json`, `epic-branches.json`, `issue-branches.json`.
You see: six rulesets, all Active.
**4.2** `release-tag-creation` → Bypass list → **Add bypass** → `wimdotgg-release` → **Add selected** → **Save changes**.
**4.3** `<LINK second release PR/files>` → **Submit review** → **Approve** → **Submit review**.

Tell the agent "visit 4 done". **Starts by itself:** the second drill, about three hours. If the agent writes "not passed": set only the names that begin with `groundwork-` to **Disabled**.
**Undo:** visit 5.
**A yes covers:** on `gw-copy-428`: three imports, one bypass entry, one approval of the named PR at the named head; and only if the agent writes "not passed", the three `groundwork-` rulesets to Disabled.

---

## Visit 5: take back and delete

**5.1** [Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **groundwork-main**, **groundwork-epic-branches** and **groundwork-issue-branches**: each to **Disabled** → **Save changes**. `release-tag-creation` → Bypass list → remove `wimdotgg-release` → **Save changes**. [Variables](https://github.com/wianvdm/gw-copy-428/settings/variables/actions) → `GATE_MODE` → bin → confirm. Tell the agent "off" and wait until it writes **"proof saved"**, about an hour.
**5.2** Read `<LINK evidence comment>`: two runs, each with "passed" and "unexpected: none".
**5.3** [Installations](https://github.com/settings/installations) → each of the two Apps → **Configure** → remove `gw-copy-428` → **Save**. If it is the only repository, leave it until visit 7 has added the real one.
**5.4** [Settings](https://github.com/wianvdm/gw-copy-428/settings) → Danger Zone → **Delete this repository** → follow the questions → type the name → **Delete**. The address must say **gw-copy-428**.
**This cannot be undone.** Its secret goes with it.
**5.5** [Release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **Delete** the key from 1.5, by its fingerprint. The others stay: `groundwork` works with them.
**A yes covers:** on `gw-copy-428`: three rulesets to Disabled, one bypass entry, the variable `GATE_MODE` deleted; the two App lists, the key from 1.5 by its fingerprint, and the deletion of `wianvdm/gw-copy-428`, only after "proof saved".

---

## Visit 6 (computer): look and decide

Nothing is changed here, on no page.

**6.1** The [decision list](<LINK>): answer Q1 to Q9 with one word each, or "as recommended". Name every other row you want differently.
**6.2** The dashboard of the site's hosting → the project of this site → its Git or build settings.
You see: no build or deployment starts from a push to `main`. Answer "no", or **"stop"** and what it says, without any secret.
**6.3** [Secrets](https://github.com/wianvdm/winzelle-projects/settings/secrets/actions): is there anything under **Repository secrets**? Answer "none", or how many. Not the names, not in public.
**6.4** [Settings](https://github.com/wianvdm/winzelle-projects/settings) → Pull Requests: tell the agent what is ticked, and the default squash message.
**6.5** [Rules](https://github.com/wianvdm/winzelle-projects/settings/rules) → open each of the three → read its **Bypass list**. Expected: `main` nobody, `release-tag-creation` your own release App, `release-tag-immutability` nobody.

**Starts by itself:** nothing. **Undo:** not needed.
**A yes covers:** reading these pages. The answers to Q1 to Q4 and Q8 are yours in any case, and so is the hosting dashboard: it is not GitHub, so it needs a yes that names it.

---

## Visit 7 (computer): Apps and key

The real repository. Nothing in it changes for anybody yet.

**7.1** `<LINK agent App>` → **Only select repositories** → `winzelle-projects` is in the list, nothing removed → **Install** or **Save**. The same with `<LINK release App>`.
You see: [your installations](https://github.com/settings/installations) show both with `winzelle-projects`, and no repository you did not choose. A page that asks for other permissions than `<LIST>`: cancel.

**7.2** A new key as in 1.5. This one stays in use, so visit 5 does not touch it. Then [New environment](https://github.com/wianvdm/winzelle-projects/settings/environments/new) → `main` → as in 1.6, with the branch rule first, then the secret `KEEPER_APP_KEY`, then the variable `KEEPER_APP_CLIENT_ID`.
You see: three environments: `main`, `production`, `release`. The last two are the project's; do not open them. Now delete the key file and empty the bin.

**7.3** [Settings](https://github.com/wianvdm/winzelle-projects/settings) → Pull Requests: **Allow merge commits** on, default squash message **Pull request title** (that leaves the text below it empty), **Allow auto-merge** on. Leave the rest.

**7.4** Only if 6.3 found a repository secret: the agent tells you privately which environment it belongs to. Add it there first. Delete the old one only after the workflow that uses it has run. **A deleted secret cannot be read back.**

**Starts by itself:** nothing.
**Undo:** uninstall both Apps, delete the environment `main`, untick 7.3.
**A yes covers:** on `winzelle-projects`: the two Apps on this repository; environment `main` with its branch rule and the variable; the three merge settings. **Not:** the key text, and 7.4.

---

## Visit 8 (phone): merge the install

**8.1** `<LINK install PR>`: read "Files with a decision" and the agent's comment with the 10 files of the project that change. Both must say what you decided. `Verify` and `PR metadata` are green.
**8.2** **Squash and merge** → **Confirm**.
You see: Merged. **Starts by itself:** the project's own checks and its release workflow. No release pull request appears, and nothing deploys: the title begins with `chore`.
**8.3** Wait until the agent writes "compared". Then [New repository variable](https://github.com/wianvdm/winzelle-projects/settings/variables/actions/new) → `GATE_MODE` → `active` → **Add variable**.
**Starts by itself:** Gate judges every open pull request, now and once an hour. #154 and #155 get a red check and a comment. That is right, and it blocks nothing.

**Undo:** delete `GATE_MODE`; **Revert** on the pull request, and merge that one.
**A yes covers:** merge of the named PR at the named head; the variable `GATE_MODE`. The merge is your judgement: an agent only presses the button after you have read it.

---

## Visit 9 (computer): switch on

Start when the agent writes "Gate has passed a pull request" and has put three files into `Downloads/winzelle-projects`.

**9.1** [Rules](https://github.com/wianvdm/winzelle-projects/settings/rules) → **New ruleset** → **Import a ruleset** → the file → bypass list **empty** → **Create**. Three times: `main.json`, `epic-branches.json`, `issue-branches.json`.
You see: six rulesets. The three old ones are unchanged. "Name must be unique": cancel, tell the agent.
**Starts by itself:** from now on nothing gets into `main` without Gate.
**9.2** Only if you chose groundwork's App in Q2: `release-tag-creation` → Bypass list → **Add bypass** → `wimdotgg-release` → **Add selected** → **Save changes**. Leave your own App in the list.
**9.3** Same condition: `<LINK release PR/files>` → **Submit review** → **Approve** → **Submit review**.
You see: "approved these changes".

Tell the agent "visit 9 done". **Starts by itself:** the drill, about three hours.
**If the agent writes "not passed" or "back":** set `groundwork-main`, `groundwork-epic-branches` and `groundwork-issue-branches` to **Disabled**, and only those. The project then works as before.
**A yes covers:** on `winzelle-projects`: three imports; one bypass entry; one approval of the named PR at the named head; and only if the agent writes "not passed" or "back", the three `groundwork-` rulesets to Disabled.

---

## Visit 10 (phone): tidy up, and the first issue

Start when the agent writes "passed".

**10.1** The drill left the branch `epic/<N>`. [Rules](https://github.com/wianvdm/winzelle-projects/settings/rules) → **groundwork-epic-branches** → **Disabled** → **Save changes**. [Branches](https://github.com/wianvdm/winzelle-projects/branches) → the bin next to `epic/<N>`. Then the ruleset back to **Active** → **Save changes**.
You see: `epic/<N>` is gone, the ruleset is Active.
**10.2** `<LINK pull request of the first old issue>`: read it. Only if it changes a protected file: **Submit review** → **Approve** → **Submit review**. **Starts by itself:** the agent merges it.
**10.3** Look: [Releases](https://github.com/wianvdm/winzelle-projects/releases) and [Actions](https://github.com/wianvdm/winzelle-projects/actions) show no release and no production run since visit 8.

**Undo:** the merged pull request can be reverted. The branch held nothing.
**A yes covers:** `groundwork-epic-branches` off and on, the named branch, one approval of the named PR.

After this the helpers of the hourly run may go on, one at a time, whenever you like. Nothing in stage 6C needs them.

---

## Only if it has to go back: the real project

Start when the agent writes "back" and says why, or whenever you want out. About 20 clicks, also from the phone.

**B1** [Rules](https://github.com/wianvdm/winzelle-projects/settings/rules) → **groundwork-main**, **groundwork-epic-branches**, **groundwork-issue-branches**: each to **Disabled** → **Save changes**. No other one. The project works as before from here on; the rest can wait.
**B2** [Variables](https://github.com/wianvdm/winzelle-projects/settings/variables/actions) → `GATE_MODE` → bin → confirm.
**B3** Only if 9.3 has merged: `<LINK revert of the release PR>` → **Squash and merge** → **Confirm**. Then `release-tag-creation` → Bypass list → remove `wimdotgg-release` → **Save changes**.
**B4** `<LINK revert of the install PR>`, checks green → **Squash and merge** → **Confirm**.
You see: the files of the project as before, with everything that was merged since. **Starts by itself:** the agent compares and reports.
**B5** Only if the project stays without groundwork: uninstall both Apps for it, delete the environment `main`, and delete its key at the release App. The merge settings of 7.3 back to what 6.4 noted.

**Undo:** the three rulesets to **Active** and `GATE_MODE` = `active` again, as long as B4 is not done. After B4 the install starts anew.
**A yes covers:** on `winzelle-projects`: the three `groundwork-` rulesets to Disabled; `GATE_MODE` deleted; merge of the one or two named reverts at the named heads; one bypass entry removed. **Not:** B5; it needs a yes of its own, and the key stays yours.
