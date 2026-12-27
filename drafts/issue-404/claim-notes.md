> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #404 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #401.

**Touches** (as in the issue): `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/post.mjs`, `scripts/gate/sweep.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 400 changed lines in 6 files; none is free. **Tree** before: `803c98ba1ac9` (`epic/334` at bb712135), after the tests: `ec122a8c847a`, after the change: `72e6ac2a611b`.

**Merge state `unstable` (D-157):** the lane takes `clean` and `unstable`; the words of AC1 and AC5 are in `criteria-unstable.md`. GitHub gives `unstable` when a check that is not required is not green, a red required one gives `blocked`. The fresh judgement still refuses a red, missing or unfinished check of `checks.required`. The issue has them since 2026-12-27. Live reading: drill PR 135 into `epic/109` (`../shared/blocked-prs.md`).

**Tests:** 77 of 77 in `lanes`, `sweep`, `post` and `check.test.mjs`. Kimi read the difference: pass, no findings. The claim runs the full suite.

**Read again: results of #401** (`docs/overhaul/probes/stage-5.md`)
| Result | If it differs |
|---|---|
| A8 passed | Failed: stop, ask the overseer. The keeper writes nothing then; the queue and a sweep that only reports stay |
| 8.7, the whole message of a merge with `commit_message=""` | `isMessage()` allows the title, blank lines and `Co-authored-by` lines. Anything else on `main` would end every merge red |
| 8.8 to 8.10, Workflows write | Proven without the grant: the skip in `workflowProblem()` can go, with AC9 and its tests. Refused: the skip stays, the grant is the owner's choice in #389 |
| The status of a refused merge | `MOVED_STATUSES` (from #598) takes 405 and 409. Here every refusal stops |
| 0.1, the grants | `act` asks for Contents and Pull requests write only |
| `mergeable_state` and `auto_merge` as the built-in token sees them | `choose` and `act` read with `github.token`. If `auto_merge` is hidden, every PR is skipped as "GitHub did not say whether its auto-merge is armed" |

A10 changes nothing here; it is for #406.

**Read again: #396** (`docs/overhaul/cutover-gate.md`): an auto-merge armed while a rule blocked the PR did not start when the rule went (seen in the drill, still with a queue). So this lane merges an armed PR too. And any change to the environment `main` or to `gate-sweep.yml`.

**Refusals:** the stop comment now speaks WHAT, WHY and NEXT and is built with `createFailure`. The shared test helper runs `assertVoice` on every comment of every test in `lanes.test.mjs`, so #598 is covered too.
