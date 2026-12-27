> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #425: the settings drift report

State 2026-12-26T23:48Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #401, #404 and #405.

- **Applies on** `epic/334` db512a5 with `issue-399/399-rebuilt.diff`, the five sweep drafts and #405 on it: tree `cdb18f15`. After `425-tests.diff` the tree is `78378e52`, after `425-change.diff` `b819c1f0`. Applied again when saved here, with the same trees. It also applies on #406, and before or after #409: `trees.md` has those trees. With #406 and #409 under it the full suite passed, 3,345 of 3,345. Use `git apply --index`, never `git am`.
- 400 changed lines in 9 files, none free. Full suite on `b819c1f0`: 3,304 of 3,304. Kimi, round 1: pass, no findings.
- The Touches of the issue change at the claim; `claim-notes.md` has the list.
- These patches replace `8a-425-tests.diff` and `8b-425-change.diff`, which are in commit 59ba574 of this branch.

| File | For |
|---|---|
| `425-tests.diff`, `425-change.diff` | the failing tests, then the change |
| `425-a18-without-actions.diff` | on top, only when A18 (#401) shows that the App may not read Actions: tree `a3b496dd` |
| `claim-notes.md`, `pr-notes.md`, `log-entry.md` | steps at the claim, texts for the PR, #408 and #389, text for the log |
| `contract.md` | the plan of the first draft; its counts are old |
| `handover.md` | state and evidence of the thread |
