> **Done on 2026-12-30, 15:09Z to 15:24Z,** by an agent on the yes of the owner, the key included as a one-time exception. Nobody does these steps again. GitHub asked once more at each workflow in 1.8, so it was 88 clicks.

# Visit 1: make the copy

You decided on 30 December: we practise on a throwaway copy first. This visit makes that copy, `wianvdm/gw-copy-428`. **Your real project `winzelle-projects` is not touched, by nobody and in no step.**

**Computer, about 45 minutes with one wait of about 20.** 82 clicks, 12 of them are yours in any case (step 1.6, the key, about 5 minutes).

## Who clicks?

- **A.** An agent does steps 1.1 to 1.5 and 1.7 to 1.9 in the browser you are signed in to, exactly as written, and nothing else. You do step 1.6, and you enter a password or code if GitHub asks for one. The record says that an agent did it.
- **B.** You do all steps yourself. The agent goes along, one step at a time.

No answer means no, and nothing happens.

## What others can see

The copy is public, like the original. **Nothing of your project becomes visible in it that is not public already:** the 191 files are those of your public `main`, and its three rules and 35 labels can be read by anybody today (checked on 30 December without being signed in). The issues in the copy have invented texts. New for others is only this:
- the copy exists, on your profile, and anybody can copy it on, as with the original;
- what the agents write in it: invented issues, pull requests, comments;
- the runs of its checks with their logs, and pull requests by Dependabot with updates of public packages;
- the two values in 1.7 and the ID in 1.5, if a log shows them. None of them is secret.

Not visible: the key, and the settings that only you see. The copy has no key of your hosting account and cannot publish the site.

**Stop and tell the agent** when a page shows something other than "You see". The address always says **gw-copy-428**, except on the pages of the two Apps. Never do a step here on a page that says `winzelle-projects`. You can pause after every step.

## The steps

