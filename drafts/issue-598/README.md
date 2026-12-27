> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #598: the sweep updates a PR that is behind; the ruleset loses its merge queue

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #404. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` db512a5 with `0-repair-gate-3.diff` and then #399, #594, #404 on it: tree `73673394510e`. After `598-tests.diff` the tree is `e4736461da1c`, after `598-change.diff` `c3546618d79a`. Applied again when saved here, with the same trees. Once #396 has merged, leave the repair patch out. Use `git apply --index`, never `git am`.
- 392 changed lines in 7 files, 8 are free. On the last tree: touched tests 847 of 847. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `598-tests.diff`, `598-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
