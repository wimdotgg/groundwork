> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #404: the sweep merges approved green PRs

State 2026-12-27, 21:30 SAST: `unstable` merges too (D-157), reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #401. #594 has merged; the order of the rest is #404, #598, #601, #590.

- **Applies on** `epic/334` bb712135, where #594 and #400 have merged: tree `803c98ba1ac9`. After `404-tests.diff` the tree is `ec122a8c847a`, after `404-change.diff` `72e6ac2a611b`. Use `git apply --index`, never `git am`.
- 400 changed lines in 6 files, none is free. Touched tests 77 of 77. Kimi read what changed: pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `404-tests.diff`, `404-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `contract.md`, `criteria.md`, `probe-clean-update.mjs` | from before the cut into five tasks, kept as history: `contract.md` asks for decisions that have been taken (D-108 to D-110), `criteria.md` holds the old criteria, and the fault that the probe shows is repaired by #588 |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
