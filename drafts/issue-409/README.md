> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #409: the contract of Look, install and On, and the branch rule of older PRs

State 2026-12-27T00:18Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #408.

- **Applies on** `epic/334` db512a5 with the drafts of #399, #594, #404, #598, #601, #590, #405 and #406 on it: tree `5893f233`. After `409-tests.diff` the tree is `47241db9`, after `409-change.diff` `61e22e91`. Applied again when saved here, with the same trees. Use `git apply --index`, never `git am`.
- **#425 may merge before or after it:** both ways the tree is `3ef379ee`, applied again too. #425 has nothing to add to the list of known lines in `look-files.mjs`.
- 400 changed lines in 17 files, none free. Full suite: 3,336 of 3,336, with #425 3,345 of 3,345. Kimi: pass in round 5; the rounds are in `reviews.md`.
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
