> 2026-12-27T20:01Z: the row is being built again on the merged #594 and the new #404 (D-157). The patches, trees and counts here are the older ones: do not apply them. State: `trees.md`, beside the task folders.

> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #405: the lane for dependency updates, and the draft of #613

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #400 and #590.

- **Applies on** `epic/334` 6d14a50c, where #399 has merged, and then #594, #404, #598, #601, #590 on it: tree `e8f238278cdf`. After `405-tests.diff` the tree is `38145b2aec2c`, after `405-change.diff` `ac3ac00b4017`. Applied again on that base on 2026-12-27, with these trees; the repair patch falls away. Use `git apply --index`, never `git am`.
- 399 changed lines in 15 files, 1 is free. Before #396 and #399 merged: touched tests 1,204 of 1,204. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace `6a-405-tests.diff` and `6b-405-change.diff`, which are in commit 59ba574 of this branch.

| File | For |
|---|---|
| `405-tests.diff`, `405-change.diff` | the failing tests, then the change |
| `claim-notes.md`, `pr-lines.md`, `log-entry.md` | steps at the claim, lines for the PR, text for the log |
| `7a-405-leftover-tests.diff`, `7b-405-leftover-change.diff` | #613, written on the older #405; `changes-for-613.md` says how to port them |
| `5c-590-fixture.diff` | used: it is inside `issue-590/590-tests.diff` |
| `contract.md`, `question-2.md` | what was built and why; the question is answered (D-135) |
| `handover.md` | state and evidence of the thread |
