> 2026-12-28: `gw on` and `gw drill` are merged (#615 as 0eb997bf). What they print, their commands with both `--name`, and what only a live run can show: `../../issue-609/after-merge.md`, `drill-outputs.md` and `on-outputs.md` beside it. The `gw on` texts are copied from the source, not from a run.

# Claim notes for #428 (S6C-1: rehearsal)

**Before the claim:** `wianvdm/winzelle-projects#129` closed (open on 2026-12-27, 21 of 21 sub-issues open). #427, #397 (D-171) and #615 closed; #344 closed as completed. F2 repaired in #615; in #419 the drill passed in a project with a check of its own. #638 and #639 are in the release of #427. Decisions recorded, at least provisionally.
**Needs from before:** the release tag of #427 (the installer runs only at a tag); public Apps or the fallback from #419; `gw install`, `gw on`, `gw drill`, `gw pick-up` as merged.
**Gives:** `docs/overhaul/conversion/rehearsal.md`, two proven ways back, the tested decision file.

## Order
1. `plan-lint 334`, issue texts against merged code (AC2). Compare the kit with `findings.md`: run `tools/` again on the release tag, about 5 minutes. A different result comes first.
2. Runbook 0, visit 1, runbook 1 to 7 (visits 2 and 3), run 2 (visits 4 and 5).
3. Record, `Log entry` in the PR text (D-37), review by a second session, because it lands on `main`.

**Seen live in #419** (`../findings.md`, last part): look at `PR metadata` on a Dependabot PR of the copy; record the merge settings that `gw on` lists, `allow_rebase_merge` among them; have a further session ready for the second PR of the drill.

## Proof per criterion
| AC | From |
|---|---|
| 1, 2 | Runbook 0.1; PR text. The dated line in the epic's Decisions comes after the merge |
| 3 | `decisions.md` Q9; export of #90 equal |
| 4 | Runbook 0.4; today's report `evidence/look-2026-12-27.txt`, differences to the first one in `findings.md` |
| 5 | Runbook 3 to 5, both runs; visits 2 and 4 |
| 6 | Runbook 6 |
| 7 | Runbook 7; visits 3 and 5 |
| 8 | The record |

## Gaps
- `[GAP 428-1: release tag and commit of #427]`: `v0.12.0`, 2021b7272c905d992cb4203bd56ec6f8ce296c0a, or the newest release at the claim
- `[GAP 428-2: how the Apps reach a personal account, result of #419]`
- `[GAP 428-3: exact answer of GitHub to the refused merges in a project with three required checks]`
- `[GAP 428-4: does GitHub start gate.yml after a workflow named "CI"; only if the rename in 1d is not wanted]`
- `[GAP 428-5: does GitHub skip the first runs for "[skip ci]" in a squash title; watch Actions right after the merge]`
- `[GAP 428-6: Dependabot PR on the copy, if one comes]`
- `[GAP 428-7: both run SHAs, links, times]`
- `[GAP 428-8: owner answers Q1 to Q9]`

## Shipped tests inside the project
> Since 2026-12-29 the expected number of failing tests is **none**: #638 and #639 repair the causes below and are in the release (D-185, D-190). Run them once in the installed tree all the same; a failing file is a finding. Record every line "not checked here": there a test checked nothing, because the file is the project's own. The rest of this section is the state before that.

2,603 tests ran in the final installed tree on 2026-12-27; 57 failed, in 11 files. Take the count again: since #620 the joined text stands in another file. No sign of a fault in the shipped scripts: the tests read files that the project owns. No workflow of the project runs them, because its own `ci.yml` stays.

| File | Failing tests | Cause |
|---|---|---|
| `gate/judge` 17 of 20, `ci/issue-format` 6, `gate/sweep` 5, `gate/metadata` 1, `gate/sync-lane` 1 | 30 | Their invented issue numbers are on the project's list of old issues. With an empty list they pass (tried) |
| `gate/judge` 3 of 20, `gate/requirements` 1 | 4 | The project's `CODEOWNERS` protects all of `scripts/`. With ours they pass (tried) |
| `gate/visibility` 1 | 1 | The joined copy in `.github/groundwork/templates/pull-request.md`, if it holds HTML comments of the project. With ours it passes |
| `ci/failure-alert` 16, `agent/release` 1, `ci/deploy-record` 1, `human/inbox` 1 | 19 | The project keeps its release workflow and code owners, and `deploy.yml` stays out. Read from the test names, not tried one by one |

The numbers per file are the top lines of the output; the total also counts tests inside them. Of the five files in #424's note, `release`, `inbox` and `deploy-record` fail and `settings` and `config` pass.
