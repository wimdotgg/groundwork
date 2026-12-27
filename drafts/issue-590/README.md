> 2026-12-27T20:01Z: the row is being built again on the merged #594 and the new #404 (D-157). The patches, trees and counts here are the older ones: do not apply them. State: `trees.md`, beside the task folders.

> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #590: the sweep makes the sync PR and merges landings

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #601. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` 6d14a50c, where #399 has merged, and then #594, #404, #598, #601 on it: tree `427fbec30fb0`. After `590-tests.diff` the tree is `7c9af6d6ed9c`, after `590-change.diff` `e8f238278cdf`. Applied again on that base on 2026-12-27, with these trees; the repair patch falls away. Use `git apply --index`, never `git am`.
- 382 changed lines in 5 files, 18 are free. Before #396 and #399 merged: full suite 3,288 of 3,288. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch. `issue-405/5c-590-fixture.diff` is inside `590-tests.diff`: do not apply it again.

| File | For |
|---|---|
| `590-tests.diff`, `590-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `proof.mjs` | the proof that a sync keeps the approval. Put it into a folder `proof588/` first; `claim-notes.md` has the command |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
