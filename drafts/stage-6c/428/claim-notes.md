> 2026-12-28: `gw on` and `gw drill` are merged (#615 as 0eb997bf). What they print, their commands with both `--name`, and what only a live run can show: `../../issue-609/after-merge.md`, `drill-outputs.md` and `on-outputs.md` beside it. The `gw on` texts are copied from the source, not from a run.

# Claim notes for #428 (S6C-1: rehearsal)

**Before the claim:** `wianvdm/winzelle-projects#129` closed, or the owner's answer 1A with AC1 changed (open on 2026-12-30, 21 of 21 parts open). #427, #397 (D-171) and #615 closed; #344 closed as completed. F2 repaired in #615; in #419 the drill passed in a project with a check of its own. #638 and #639 are in the release of #427. Decisions recorded, at least provisionally.
**Needs from before:** the release tag of #427 (the installer runs only at a tag); public Apps or the fallback from #419; `gw install`, `gw on`, `gw drill`, `gw pick-up` as merged.
**Gives:** `docs/overhaul/conversion/rehearsal.md`, a proven way back, the tested decision file.

## Order
1. `plan-lint 334`, issue texts against merged code (AC2). Compare the kit with `findings.md`: run `tools/` again on the release tag, about 5 minutes. A different result comes first.
2. Runbook 0, visit 1, runbook 1 to 7 (visits 2 and 5). One run (D-208). Only after a repair a second one, runbook 8 (visits 3, 4 and 5).
3. Record, `Log entry` in the PR text (D-37), review by a second session, because it lands on `main`.

**Seen live in #419** (`../findings.md`, last part): record the merge settings that `gw on` lists, `allow_rebase_merge` among them; have a further session ready for the second PR of the drill.

## Proof per criterion
| AC | From |
|---|---|
| 1, 2 | Runbook 0.1; PR text. The dated line in the epic's Decisions comes after the merge |
| 3 | `decisions.md`, row #90; export of #90 equal |
| 4 | Runbook 0.4; today's report `evidence/look-2026-12-27.txt`, differences to the first one in `findings.md` |
| 5 | Runbook 3 to 5; visit 2 |
| 6 | Runbook 6 |
| 7 | Runbook 7; visit 5 |
| 8 | The record |

## Gaps
- `[GAP 428-1: release tag and commit of #427]`: `v0.12.1`, 6bbedf0a, or the newest release at the claim
- `[GAP 428-2: how the Apps reach a personal account, result of #419]`
- `[GAP 428-3: exact answer of GitHub to the refused merges in a project with three required checks]`
- `[GAP 428-4: does GitHub start gate.yml after a workflow named "CI"; only if the rename in 1d is not wanted]`
- `[GAP 428-5: does GitHub skip the first runs for "[skip ci]" in a squash title; watch Actions right after the merge]`
- `[GAP 428-6: Dependabot PR on the copy, if one comes]`
- `[GAP 428-7: SHA, links and times of each run]`
- GAP 428-8 is filled: 1A, 2A, 3A, 4A on 2026-12-30

## Shipped tests inside the project

Expected number of failing tests: **none**. Every failing file is a finding. On `v0.12.1` with the project commit, 2026-12-30: 2,678 of 2,678 passed. The lines "not checked here" are allowed: there a test checked nothing, because the file is the project's own. Record them; there were 63, most about `release-please.yml`, `ci.yml`, `deploy.yml` and groundwork's own files.

History: on 2026-12-27 57 tests in 11 files failed; #638 and #639 repaired the causes (D-185, D-190).
