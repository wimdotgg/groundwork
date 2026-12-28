> **#590 merged as 6f2f660f, history.** Do not apply the patches here.

> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #590: the sweep makes the sync PR and merges landings

State 2026-12-28: built again for D-161 and D-167, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #601. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` 2e2e7e17 with the tasks before it: tree `ae43266ddf1b`. After `590-tests.diff` the tree is `5273d072217a`, after `590-change.diff` `ffd3e3a7ce1f`. Use `git apply --index`, never `git am`.
- 395 changed lines in 5 files, 5 are free. Full suite 3,290 of 3,290. Kimi read what changed: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch. `issue-405/5c-590-fixture.diff` is inside `590-tests.diff`: do not apply it again.

| File | For |
|---|---|
| `590-tests.diff`, `590-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `proof.mjs` | the proof that a sync keeps the approval. Put it into a folder `proof588/` first; `claim-notes.md` has the command |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
