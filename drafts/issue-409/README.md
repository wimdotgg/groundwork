> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #409: the contract of Look, install and On, and the branch rule of older PRs

State 2026-12-27T15:01Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #408.

- **Applies on** `epic/334` b285611, where #396 has merged, and then #399, #594, #404, #598, #601, #590, #405, #406 on it: tree `3aa7bfcf5a76`. After `409-tests.diff` the tree is `5cffe56c157a`, after `409-change.diff` `054f2ada2890`. Applied again on that base on 2026-12-27, with these trees; the repair patch falls away. Use `git apply --index`, never `git am`.
- **#425 may merge before or after it:** both ways the tree is `f8c07ed824fe`. #425 has nothing to add to the list of known lines in `look-files.mjs`.
- 400 changed lines in 17 files, none is free. On the last tree: full suite 3,344 of 3,344. Kimi read what changed in the rebuild: pass, no findings. The claim runs the full suite.
- Trees at the claim: compare the diff, not the tree, because #408 merges before.
- These patches replace `part-409.patch`, which is in commit b2c0257 of this branch, and `../issue-609/patches/3-409.diff`.

| File | For |
|---|---|
| `409-tests.diff`, `409-change.diff` | the failing tests, then the change |
| `claim-notes.md` | steps at the claim, Touches, what to read again |
| `pr-draft.md`, `log-entry.md` | text for the PR and for the log |
| `suite.sh` | the full suite; it writes its logs beside itself |
| `later-drafts.md` | #416, #604, #605, #609, #615 and #425 on top of it: trees and tests |
| `reviews.md`, `handover.md` | the reviews; state and decisions of the thread |
| `evidence.md`, `findings.md`, `target-notes.md` | from the first version of 2026-12-26: code behind each statement, findings, facts of the target. Where they differ, `claim-notes.md` is right |
