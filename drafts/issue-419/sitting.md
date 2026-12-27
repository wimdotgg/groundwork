# Try groundwork on a new project of your own

One new, empty test repository on your personal account. Nothing here touches `winzelle-projects`, and nothing is deployed. Only visit 1 also touches the two Apps: they become public, which `winzelle-projects` needs later anyway.

| Visit | Where | Your time | Clicks | Then the agent works |
|---|---|---|---|---|
| 1 Prepare | **Computer**, because a file moves | 15 minutes | about 40 | about an hour |
| 2 Merge the install | Phone | 2 minutes | 3 | about an hour |
| 3 Import the rules and try the way back | **Computer**, because files move | 15 minutes | about 39 | about three hours, without you |
| 4 Clean up | Any time after #397 | 3 minutes | 9 | nothing |

Use the browser, not the GitHub app. The agent says when a visit can start and fills in every `<...>`. Its times are estimates. GitHub may ask for your password or a code in between; those clicks are not counted.

**Never paste the key into a chat, a comment or a file. It goes into one field on GitHub only.**

## Visit 1: prepare

**1.1 Make the two Apps public.**
[Agent App, Advanced](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-agent/advanced) → Danger zone → **Make public** → confirm. The same for the [release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/advanced).
You see: the button now says **Make private**.
What it means: others can install the Apps on their own repositories. They get no key and no access to yours. While an App is installed on another account, GitHub does not let you make it private again; uninstall it there first.

