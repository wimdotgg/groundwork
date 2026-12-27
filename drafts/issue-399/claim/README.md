> **#399 merged on 2026-12-27 at 18:34Z as 6d14a50c (PR #617). This folder is history: do not apply its patches.** The PR body has the table of the drill run (AC6); the log entry is the last comment on that PR.

> Saved 2026-12-27T00:23Z from the worktree of the thread. The paths below hold when you copy this folder `issue-399/` to `.artifacts/issue-399/` of your worktree. `suite-co` and `new/` are clones that are not here. In `red.log` machine paths became `<worktree>` and `<temp>`.

# #399 at the claim

**Claimed on 2026-12-27, PR #617.** The thread works from its own copy of these papers. Paths are under `.artifacts/issue-399/`. Commands in full, no variable or alias in front.

## 1. Check (minutes)
1. `git fetch origin`, then `git diff --stat db512a58 origin/epic/334`. Expected: only #396, that is its two record files and the repair of Gate (D-151); so it is at b2856110. These patches are rebuilt on that repair and apply as they are. Anything else: read it against `touches.md`, and the difference goes to Kimi.
2. `node scripts/agent/token.mjs exec -- gh issue view 399 --comments`: read notes newer than 2026-12-26.
3. #396 closed as completed; the record of its visit 3 read.

## 2. Claim and build
1. Session id: read it fresh. `node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 399 --session ID --agent claude-opus-5-6/claude-code`
2. In the issue body replace "## Touches" with `claim/touches.md` (15 files, 11 of them new), then `node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --post`, once.
3. On `issue/399`:
   ```sh
   git apply --index .artifacts/issue-399/claim/399-tests.diff
   node --test scripts/kit-update.test.mjs scripts/gate/sweep.test.mjs scripts/groundwork/apply-settings.test.mjs scripts/lib/settings.test.mjs
   node scripts/agent/token.mjs exec -- git commit -m "test(kit): cover the Gate workflows and the deletion guard"
   git apply --index .artifacts/issue-399/claim/399-change.diff
   node scripts/agent/token.mjs exec -- git commit -m "feat(kit): carry Gate and guard kit deletions"
   git diff --check origin/epic/334
   git diff --shortstat origin/epic/334
   git log -2 --format='%an %ae | %cn %ce'
   ```
   Red is expected after the first commit: keep the output (`claim/red.log` is the draft's). Both commits end with the attribution line of the session. Never `git am`.
   Trees on b2856110, the merged #396: tests `59117a094ecb`, final `72611f1363ca`. If they differ, compare `git diff origin/epic/334` with `claim/399-final.diff`.
4. Push, then the suite as in `suite-final.sh`, with the checkout of the worktree: two groups, `edit-guard` alone. About 4 minutes on a quiet machine.

## 3. Drill
`drill/README.md`. About 20 minutes, no owner. It can run beside the suite. Decided by the overseer (D-150):
- S2 is the session that did the drill tasks for p396-1. S1, the session of #399, reviews.
- The drill runs before the setup PR S of #401 merges and before visit 2 of #401. Check both first; if one has happened, stop and ask the overseer.

## 4. PR
1. `claim/pr-body.md`: fill every LIVE, PROBE_SHA, RUN_1, RUN_2, HEAD_B, REVIEW, MERGE_SHA, TESTS_SHA. Keep State, Review log and footer as `claim` wrote them.
2. `claim/log-entry.md` goes into the PR as "Log entry"; #400 copies it.
3. Checkpoint, `gh pr ready` behind the wrapper, no other ready PR into `epic/334`, green, then the chained merge from `AGENTS.md`.

## Only the live run can fill
| Where | What |
|---|---|
| PR, AC1 to AC3 | the three outputs on the live base; `plan-lint` |
| PR, AC6 drill | probe commit, two runs, both PRs with heads, checks, review, refused and real merge |
| PR, checks | red run and suite on the live commits |
| Log entry | PR, squash, probe commit, runs |

## Size
381 changed lines (337 added, 44 removed) in 15 files. 19 lines and 5 files are free. The new sentence replaces a line this task adds, so it costs none.
