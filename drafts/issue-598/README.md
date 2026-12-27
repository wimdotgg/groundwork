> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #598: the sweep updates a PR that is behind; the ruleset loses its merge queue

State 2026-12-26T23:09Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #404. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` db512a5 with `issue-399/399-rebuilt.diff` and then #594, #404 on it: tree `68006b45`. After `598-tests.diff` the tree is `72f1ca8d`, after `598-change.diff` `a494eb80`. Applied again when saved here, with the same trees. Use `git apply --index`, never `git am`.
- 385 changed lines in 5 files. Full suite on the last tree: 3,266 of 3,266. Kimi read all five in one round: pass, no findings.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `598-tests.diff`, `598-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
