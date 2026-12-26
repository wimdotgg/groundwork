# Switch Gate on: 10 steps

Do steps 1 to 3 at a computer, because step 3 moves a file. The rest works in the phone's browser (not in the GitHub app).
The agent tells you when to go on after steps 4, 6 and 7.

**1. Let the App post checks**
[Open the App's permissions](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions) → Checks: **Read and write** → Save.
[Open the installations](https://github.com/organizations/wimdotgg/settings/installations) → wimdotgg-release → Configure → accept.
You see: Checks "Read and write".

**2. Create the environment**
[New environment](https://github.com/wimdotgg/groundwork/settings/environments/new) → name **main** → "Selected branches and tags" → add branch **main**.
You see: one branch rule.

**3. Give it the App's key**
[Open the App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → Private keys → **Generate a private key**. A file downloads. The old key keeps working.
On the page from step 2: add secret **KEEPER_APP_KEY** = the whole text of that file. Add variable **KEEPER_APP_CLIENT_ID** = the Client ID shown on the App's page.
You see: one secret, one variable. Delete the file.

**4. Start the trial run**
[Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → New: **GATE_MODE** = **shadow**.
You see: the agent reports a clean run.

**5. Let Gate answer for real**
Same page: change GATE_MODE to **active**. The old checks still decide.

**6. Wake up PR 333**
[PR 333](https://github.com/wimdotgg/groundwork/pull/333) → comment `@dependabot rebase`.
You see: a red check **Gate**. That is right: the reviews are still missing.

**7. Switch the rules**
Open the link the agent sends → Review deployments → **Approve**.
You see: a green run. From now on Gate decides.

**8. Approve PR 333**
[PR 333](https://github.com/wimdotgg/groundwork/pull/333/files) → Review changes → **Approve**.
You see: Gate turns green and the PR merges.

**9. Who may go around the rules?**
[Rules](https://github.com/wimdotgg/groundwork/settings/rules) → open each one → tell the agent what its bypass list says.
You see: "main" lists organization admins, "epic-branches" lists nobody.

**10. Switch on the helpers, one by one**
On the page from step 2: variable **GATE_SWEEP_LANES** = the word the agent gives you. One more after each clean run.

## If something goes wrong
- Before step 7: delete GATE_MODE (page of step 4). Nothing else has changed.
- After step 7: tell the agent "back". Approve the run it sends you. The old checks decide again.
- If that run is red: on the page of step 9, in "main" and "epic-branches", replace the required check with **Check**, **PR metadata** and **pr-size**, source GitHub Actions.
