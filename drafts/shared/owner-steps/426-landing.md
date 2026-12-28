# The landing: put the new system on `main`

One visit in the browser, phone or computer: about 5 minutes, then a wait of about 30 minutes, then 1 minute. You may stop after every step; step 4 can also be done another day.
The old checks still decide afterwards. Stop and tell the agent when a page shows something other than "You see".

**Start** when the agent writes "review done, the four proofs are in the PR". It has read the App's permissions, the protected place `main` and the switches itself; you check none of them.

**1** Open the PR: `<LINK P>`. Read **What you approve** at the top: workflows, checks, local rules, settings, tests. In the second agent's review, find the line with the result of `test-integrity` on the complete text.
You see: "0 problems". No such line, or a problem in it: stop here, set no label.

**2** **Labels** → tick **size-exception** and **integrity-exception** → close the list.
Why two: the PR is far over the size limit, and GitHub leaves out the text of very large changes, so one check cannot read them.
You see: both labels. **Check** stays red until the agent has started it again.
**Starts by itself:** only the size check, again.
Undo: untick them.

**3** `<LINK P/files>` → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges when everything is green, about 30 minutes later.
**Starts by itself after the merge:** a release PR appears. Leave it alone until the agent writes "release may go".
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back". It sends you one PR that takes everything out again; it needs the same two labels and your approval.

**4** When the agent writes "landed, Gate is off": [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → **New repository variable** → name `GATE_MODE` → value `shadow` → **Add variable**.
You see first: no `GATE_MODE` in the list. If it is there, stop. Afterwards: `GATE_MODE` with `shadow`.
**Starts by itself:** Gate judges open pull requests and writes only a check named `Gate (shadow)`. It blocks nothing and merges nothing. The agent starts the first full run by hand.
Undo: delete `GATE_MODE`.
**Safe stop:** yes, for as long as you like.

Next: `389-switch-on.md`, when the agent writes that the trial run is clean.
