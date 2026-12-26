# #393 missing results and the judging sweep

- State: written and reviewed on an older base, not claimed. Waits for #392, #391 and #572. Handover: `../handover/s4b-6.md`. The inbox half is #559 (`../issue-559`).
- `393-sweep.diff`: 365 lines, 10 files. Written by Claude. Kimi: fail, fail (two one-line points), pass; the later addition `signal-outdated` passed too.
- `contract-rev3.md`: the rule that counts: judge at every run, write only a difference. `contract.md`: the first contract for #393 and #559; rev 3 wins.
- `drill-edit-393.diff`: the drill copy's only edit once #393 is in; replaces the one of #392. It also names github-actions as keeper in `config.json`.
- `red.txt`: the tests that failed before the code.

## Apply
- After `../issue-388/388.diff` and `../issue-392/392.diff` on ff438840 it **conflicts in one file**, `scripts/ci/fixtures/gate-sweep.json`: the two plan answers are now in #392 as well. With `git apply --3way --index`, take the whole fixture from this patch (`git checkout --theirs`): it holds both answers and the new ones.
- #570 and #571 before it add no further conflict. #572 is not written, so its effect is unknown.
- Last suite with all six drafts: 3,064 of 3,064 on f214795. **Nothing has run on ff438840.** The patch must be rebuilt after #572, tested and read again by Kimi.

## Accepted limits, for the PR text
- Several PRs on one head are refused anew in each sweep.
- A refusal that `post.mjs` had to cut (over 50 failures) is posted again each hour.
- When a judge is cancelled or the PR changes before `post`, `post.mjs` replaces a missing-result refusal by its own; the next sweep then judges without a signal.
- A failed comment write is not repaired when the check itself was posted.
- It does not look for changes: an agent can delete the runs that would show one.
