> **#405 merged as 0abd0f29, history.** Do not apply the patches here.

> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #405: the lane for dependency updates, and the draft of #613

State 2026-12-28: built again on the new #404, #598, #601 and #590 (D-161, D-167), reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #590.

- **Applies on** `epic/334` 2e2e7e17 and then #404, #598, #601, #590 on it: tree `ffd3e3a7ce1f`. After `405-tests.diff` the tree is `d88330c2c283`, after `405-change.diff` `fdf1a164c0a3`. Use `git apply --index`, never `git am`.
- An update that changes a workflow file is updated and merged like any other; the rule of D-135 is gone.
- 397 changed lines in 15 files, 3 are free. Full suite 3,301 of 3,301. Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409. The claim runs the full suite again.
- These patches replace `6a-405-tests.diff` and `6b-405-change.diff`, which are in commit 59ba574 of this branch.

| File | For |
|---|---|
| `405-tests.diff`, `405-change.diff` | the failing tests, then the change |
| `claim-notes.md`, `pr-lines.md`, `log-entry.md` | steps at the claim, lines for the PR, text for the log |
| `7a-405-leftover-tests.diff`, `7b-405-leftover-change.diff` | #613, written on the older #405; **use the port in `../issue-426/613/` instead**; `changes-for-613.md` says how it was made |
| `5c-590-fixture.diff` | history: it was inside the old `issue-590/590-tests.diff` |
| `contract.md`, `question-2.md` | what was built and why; the question is answered (D-135) |
| `handover.md` | state and evidence of the thread |
