> 2026-12-28: `b1-tests` and `b2-change` are new: the lane also starts from an event (D-161, D-167). `a1`, `a2` and the fallback are unchanged. The trees here are those of the new row, on the rebuilt #405; only line numbers and context moved. Issue text: `issue-text.md`.
>
> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #406 at the claim

**No claim is granted.** Wait for `CLAIM 406`. Order of the epic: #594, #404, #598, #601, #590, #405, #406, then #408. Probe A10 (#401) has passed: apply part B.

## Pick the state
**A10 has passed (2026-12-28), so the first row holds.** The fallback and every "A10 failed" here are history.

| A10 | Apply, in this order | Changed lines | Files |
|---|---|---|---|
| passed | `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | 400 | 6 |
| failed | `a1-tests`, `a2-change`, `fallback-if-a10-fails` | 96 | 3 |

Part A alone (`a1`, `a2`) is 93 lines in 3 files. The fallback goes on part A only, never on part B. With part B no line is free: a review finding that adds lines first has to save some.

**Touches**, A10 passed: the six files of the live issue, as they are. A10 failed: `.github/workflows/reusable-security.yml`, `scripts/groundwork/bootstrap-tree.test.mjs`, `docs/spec.md`; take the other three out, and AC8, AC9 and AC10 with them, because the lane does not exist.

## Trees
Base: `epic/334` 2e2e7e17, the eight patches of #404 to #590, the two of #405: `fdf1a164c0a3`.

| After | Tree |
|---|---|
| `a1-tests` | `9a5efa41eb82` |
| `a2-change` | `d03cc71a8e62` |
| `b1-tests` | `8d1ac5261222` |
| `b2-change` | `bfb66baf8f09` |
| `a2` + fallback | `2cac8e8383c0` |

If anything merged differently, compare the diff and not the tree.

The rest of the row applies on top and ends in `63cb2b8364e3`, wherever #425 stands (`../trees.md`).

## The start from an event (2026-12-28)
`on: workflow_run`, `workflows: [gate, release-please]`, `types: [completed]`. Checked against the code:

| Point | Finding |
|---|---|
| `if` of `lane` | Admits it unchanged: on `workflow_run` the ref is the default branch, and both environments admit `main` |
| Approval, checks | review or `ci`, then `gate`, then the lane. GitHub allows three levels of `workflow_run`; this uses two |
| `main` moved | merge, `release-please` (close, then the dispatched run), then the lane updates; `ci`, `gate`, then the lane merges |
| A run made with `github.token` starts it too | Seen live with the same trigger: `release-please` dispatched 2026-12-03 00:55:14 SAST, finished 00:55:35, `failure-alert` started 00:55:46 |
| `gate` failed or cancelled | The event is never read. No green Gate means "PR #7 waits: ..." and a green run |
| Loop | None. After the merge `release-please` finishes twice (close, dispatch), so two more runs find no approved release PR |
| Group `release-sweep` | All runs are equal; a waiting one that is replaced loses nothing. GitHub shows it as cancelled |
| Head, title, branch | No checkout, no field of the event. The names from `gh pr list` stay quoted data, as before |
| `CLEAN` only | Unchanged (D-158) |

**By hand:** `node scripts/agent/token.mjs exec -- gh workflow run release-sweep.yml --ref main`, by any session of the agent App (Actions write, spec 2.2). No click of the owner; the owner may use **Actions → release-sweep → Run workflow**. Needed when no event follows: the last review thread is resolved, `gate-sweep` posted the result, a required check finished after `gate`, the lane was just named, or a run ended red. Without a session the schedule does it. If the run says that `release-please.yml` has not finished and none is under way, dispatch that one the same way; its end starts the lane.

**Cost:** with `GATE_MODE` = `active` every finished `gate` run starts the short job `lane`, also while the lane is off. The run of `gate` carries `main` as its branch, so no filter can pick the release PR.

**Where the lines came from:** 3 for the trigger, 1 test line (both names are the names of the workflows), 1 spec line. Saved: 3 lines in the tests (constants written into the one line that uses them), 2 spec bullets joined with their neighbours. No check and no test went.

## Shared with #405
One file: `docs/spec.md`, in other sections. #405 merges first. All four patches then apply without `-3`. In the other order #405 would only have to merge `epic/334` in. No code is shared: `release-sweep.yml` does not use `lanes.mjs`, and `gate-sweep` passes over release PRs ("waits for lane `release`").

## Commands
```sh
git fetch origin && git log --oneline 2e2e7e17..origin/epic/334 -- <Touches>
git apply --index a1-tests.diff      # moved base: git apply --index -3
node --test --test-name-pattern='#406' scripts/groundwork/bootstrap-tree.test.mjs       # red, below
node scripts/agent/token.mjs exec -- git commit -m "test(security): cover the commit range of the secret scan (#406)"
git apply --index a2-change.diff
node scripts/agent/token.mjs exec -- git commit -m "fix(security): scan the whole history on the first push of a branch (#406)"
git apply --index b1-tests.diff
node --test --test-name-pattern='#406|KIT_PATHS match' scripts/groundwork/bootstrap-tree.test.mjs scripts/kit-update.test.mjs
node scripts/agent/token.mjs exec -- git commit -m "test(release): cover the release lane of release-sweep.yml (#406)"
git apply --index b2-change.diff && git write-tree
node scripts/agent/token.mjs exec -- git commit -m "feat(release): add the release lane, off by default (#406)"
```
Never `git am`. Check author and committer of every commit before the push. Then the full suite in two groups with `edit-guard.test.mjs` alone (#599), and `git diff --shortstat origin/epic/334`. On Windows, Git's `usr/bin` has to be on PATH.

A10 failed: after `a2-change.diff` apply `fallback-if-a10-fails.diff` and commit `docs(spec): record that the owner publishes releases (#406)`. The PR title is then a `fix(security): ...`; the overseer decided on 2026-12-27 that AC8 and the three files then leave the issue and its type becomes Bug. Change the issue before the claim; a Bug also needs `## Reproduction` and `## Expected vs actual`.

## Failing first
- `a1-tests`: 1 of 4 fails, the first push of a branch (it selects 1 of 3 commits).
- `b1-tests`: with the pattern above 38 of 42 fail: 37 because `release-sweep.yml` is missing, 1 because `KIT_PATHS` does not list it.

## What is new against the draft Kimi passed on 2026-12-26
- AC8: the entry in `KIT_PATHS`, its test line, and the list of kit paths in the spec, which named this file as the one still missing.
- AC1 and AC9 (D-151): a release PR whose auto-merge is armed is merged when it is `CLEAN`, like any other, because GitHub does not start one that was armed while a rule blocked. An unfinished `Gate` beside a passed one means wait. When GitHub merged the same head into `main` first, the run says so and ends green.
- A red run says `WHAT`, `WHY` and `NEXT`; `assertVoice` checks each. A run that only waits stays green with one line. The text also names the case where the write happened and only a read after it failed.
- The spec names #598 for the ruleset, not #404.

## Read again
| What | Why |
|---|---|
| A10 (#401), `docs/overhaul/probes/stage-5.md`, 10.1 to 10.8 | Passed. An approved release PR that is behind reads `BEHIND`, once `UNKNOWN` just before. The keeper's update keeps the approval, and Gate passes with it alone. Opening, tagging and publishing need no Workflows permission. The merge starts the real `release-please.yml`, which published `v0.12.0` and opened no new release PR |
| `release-please` after other merges | Every merge into `main` starts it. When the notes of an open, approved release PR change, it gets a new head and the approval ends; the lane then waits for a new one. Read, not seen live |
| `scripts/gate/post.mjs` | The lane takes check run `Gate` of the release App with `success`; shadow posts another name |
| `.github/groundwork/rulesets/main.json` | No merge queue, strict updates: the lane needs both |
| `release-please.yml` | Unchanged by this task; the App token pin has to stay equal, a test compares them |
| `KIT_PATHS` in `scripts/kit-update.mjs` | #399's four Gate entries stay; ours is the line after them |

## For the PR text
- `log-entry.md`.
- Why its own file: `failure-alert.test.mjs` allows no shell and no second dispatch job in `release-please.yml`, and a green run that only dispatches would close an open release alert. `gate-sweep.yml` reads its lanes in `lanes.mjs`, which has no release lane.
- Unproven: that `gate` starts the lane live, and an update or merge through it (#408); `app-slug` equal to the slug on the `Gate` check run, live; that release-please leaves an updated PR alone when its notes did not change; the tests on Linux bash, first CI run.
- A first push of a branch with an old secret in its history now fails, on purpose. In groundwork itself gitleaks found nothing in 302 commits on 2026-12-26.

## For #408
- If A10 failed: `lanes.mjs` still prints "a release PR waits for lane `release` (#406)" for a release PR. The text is then wrong; `lanes.mjs` is not in the Touches of #406.
- `issue-text.md` holds the new sentence for the drills and the rows 3.2 to 3.5 of `lane-drills.md`.
- `lane-drills.md` 3.x: leave P1 unarmed, so that only the keeper can have merged it. The lane merges an armed one too.

## Only the owner's login (none for the claim or the merge into `epic/334`)
The steps stand in `README.md`. In short: the grants of #401 before A10; for the lane, `GATE_MODE` = `active` as a repository variable and `release` in `GATE_SWEEP_LANES` of environment `main`, only after `main` has no merge queue and strict updates are on (#598, #389), and in groundwork not before #427 has merged; approve each release PR.

## Evidence
**In the new row:** the tests of the files it touches and the kit test, 159 of 159; the full suite at the end of the row, in `../trees.md`.

**2026-12-28, the new b patches, on the old row:** full suite on `f156d046f7e6`: 3,341 of 3,341. At the end of the row (`826ac458d1ac`): the tests of Look, Gate, the kit and the bootstrap tree, 1013 of 1013. With the fallback (`d2f608e77710`): the touched tests, 132 of 132. actionlint, shellcheck on each run block and zizmor 1.31.1: no finding; without the ignore comment zizmor reports `dangerous-triggers`. Kimi (k-pro): pass, no findings, on the difference to the draft it passed on 2026-12-27.

**Before that:** In the rebuild of 2026-12-27, evening: the touched tests, 1,036 of 1,036. The full suite ran after #409 on top of it, 3,345 of 3,345. The wait line of `release-sweep.yml` says "may block" now; the lane stays on `CLEAN` (`row-differences.md` says why). With the fallback no tests have run since the rebuild. Kimi: pass, no findings. Before the rebuild: full suite 3,321 of 3,321 for A and B, 3,288 of 3,288 for A and the fallback; actionlint, shellcheck and zizmor without a finding.
