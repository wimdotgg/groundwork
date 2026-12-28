> For the session that sends this page, not for the owner. Decided since (D-178): visit 1 is asked for beside visit 2 of #408, before the claim of #419, as a page and a question of its own; visit 2 of #408 goes first, and a no to one does not stop the other. After visit 1 the agent waits for the merge of #408 and for its claim: say so in place of "about an hour" and of the last sentence of visit 1.

# Try groundwork on a small new project of your own

One new, nearly empty test repository on your personal account, `gw-fresh-419`. None of your real projects is touched, and nothing is deployed. Outside that repository only the two Apps change: they become public (1.1).

| Visit | Where | Your time | Clicks | Then the agent works |
|---|---|---|---|---|
| 1 Prepare | **Computer**, because a file moves | 10 minutes | 24 | about an hour |
| 2 Merge, key, rules | **Computer**, because files move | 10 minutes, a wait of about 30, then 10 more | 60 | about three hours, without you |
| Clean up, not needed for the proof | Together with any later visit after #434 | 3 minutes | 9 | nothing |

**Who clicks, asked anew before every visit:**
- **A.** An agent does exactly the numbered steps of that visit in the browser you are signed in to, and nothing else. It stops when the last step is done. The record says that an agent did it. In visit 2 that includes merging the install (2.1) and your approval of a plan (2.6). Yours in any case: every password or code that GitHub asks for, and the key in 2.2, from **New key** to deleting the file.
- **B.** You do the same steps yourself. The agent goes along, one step at a time, and checks each one before the next.

No answer means no.

Use the browser, not the GitHub app. Every pause is safe, also overnight and also inside visit 2. The agent says when a visit can start and fills in every `<...>`. GitHub may ask for your password or a code in between; those clicks are not counted.

**Stop and tell the agent** when a page shows something other than "You see", or when you cannot find a button. The address always says **gw-fresh-419**, except on the pages of the two Apps and your installations.

**One question first: may the two Apps become public?**
- **Yes (recommended):** anybody can then install them on repositories of their own, but gets no key and no access to yours, and you do step 1.1.
- **No:** both stay private, you skip 1.1, and you make two Apps of your own for this account, with about 50 clicks more and their own keys to look after ("Two Apps of your own", at the end).

## Visit 1: prepare

Before you start, the agent has put `project-main.json` into **Downloads**, folder **gw-fresh-419**.

**1.1 Make the two Apps public.** (6 clicks)
[Agent App, Advanced](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-agent/advanced) → Danger zone → **Make public** → confirm. The same for the [release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/advanced).
You see: the button now says **Make private**.
Undo: the same button. It works only while no other account has the App installed, so uninstall it there first.

