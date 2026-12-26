# The landing: put the new system on `main`

One visit, about 6 minutes, phone or computer, in the browser. Nothing is switched on here. The old checks still decide afterwards. Stop and tell the agent when a page shows something other than "You see".

Done before, in your first visit for #401: the protected place `main` with the App's key.

## Part 1: look, change nothing

Tell the agent what you see on each page.

**1.1** [Environments](https://github.com/wimdotgg/groundwork/settings/environments) → **main**.
You see: one branch rule, `main`; the secret `KEEPER_APP_KEY`; the variable `KEEPER_APP_CLIENT_ID`. No `GATE_SWEEP_LANES`. If **main** itself is missing, stop: the agent sends you steps 1.3b and 1.4b from #401. If only a name is missing, stop: the agent sends you 1.4b alone; do not create **main** again.

**1.2** [The App's permissions](https://github.com/organizations/wimdotgg/settings/apps/wimdotgg-release/permissions).
You see: Checks, Contents, Issues and Pull requests **Read and write**; Actions and Metadata **Read-only**. Anything more only if the agent has told you.

**1.3** [Installations](https://github.com/organizations/wimdotgg/settings/installations) → **Configure** beside wimdotgg-release.
You see: the same list under "Permissions", groundwork covered under "Repository access", and no request to accept. If there is a request: tell the agent before you accept it.

**1.4** [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions).
You see: no `GATE_MODE`.

## Part 2: labels and approval

Start when the agent writes "all four match, review done".

**2.1** Open the PR: `<LINK P>`. Read **What you approve** at the top: workflows, checks, local rules, settings, tests. In the second agent's review, find the line with the result of `test-integrity` on the complete text. No such line, or a problem in it: stop here, set no label.

**2.2** **Labels** → tick **size-exception** and **integrity-exception** → close the list.
Why two: the PR is far over the size limit, and GitHub leaves out the text of very large changes, so one check cannot read them.
You see: both labels. **Check** stays red until the agent has started it again; that takes a few minutes and is not your problem.
Undo: untick them.

**2.3** `<LINK P/files>` → **Review changes** → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges when everything is green.
Undo before the merge: **Review changes** → **Request changes**. After it: tell the agent "back". It sends you one PR that takes everything out again; it needs the same two labels and your approval.

**Do not merge the release PR** that appears afterwards. It waits until the agent writes "release may go".
