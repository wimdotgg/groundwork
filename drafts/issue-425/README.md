> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #425: the settings drift report

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #401, #404 and #405.

- **Applies on** `epic/334` db512a5 with `0-repair-gate-3.diff` and then #399, #594, #404, #598, #601, #590, #405 on it: tree `3a2d11deb021`. After `425-tests.diff` the tree is `56201937ea5f`, after `425-change.diff` `c405f5962fb0`. Applied again when saved here, with the same trees. Once #396 has merged, leave the repair patch out. Use `git apply --index`, never `git am`.
- 400 changed lines in 9 files, none is free. On the last tree: touched tests 907 of 907; at the end of the whole row the full suite, 3,383 of 3,383. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- The Touches of the issue change at the claim; `claim-notes.md` has the list.
- These patches replace `8a-425-tests.diff` and `8b-425-change.diff`, which are in commit 59ba574 of this branch.

| File | For |
|---|---|
| `425-tests.diff`, `425-change.diff` | the failing tests, then the change |
| `425-a18-without-actions.diff` | on top, only when A18 (#401) shows that the App may not read Actions: tree `d71c4a2664bc` |
| `claim-notes.md`, `pr-notes.md`, `log-entry.md` | steps at the claim, texts for the PR, #408 and #389, text for the log |
| `contract.md` | the plan of the first draft; its counts are old |
| `handover.md` | state and evidence of the thread |
