# Owner visit: let the keeper work in the drill repository

What this proves: the release App can check, update, merge and release on its own. Everything happens in **groundwork-drill**. Only step 1 also touches the App itself, which `groundwork` uses too.

- **Parts A and B** at a computer, because files move: about 25 minutes, with a break of about 15 between them.
- **Parts C and D** are one approval each, from the phone's browser, spread over the next two hours. The agent sends each link when it is ready.
- About 100 clicks. The agent does everything else.

The agent has put four files in the folder **groundwork-visit** inside your **Downloads** folder: `release-tag-creation.json`, `release-tag-immutability.json`, `main.json`, `epic-branches.json`. If the folder is missing, tell the agent before you start.

**Never paste the key into a chat, a comment or a file. It goes into one field on GitHub only.**

## Part A

**1. Give the App two more permissions**
[Open the App's permissions](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions) → Repository permissions → **Actions: Read-only** and **Checks: Read and write** → **Save changes**.
You see: five lines with access besides Metadata: Actions (read), Checks, Contents, Issues, Pull requests (read and write). Change nothing else.

**2. Accept them, and add the drill**
[Open the installations](https://github.com/organizations/wimdotgg/settings/installations) → wimdotgg-release → **Configure** → review the request → **Accept new permissions**.
Same page → Repository access → **Only select repositories** → add **groundwork-drill** → **Save**. Leave the repositories that are already there.
You see: the new permissions without a yellow notice, and groundwork-drill in the list. If "All repositories" is already chosen, leave it.

**3. Make a protected place for the key**
[New environment in the drill](https://github.com/wimdotgg/groundwork-drill/settings/environments/new) → name **main** → **Configure environment**.
Under "Deployment branches and tags" choose **Selected branches and tags** → **Add deployment branch or tag rule** → `main` → **Add rule**. No reviewers.
You see: one rule, `main`.

**4. Put the key there**
[Open the App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → Private keys → **Generate a private key**. A file downloads. The old key keeps working.
Back on the page of step 3:
- **Add environment secret** → name `KEEPER_APP_KEY` → value: the whole text of that file → Add.
- **Add environment variable** → name `KEEPER_APP_CLIENT_ID` → value `Iv23liaJleQs0W1ikljd` (not secret; the App's page shows the same) → Add.

Then delete the downloaded file and empty the bin.
You see: one secret and one variable, by name.

Last, switch the App's check on for the drill: [new repository variable](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions/new) → name `GATE_MODE` → value `active` → **Add variable**. The address must say **groundwork-drill**.

**5. Protect the release tags**
[Rules of the drill](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset**. A window opens to pick a file: Downloads → groundwork-visit → `release-tag-creation.json` → Open. Then **Create** at the bottom. Once more with `release-tag-immutability.json`.
You see: both in the list, Active. The first one has only **wimdotgg-release** in its bypass list, the second has nobody.

**6. Approve three pull requests**
Links from the agent: the setup and two plans. Each time: **Files changed** → **Review changes** → **Approve** → **Submit review**.
You see: "approved these changes".

**7. Tell the agent "part A done".** Then a break of about 15 minutes. The agent says when the App has posted its first check.

## Part B

**8. Let the App's check decide**
[Rules of the drill](https://github.com/wimdotgg/groundwork-drill/settings/rules) → **New ruleset** → **Import a ruleset** → the same folder → `main.json` → Open → **Create**. Once more with `epic-branches.json`.
If a name now stands twice: keep the one you just imported. Open the other one → **...** → **Delete ruleset**.
If GitHub refuses because the name exists: open the old one, rename it, for example to `main-old`, save, import again, then delete `main-old`.
You see in "main": no merge queue, "Require branches to be up to date before merging" is on, and the required check is **Gate** from **wimdotgg-release**. In "epic-branches": **Gate (epic)** from **wimdotgg-release**.
If GitHub shows an error instead, stop and send the agent its text.

**9. Approve four pull requests** (links from the agent), as in step 6: a small fix, a dependency update, and two Epics.
Done at the computer. Do not merge anything: the App does that.

## Later, from the phone

- **Part C:** one approval: the first release. Look at the version (0.11.2) and the notes (one bug fix). Its check **Gate** is red until you approve: that is part of the test.
- **Part D:** one approval: the second release (0.12.0, one feature).

The agent may ask for one of the two Epics again. Then one of its safety rules did not hold yet; it says so and sends the link.

If the page says the content changed since you looked, look again before you approve.
At the end you see [two releases](https://github.com/wimdotgg/groundwork-drill/releases), v0.11.2 and v0.12.0, both by wimdotgg-release.

## Why these permissions

| Permission of the App | Why | New? |
|---|---|---|
| Checks: read and write | Post the check **Gate** | yes |
| Actions: read-only | Read which environments exist and how they are protected | yes |
| Contents: read and write | Update and merge a branch, create the tag and the release | no |
| Pull requests: read and write | Update a pull request, open the release one, comment | no |
| Issues: read and write | Labels on release pull requests | no |
| Metadata: read | Always there | no |

Not asked, although a check may show later that they are missing: Workflows, Administration, Environments, Variables, Commit statuses. The agent will not ask for them during this visit.

A permission belongs to the App, not to one repository. After step 2 the App can also post checks in `groundwork`. No workflow there uses that today. The real switch needs the same permission, so it does not come back later; the environment and the key for `groundwork` are part of #426.

## Taking it back

Everything stays until the lane drills of #408 are done, because they need the same setup. To undo it earlier, in this order (about 33 clicks):
1. [App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → Private keys → **Delete** the newest key. From then on the drill cannot act as the App. Do not delete the older one: `groundwork` releases with it.
2. [Environments of the drill](https://github.com/wimdotgg/groundwork-drill/settings/environments) → `main` → **Delete**.
3. [Installations](https://github.com/organizations/wimdotgg/settings/installations) → wimdotgg-release → Configure → take groundwork-drill out → Save. If "All repositories" was chosen before the visit, leave it.
4. [Permissions](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions) → Checks and Actions back to **No access** → Save. This counts at once, without accepting.
5. [Rules of the drill](https://github.com/wimdotgg/groundwork-drill/settings/rules) → import the two files of the rehearsal (#396) again. If a name stands twice: keep the one you just imported and delete the other. If GitHub refuses because the name exists: rename the old one, import again, then delete the renamed one. Last, delete the two release-tag rules. 
6. [Variables of the drill](https://github.com/wimdotgg/groundwork-drill/settings/variables/actions) → `GATE_MODE` → **Delete**.

Tell the agent: the drill then also needs its old Gate files back, or nothing merges there.

If you think the key was seen by anybody: do number 1 at once, then tell the agent.

## Clicks, roughly

| Step | Clicks |
|---|---|
| 1 permissions | 6 |
| 2 accept, add the drill | 8 |
| 3 environment | 7 |
| 4 key, secret, two variables | 13 |
| 5 tag rules | 14 |
| 6 three approvals | 12 |
| 8 two rules | 14, or 20 if names stand twice |
| 9 four approvals | 16 |
| C, D two approvals | 8 |
| Together | about 98 to 104 |
