> **#598 merged as accbdfde, history.** Do not apply the patches here.

> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #598: the sweep updates a PR that is behind; the ruleset loses its merge queue

State 2026-12-28: built again for D-161 and D-167, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #404. The order of the five is #594, #404, #598, #601, #590.

- **Applies on** `epic/334` 2e2e7e17 with the tasks before it: tree `49ebf47e2002`. After `598-tests.diff` the tree is `185cce00839f`, after `598-change.diff` `e7e4b966c5a7`. Use `git apply --index`, never `git am`.
- 399 changed lines in 9 files, 1 are free. Touched 795 of 795. Kimi read what changed: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `598-tests.diff`, `598-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
