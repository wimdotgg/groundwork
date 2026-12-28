> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #425 at the claim

**No claim is granted.** Wait for `CLAIM 425`: after the merge of #405; #401 and #404 have merged.

**Touches**, to change at the claim, then `plan-lint` once: exact text in `../issue-texts.md`, #425, with the new words of AC1 and AC4 and the verification commands.

**Size:** 400 changed lines (390 + 10) in 9 files. **Nothing is free**: a repair needs a line back elsewhere.
**Trees:** right after #405: base `fdf1a164c0a3`, after the tests `9c660132bdea`, after the change `81edd9fd38ee`. Elsewhere in the row: `../trees.md`.
**Red run** on the tests tree: 68 of 72 pass, 4 fail (`drift.test.mjs` as one, for the missing module; one each in the other three).
**Tests:** right after #405 the touched files and the lanes, 111 of 111; at the end of the row the full suite, in `../trees.md`.
**Review:** Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409. Not checked: live GitHub, a real import.
**Lint:** actionlint 1.7.12 and zizmor 1.31.1 (offline) on the workflows at the end of the row: no finding.

## Steps
1. `git fetch origin`; read #425 live; `git log --oneline 2e2e7e17..origin/epic/334 -- <Touches> scripts/lib/settings.mjs scripts/kit-update.mjs .github/groundwork`. Only #404, #598, #601, #590 and #405: the trees above can hold. Anything else: compare the diff, not the tree.
2. After the claim, on `issue/425`, from the folder of these files:
   ```sh
   git apply --index 425-tests.diff      # on a moved base: git apply --index -3
   node --test scripts/ci/settings-plan.test.mjs scripts/gate/drift.test.mjs scripts/gate/sweep.test.mjs scripts/groundwork/check.test.mjs   # red: keep the output for the PR
   node scripts/agent/token.mjs exec -- git commit -m "test(gate): cover the settings drift report"
   git apply --index 425-change.diff
   git write-tree                        # equal to a tree above: this code passed the review
   node scripts/agent/token.mjs exec -- git commit -m "feat(gate): report settings drift in the sweep"
   ```
   Never `git am`. Check author and committer of both commits before the push.
3. Full suite on the final code in two groups, `edit-guard.test.mjs` alone (#599), Git's `usr/bin` on PATH. Another tree than above: also a Kimi review of what differs.
4. `git diff --shortstat origin/epic/334`: at most 400 lines and 20 files.
5. PR text: evidence per AC, the red run, `log-entry.md`, `pr-notes.md`. No closing words beside other issue numbers. Post the text for #408 as a dated note.
6. Checkpoint, ready, checks green, chained merge command (`AGENTS.md`, "Commands"). It unlocks #426 (with #419).

## Only in a full sweep (D-167)
Every finished `gate` starts a light sweep. The job `drift` is left out of it: `if: needs.plan.outputs.mode != '' && github.event_name != 'workflow_run'`. By schedule and by hand it runs. '#425 AC1' in `check.test.mjs` pins the line.

## A18 is answered
The App has Actions, Contents and Issues, and the token step with these three as `read` worked (#401, run of 2026-12-27, 23:33 SAST). So `425-a18-without-actions.diff` is gone; it is in commit d50cb0d of this branch. Eight merge settings that GitHub leaves out of its answer read `unreadable`, because `markUnreadable` takes a missing repository field for an unread one. More permissions (Administration, Variables, Environments) are not asked for.

## Read again
| What | Why |
|---|---|
| A8 (#401) | failed: `main.json` keeps its queue. The report follows the file, no change here |
| #399 as merged: `absentValueResult` in `lib/settings.mjs`, `KIT_PATHS` in `kit-update.mjs` | `drift.mjs` calls `isKitPath` and `compareStates` |
| #404 and #405 as merged: the jobs `choose` and `act` in `gate-sweep.yml` | the test of #404 splits the file by job; `drift` stands between `plan` and `sweep`. This task changes the comment above `act` |
| `sweep.test.mjs`: the list of scripts in both workflows | this task adds `sweep.mjs drift` to it |
| `shared/owner-steps/389-switch-on.md` | `pr-notes.md` has the additions |

## The import steps (A19, D-153)
The new steps 4 to 6 are in `IMPORT_STEPS` now: rename the live ruleset, which stays active, import the file, compare, delete the renamed one. For a missing ruleset nothing is renamed. The way back differs for a missing ruleset, before the renamed one is deleted and after it; step 6 names all three. The test pins their order.

## Files
`425-tests.diff`, `425-change.diff`, `SHA256SUMS`, `log-entry.md`, `pr-notes.md`, `contract.md` (history: its line and file counts are the plan of the first draft; `pr-notes.md` is newer).
