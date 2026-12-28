> **#425 merged as 493dc666 (PR #630), history.** Do not apply the patches here.

> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #425: the settings drift report

State 2026-12-28: built again on the new row (D-167), only in a full sweep, with the import steps of D-153; reviewed and tested. The merged code differs in one point: a live answer with a part left out, or with an unknown value, reads `unreadable`.

- **Applies on** `epic/334` 2e2e7e17 and then #404, #598, #601, #590, #405 on it: tree `fdf1a164c0a3`. After `425-tests.diff` the tree is `9c660132bdea`, after `425-change.diff` `81edd9fd38ee`. It also applies after #406, after #409 and last. Use `git apply --index`, never `git am`.
- 400 changed lines in 9 files, none is free. Right after #405: touched files 111 of 111; at the end of the row the full suite (`../trees.md`). Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409. The claim runs the full suite.
- The Touches of the issue change at the claim; `claim-notes.md` has the list.
- These patches replace `8a-425-tests.diff` and `8b-425-change.diff`, which are in commit 59ba574 of this branch.

| File | For |
|---|---|
| `425-tests.diff`, `425-change.diff` | the failing tests, then the change |
| `claim-notes.md`, `pr-notes.md`, `log-entry.md` | steps at the claim, texts for the PR, #408 and #389, text for the log |
| `contract.md` | the plan of the first draft; its counts are old |
| `handover.md` | state and evidence of the thread |
