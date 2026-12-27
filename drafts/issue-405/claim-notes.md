> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #405 at the claim

**No claim is granted.** Wait for `CLAIM 405`. It waits for #400 and #590; the order before it is #399, #594, #404, #598, #601, #590.

**Touches:** the 15 files the issue names, no more: `scripts/gate/{dependency-lane.mjs,lanes.mjs,lanes.test.mjs,judge.mjs,judge.test.mjs}`, `scripts/ci/pr-metadata.mjs`, `scripts/agent/review-queue.mjs` and its test, `scripts/human/inbox.mjs` and its test, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`, `docs/spec.md`, `AGENTS.md`, `.claude/skills/groundwork-worker/SKILL.md`.

**Size:** 399 changed lines (340 + 59) in 15 files; 1 is free.
**Trees:** base `467b866a0fc5` (epic db512a5 + `0-repair-gate-3.diff` + #399 + the five sweep drafts), after the tests `dd391529379f`, after the change `3a2d11deb021`.
**Tests on the last tree:** touched tests 1,204 of 1,204. The full suite ran later in the row, after #409 (3,344 of 3,344). One test row is new: an armed Dependabot PR is merged like any other.
**Review:** Kimi: pass on the first rebuild and on what changed in this one, no findings. Not checked: live GitHub, App grants.

## Steps
1. `git fetch origin`; read #405 live; `git log --oneline db512a5..origin/epic/334 -- <Touches>`. Only #396, #399 and the five sweep tasks: the trees above can hold. Anything else, #400 above all: compare the diff, not the tree.
2. After the claim, on `issue/405`, from the folder of these files:
   ```sh
   git apply --index 405-tests.diff      # on a moved base: git apply --index -3
   node --test scripts/gate/lanes.test.mjs scripts/gate/judge.test.mjs scripts/agent/review-queue.test.mjs scripts/human/inbox.test.mjs scripts/groundwork/check.test.mjs   # red: keep the output for the PR
   node scripts/agent/token.mjs exec -- git commit -m "test(gate): cover the lane for dependency updates"
   git apply --index 405-change.diff
   git write-tree                        # equal to the last tree above: this code passed the suite and the review
   node scripts/agent/token.mjs exec -- git commit -m "feat(gate): link, update and merge dependency updates in the sweep"
   ```
   Never `git am`. Check author and committer of both commits before the push.
3. Full suite on the final code, two groups, `edit-guard.test.mjs` alone (#599), Git's `usr/bin` on PATH. Another tree than above: also a Kimi review of what differs.
4. `git diff --shortstat origin/epic/334`: at most 400 lines and 20 files.
5. PR text: evidence per AC, the failing run, `log-entry.md`, `pr-lines.md`. No closing words beside other issue numbers.
6. Checkpoint, ready, checks green, chained merge command (`AGENTS.md`, "Commands"). It unlocks #406.

## Read again
| What | Why |
|---|---|
| #399 as merged: `requireGateFolder()` in `review-queue.mjs` and `inbox.mjs` | This task adds `cleanUpdates, withoutUpdates` from `judge.mjs` behind that call. A static import breaks AC8 of #399: its test in `kit-update.test.mjs` turns red (tried) |
| #404 and #598 as merged: `stop`, `carryOut`, `overtaken`, `lookAgain`, `findHolder` in `lanes.mjs` | This task changes each but `overtaken`; Git may merge a change there without a conflict |
| #400: its changes to the spec | This task changes 8.3, 10.2 and the row of `review-queue` in the script table |
| #401: writes on PRs with workflow files | Such updates get their issue only, until that is proven |
| #570 rule for Dependabot's own commits (`dependabotCommitsAreTrusted`) | Used as it is; no second one |
| D-98 | The lane stays off. No session updates a Dependabot PR before #426 |

**Conflict in `gate-sweep.yml`:** only `permission-issues: write` is added; #590 already renamed the step.

**Refusals:** new is the comment for a conflict on a Dependabot PR (`CONFLICT_ADVICE`). It tells a session to keep its hands off that branch, because 10.2 leaves it to Dependabot. All other stops keep the text of #404. The helper of `lanes.test.mjs` runs `assertVoice` on every comment.