**1.2 Create the repository.** (3 clicks)
[New repository](https://github.com/new?owner=wianvdm&name=gw-fresh-419&visibility=public) → switch **Add README** on → **Create repository**. No template, no license.
You see: `wianvdm/gw-fresh-419`, Public, with one file.
**Tell the agent "created".** It answers with the two links for 1.6. Go on meanwhile.
Undo: delete the repository, as under "Clean up".

**1.3 Switch the dependency graph on.** (2 clicks)
[Advanced Security](https://github.com/wianvdm/gw-fresh-419/settings/security_analysis) → Dependency graph → **Enable**.
You see: the button says **Disable**. If it says so from the start, leave it.
Undo: that button.

**1.4 Set how pull requests merge.** (4 clicks)
[Settings](https://github.com/wianvdm/gw-fresh-419/settings) → Pull Requests: under **Allow squash merging** choose **Pull request title** as the default message, and tick **Allow auto-merge**.
You see: after a reload both are still there.
Undo: the first field back to **Default message**, the tick off.

**1.5 Give the project a rule of its own.** (5 clicks)
[Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) → **New ruleset** → **Import a ruleset** → double-click `project-main.json` → **Create**.
You see before **Create**: name **project-main**, bypass list empty, one required check, **test**.
You see after it: one ruleset, **Active**.
Why: a real project has rules already. This shows that groundwork leaves them alone.
**Starts by itself:** nothing merges into `main` any more unless the check `test` is green. The agent brings that check with its first pull request.
Undo: open the ruleset → **Delete ruleset**.

**1.6 Install both Apps, on this repository only.** (4 clicks)
The agent's link for the [agent App](<LINK A>) → **Install**. The same with the link for the [release App](<LINK R>).
You see before **Install**: your personal account, **Only select repositories**, and `gw-fresh-419` as the only one. If the page offers all repositories, choose **Only select repositories** and `gw-fresh-419` yourself.
You see after it, for each App: the same one repository. This is also the check of the release App that Look asks you for.
GitHub does not offer your personal account: stop here and tell the agent. The way round it is at the end of this page.
Undo: [your installations](https://github.com/settings/installations) → the App → **Uninstall**.

**Tell the agent: "visit 1 done".** It fills the repository with a small project and opens the install of groundwork.

## Visit 2: merge, key, rules

Start when the agent sends the link for 2.1.

**2.1 Merge the install.** (3 clicks)
[Open the pull request](https://github.com/wianvdm/gw-fresh-419/pull/<N1>) → **Merge pull request** → confirm. If the button says **Squash and merge**, that is as good.
Read two things first: "Files with a decision" (no file of the project is replaced), and the agent's comment about its second commit, which fits the project's own checks to groundwork's files.
You see: **test** is green, then Merged. Other checks may be red or still running; they decide nothing here.
**Starts by itself:** groundwork's checks run on every new pull request here. They block nothing yet.
Undo: **Revert** on the same page, and merge that pull request.

**2.2 Make a protected place, then put a new key there.** (18 clicks)
**The key goes into one field on GitHub. Never paste it into a chat, a comment or another file.**
First the place: [New environment](https://github.com/wianvdm/gw-fresh-419/settings/environments/new) → name `main` → **Configure environment**. On the page that opens: Deployment branches and tags → **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**. No reviewers. Leave the page open.
Then the key: [the release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **New key**. A file downloads; open it with Notepad and copy everything. The older keys keep working. Note the first characters of the new key's fingerprint for the clean-up.
Back on the page of the environment:
- **Add environment secret** → name `KEEPER_APP_KEY` → paste → **Add secret**.
- **Add environment variable** → name `KEEPER_APP_CLIENT_ID` → value `Iv23liaJleQs0W1ikljd` (not secret) → **Add variable**.

You see: one branch rule `main`, one secret, one variable, with exactly these names. Now close Notepad and delete the file with Shift+Delete.
Undo: on the App's page delete the newest key; the copy here is then dead. The place itself: [Environments](https://github.com/wianvdm/gw-fresh-419/settings/environments) → the bin beside `main`.

**2.3 Switch the check on.** (4 clicks)
[New repository variable](https://github.com/wianvdm/gw-fresh-419/settings/variables/actions/new) → name `GATE_MODE` → value `active` → **Add variable**. The address must say **gw-fresh-419**.
Then open the tab **Secrets** beside it. You see: no repository secret, and `KEEPER_APP_KEY` as the only environment secret. This is the second check that Look asks you for; tell the agent what you see.
**Starts by itself:** Gate now judges every pull request here. It still blocks nothing.
Undo: delete the variable.

**Tell the agent: "key done".** It sends one small pull request through Gate and writes the files for 2.4. That takes about half an hour. Wait, or come back whenever you like.

**2.4 Import five files**, when the agent writes "ready". (25 clicks)
With "ready" it sends three answers, in the same message, to what groundwork could not judge by itself: what `ci.yml` calls, that `scripts/gate/` is the folder that was installed, and that `gate-sweep.yml` and `release-please.yml` neither deploy nor release on their own. Read them and answer **"checked"**, or what is wrong.
The files are in **Downloads**, folder **gw-fresh-419**.
[Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) → **New ruleset** → **Import a ruleset** → double-click the file → **Create**. Then the same link again for the next file, in this order:

| File | You see before **Create** |
|---|---|
| `epic-branches.json` | **groundwork-epic-branches**, bypass list empty, required check **Gate (epic)** |
| `issue-branches.json` | **groundwork-issue-branches**, bypass list empty, no required check |
| `release-tag-creation.json` | **groundwork-release-tag-creation**, bypass list: only **wimdotgg-release** |
| `release-tag-immutability.json` | **groundwork-release-tag-immutability**, bypass list empty |
| `main.json`, the last one | **groundwork-main**, bypass list empty, required check **Gate** |

The agent cannot read the bypass lists. If one differs, do not press **Create**: stop and tell the agent.
You see at the end: six rulesets, all **Active**: these five and **project-main**.
**Starts by itself:** each rule holds as soon as its file is imported. Nothing merges by itself.
"Name must be unique": a ruleset of that name is there from an earlier try. Open it, add `-old` to its name → **Save changes**, and import the file again. Delete the `-old` one when the agent has read the new one. Any other error: stop and send the agent its text.
Undo: as in 2.5, for each of the five.

**2.5 Try the way back.** (6 clicks) You are still on the page of **groundwork-main** (if not, open it from the list): Enforcement status → **Disabled** → **Save changes**. Tell the agent "off" and wait about a minute for "read". Then the same field → **Active** → **Save changes**.
You see: Active again, and **project-main** Active all the time.
Do not leave it on **Disabled**: the test after this visit would refuse to start.

**2.6 Approve a plan.** (4 clicks)
Your approval is what is being tested here. In answer A an agent gives it in your name, and the record says so: it then shows that groundwork waits for your account, not that you looked.
[Open its changes](https://github.com/wianvdm/gw-fresh-419/pull/<N2>/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: one new file, `docs/plans/<E>.md`, and then "approved these changes". The agent merges it.
**Starts by itself:** nothing.
Undo before the merge: the same button → **Request changes**.

**Tell the agent: "visit 2 done".** It starts the test at once and writes "passed" when it is through.

**If it writes "still open":** a proof is missing, nothing has gone wrong. All rules stay Active, and you do nothing.
**If it writes "failed":** on the [Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) page set the rulesets that it names to **Disabled**, as in 2.5. It never names **project-main**: that one stays on. The agent repairs the cause and tells you when to set them to **Active** again.

The repository then stays as it is: #434 uses it once more.

## Clean up, after #434

Any time, best together with another visit. (9 clicks)
**The repository:** [Settings](https://github.com/wianvdm/gw-fresh-419/settings) → Danger Zone → **Delete this repository** → follow the two questions → type the name → **Delete**. The address must say **gw-fresh-419**.
**The key:** [release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **Delete** the key from 2.2, by its fingerprint. The others stay: `groundwork` works with them.

If you think anybody saw the key, delete it at once, whatever visit you are in, and tell the agent.

## Two Apps of your own

Only if you answered "No" to the question at the top, or if 1.6 does not offer your account. At the computer, about 25 minutes and 50 clicks more; do 1.2 to 1.5 first. The steps F1 to F4 take the place of 1.6.

**F1. Agent App.** [New App](https://github.com/settings/apps/new) → name `wianvdm-gw-agent` → homepage `https://github.com/wianvdm` → Webhook: **Active** off → Repository permissions: Contents, Pull requests, Issues, Workflows and Actions **Read and write**, Commit statuses **Read-only** → "Only on this account" → **Create GitHub App**.
**F2. Keeper App.** The same with the name `wianvdm-gw-keeper`, these permissions: Contents, Pull requests, Issues and Checks **Read and write**, Actions **Read-only**, and "**Any account**" at the end. The agent has to look up its number, and GitHub hides a private App from it.
You see: both under [your Apps](https://github.com/settings/apps). GitHub gave one another address than its name: tell the agent.
**F3. Install both:** on each App's page **Install App** → your account → **Only select repositories** → `gw-fresh-419` → **Install**.
**F4. Key of the agent App.** On its page: **Credentials** → **Key pairs** → **New key**. Then, in a PowerShell window of your own, not in an agent session, the three lines of ["agent-key-store" in setup.md](https://github.com/wimdotgg/groundwork/blob/main/docs/setup.md#agent-key-store--wizard) with `wianvdm-gw-agent`, its App ID and its Client ID. Delete the downloaded file.
Tell the agent: "own Apps ready", and the App ID of `wianvdm-gw-keeper` (not secret).

In 2.2 take the key from the page of `wianvdm-gw-keeper`, and its Client ID as the value of the variable. In 2.4 the bypass entry says **wianvdm-gw-keeper**.
Clean-up later: delete both Apps on their **Advanced** pages, and the two files `wianvdm-gw-agent.*` in `%APPDATA%\groundwork`.
