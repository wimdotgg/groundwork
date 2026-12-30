> **Done on 2026-12-29, a record.** The owner decided at about 16:22Z that the change goes to `main`; an agent did the clicks on that decision: the four settings (all right, nothing changed), both labels, one approval at 0fcb3c34, and after the merge `GATE_MODE` = `shadow`. The landing merged at 16:30:32Z. Where the page speaks of a step to come, it speaks of the time before that. Next: `389-switch-on.md`.
>
> **Corrected on 2026-12-30:** the page said that after the merge one PR takes everything out again. That was true on the day. Since other changes have followed on `main`, the way back has two parts: first the old checks decide again (one run that you approve, then you delete two variables), then one PR takes out everything that came since the landing, the later repairs included; only versions that are already out keep their number (D-207). That PR needs the two labels and your approval. It was tried on a copy and gives the old `main`, but for the three files with the version.

# The landing: put the new system on `main`

One visit in the browser, phone or computer: about 6 minutes, then a wait of about 30 minutes, then 1 minute. 14 clicks. You may stop after every step; step 5 can also be done another day.
The old checks still decide afterwards. Stop and tell the agent when a page shows something other than "You see".
GitHub may ask you to confirm who you are. If an agent does the clicks for you, do that in the browser inside T3 Code: a confirmation in your own Chrome or Edge does not count there.

**Start** when the agent writes "review done, the four proofs are in the PR". It has read the App's permissions, the protected place `main` and the rules itself; you check none of them.

**1** Open the PR: [#642](https://github.com/wimdotgg/groundwork/pull/642). Read **What you approve** at the top: workflows, checks, local rules, settings, tests. Then open the review of the second agent and find the line that starts with **test-integrity on the complete text**.
Why it matters: this check looks for tests that were deleted or weakened. GitHub leaves out the text of 46 of the 222 files, because the PR is so large. For 44 of them it even reports 0 changed lines, and the check then says nothing about them. So its result on GitHub covers only what GitHub showed. The second agent, another make of AI than the one that wrote the code, ran the same check on its own copy, with the text of all 222 files.
You see: "222 files, 0 problems". No such line, or a problem in it: stop here, set no label.

**2** Look at two pages and change nothing. Press no **Save**, **Enable** or **Disable**. No agent can read these settings, and in the practice repository four of them were wrong.

| Page | You should see |
|---|---|
| [Security](https://github.com/wimdotgg/groundwork/settings/security_analysis) | **Dependabot alerts** on. **Dependabot security updates** on. **Secret Protection** and **Push protection** on |
| [Actions](https://github.com/wimdotgg/groundwork/settings/actions), part **Workflow permissions** | Read only. **Allow GitHub Actions to create and approve pull requests** has no tick |

Tell the agent "all right", or name each line that differs. On 2026-11-22 a check run found all of them right.
**Starts by itself:** nothing. Undo: nothing was changed.
**If a line differs,** go on all the same, and do not repair it now: the switch (`389-switch-on.md`, step 1.3) sets all of them as in the table. If you want it sooner, the agent asks you about each one separately, after the landing, with what it changes and how to undo it.

**3** **Labels** → tick **size-exception** and **integrity-exception** → close the list.
Why two: the PR is far over the size limit (37,351 lines in 222 files; the size check says 28,869, because it counts only what GitHub shows), and the other check cannot read the files from step 1.
You see: both labels. **Check** stays red until the agent has started it again.
**Starts by itself:** only the size check, again.
Undo: untick them.

**4** [Files changed](https://github.com/wimdotgg/groundwork/pull/642/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges when everything is green, about 30 minutes later.
**Starts by itself after the merge:** a release PR appears. Leave it alone until the agent writes "release may go".
Undo before the merge: **Submit review** → **Request changes**. After it: tell the agent "back". What happens then: see "Corrected on 2026-12-30" at the top.

**5** When the agent writes "landed, Gate is off": [Repository variables](https://github.com/wimdotgg/groundwork/settings/variables/actions) → **New repository variable** → name `GATE_MODE` → value `shadow` → **Add variable**.
You see first: no `GATE_MODE` in the list. If it is there, stop. Afterwards: `GATE_MODE` with `shadow`.
**Starts by itself:** Gate judges open pull requests and writes only a check named `Gate (shadow)`. It blocks nothing and merges nothing. The agent starts the first full run by hand.
Undo: delete `GATE_MODE`.
**Safe stop:** yes, for as long as you like.

Next: `389-switch-on.md`, when the agent writes that the trial run is clean.
