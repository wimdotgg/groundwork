# #426: the agent's runbook

`W` = `node scripts/agent/token.mjs exec --`, always written out in full in the shell. `P` = the PR of `issue/426`. `S` = your session id. Run it from the root of a worktree on `issue/426`. First copy the folder `tools` of these papers to `.artifacts/issue-426/tools` there. `bun` is needed for one of them.

## A. Before the claim

1. **AC1, every task before #426, not only its blockers.** List the sub-issues of #334 down to the tasks, with `state` and `stateReason`: `W gh api repos/wimdotgg/groundwork/issues/N/sub_issues --paginate` for #334 and each stage. Every task of the stages before 6B, and #421 to #425, is closed as completed, or as not planned with a line in `## Decisions` of #334. Put the list into the PR. `plan-lint --close` is no substitute: later tasks are still open.
   Then the blockers: `W gh api repos/wimdotgg/groundwork/issues/426/dependencies/blocked_by`. No PR open into `epic/334`: `W gh pr list --base epic/334 --state open --json number,headRefName`.
2. `W node scripts/agent/plan-lint.mjs 334 --json`, in the background: it took 9 minutes. It checks the plan, not how tasks were closed.
3. #399 is in the tree: `git grep -n -e "workflows/gate.yml" -e "allow-deletions" origin/epic/334 -- scripts/kit-update.mjs` finds both, and #399 is closed as completed. One of them missing: stop. `scripts/gate/` alone proves nothing.
4. Tell every session: nothing merges into `epic/334` until #389 closes.
5. **Practice PR.** In `wimdotgg/groundwork-drill`, as PRs 76 and 84 did: a Chore issue, a branch, the tree of `epic/334` with the drill's own files kept, a PR to `main`. Wait for `CodeQL`, both `Analyze` jobs and `Check`. It is a proof, not a change: close it with its issue afterwards, unmerged, so it costs the owner nothing. It shows only alerts in its own diff (finding 1). An alert: repair it through a task into `epic/334`, then start again at 1. Never dismiss one.

## B. Claim and dry run

6. `W node scripts/agent/claim.mjs 426 --session S --agent MODEL/HARNESS`. The claim takes `epic/334` as base and opens a draft PR into it.
7. `git fetch origin`, `W git merge origin/main`. Today that is "Already up to date".
8. Dry run, outputs into the PR (AC3):
   - scratch trees of `origin/main` and of this head, then `W node .artifacts/issue-426/tools/trial-checks.mjs MAIN_TREE HEAD_TREE origin/main HEAD --issue BODY_FILE`. The tool holds the title of the trial; put the real one in. It only reads.
   - `git grep -hoE "node scripts/[A-Za-z0-9_./-]+\.mjs" HEAD -- .github/workflows`, each path tested with `git cat-file -e origin/main:PATH`. Missing on `main` may only be scripts that new workflows run from the default branch.
   - the full test suite in two groups, `actionlint`, `zizmor`.
   - `git diff origin/main HEAD -- .github/workflows/ci.yml .github/workflows/pr-metadata.yml`: `Check`, `PR metadata` and `pr-size` still defined.
   - `bun .artifacts/issue-426/tools/forms.js HEAD_TREE`: every form and workflow parses.
   - `W node .artifacts/issue-426/tools/settings-compare.mjs MAIN_TREE HEAD_TREE`: the live rulesets differ only as #598 and the switch explain.
   Anything red is repaired through a task into `epic/334`, never here.
9. Save the live state: the ruleset list, then each of the five rulesets in full (`W gh api repos/wimdotgg/groundwork/rulesets/ID`; IDs on 2026-12-26: 27449099, 30325801, 27449098, 27449100, 27449101), and the environments. Plain calls, one per command, nothing else in that command: a line with `rulesets` and ` -f` anywhere is refused.
10. Write the PR body: child PRs with their issues; protected files as workflows, checks, local rules, settings; tests added, changed, deleted; what is not included; the accepted risk of #355; the numbers of step 8. Title: `feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install`. Exactly one `Closes #426`. Then `checkpoint`.

## C. To `main`

11. `W gh pr edit P --base main`, then `W gh pr ready P`. This order: only `ready` or a push starts `ci` after the change of base.
12. Read on the head: `PR metadata` green; `pr-size` red (label missing); `test-integrity` red only for files whose patch is missing; every other job of `ci` green; **`CodeQL` reported and green**. Not known: whether CodeQL starts on a change of base. If no run appears within 10 minutes, push one empty commit to `issue/426` through the wrapper, before any review. `protected-labels` may end in `startup_failure`; it is not required (rules for threads).
13. Compare GitHub's file list with the local one: `W gh api "repos/wimdotgg/groundwork/pulls/P/files?per_page=100&page=N"` for each page against `git diff --numstat origin/main HEAD`. Record every file without a patch and every wrong count.
14. **Second agent**, another session, by PR number. The review covers: `test-integrity` on complete patches with its result; the list of 13; `.github/` first, then checks, local rules, settings, tests; the body against `epic/334`; items 4, 10 and 11 of spec 7.1; odd closing words in title and body; the accepted risk of #355. First line: the Reviewer line. Every thread resolved.
15. From here no push. A push voids the review and the owner's approval: back to 12.

