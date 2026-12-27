> 2026-12-27T20:01Z: the row is being built again on the merged #594 and the new #404 (D-157). The patches, trees and counts here are the older ones: do not apply them. State: `trees.md`, beside the task folders.

> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #601: the sweep names the step of a waiting landing

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #598. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` 6d14a50c, where #399 has merged, and then #594, #404, #598 on it: tree `2001ee301695`. After `601-tests.diff` the tree is `ee0789a506d9`, after `601-change.diff` `427fbec30fb0`. Applied again on that base on 2026-12-27, with these trees; the repair patch falls away. Use `git apply --index`, never `git am`.
- 392 changed lines in 8 files, 8 are free. Before #396 and #399 merged: touched tests 855 of 855. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `601-tests.diff`, `601-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
