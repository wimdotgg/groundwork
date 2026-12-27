> **#594 merged on 2026-12-27 at 19:23Z as f8227739 (PR #618), 398 lines. The patches here are history: do not apply them.** `claim-notes-common.md` stays in use for the next four.

> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #594: the sweep names the PR it would merge

State before the merge. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` 6d14a50c, where #399 has merged: tree `161e90d5d760`. After `594-tests.diff` the tree is `118469f90760`, after `594-change.diff` `aae7add6b322`. Applied again on that base on 2026-12-27, with these trees; the repair patch falls away. Use `git apply --index`, never `git am`.
- 394 changed lines in 6 files, 6 are free. Before #396 and #399 merged: touched tests 830 of 830. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `594-tests.diff`, `594-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `claim-notes-common.md` | the steps that hold for all five tasks |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
