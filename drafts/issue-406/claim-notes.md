> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #406 at the claim

**No claim is granted.** Wait for `CLAIM 406`. Order of the epic: #594, #404, #598, #601, #590, #405, #406, then #408. Part B also needs the result of probe A10 (#401).

## Pick the state
| A10 | Apply, in this order | Changed lines | Files |
|---|---|---|---|
| passed | `a1-tests`, `a2-change`, `b1-tests`, `b2-change` | 400 | 6 |
| failed | `a1-tests`, `a2-change`, `fallback-if-a10-fails` | 96 | 3 |

Part A alone (`a1`, `a2`) is 93 lines in 3 files. The fallback goes on part A only, never on part B. With part B no line is free: a review finding that adds lines first has to save some.

**Touches**, A10 passed: the six files of the live issue, as they are. A10 failed: `.github/workflows/reusable-security.yml`, `scripts/groundwork/bootstrap-tree.test.mjs`, `docs/spec.md`; take the other three out, and AC8 with them, because the file it lists does not exist.

## Trees
Base: `epic/334` 6d14a50c, the ten sweep patches, the two of #405: `03bf2bd604a1`.

| After | Tree |
|---|---|
| `a1-tests` | `dae442b619b2` |
| `a2-change` | `3febc09acf87` |
| `b1-tests` | `fae537389231` |
| `b2-change` | `9acfd84f3dbd` |
| `a2` + fallback | `d2f608e77710` |

If anything merged differently, compare the diff and not the tree.

## Shared with #405
One file: `docs/spec.md`, in other sections. #405 merges first. All four patches then apply without `-3`. In the other order #405 would only have to merge `epic/334` in. No code is shared: `release-sweep.yml` does not use `lanes.mjs`, and `gate-sweep` passes over release PRs ("waits for lane `release`").

## Commands
```sh
git fetch origin && git log --oneline 6d14a50c..origin/epic/334 -- <Touches>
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
- `b1-tests`: 34 of 38 fail: 33 because `release-sweep.yml` is missing, 1 because `KIT_PATHS` does not list it.

## What is new against the draft Kimi passed on 2026-12-26
- AC8: the entry in `KIT_PATHS`, its test line, and the list of kit paths in the spec, which named this file as the one still missing.
- AC1 and AC9 (D-151): a release PR whose auto-merge is armed is merged when it is `CLEAN`, like any other, because GitHub does not start one that was armed while a rule blocked. An unfinished `Gate` beside a passed one means wait. When GitHub merged the same head into `main` first, the run says so and ends green.
- A red run says `WHAT`, `WHY` and `NEXT`; `assertVoice` checks each. A run that only waits stays green with one line. The text also names the case where the write happened and only a read after it failed.
- The spec names #598 for the ruleset, not #404.

## Read again
| What | Why |
|---|---|
| Result of A10 (#401), 10.3, 8.7 to 8.10, 10.6 | Decides part B. The keeper's update and merge are proven only there |
| `scripts/gate/post.mjs` | The lane takes check run `Gate` of the release App with `success`; shadow posts another name |
| `.github/groundwork/rulesets/main.json` | No merge queue, strict updates: the lane needs both |
| `release-please.yml` | Unchanged by this task; the App token pin has to stay equal, a test compares them |
| `KIT_PATHS` in `scripts/kit-update.mjs` | #399's four Gate entries stay; ours is the line after them |

## For the PR text
- `log-entry.md`.
- Why its own file: `failure-alert.test.mjs` allows no shell and no second dispatch job in `release-please.yml`, and a green run that only dispatches would close an open release alert. `gate-sweep.yml` reads its lanes in `lanes.mjs`, which has no release lane.
- Unproven: `mergeStateStatus` of a release PR that is approved and behind (`BEHIND` expected; `BLOCKED` would make the lane wait for ever); `app-slug` equal to the slug on the `Gate` check run, live; that release-please leaves an updated PR alone when its notes did not change; the tests on Linux bash, first CI run.
- A first push of a branch with an old secret in its history now fails, on purpose. In groundwork itself gitleaks found nothing in 302 commits on 2026-12-26.

## For #408
- If A10 failed: `lanes.mjs` still prints "a release PR waits for lane `release` (#406)" for a release PR. The text is then wrong; `lanes.mjs` is not in the Touches of #406.
- `lane-drills.md` 3.x: leave P1 unarmed, so that only the keeper can have merged it. The lane merges an armed one too.

## Only the owner's login (none for the claim or the merge into `epic/334`)
The steps stand in `README.md`. In short: the grants of #401 before A10; for the lane, `GATE_MODE` = `active` as a repository variable and `release` in `GATE_SWEEP_LANES` of environment `main`, only after `main` has no merge queue and strict updates are on (#598, #389), and in groundwork not before #427 has merged; approve each release PR.

## Evidence on these trees
In the rebuild of 2026-12-27, evening: the touched tests, 1,036 of 1,036. The full suite ran after #409 on top of it, 3,345 of 3,345. The wait line of `release-sweep.yml` says "may block" now; the lane stays on `CLEAN` (`row-differences.md` says why). With the fallback no tests have run since the rebuild. Kimi: pass, no findings. Before the rebuild: full suite 3,321 of 3,321 for A and B, 3,288 of 3,288 for A and the fallback; actionlint, shellcheck and zizmor without a finding.
