> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #404 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #594 and #401.

**Touches** (as in the issue): `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/post.mjs`, `scripts/gate/sweep.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 391 changed lines in 6 files; 9 are free. **Tree** before: `aae7add6b322`, after the tests: `b1f6a86b6452`, after the change: `b22e0e8883e2`.

**Tests, before #396 and #399 merged:** touched tests 839 of 839, 0 failed. The claim runs the full suite.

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
