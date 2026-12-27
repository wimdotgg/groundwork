> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #405: the lane for dependency updates, and the draft of #613

State 2026-12-26T23:48Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #400 and #590.

- **Applies on** `epic/334` db512a5 with `issue-399/399-rebuilt.diff` and then #594, #404, #598, #601 and #590 on it: tree `cf69077d`. After `405-tests.diff` the tree is `dba0b3fb`, after `405-change.diff` `cdb18f15`. Applied again when saved here, with the same trees. Use `git apply --index`, never `git am`.
- 399 changed lines in 15 files, one free. Full suite on the last tree: 3,295 of 3,295. Kimi, round 1: pass, no findings.
- These patches replace `6a-405-tests.diff` and `6b-405-change.diff`, which are in commit 59ba574 of this branch.

| File | For |
|---|---|
| `405-tests.diff`, `405-change.diff` | the failing tests, then the change |
| `claim-notes.md`, `pr-lines.md`, `log-entry.md` | steps at the claim, lines for the PR, text for the log |
| `7a-405-leftover-tests.diff`, `7b-405-leftover-change.diff` | #613, written on the older #405; `changes-for-613.md` says how to port them |
| `5c-590-fixture.diff` | used: it is inside `issue-590/590-tests.diff` |
| `contract.md`, `question-2.md` | what was built and why; the question is answered (D-135) |
| `handover.md` | state and evidence of the thread |
