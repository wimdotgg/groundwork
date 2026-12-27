> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #404: the sweep merges approved green PRs

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #594 and #401. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` db512a5 with `0-repair-gate-3.diff` and then #399, #594 on it: tree `6c5e79ceb9a8`. After `404-tests.diff` the tree is `6ca1d352a7a4`, after `404-change.diff` `73673394510e`. Applied again when saved here, with the same trees. Once #396 has merged, leave the repair patch out. Use `git apply --index`, never `git am`.
- 391 changed lines in 6 files, 9 are free. On the last tree: touched tests 839 of 839. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `404-tests.diff`, `404-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `contract.md`, `criteria.md`, `probe-clean-update.mjs` | from before the cut into five tasks, kept as history: `contract.md` asks for decisions that have been taken (D-108 to D-110), `criteria.md` holds the old criteria, and the fault that the probe shows is repaired by #588 |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