**1.2 Create the repository.**
[New repository](https://github.com/new?owner=wianvdm&name=gw-fresh-419&visibility=public) → switch **Add README** on → **Create repository**. No template, no license.
You see: `wianvdm/gw-fresh-419`, Public, with one file.
**Tell the agent "created".** It answers with the two links for 1.8. Go on meanwhile.

**1.3 Switch the dependency graph on.**
[Advanced Security](https://github.com/wianvdm/gw-fresh-419/settings/security_analysis) → Dependency graph → **Enable**. If it already says Disable, leave it.

**1.4 Set how pull requests merge.**
[Settings](https://github.com/wianvdm/gw-fresh-419/settings) → Pull Requests: under **Allow squash merging** choose **Pull request title** as the default message, and tick **Allow auto-merge**.
You see: after a reload both are still there.

**1.5 Get a key.**
[Open the release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **New key**. A file downloads; open it with Notepad. The older keys keep working. Note the first characters of the new key's fingerprint: visit 4 deletes this one. Leave this page open, it also shows the Client ID.

**1.6 Make a protected place for the key, and put it there.**
[New environment](https://github.com/wianvdm/gw-fresh-419/settings/environments/new) → name **main** → **Configure environment**. On the page that opens:
- Deployment branches and tags: **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**. No reviewers. Do this first.
- **Add environment secret** → `KEEPER_APP_KEY` → the whole text of the file → **Add secret**.
- **Add environment variable** → `KEEPER_APP_CLIENT_ID` → the Client ID → **Add variable**.

You see: one rule, `main`, one secret and one variable. Now close Notepad, delete the file and empty the bin.

**1.7 Switch the check on.**
[New repository variable](https://github.com/wianvdm/gw-fresh-419/settings/variables/actions/new) → `GATE_MODE` → `active` → **Add variable**. The address must say **gw-fresh-419**.
Nothing happens yet: the repository has no workflow that reads it.

**1.8 Install both Apps, on this repository only.**
The agent's link for the [agent App](<LINK A>) → check that it says **Only select repositories** and `gw-fresh-419`, and nothing else → **Install**. The same with the link for the [release App](<LINK R>).
The page offers all repositories: choose **Only select repositories** and `gw-fresh-419` yourself.
You see: [your installations](https://github.com/settings/installations) list both, each with one repository.
GitHub does not offer your personal account: stop here and tell the agent. The way round it is at the end of this page.

Tell the agent: "visit 1 done".
Undo: 4.1 and 4.2, then uninstall both Apps under your installations. After that **Make private** is possible again.

## Visit 2: merge the install

[Open the pull request](https://github.com/wianvdm/gw-fresh-419/pull/<N1>) → **Squash and merge** → **Confirm**.
Before that, read two things: "Files with a decision" (no file of the project may be replaced), and the agent's comment about its second commit, which names the project's own test so that nothing merges without it.
You see: Merged. **Starts by itself:** from now on the new checks run on every pull request here, and Gate judges them, also once an hour, because of 1.7. They block nothing until visit 3.
Undo: **Revert** on the same page, and merge that pull request.

## Visit 3: import the rules and try the way back

Begin only when the agent says "ready". It has put five files into **Downloads**, folder **gw-fresh-419**.

**3.1 Look at what the agent cannot see.**
[Secrets](https://github.com/wianvdm/gw-fresh-419/settings/secrets/actions): no repository secret; one environment secret, `KEEPER_APP_KEY`.
[The agent's list](<LINK>): its answers to the other open points. Tell the agent "checked", or what is wrong.

**3.2 Import five files.** GitHub takes one set of rules per file.
[Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) → **New ruleset** → **Import a ruleset** → double-click the file → **Create**. Then the same link again, for the next file: `main.json`, `epic-branches.json`, `issue-branches.json`, `release-tag-creation.json`, `release-tag-immutability.json`.
Before each **Create**, look at the bypass list: only `release-tag-creation` has an entry, **wimdotgg-release**. The other four are empty.
You see at the end: five rulesets, all **Active**, each name beginning with `groundwork-`.
"Name must be unique": a ruleset of that name is there already, from an earlier try. Open it, add `-old` to its name → **Save changes**, and import the file again. Delete the one with `-old` when the agent has read the new one.
**Starts by itself:** the rules hold as soon as each file is imported. Nothing merges by itself.
GitHub shows any other error: stop and send the agent its text.

**3.3 Try the way back.** [Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) → **groundwork-main** → Enforcement status **Disabled** → **Save changes**. Tell the agent "off" and wait about a minute for "read". Then the same field → **Active** → **Save changes**.
You see: Active again. Now you know the switch, in case the test fails.

**3.4 Approve a plan.**
[Open its changes](https://github.com/wianvdm/gw-fresh-419/pull/<N2>/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges it later. **Starts by itself:** nothing.

Tell the agent: "visit 3 done". It starts the test at once and writes "passed" when it is through.

**If it writes "not passed":** on the Rules page set the rulesets it names to **Disabled**, as in 3.3. The agent repairs the cause and tells you when to set them to **Active** again.

The repository then stays as it is: #397 uses it once more.

## Visit 4: clean up, after #397

**4.1** [Settings](https://github.com/wianvdm/gw-fresh-419/settings) → Danger Zone → **Delete this repository** → follow the two questions → type the name → **Delete**. The address must say **gw-fresh-419**.
**4.2** [Release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **Delete** the key from 1.5, by its fingerprint. The others stay: `groundwork` works with them.
Both Apps stay public.

If you think anybody saw the key: do 4.2 at once, whatever visit you are in, and tell the agent.

## Only if 1.8 does not work: two Apps of your own

At the computer, about 30 minutes and 90 clicks more. Leave the Apps of 1.1 public or make them private again, as you like.

**F1. Agent App.** [New App](https://github.com/settings/apps/new) → name `wianvdm-gw-agent` → homepage `https://github.com/wianvdm` → Webhook: **Active** off → Repository permissions: Contents, Pull requests, Issues, Workflows and Actions **Read and write**, Commit statuses **Read-only** → "Only on this account" → **Create GitHub App**.
**F2. Keeper App.** The same with the name `wianvdm-gw-keeper`, these permissions: Contents, Pull requests, Issues and Checks **Read and write**, Actions **Read-only**, and "**Any account**" at the end. The agent has to look up its number, and GitHub hides a private App from it.
You see: both under [your Apps](https://github.com/settings/apps). GitHub gave one another address than its name: tell the agent.
**F3. Install both:** on each App's page **Install App** → your account → **Only select repositories** → `gw-fresh-419` → **Install**.
**F4. Key of the agent App.** On its page: **Credentials** → **Key pairs** → **New key**. Then, in a PowerShell window of your own, not in an agent session, the three lines of ["agent-key-store" in setup.md](https://github.com/wimdotgg/groundwork/blob/main/docs/setup.md#agent-key-store--wizard) with `wianvdm-gw-agent`, its App ID and its Client ID. Delete the downloaded file.
**F5. Key of the keeper App.** In 1.6 you stored the key of `wimdotgg-release`; it has to go. On the page of `wianvdm-gw-keeper`: **Credentials** → **Key pairs** → **New key**. In [the environment `main`](https://github.com/wianvdm/gw-fresh-419/settings/environments) replace the value of `KEEPER_APP_KEY` with this file, and the value of `KEEPER_APP_CLIENT_ID` with its Client ID. Delete the file. Then delete the key from 1.5, as in 4.2.
Tell the agent: "own Apps ready", and the App ID of `wianvdm-gw-keeper` (not secret). In visit 3 the bypass entry then says **wianvdm-gw-keeper**.

Clean-up later: delete both Apps on their **Advanced** pages, and the two files `wianvdm-gw-agent.*` in `%APPDATA%\groundwork`.

## Clicks

Fields that you only type or paste into count as one click each when you have to click them first.

| Step | Before | Now | Why less |
|---|---|---|---|
| Two Apps public | 6 | 6 | |
| Repository | 3 | 3 | |
| Dependency graph | 2 | 2 | |
| Merge settings | 6 | 4 | Two ticks that neither a rule nor the test needs |
| Key, environment, secret, variable | 23 | 18 | One pass on one page |
| `GATE_MODE` | 3 | 3 | |
| Two installations | 12 | 4 | GitHub's own link with account and repository filled in |
| **Visit 1** | **55** | **40** | |
| **Visit 2** | **3** | **3** | |
| Approve the test's name | 4 | 0 | Part of the install pull request, so one visit less |
| Look at closed pages | 5 | 2 | The agent can read branch protection and the list of environments |
| Five imports | 26 | 25 | Bypass list read before Create |
| Way back | 9 | 8 | No visit of its own |
| Plan | 4 | 4 | |
| **Visit 3** | **48** | **39** | Was three visits |
| **Clean-up** | **8** | **9** | Counted again |
| **Together** | **114** | **91** | 4 visits, were 6 |
