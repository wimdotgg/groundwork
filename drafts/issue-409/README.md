> 2026-12-27T20:01Z: the row is being built again on the merged #594 and the new #404 (D-157). The patches, trees and counts here are the older ones: do not apply them. State: `trees.md`, beside the task folders.

> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #409: the contract of Look, install and On, and the branch rule of older PRs

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #408.

- **Applies on** `epic/334` 6d14a50c, where #399 has merged, and then #594, #404, #598, #601, #590, #405, #406 on it: tree `b68f261be6da`. After `409-tests.diff` the tree is `8b1b2c0434da`, after `409-change.diff` `b19d493d7dc1`. Applied again on that base on 2026-12-27, with these trees; the repair patch falls away. Use `git apply --index`, never `git am`.
- **#425 may merge before or after it:** both ways the tree is `9abc23bc1a09`. #425 has nothing to add to the list of known lines in `look-files.mjs`.
- 400 changed lines in 17 files, none is free. Before #396 and #399 merged: full suite 3,344 of 3,344. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- Trees at the claim: compare the diff, not the tree, because #408 merges before.
- These patches replace `part-409.patch`, which is in commit b2c0257 of this branch, and `../issue-609/patches/3-409.diff`.

| File | For |
|---|---|
| `409-tests.diff`, `409-change.diff` | the failing tests, then the change |
| `claim-notes.md` | steps at the claim, Touches, what to read again |
| `pr-draft.md`, `log-entry.md` | text for the PR and for the log |
| `suite.sh` | the full suite; it writes its logs beside itself |
| `later-drafts.md` | #416, #604, #605, #609, #615 and #425 on top of it: trees and tests |
| `reviews.md`, `handover.md` | the reviews; state and decisions of the thread |
| `evidence.md`, `findings.md`, `target-notes.md` | from the first version of 2026-12-26: code behind each statement, findings, facts of the target. Where they differ, `claim-notes.md` is right |
