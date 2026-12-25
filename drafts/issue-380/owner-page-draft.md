# Draft page for the owner: three approvals in the practice repository

**Not ready. Do not act on this page until the session that holds #380 says "the three pull requests are ready".** It first swaps the judge on the first pull request and waits for green checks.

This takes about 3 minutes. There is no settings page, no App and no key. Nothing in `groundwork` or `winzelle-projects` changes.

For each of these, in this order:

1. https://github.com/wimdotgg/groundwork-drill/pull/53/files
2. https://github.com/wimdotgg/groundwork-drill/pull/55/files
3. https://github.com/wimdotgg/groundwork-drill/pull/57/files

do this:

- Click **Review changes** at the top right.
- Choose **Approve**.
- Click **Submit review**.

**You see:** your approval in the list of reviews, with a green check mark. Do not click **Merge** or **Enable auto-merge**; the agent does what comes next.

**If the Approve choice is grey or missing,** stop and tell the session which pull request it was.

Then answer in the chat: "approved". From that moment nobody pushes to the second and third pull request, because the test is whether your approval survives an update.

What it is for: the first proves that the new merge check gets its signals from pull requests and the merge queue. The other two show whether your approval still counts after the branch is updated from `main` or moved to another base.

For the session: before you hand this page over, check that #53 has the stand-in judge and the inline `zizmor` ignore (D-41) with a green `Check`, that all three heads are final, that none is armed for auto-merge, and that #58 is closed. A push after the approval voids it.
