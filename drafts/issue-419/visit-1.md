> **Done on 2026-12-29, a record.** Both questions are answered: the owner said yes, and an agent did the steps. Both Apps are public and are installed on `gw-fresh-419` alone. Where the page below says that something is private, open or to be done, it speaks of the time before that. Nobody does these steps again.

# Visit 1 of the small test project: prepare

A new, nearly empty public repository on your personal account, `gw-fresh-419`, will later show that groundwork can be installed in a project that is not yours at `wimdotgg`. Today you only prepare it: no code goes in, nothing is deployed, none of your real projects is touched.

**Computer, about 10 minutes, 24 clicks.** It follows visit 2 of #408 and is a question of its own: a no here changes nothing there.

## Two questions

### 1. May the two Apps become public?

groundwork works through two GitHub Apps that belong to `wimdotgg`: `wimdotgg-agent` (the agents write with it) and `wimdotgg-release` (Gate and releases). Until 2026-12-29 they were private, so GitHub let them be installed only on `wimdotgg`. The test repository is on your personal account, which is another account.

- **"Public" means:** anybody on GitHub can see the App's page with its name and permissions, and install it on an account or repository of their own.
- **It does not mean:** that anybody gets a key, or access to your repositories. Whoever installs an App gives the App access to *their* repository, not the other way round. Only the holder of the App's key can act through it, and the keys stay where they are. Your repositories, and what the Apps may do there, do not change.
- **What others could then do:** install the App, or authorize it, which lets it act for them in their own account. Both give the App something of *theirs* and nothing of yours, and neither does anything without our keys. The one consequence for you: while it is installed on any other account, GitHub refuses to make it private again. We could end such an installation with the App's key; that would be a small extra job for the agent.
- **If you say no:** both stay private and you skip 1.1 and 1.6. Instead you make two Apps of your own for your account ("Two Apps of your own", below): about 50 clicks and 25 minutes more, and two more Apps with keys to look after. One of those two has to be public as well.

**Recommended: yes.** It costs 6 clicks, opens nothing of yours, and other projects on your personal account can use the same two Apps later.

### 2. Who clicks?

- **A.** An agent does exactly steps 1.1 to 1.6 in the browser you are signed in to, and nothing else, and the record says that an agent did it. You only enter a password or code if GitHub asks for one.
- **B.** You do the same steps yourself, and the agent goes along, one step at a time.

No answer means no, and nothing happens. "Yes, A" answers both questions.

## The steps

Use the browser, not the GitHub app. You may stop after any step and go on later. **Stop and tell the agent** when a page shows something other than "You see", or when you cannot find a button. From 1.2 to 1.5 the address always says **gw-fresh-419**.

The agent has put `project-main.json` into **Downloads**, folder **gw-fresh-419**.

**1.1 Make the two Apps public.** (6 clicks) Only after a yes to question 1.
[Agent App, Advanced](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-agent/advanced) → Danger zone → **Make public** → confirm. The same for the [release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/advanced).
You see: when you open the link again, the button says **Make private**.
Undo: that button. It works only while the App is installed on no account but `wimdotgg`. After 1.6 your personal account is such an account: undo 1.6 first.

