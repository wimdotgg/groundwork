> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #590: the sweep makes the sync PR and merges landings

State 2026-12-26T23:09Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #601. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` db512a5 with `issue-399/399-rebuilt.diff` and then #594, #404, #598, #601 on it: tree `955ac949`. After `590-tests.diff` the tree is `c719abe5`, after `590-change.diff` `cf69077d`. Applied again when saved here, with the same trees. Use `git apply --index`, never `git am`.
- 382 changed lines in 5 files. Full suite on the last tree: 3,284 of 3,284. Kimi read all five in one round: pass, no findings.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch. `issue-405/5c-590-fixture.diff` is inside `590-tests.diff`: do not apply it again.

| File | For |
|---|---|
| `590-tests.diff`, `590-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `proof.mjs` | the proof that a sync keeps the approval. Put it into a folder `proof588/` first; `claim-notes.md` has the command |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
