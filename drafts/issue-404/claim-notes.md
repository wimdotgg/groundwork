> 2026-12-28: built again for D-161 and D-167 (no workflow skip, the sweep starts after every `gate`). Issue texts: `../shared/late-sweep-issue-texts.md`. For later tasks: `../shared/late-sweep-for-later-tasks.md`.

# #404 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #401.

**Touches** (as in the issue): `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/post.mjs`, `scripts/gate/sweep.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 400 changed lines in 6 files; none is free. **Tree** before: `803c98ba1ac9`, after the tests: `909c75d79100`, after the change: `ba94e79ea20f`.

**Merge state `unstable` (D-157):** the lane takes `clean` and `unstable`; the words of AC1 and AC5 are in `criteria-unstable.md`. GitHub gives `unstable` when a check that is not required is not green, a red required one gives `blocked`. The fresh judgement still refuses a red, missing or unfinished check of `checks.required`. The issue has them since 2026-12-27. Live reading: drill PR 135 into `epic/109` (`../shared/blocked-prs.md`).

**Tests of this rebuild:** Touched 785 of 785. Kimi: first round one fault (R1, two overlapping sweeps could update two PRs) and one wrong sentence, both repaired; second round pass, no findings. The claim runs the full suite.

**Read again: results of #401** (`docs/overhaul/probes/stage-5.md`)
| Result | If it differs |
|---|---|
| A8 passed | Failed: stop, ask the overseer. The keeper writes nothing then; the queue and a sweep that only reports stay |
| Moved for room | To #601: naming both bases of a retargeted PR. To #598: the test that a refused merge stops at the judged head. A merge into another base still stops red here, because its commit is not on `main` |
| 8.7, the whole message of a merge with `commit_message=""` | `isMessage()` allows the title, blank lines and `Co-authored-by` lines. Anything else on `main` would end every merge red |
| 8.8 to 8.10, Workflows write | Proven without the grant: the skip of #594 and its tests go with this task (AC9) |
| The status of a refused merge | `MOVED_STATUSES` (from #598) takes 405 and 409. Here every refusal stops |
| 0.1, the grants | `act` asks for Contents and Pull requests write only |
| `mergeable_state` and `auto_merge` as the built-in token sees them | `choose` and `act` read with `github.token`. If `auto_merge` is hidden, every PR is skipped as "GitHub did not say whether its auto-merge is armed" |

A10 changes nothing here; it is for #406.

**Read again: #396** (`docs/overhaul/cutover-gate.md`): an auto-merge armed while a rule blocked the PR did not start when the rule went (seen in the drill, still with a queue). So this lane merges an armed PR too. And any change to the environment `main` or to `gate-sweep.yml`.

**Refusals:** the stop comment now speaks WHAT, WHY and NEXT and is built with `createFailure`. The shared test helper runs `assertVoice` on every comment of every test in `lanes.test.mjs`, so #598 is covered too.
