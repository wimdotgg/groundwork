# Switch Gate on: 7 steps

At a computer or in the phone's browser (not in the GitHub app).
The agent tells you when to go on after steps 1, 3 and 4.

Done before this list, and not repeated here: the App's permission to post checks comes with the visit for #401. The environment **main** with the App's key comes with the landing #426; its steps stand at the end of this page. The agent asks you to start only when it has read both back.

**1. Start the trial run**
[Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → New: **GATE_MODE** = **shadow**.
You see: the agent reports a clean run.

**2. Let Gate answer for real**
Same page: change GATE_MODE to **active**. The old checks still decide.

**3. Wake up PR 333**
[PR 333](https://github.com/wimdotgg/groundwork/pull/333) → comment `@dependabot rebase`.
You see: a red check **Gate**. That is right: the reviews are still missing.

**4. Switch the rules**
Open the link the agent sends → Review deployments → **Approve**.
You see: a green run. From now on Gate decides.

**5. Approve PR 333**
[PR 333](https://github.com/wimdotgg/groundwork/pull/333/files) → Review changes → **Approve**.
You see: Gate turns green and the PR merges.

**6. Who may go around the rules?**
[Rules](https://github.com/wimdotgg/groundwork/settings/rules) → open each one → tell the agent what its bypass list says.
You see: "main" lists organization admins, "epic-branches" lists nobody.

**7. Switch on the helpers, one by one**
[Environments](https://github.com/wimdotgg/groundwork/settings/environments) → **main** → variable **GATE_SWEEP_LANES** = `merge`. The agent tells you after each clean run; then add the next word, with a comma between them: `update`, then `sync`, then `dependency`.
You see at the end: `merge,update,sync,dependency`. The word `release` comes later, with #427, not here.
When the agent says that a test of these helpers has failed in #401, skip this step.

The agent may bring one question from the visit for #401: whether the App also gets the permission **Workflows: Read and write**. Only you decide that.

## If something goes wrong
- Before step 4: delete GATE_MODE (page of step 1). Nothing else has changed.
- After step 4: tell the agent "back". Approve the run it sends you. The old checks decide again.
- If that run is red: on the page of step 6, in "main" and "epic-branches", replace the required check with **Check**, **PR metadata** and **pr-size**, source GitHub Actions.

---

# The landing #426: 3 steps

Steps A and B at a computer, because a file moves.

**A. Create the environment**
[New environment](https://github.com/wimdotgg/groundwork/settings/environments/new) → name **main** → "Selected branches and tags" → add branch **main**.
You see: one branch rule.

**B. Give it the App's key**
[Open the App](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release) → Private keys → **Generate a private key**. A file downloads. The old keys keep working.
On the page from step A: add secret **KEEPER_APP_KEY** = the whole text of that file. Add variable **KEEPER_APP_CLIENT_ID** = the Client ID shown on the App's page. Do not add GATE_MODE or GATE_SWEEP_LANES yet.
You see: one secret, one variable. Delete the file.

**C. Label and approve the landing**
Open the link the agent sends → **Labels** → tick **size-exception** and **integrity-exception**. Then **Files changed** → Review changes → **Approve**.
Why the second label: GitHub leaves out the text of very large changes, so one check cannot read them and refuses. Another agent has run that check on the complete text before; its result stands in the review. No result there: do not tick the label, tell the agent.
You see: all checks green. The agent merges.