## D. The owner, then the merge

16. Send `shared/owner-steps/426-landing.md` with its links. While the owner is there, read back `W gh api repos/wimdotgg/groundwork/environments`: `main` exists, custom branch policy. Branch names: `W gh api repos/wimdotgg/groundwork/environments/main/deployment-branch-policies`: only `main`. Both reads work with the agent App (tried on `admin`, `../evidence/environments.txt`), although the settings comparison calls environments `unreadable`: that is about their secrets and variables. The environment is there since visit 1 of #401 (`../../issue-401/sitting.md`, B3 and C). If the environment is missing, send B3 and then part C, only its row for `groundwork`; if only the variable is missing, the variable step of B3; if only the secret is missing, part C with that one row. The secret needs a new key, because the file is deleted: C1, used here only; the older keys stay valid. Compare what the owner says in part 1 with AC8 and answer "all four match, review done" (AC8). The key, the variables and the grants accepted on the installation only the owner can see; their words go into the PR.
17. After the labels: find the `ci` run of the head, `W gh run rerun RUN --failed`. `test-integrity` and `Check` turn green. `pr-size` starts by itself.
18. Check once more: head unchanged since the review, approval on that head, both labels set by the owner, all five rulesets equal to step 9.
19. `W gh pr merge P --auto --squash`. The queue runs the checks once more on the merged tree.

## E. Read back

| What | How | Expected |
|---|---|---|
| One squash | `git fetch origin`, `git log --oneline ea455381..origin/main`; the whole message: `git show -s --format=%B LANDING_SHA` | One commit with the PR title. Its SHA is `LANDING_SHA`. The text may hold `Co-authored-by` lines: in the drill the queue added two although `--body ""` was given. Anything else in it: look whether the release PR takes it up |
| The tree | `git diff --stat LANDING_SHA HEAD` on `issue/426` | Empty |
| Gate is off | log of the first `gate` run after the merge | "Gate is off."; `judge` and `post` skipped |
| Sweep is off | next `gate-sweep` run after minute 17 | Skipped |
| Rules | all five rulesets against step 9, field by field | Equal; `main` and `epic-branches` still ask for the three old checks |
| Variables | the row "Gate is off" proves `GATE_MODE`; the owner read both as absent before the approval | `GATE_SWEEP_LANES` is read again in visit 1 of #389 (AC7 as amended) |
| Release PR | `W gh pr list --author app/wimdotgg-release --state open` | One, unmerged. Tell the owner that it waits for #427 |
| `failure-alert` | open alert issues | None new |

20. `W node scripts/agent/release.mjs 426 --merged --session S`. Look that #426 is closed as completed.
21. Sync at once: `git switch -c sync/334 origin/epic/334`, `W git merge origin/main`, `W git push origin sync/334`, PR into `epic/334` without a closing word, `W gh pr merge SYNC_PR --merge`. Never squash. Then `git fetch origin` and `git diff --stat origin/main...origin/epic/334`: empty.

## The way back

Before the merge: `W gh pr merge P --disable-auto` if armed, close the PR, leave `epic/334` as it is. The environment may stay.

After the merge, tried in a scratch clone:

1. Tell every session: **no sync into `epic/334`**. A synced revert removes all 197 files there.
2. If #613 or another PR on `main` came later and touches the same files, revert that one first.
3. A standalone Chore for `main`, `claim`, `W git revert --no-edit LANDING_SHA`, so that the bot is author and committer; read both back before the push. Proof: `git diff --stat ea455381 HEAD` is empty (with later merges: only their files).
4. Title `revert: ...`. Both owner labels are needed (30,616 lines, 78 deleted or emptied test files), then the rerun of step 17, a review by another session, the owner's approval, the queue.
5. The release PR stays unmerged. After the revert its entry is wrong: ask the owner to leave it, and look at what `release-please` makes of it. Not tried.
6. Live rules: nothing to undo before #389. After #389 the way back of `cutover-gate.md` comes **first**, because the reverted tree has no Gate that could answer.
7. Landing again needs a revert of the revert on `main`, in a task of its own. Merging `epic/334` again changes 0 files.
