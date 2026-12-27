> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #425 at the claim

**No claim is granted.** Wait for `CLAIM 425`: after #401, #404 and the merge of #405.

**Touches**, to change at the claim, then `plan-lint` once. Add: `scripts/gate/drift.mjs` (new), `scripts/gate/drift.test.mjs` (new), `scripts/ci/fixtures/settings-drift.json` (new), `.github/workflows/gate-sweep.yml`, `scripts/groundwork/check.test.mjs`. Remove: `scripts/ci/fixtures/settings-plan.json`, `.github/workflows/ci.yml`. Stay: `scripts/gate/sweep.mjs` and its test, `scripts/ci/settings-plan.mjs` and its test. The verification commands with `sweep.test.mjs` then also name `drift.test.mjs`.

**Size:** 400 changed lines (390 + 10) in 9 files. **Nothing is free**: a repair needs a line back elsewhere.
**Trees:** base `cdb18f159992e7fe17d402c066f3230b0c83ffb7` (epic db512a5 + `399-rebuilt.diff` + #594, #404, #598, #601, #590 + the rebuilt #405), after the tests `78378e529fc82c60d176564fe4bcee9787748027`, after the change `b819c1f02f7765fde21df932a707110dd2e5fe64`; with the A18 switch `a3b496dd3991a476ddf5b484d3228d56ad223f71`.
**Red run** on the tests tree: 67 of 71 pass, 4 fail (`drift.test.mjs` as one, for the missing module; one each in the other three).
**Suite on `b819c1f0`:** 3,304 of 3,304 in 90 files, 0 failed, 0 skipped (634 + 2,659, and `edit-guard.test.mjs` alone: 11 of 11).
**Review:** Kimi k-pro (k3.1-pro), round 1 on tree b819c1f0: PASS, no findings. The A18 switch was read, not applied by the reviewer. Not checked: live GitHub, App grants, a real import.
**Lint:** actionlint 1.7.12 and zizmor 1.31.1 (offline): no finding in either A18 state.

## Steps
1. `git fetch origin`; read #425 live; `git log --oneline db512a5..origin/epic/334 -- <Touches> scripts/lib/settings.mjs scripts/kit-update.mjs .github/groundwork`. Only #399, the five sweep tasks and #405: the trees above can hold. Anything else: compare the diff, not the tree.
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
| A19 (#396) | `IMPORT_STEPS` in `drift.mjs` hold for all three outcomes; shorten step 5 once one is recorded, which also frees lines |
| A8 (#401) | failed: `main.json` keeps its queue. The report follows the file, no change here |
| #399 as merged: `absentValueResult` in `lib/settings.mjs`, `KIT_PATHS` in `kit-update.mjs` | `drift.mjs` calls `isKitPath` and `compareStates` |
| #404 and #405 as merged: the jobs `choose` and `act` in `gate-sweep.yml` | the test of #404 splits the file by job; `drift` stands between `plan` and `sweep`. This task changes the comment above `act` |
| `sweep.test.mjs`: the list of scripts in both workflows | this task adds `sweep.mjs drift` to it |
| `shared/owner-steps/389-switch-on.md` | `pr-notes.md` has the additions |

## Files
`425-tests.diff`, `425-change.diff`, `425-a18-without-actions.diff`, `SHA256SUMS`, `log-entry.md`, `pr-notes.md`, `contract.md` (history: its line and file counts are the plan of the first draft; `pr-notes.md` is newer).
