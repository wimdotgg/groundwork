# Trial landing, 2026-12-28

The whole epic as it will stand at the claim, as one squash on `main` (ea455381), in a scratch clone: `epic/334` with #401 (2e2e7e17), the 14 drafts of `order.txt`, the drafts of #419 and #408. Built with `tools/final-tree.sh`. Nothing was written to GitHub. Trees and test counts: `evidence/trial-2026-12-28.txt`. The trial of 2026-12-26 is in commit 877ce55e of this branch.

## Result

**No conflict.** 223 files (136 new, 87 changed, none deleted), +35,876 -1,140. `main` has not moved since the epic was cut, equals v0.11.1, and no release PR is open. #408 was resolved by hand for the trial and its marks and those of #419 are still open, so the numbers move a little until the claim.

| Check | Result | What makes it green |
|---|---|---|
| `pr-size` | Red: 37,016 lines, 223 files | `size-exception` |
| `test-integrity`, complete patches, script of `main` and the new one | Green, 0 problems | |
| `test-integrity`, patch of `docs/spec.md` left out | Red: "patch omitted by GitHub, cannot verify" | `integrity-exception`, then a rerun |
| `PR metadata`, with the real title | Red only for the open blockers #425 and #419 | Close them |
| Settings loader of `main` on the new files | No error | |
| Live rulesets against the files, what the agent App can read | Required checks of `main` and `epic-branches`, the merge queue of `main`. Nothing else | The switch |
| Full suite on the final tree | Green, in the evidence file | |
| `actionlint`, `zizmor`, `osv`, gitleaks | Not run on this tree. The drafts change three workflows | Step 8 of the runbook, and `ci` on the PR |
| CodeQL | **Not proven**: finding 1 | |

## What starts at the merge

| What | From when | Effect with `GATE_MODE` unset |
|---|---|---|
| `ci` for the push to `main` | at once | Ordinary run, now with the new scripts |
| `release-please` | at once: the close of the PR dispatches it | Opens a release PR. Expected 0.12.0; its only entry is the landing title |
| `gate-signal` | every PR event, review and merge group | Prints one line |
| `gate` | after every `gate-signal` and `ci` run | Prints "Gate is off."; `judge` and `post` are skipped, so the environment `main` is not used |
| `gate-sweep` | after every finished `gate`; also by schedule, which GitHub often delays for hours | Every job skipped |
| `release-sweep` | after every finished `gate` and `release-please`, and by schedule | Every job skipped: it needs `GATE_MODE` = `active` and the lane `release` |
| `issue-format`, `plan-lint` | issue events | The new rules: an empty `## Serves` of a standalone task passes, types may come from labels |
| `PR metadata`, `pr-size`, `test-integrity`, `settings-plan` | next PR event of each PR to `main` | The new versions judge |
| Edit guard and `AGENTS.md` | every checkout that takes the new `main` | Claude Code refuses edits of tracked files outside `issue/N`, `epic/N`, `plan/N` and `sync/N` |

Unchanged: `ci.yml`, `pr-metadata.yml`, `protected-labels.yml`, `release-please.yml`, `failure-alert.yml`, `deploy.yml`, `admin-run.yml`. The merge changes no live ruleset or setting.

## Findings

| # | Finding | Where it is handled |
|---|---|---|
| 1 | CodeQL has never seen the whole difference. A PR shows only alerts in its own diff, and the practice repository started from a tree that already differed from `main`. The first complete look is the landing PR. The agent App may not read the alert list | Runbook 5 and 12 |
| 2 | Above 20,000 changed lines GitHub's file list is untested; this landing has 37,016 | Runbook 13: compare with `git diff --numstat`; the reviewer runs `test-integrity` on complete patches (D-114) |
| 3 | `test-integrity` does not start on a label. `Check` stays red after the owner's labels until an agent reruns the failed jobs | Runbook 17 |
| 4 | After the change of base only `gh pr ready` or a push starts `ci` with the scripts of `main` | Runbook 11: base first, ready second |
| 5 | While `main` has a queue, the body of the squash is dropped: the release says only what the title says | Title fixed (D-146); #427 adds the update text to the release |
| 6 | #613 had `needs-format` for its empty `## Serves`; since 2026-12-29 it names `E6` | Claim of #613: look that the label is off |
| 7 | `plan-lint 334` takes about 9 minutes | Runbook 2: start it early |
| 8 | PRs open at the landing have no signal until their branch is updated once | `389/claim-notes.md` |

## The way back, run in the clone

- `git revert` of the squash gives exactly the old tree of `main` (fd16577c).
- The revert PR is judged by the new scripts and needs both owner labels and an approval.
- **Never sync the revert into `epic/334`:** in the clone that took out all 223 files.
- Landing again: a revert of the revert gives the landing tree exactly. Merging the synced `epic/334` into the reverted `main` changes 0 files, because `main` already knows those commits.
- The first sync after a normal landing leaves no difference.
