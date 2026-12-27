> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #425 at the claim

**No claim is granted.** Wait for `CLAIM 425`: after #401, #404 and the merge of #405.

**Touches**, to change at the claim, then `plan-lint` once. Add: `scripts/gate/drift.mjs` (new), `scripts/gate/drift.test.mjs` (new), `scripts/ci/fixtures/settings-drift.json` (new), `.github/workflows/gate-sweep.yml`, `scripts/groundwork/check.test.mjs`. Remove: `scripts/ci/fixtures/settings-plan.json`, `.github/workflows/ci.yml`. Stay: `scripts/gate/sweep.mjs` and its test, `scripts/ci/settings-plan.mjs` and its test. The verification commands with `sweep.test.mjs` then also name `drift.test.mjs`.

**Size:** 400 changed lines (390 + 10) in 9 files. **Nothing is free**: a repair needs a line back elsewhere.
**Trees:** base `4690a2f995d0` (epic b285611 + #399, #594, #404, #598, #601, #590, #405), after the tests `ae8b70f8450b`, after the change `6f6274edb66c`; with the A18 switch `800998a865b9`.
**Red run** on the tests tree: 67 of 71 pass, 4 fail (`drift.test.mjs` as one, for the missing module; one each in the other three).
**Tests:** touched tests on `c405f5962fb0` (a tree from before the merge of #396: the same code without its two documents) 907 of 907, without the A18 switch. At the end of the whole row (`4da024684faf`) the full suite, 3,383 of 3,383.
**Review:** Kimi: pass on the first rebuild; its lines did not change since. The A18 switch was read, not applied by the reviewer. Not checked: live GitHub, App grants, a real import.
**Lint:** actionlint 1.7.12 and zizmor 1.31.1 (offline): no finding in either A18 state.

## Steps
1. `git fetch origin`; read #425 live; `git log --oneline b285611..origin/epic/334 -- <Touches> scripts/lib/settings.mjs scripts/kit-update.mjs .github/groundwork`. Only #399, the five sweep tasks and #405: the trees above can hold. Anything else: compare the diff, not the tree.
2. Read the A18 result of #401 and choose the state (below).
3. After the claim, on `issue/425`, from the folder of these files:
   ```sh
   git apply --index 425-tests.diff      # on a moved base: git apply --index -3
   node --test scripts/ci/settings-plan.test.mjs scripts/gate/drift.test.mjs scripts/gate/sweep.test.mjs scripts/groundwork/check.test.mjs   # red: keep the output for the PR
   node scripts/agent/token.mjs exec -- git commit -m "test(gate): cover the settings drift report"
   git apply --index 425-change.diff
   git apply --index 425-a18-without-actions.diff   # only if A18 says so
   git write-tree                        # equal to a tree above: this code passed the review
   node scripts/agent/token.mjs exec -- git commit -m "feat(gate): report settings drift in the sweep"
   ```
   Never `git am`. Check author and committer of both commits before the push.
4. Full suite on the final code in two groups, `edit-guard.test.mjs` alone (#599), Git's `usr/bin` on PATH. Another tree than above: also a Kimi review of what differs.
5. `git diff --shortstat origin/epic/334`: at most 400 lines and 20 files.
6. PR text: evidence per AC, the red run, `log-entry.md`, `pr-notes.md`. No closing words beside other issue numbers. Post the text for #408 as a dated note.
7. Checkpoint, ready, checks green, chained merge command (`AGENTS.md`, "Commands"). It unlocks #426 (with #419).

## A18: two states
The token step asks for three read permissions and fails when the App lacks one: the job is red and reports nothing.
| A18 shows | Do |
|---|---|
| The App has Actions, Contents and Issues (expected; #401 grants Actions in visit 1) | Nothing: `425-change.diff` as it is |
| The App has no Actions permission | Apply `425-a18-without-actions.diff` on top: one line less in the job and in its test in `check.test.mjs` (399 lines). Environments and workflows then read `unreadable`; probed with 403 and 404 |
| Contents or Issues is missing | Stop and tell the overseer: `act` of #404 needs both as write, so the sweep itself does not work |
| Another field is readable or unreadable than expected | Nothing: the rows follow from GitHub's answers |

More permissions (Administration, Variables, Environments) are not asked for. To go back to the first state: `git apply -R --index` with the same file.

## Read again
| What | Why |
|---|---|
| A18 (#401) | the state above |
| A19 (#396) | answered: GitHub refuses a name that exists. `IMPORT_STEPS` in `drift.mjs` are wrong now, see below |
| A8 (#401) | failed: `main.json` keeps its queue. The report follows the file, no change here |
| #399 as merged: `absentValueResult` in `lib/settings.mjs`, `KIT_PATHS` in `kit-update.mjs` | `drift.mjs` calls `isKitPath` and `compareStates` |
| #404 and #405 as merged: the jobs `choose` and `act` in `gate-sweep.yml` | the test of #404 splits the file by job; `drift` stands between `plan` and `sweep`. This task changes the comment above `act` |
| `sweep.test.mjs`: the list of scripts in both workflows | this task adds `sweep.mjs drift` to it |
| `shared/owner-steps/389-switch-on.md` | `pr-notes.md` has the additions |

## The import steps (A19, D-153): a repair at the claim
GitHub refuses to import a ruleset whose name exists ("Name must be unique") and creates nothing. The patch still offers "two of one name" and "set the values from the table instead". Put these in the place of steps 4 to 6 of `IMPORT_STEPS`; the count of lines stays 400:
> 4. Open the live ruleset, add `-old` to its name and press **Save changes**: GitHub takes no file whose name exists. It stays active. Then **New ruleset** → **Import a ruleset** → that file → **Create**.
> 5. Compare the new ruleset with the table. When every value fits, delete the one that ends in `-old`. Until then both apply, so no branch is without rules.
> 6. Undo: the same steps with the exported file.

For a missing ruleset the rename falls away. This is new text in code: Kimi reads it with the difference at the claim.

## Files
`425-tests.diff`, `425-change.diff`, `425-a18-without-actions.diff`, `SHA256SUMS`, `log-entry.md`, `pr-notes.md`, `contract.md` (history: its line and file counts are the plan of the first draft; `pr-notes.md` is newer).
