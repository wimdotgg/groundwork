> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #404: the sweep merges approved green PRs

State 2026-12-26T23:09Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #594 and #401. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` db512a5 with `issue-399/399-rebuilt.diff` and then #594 on it: tree `794615e2`. After `404-tests.diff` the tree is `138e277c`, after `404-change.diff` `68006b45`. Applied again when saved here, with the same trees. Use `git apply --index`, never `git am`.
- 391 changed lines in 6 files. Full suite on the last tree: 3,258 of 3,258. Kimi read all five in one round: pass, no findings.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `404-tests.diff`, `404-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `contract.md`, `criteria.md`, `probe-clean-update.mjs` | from before the cut into five tasks, kept as history: `contract.md` asks for decisions that have been taken (D-108 to D-110), `criteria.md` holds the old criteria, and the fault that the probe shows is repaired by #588 |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
