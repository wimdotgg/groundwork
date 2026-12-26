# #576 the install as one commit on `issue/N` of the clone

- State: written, not claimed. **Review round 2 failed on one point that is not repaired.** Waits for #552. Handover: `../handover/s6a-5.md`.
- `576.diff`: 389 lines, 3 files. Written by Claude, reviewed by Kimi. `review-round-2.md`: the result for this task (part 1) and #415 (part 2). `probe-worktree.mjs`: the probe for R1; correct its two imports. `red.txt`: the tests that failed before the code.
- Contract: `../issue-415/contract.md`.

## Apply
After #552. Applies on 60c90b0 + #563 + #552, and on the live ff438840 after #552 without a conflict.

## Not repaired
- R1 (blocking): a registered worktree at `.git/groundwork-install` on another branch than `issue/N` is deleted with its uncommitted work. Recommended repair: refuse unless its branch is `issue/N`; a dirty one on `issue/N` is our own stopped run. It waits for the decision in `../RESUME.md`.
- After the repair: a third review by Kimi, which is the last one without asking. 11 lines are free.
