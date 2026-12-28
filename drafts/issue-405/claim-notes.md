> 2026-12-28: rebuilt on the sweep that starts from an event (D-167). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #405 at the claim

**No claim is granted.** Wait for `CLAIM 405`. It waits for #590; #400 has merged; the order before it is #404, #598, #601, #590.

**Touches:** the 15 files the issue names, no more: `scripts/gate/{dependency-lane.mjs,lanes.mjs,lanes.test.mjs,judge.mjs,judge.test.mjs}`, `scripts/ci/pr-metadata.mjs`, `scripts/agent/review-queue.mjs` and its test, `scripts/human/inbox.mjs` and its test, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`, `docs/spec.md`, `AGENTS.md`, `.claude/skills/groundwork-worker/SKILL.md`.

**Size:** 397 changed lines in 15 files; 3 are free.
**Trees:** base `ffd3e3a7ce1f` (epic 2e2e7e17 + #404, #598, #601, #590), after the tests `d88330c2c283`, after the change `fdf1a164c0a3`.
**Tests of this rebuild:** full suite 3,301 of 3,301 (1,372 and 1,918 side by side, `edit-guard` alone 11). Red run on the tests tree: 13 of 148 fail in the five test files, `judge.test.mjs` as one, for the missing module.
**Review:** Kimi: pass in round 3, no findings; rounds 1 and 2 found gaps in the import steps of #425, repaired; nothing found in #405 and #409. Not checked: live GitHub, App grants.

## Steps
1. `git fetch origin`; read #405 live; `git log --oneline 2e2e7e17..origin/epic/334 -- <Touches>`. Only #404, #598, #601 and #590: the trees above can hold. Anything else: compare the diff, not the tree.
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
| #404 and #598 as merged: `stop`, `carryOut`, `overtaken`, `lookAgain`, `findHolder`, `prepare` in `lanes.mjs` | This task changes each but `overtaken`; Git may merge a change there without a conflict |
| #401: writes on PRs with workflow files | Answered: the keeper needs no Workflows permission, so the rule of D-135 is gone. Shown with drill PR 141, a bump of `actions/setup-node` in one workflow file, written by the agent App: updated while behind, the owner's approval and the second agent's review kept, merged by the keeper (8.8, 8.9 in `docs/overhaul/probes/stage-5.md`). Not shown: Dependabot as the author; #408 drills it with a real one |
| #570 rule for Dependabot's own commits (`dependabotCommitsAreTrusted`) | Used as it is; no second one |
| D-98 | The lane stays off. No session updates a Dependabot PR before #426 |

**What the late sweep means here (D-167):** two sweeps can overlap, a light one after each `gate` and the full one. Their `act` jobs share one group. The second reads the PR again: when the first has linked or updated it, its digest or head differs and it is skipped, so no second issue. Linking edits the PR text, `gate` runs, and its end starts the next sweep.

**Issue text:** `../issue-texts.md`, #405. Touches stay.

**Conflict in `gate-sweep.yml`:** only `permission-issues: write` is added; #590 already renamed the step.

**Refusals:** new is the comment for a conflict on a Dependabot PR (`CONFLICT_ADVICE`). It tells a session to keep its hands off that branch, because 10.2 leaves it to Dependabot. All other stops keep the text of #404. The helper of `lanes.test.mjs` runs `assertVoice` on every comment.
