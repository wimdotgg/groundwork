> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #590: the sweep makes the sync PR and merges landings

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #601. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` db512a5 with `0-repair-gate-3.diff` and then #399, #594, #404, #598, #601 on it: tree `ffbcff104cc5`. After `590-tests.diff` the tree is `469cc0a558c6`, after `590-change.diff` `467b866a0fc5`. Applied again when saved here, with the same trees. Once #396 has merged, leave the repair patch out. Use `git apply --index`, never `git am`.
- 382 changed lines in 5 files, 18 are free. On the last tree: full suite 3,288 of 3,288. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch. `issue-405/5c-590-fixture.diff` is inside `590-tests.diff`: do not apply it again.

| File | For |
|---|---|
| `590-tests.diff`, `590-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `proof.mjs` | the proof that a sync keeps the approval. Put it into a folder `proof588/` first; `claim-notes.md` has the command |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
