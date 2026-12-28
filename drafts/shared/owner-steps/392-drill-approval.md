# Refresh the practice repository: 2 steps, about 2 minutes

Phone or computer, in the browser (not the GitHub app). Practice repository only; nothing here touches `groundwork`.
Before this, the agent opens the PR, fills in `<N>`, creates the label and waits until every check is green except **pr-size**.

**1. Allow the size**
[Open the PR](https://github.com/wimdotgg/groundwork-drill/pull/<N>) → on the right (on a phone: below the description) **Labels** → tick **size-exception** → click outside the list.
You see: the label on the PR. After about a minute **pr-size** turns green.
Why: the PR copies the newest rules in one go, about 18,000 lines. The limit is 400.

**2. Approve**
[Open the changes](https://github.com/wimdotgg/groundwork-drill/pull/<N>/files) → **Submit review** (top right) → **Approve** → **Submit review**.
You see: "approved these changes". The agent merges it, starts the trial run and posts the result on [#392](https://github.com/wimdotgg/groundwork/issues/392).

## Stop and tell the agent if
- a check other than pr-size is red, or pr-size is still red after 5 minutes;
- the page asks for anything else, such as a setting or a key.

## Undo
- Before the merge: remove the label, or **Submit review** → **Request changes**. Nothing merges.
- After the merge: tell the agent "back". It opens a PR that takes the copy out again. That PR needs the same two steps.