**1.1 Create the copy.** (3 clicks)
[New repository](https://github.com/new?owner=wianvdm&name=gw-copy-428&visibility=public) → switch **Add README** on → **Create repository**. No template, no .gitignore, no license.
You see: `wianvdm/gw-copy-428`, Public, with one file.
Way back: [Settings](https://github.com/wianvdm/gw-copy-428/settings) → Danger Zone → **Delete this repository**.

**1.2 Let the two Apps in.** (9 clicks)
[Your installations](https://github.com/settings/installations) → **wimdotgg-agent** → **Configure** → **Only select repositories** → **Select repositories** → `gw-copy-428` → **Save**. The same for **wimdotgg-release**. Remove nothing from the lists.
You see for each: `gw-fresh-419` and `gw-copy-428`, and no other. Tell the agent "Apps in".
**Starts by itself:** the agent brings the 191 files in, about 20 minutes. It merges that one pull request itself, before any check: the checks are among those files and cannot run without them. Go on meanwhile.
Way back: the same page, take `gw-copy-428` out → **Save**.

**1.3 Switch the dependency graph on.** (2 clicks)
[Advanced Security](https://github.com/wianvdm/gw-copy-428/settings/security_analysis) → Dependency graph → **On**. If it is on already, leave it.
Way back: the same switch.

**1.4 Set how pull requests merge.** (5 clicks)
[Settings](https://github.com/wianvdm/gw-copy-428/settings) → Pull Requests: tick **Allow merge commits**; under **Allow squash merging** choose **Pull request title** as the default message; tick **Allow auto-merge**. Leave the rest.
You see: after a reload all three are still there.
Way back: the ticks off, the message back to **Default message**.

**1.5 Make a protected place for the key.** (11 clicks)
[New environment](https://github.com/wianvdm/gw-copy-428/settings/environments/new) → `main` → **Configure environment**. Then on the page that opens:
- Deployment branches and tags → **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**. No reviewers.
- **Add environment variable** → name `KEEPER_APP_CLIENT_ID` → value `Iv23liaJleQs0W1ikljd` (not secret) → **Add variable**.

You see: one rule `main` and one variable. In answer A the agent leaves this page open and writes "place ready".
Way back: [Environments](https://github.com/wianvdm/gw-copy-428/settings/environments) → the bin beside `main`.

**1.6 Put a new key there. Always you, never an agent.** (12 clicks)
**The key goes into one field on GitHub and nowhere else: no chat, no note, no picture.** In A and in B: from here until you write "key done" no agent looks at your screen, your browser, your clipboard or your Downloads.
Two looks first, so that no copy of the key goes to a cloud. They are not counted in the clicks:
- **Google Drive,** if it runs on this computer: its icon in the taskbar → the gear → **Preferences** → the list of folders of this computer. **Downloads** must not be in it. If it is, stop here and tell the agent.
- Windows Settings → System → Clipboard: **Clipboard history** and **Sync across your devices** are off. If you use another clipboard tool, close it.

Then:
1. [The release App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → **Credentials** → **Key pairs** → **New key**. A file ending in `.pem` lands in Downloads. If your browser asks where to save it, choose Downloads. The older keys stay as they are.
2. Write down the first characters of the new key's fingerprint. They are not secret. You need them in the last visit to delete the right key.
3. Open the file with Notepad → Ctrl+A → Ctrl+C.
4. On the page of the environment in `gw-copy-428`: **Add environment secret** → name `KEEPER_APP_KEY` → click into the value → Ctrl+V → **Add secret**.
5. Close Notepad. Select the file → Shift+Delete → confirm. It is gone at once, without the bin.
6. Copy any other word, so that the key leaves the clipboard. If you switched something off for this, it may go on again now.

You see: one secret, `KEEPER_APP_KEY`, without its value. Write "key done" and the first characters of the fingerprint. Never write the key.
**What this key can do:** whoever holds it can act as the release App everywhere the App is installed, also in `groundwork`. That is why nobody but you sees it, and why it lives only from now until the last visit on the copy. In the copy only workflows on the branch `main` can read it.
Way back, at any time: on the App's page **Delete** this key, by its fingerprint. It is dead at once. **Do that first if you think anybody saw it.**

**1.7 Two switches.** (8 clicks)
[New repository variable](https://github.com/wianvdm/gw-copy-428/settings/variables/actions/new) → `GATE_MODE` → `active` → **Add variable**.
Once more: `VITE_WEB3FORMS_ACCESS_KEY` → `copy-only-not-a-key` → **Add variable**. Exactly this invented value, never the real one. Without it a check in the copy cannot pass.
You see: two variables. Nothing starts.
Way back: [Variables](https://github.com/wianvdm/gw-copy-428/settings/variables/actions) → the bin beside each.

**Wait for the agent's "copy is in".** Then the last two steps, before anything else goes into the copy.

**1.8 Switch six workflows off.** (19 clicks)
[Actions](https://github.com/wianvdm/gw-copy-428/actions) → the name on the left → **⋯** → **Disable workflow**. For these six: `Deploy production`, `Rollback production`, `Production smoke`, `Release Please`, `Failure alert`, and the one whose name ends in `check`. They could publish nothing, because the copy has no key for that; off, they also make no noise.
You see: each says that it is disabled. `CI`, `PR metadata` and `Design gate` stay on.
Way back: the same page → **Enable workflow**.

**1.9 Bring the project's three rules.** (13 clicks)
The agent has put three files into **Downloads**, folder **gw-copy-428**, folder **project**.
[Rules](https://github.com/wianvdm/gw-copy-428/settings/rules) → **New ruleset** → **Import a ruleset** → the file → **Create**. Three times: `main.json`, `release-tag-creation.json`, `release-tag-immutability.json`.
You see before each **Create**: the bypass list is empty. At the end: three rules with these names, each **Active**.
**Starts by itself:** from now on nothing gets into `main` of the copy without a pull request and green checks.
Way back: open the rule → **⋯** → **Delete ruleset**.

**Tell the agent "visit 1 done".** It reads everything back and says what is missing, if anything. Then it installs groundwork in the copy, some hours of work without you. Visit 2 comes after that.

## What stays afterwards

Until the last visit on the copy: the repository, both Apps on it, the new key, and all settings above. That visit deletes the repository, and with it the place, the secret, the variables and the rules; it takes the copy out of both Apps and deletes the key. In Downloads the folder `gw-copy-428` stays until then; it holds no secret, and the agent deletes it at the end.
**For good:** the record in `groundwork` of what was tried. And as with everything public: if somebody has copied the copy in the meantime, that stays with them. The project's files in it are the same as in the original.
**Want to stop earlier?** Delete the repository (1.1, way back) and the key (1.6, way back). Nothing else has to be undone.

## A yes covers (answer A)

Only on `wianvdm/gw-copy-428`, only once each:
1. create it, public, with a README;
2. add it to the repository list of `wimdotgg-agent` and of `wimdotgg-release` on the account `wianvdm`, and remove nothing there;
3. dependency graph on; merge commits on, default squash message **Pull request title**, auto-merge on;
4. the environment `main` with the branch rule `main` and the variable `KEEPER_APP_CLIENT_ID`;
5. the variables `GATE_MODE` = `active` and `VITE_WEB3FORMS_ACCESS_KEY` = `copy-only-not-a-key`;
6. the six named workflows off;
7. the import of the three named files.

**Not covered:** step 1.6, any page of a key, deleting anything, anything in `winzelle-projects`, visit 2, and every other click. When step 1.9 is done, the yes has ended.
