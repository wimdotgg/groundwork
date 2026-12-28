> **#409 merged as bf2d7821 (PR #631), history.** Do not apply the patches here.

> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #409: the contract of Look, install and On, and the branch rule of older PRs

State 2026-12-28: built again on the new row (D-167), with the repair for the late sweep folded in, reviewed and tested; then carried over to 0abd0f29 with #406 and reviewed again (`port.md`). It merged before #408 (D-174). The merged text differs in five sentences: they name only #609 and #615 as the missing drill.

- **Before the port** it applied on `epic/334` 2e2e7e17 and then #404, #598, #601, #590, #405, #406 on it: tree `bfb66baf8f09`. After `409-tests.diff` the tree is `5797342f321c`, after `409-change.diff` `368765840892`. Use `git apply --index`, never `git am`.
- **#425 may merge before or after it:** both ways the tree is `058fa137b7de`. #425 has nothing to add to the list of known lines in `look-files.mjs`.
- 400 changed lines in 17 files, none is free. Tests of this rebuild: touched files, 749 of 749. Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409. The claim runs the full suite.
- Trees at the claim: compare the diff, not the tree.
- These patches replace `part-409.patch`, which is in commit b2c0257 of this branch, and `../issue-609/patches/3-409.diff`.

| File | For |
|---|---|
| `409-tests.diff`, `409-change.diff` | the failing tests, then the change |
| `port.md`, `look-lines.md` | the port to the merged tasks, with trees and tests; the lines of #425 that Look knows |
| `d-174-issue-texts.md` | the issue texts and links of D-174, written |
| `claim-notes.md` | steps at the claim, Touches, what to read again |
| `pr-draft.md`, `log-entry.md` | text for the PR and for the log |
| `suite.sh` | the full suite; it writes its logs beside itself |
| `later-drafts.md` | #416, #604, #605, #609, #615 and #425 on top of it: trees and tests |
| `reviews.md`, `handover.md` | the reviews; state and decisions of the thread |
| `evidence.md`, `findings.md`, `target-notes.md` | from the first version of 2026-12-26: code behind each statement, findings, facts of the target. Where they differ, `claim-notes.md` is right |