**1.2 Create the repository.** (3 clicks)
[New repository](https://github.com/new?owner=wianvdm&name=gw-fresh-419&visibility=public) → switch **Add README** on → **Create repository**. No template, no .gitignore, no license.
You see: `wianvdm/gw-fresh-419`, Public, with one file.
**Tell the agent "created".** The agent that asked you these questions answers within about a minute, with the two links for 1.6. Go on with 1.3 meanwhile. In answer A it does this by itself.
Undo: [Settings](https://github.com/wianvdm/gw-fresh-419/settings) → Danger Zone → **Delete this repository**.

**1.3 Switch the dependency graph on.** (2 clicks)
[Advanced Security](https://github.com/wianvdm/gw-fresh-419/settings/security_analysis) → Dependency graph → the switch, from **Off** to **On**.
You see: after a reload it still says **On**. If it says so from the start, leave it.
Undo: that switch.

**1.4 Set how pull requests merge.** (4 clicks)
[Settings](https://github.com/wianvdm/gw-fresh-419/settings) → Pull Requests: under **Allow squash merging** choose **Pull request title** as the default message, and tick **Allow auto-merge**. Leave everything else.
You see: after a reload both are still there. The agent cannot read the first one, so look.
Undo: the first field back to **Default message**, the tick off.

**1.5 Give the project a rule of its own.** (5 clicks)
[Rules](https://github.com/wianvdm/gw-fresh-419/settings/rules) → **New ruleset** → **Import a ruleset** → double-click `project-main.json` → **Create**.
You see before **Create**: name **project-main**, bypass list empty, one required check, **test** (under **Show additional settings**).
You see after it: one ruleset in the list; open it, it says **Active**. The agent cannot read the bypass list, so tell it that the list is empty.
Why: a real project has rules already, and groundwork has to leave them alone.
**Starts by itself:** nothing merges into `main` until a check named `test` is green. There is no such check yet; the agent brings it later.
Undo: open the ruleset → **Delete ruleset**.

**1.6 Install both Apps, on this repository only.** (4 clicks) Needs 1.1 and the agent's answer to "created".
The agent's link for the [agent App](<LINK A>) → **Approve & Install**. The same with the link for the [release App](<LINK R>).
You see before **Approve & Install**: your personal account (by its display name, **wian**), **Only select repositories**, and `gw-fresh-419` as the only one. If the page offers all repositories, choose **Only select repositories** and `gw-fresh-419` yourself.
You see after it, for each App: the same one repository. Tell the agent what you see for the **release App**; it cannot look there itself.
GitHub does not offer your personal account: stop and tell the agent. The way round it is "Two Apps of your own"; the agent then asks whether the two Apps should become private again (1.1, Undo).
Undo: [your installations](https://github.com/settings/installations) → the App → **Configure** → **Uninstall**.

**Tell the agent "visit 1 done", and stay for about a minute.** It reads the repository once and answers "visit 1 is fine", or names the step that is missing.

## After it

You have nothing to do. The agent waits until #408 is finished, perhaps a day or two. Only then does it fill the repository with a small project and open the install of groundwork. Visit 2 comes after that, at the computer; the agent asks you anew.

**Nothing can break while it waits.** The repository holds one README and no workflow, so nothing runs there and nothing costs money. The Apps do nothing by themselves: they act only when one of our agents or workflows uses their key, and until then our agents only read there. The rule from 1.5 blocks every merge into `main`. The repository is public, so a stranger could open an issue or a pull request in it: leave it, the agent looks for that before it goes on. If you change anything there yourself, or undo a step, tell the agent.

None of these steps can move to visit 2 without costing you more: the agent needs all of them for the install, which it opens before visit 2.

**The last sentence you get today is: "Visit 1 is fine, nothing more to do; I will write when visit 2 is ready."**

## Two Apps of your own

Only after a no to question 1, or if 1.6 does not offer your account. In the same visit, after 1.2 to 1.5; about 25 minutes and 50 clicks more. F1 to F4 take the place of 1.6.

**F1. Agent App.** [New App](https://github.com/settings/apps/new) → name `wianvdm-gw-agent` → homepage `https://github.com/wianvdm` → Webhook: **Active** off → Repository permissions: Contents, Pull requests, Issues, Workflows and Actions **Read and write**, Commit statuses **Read-only** → "Only on this account" → **Create GitHub App**.
**F2. Keeper App.** The same with the name `wianvdm-gw-keeper`, these permissions: Contents, Pull requests, Issues and Checks **Read and write**, Actions **Read-only**, and "**Any account**" at the end. The agent has to look up its number, and GitHub hides a private App from it.
You see: both under [your Apps](https://github.com/settings/apps). GitHub gave one another address than its name: tell the agent.
**F3. Install both:** on each App's page **Install App** → your account → **Only select repositories** → `gw-fresh-419` → **Install**.
**F4. Key of the agent App.** On its page: **Credentials** → **Key pairs** → **New key**. Then, in a PowerShell window of your own, not in an agent session, the three lines of ["agent-key-store" in setup.md](https://github.com/wimdotgg/groundwork/blob/main/docs/setup.md#agent-key-store--wizard) with `wianvdm-gw-agent`, its App ID and its Client ID. Delete the downloaded file. Never paste the key into a chat.
Tell the agent: "own Apps ready", and the App ID of `wianvdm-gw-keeper` (not secret).
Undo: delete both Apps on their **Advanced** pages, and the two files `wianvdm-gw-agent.*` in `%APPDATA%\groundwork`.
