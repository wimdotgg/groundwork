> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #598: the sweep updates a PR that is behind; the ruleset loses its merge queue

State 2026-12-27, 22:45 SAST: built again on the merged #594 and the new #404 (D-157), reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #404. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` bb712135, where #594 and #400 have merged, and then #404 on it: tree `72e6ac2a611b`. After `598-tests.diff` the tree is `21d3a28c42ab`, after `598-change.diff` `1a17f5211fee`. Applied again on that base on 2026-12-27, with these trees. Use `git apply --index`, never `git am`.
- 393 changed lines in 8 files, 7 are free. Tests of this rebuild: touched 848 of 848. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `598-tests.diff`, `598-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
