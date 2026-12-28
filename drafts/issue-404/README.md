> **#404 merged as b8f2ead1, history.** Do not apply the patches here.

> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #404: the sweep merges approved green PRs

State 2026-12-28: built again for D-161 and D-167, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #401. #594 has merged; the order of the rest is #404, #598, #601, #590.

- **Applies on** `epic/334` bb712135 with the tasks before it: tree `803c98ba1ac9`. After `404-tests.diff` the tree is `909c75d79100`, after `404-change.diff` `ba94e79ea20f`. Use `git apply --index`, never `git am`.
- 400 changed lines in 6 files, none is free. Touched 785 of 785. Kimi read what changed: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.
- These patches replace the ones for the older base 7764cde, which are in commit e7a51ad of this branch.

| File | For |
|---|---|
| `404-tests.diff`, `404-change.diff` | the failing tests, then the change |
| `claim-notes.md` | Touches, what to read again after #396, #399 and #401 |
| `log-entry.md` | the text for the log, for the PR |
| `contract.md`, `criteria.md`, `probe-clean-update.mjs` | from before the cut into five tasks, kept as history: `contract.md` asks for decisions that have been taken (D-108 to D-110), `criteria.md` holds the old criteria, and the fault that the probe shows is repaired by #588 |

The spec text for the PR: `issue-408/spec-text-sweep.md` with the corrections in `issue-408/spec-differences.md`.
