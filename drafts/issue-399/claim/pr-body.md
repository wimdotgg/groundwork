Closes #399

## Summary
- Problem: a kit update does not bring Gate's workflows, and it deletes every kit file that a release drops, also in a project that still needs it. After an update with the updater of `v0.11.1`, scripts that import Gate end in a module error.
- Change: the four Gate workflows are kit paths. A kit deletion is refused before any write unless `--allow-deletions` is given and the project's default branch holds a record of its finished switch to Gate. `review-queue`, `gw status` and `inbox` stop with one line when `scripts/gate/` is missing.
- Change: the environment `main` is declared for every repository, and `check` reports its two keeper values as `deferred` until `GATE_MODE` exists. `docs/setup.md` gets "Gate in a project": the owner's order, and what proves that the key arrived.
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | `git diff --diff-filter=D --name-only origin/epic/334`: LIVE (draft: no output). 15 files, none deleted |
| AC2 | `git diff --stat origin/epic/334 -- .github/workflows/protected-labels.yml .github/groundwork/config.json`: LIVE (draft: no output). In `settings.json` only the environment `main` changes, one line; the policy `protected-labels-events` is as before |
| AC3 | The labels in `settings.json`, `labelActors`, `legacyEpics` and `validLabels` are not in the diff. `issue-model.test.mjs` and `next.test.mjs` pass in the suite. `plan-lint 334`: LIVE |
| AC4 | `kit-update.test.mjs`: "KIT_PATHS match the kit and never the project, stub or deploy paths" (the four workflows in, `admin-run.yml` and `reusable-verify.yml` out) and "#399 AC4 an update brings the Gate workflows unchanged but for pins, and says where the owner switches Gate on". `scripts/gate/` is a kit path since #403 |
| AC5 | "#399 AC5 a kit deletion is refused before any write", 8 cases: no flag; no record; a record without a usable issue; an open Chore; one closed as not planned; a PR; a Feature; an issue without a type. Each leaves tree and branch as they were and names the Chore of "Gate in a project". "#399 AC5 AC6 after the cutover only the files the kit dropped go" and "#399 AC5 an update without a kit deletion needs neither the flag nor a record" |
| AC6, tests | The tests of AC5: an edited tracked file goes with a notice that says how to restore it, an untracked one with other content stays, control paths are outside the guard, a rerun changes nothing. Test files before and after: LIVE (draft: 87 and 87) |
| AC6, drill | LIVE. Code from the branch `probe/399` of the drill at PROBE_SHA, not from its `main`. Sweep 2, RUN_2: job `post` green, `Gate` from App 15368 refuses HEAD_B because its signal is missing. PR A: refused without a review (check, merge message), passed after REVIEW, merged on `Gate` alone as MERGE_SHA. Sweep 1, RUN_1: same judgement as the drill's `main`, `post` skipped |
| AC7 | Spec 13.1, "Deletion guard": the rule, the record, and that `protected-labels` stays until #397, `accepted`, `labelActors` and `validLabels` until #440 |
| AC8 | "#399 AC8 the new updater ships every module that a shipped script or test imports" and "#399 AC8 after an update with the updater of v0.11.1 each script that needs Gate stops with one line". Whole projects built from tag `v0.11.1`: with the new updater copied in first, all 58 shipped test files pass (2,475 of 2,475), and `review-queue` and `gw` load; with the old updater the three commands stop with the one line |

## Executed checks
- [ ] Failing tests first, commit TESTS_SHA: LIVE (draft: 18 of 286 fail in the four test files)
- [ ] Full suite on the final code, two groups and `edit-guard.test.mjs` alone (#599): LIVE (draft, tree 3507e421: 3,242 of 3,242)
- [ ] `git diff --check origin/epic/334`: LIVE (draft: clean)

## Unexecuted checks
- [ ] A live update of a real project: no release carries this yet; #427, then stage 6C
- [ ] The event judge with this code on a default branch, and the keeper key: #389

## Risk and rollback
- Risk: medium. A wrong guard could delete files in a project; it refuses by default and reads the record only from the default branch.
- Rollback: revert this PR on `epic/334`. No project has received it.

## Release notes

STATE BLOCK AND REVIEW LOG: keep the ones `claim` and `checkpoint` write; add the rounds from `drafts/handover/s4b-11.md`, "Review", under "Review log".
