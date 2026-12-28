> **#601 merged as 371259b6, history.** Do not apply the patches here.

> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #601: the sweep names the step of a waiting landing

State 2026-12-28: built again for D-161 and D-167, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #598. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` 2e2e7e17 with the tasks before it: tree `e7e4b966c5a7`. After `601-tests.diff` the tree is `35b28c56dbb4`, after `601-change.diff` `ae43266ddf1b`. Use `git apply --index`, never `git am`.
- 388 changed lines in 8 files, 12 are free. Touched 804 of 804. Kimi read what changed: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `601-tests.diff`, `601-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
