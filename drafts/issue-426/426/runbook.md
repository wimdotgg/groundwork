# #426: the agent's runbook

> **Done on 2026-12-29: #426 landed at 16:30:32Z (PR #642, 9fde843e). `result.md` holds the result and what differed.** Kept for the last landing #440 and for the way back. The lines marked "Seen" were added after the landing.

> Read again 2026-12-29 on `epic/334` e94cba8e with the head of #419 (`../trial-landing.md`). `epic/334` holds everything but #419.

`W` = `node scripts/agent/token.mjs exec --`, always written out in full in the shell. `P` = the PR of `issue/426`. `S` = your session id. Run it from the root of a worktree on `issue/426`. First copy the folder `tools` of these papers to `.artifacts/issue-426/tools` there. `bun` is needed for one of them.

## A. Before the claim

1. **AC1, every task before #426, not only its blockers.** List the sub-issues of #334 down to the tasks, with `state` and `stateReason`: `W gh api repos/wimdotgg/groundwork/issues/N/sub_issues --paginate` for #334 and each stage. Every task of the stages before 6B, #421 to #425 and #620 is closed as completed, or as not planned with a line in `## Decisions` of #334 (#437 has one: D-163). Put the list into the PR. `plan-lint --close` is no substitute: later tasks are still open.
   Then the blockers: `W gh api repos/wimdotgg/groundwork/issues/426/dependencies/blocked_by`. No PR open into `epic/334`: `W gh pr list --base epic/334 --state open --json number,headRefName`.
2. `W node scripts/agent/plan-lint.mjs 334 --json`, in the background: it took 9 minutes. It checks the plan, not how tasks were closed.
3. #399 is in the tree (it is since 2026-12-27; prove it again): `git grep -n -e "workflows/gate.yml" -e "allow-deletions" origin/epic/334 -- scripts/kit-update.mjs` finds both, and #399 is closed as completed. One of them missing: stop. `scripts/gate/` alone proves nothing.
4. Tell every session: until #389 closes, only the sync after #426, the PR of #389 and the sync after #613 merge into `epic/334`.
5. **Practice PR.** In `wimdotgg/groundwork-drill`, as PRs 76, 84 and 177 did (177 was refused by CodeQL for one test line, repaired in both places): a Chore issue, a branch, the tree of `epic/334` with the drill's own files kept, a PR to `main`. Wait for `CodeQL`, both `Analyze` jobs and `Check`. That `main` has no merge queue and asks for Gate; the PR needs no Gate, because it never merges. It is a proof, not a change: close it with its issue afterwards, unmerged, so it costs the owner nothing. It shows only alerts in its own diff (finding 1). An alert: repair it through a task into `epic/334`, then start again at 1. Never dismiss one.
   Seen: the drill's `main` descends from groundwork's, so a branch with one commit on groundwork's old `main` shows the whole landing there. Files that conflict need a second PR. CodeQL shows no alert in a file whose text GitHub leaves out: run it locally over the complete tree too.

## B. Claim and dry run

6. `W node scripts/agent/claim.mjs 426 --session S --agent MODEL/HARNESS`. The claim takes `epic/334` as base and opens a draft PR into it.
7. `git fetch origin`, `W git merge origin/main`. On 2026-12-29 that would be "Already up to date": the merge base is ea455381, which is `main`.
8. Dry run, outputs into the PR (AC3):
   - scratch trees of `origin/main` and of this head, then `W node .artifacts/issue-426/tools/trial-checks.mjs MAIN_TREE HEAD_TREE origin/main HEAD --issue BODY_FILE`. It holds the real title and only reads.
   - `git grep -hoE "node scripts/[A-Za-z0-9_./-]+\.mjs" HEAD -- .github/workflows`, each path tested with `git cat-file -e origin/main:PATH`. Missing on `main` may only be scripts that new workflows run from the default branch: on 2026-12-29 `scripts/gate/lanes.mjs`, `main.mjs`, `post.mjs` and `sweep.mjs`.
   - the full test suite in two groups, `edit-guard.test.mjs` alone (#599), `actionlint`, `zizmor`. `git ls-files 'scripts/**/*.test.mjs'` leaves out the files directly under `scripts/`: add `scripts/*.test.mjs`.
   - `git diff origin/main HEAD -- .github/workflows/ci.yml .github/workflows/pr-metadata.yml`: `Check`, `PR metadata` and `pr-size` still defined.
   - `bun .artifacts/issue-426/tools/forms.js HEAD_TREE`: every form and workflow parses.
   - `W node .artifacts/issue-426/tools/settings-compare.mjs MAIN_TREE HEAD_TREE`: the live rulesets differ only in the required checks of `main` and `epic-branches` and in the merge queue and strict updates of `main` (#598).
   Anything red is repaired through a task into `epic/334`, never here.
9. Save the live state: the ruleset list, then each of the five rulesets in full (`W gh api repos/wimdotgg/groundwork/rulesets/ID`; IDs read 2026-12-29: `main` 27449099, `epic-branches` 30325801, `issue-branches` 27449098, `release-tag-creation` 27449100, `release-tag-immutability` 27449101), and the environments. Plain calls, one per command, nothing else in that command: a line with `rulesets` and ` -f` anywhere is refused.
10. Write the PR body: child PRs with their issues; protected files as workflows, checks, local rules, settings; tests added, changed, deleted; what is not included; the accepted risk of #355; the numbers of step 8. Title: `feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install`. Exactly one `Closes #426`. Then `checkpoint`.

## C. To `main`

11. `W gh pr edit P --base main`, then `W gh pr ready P`. This order: only `ready` or a push starts `ci` after the change of base.
12. Read on the head: `PR metadata` green; `pr-size` red (label missing); `test-integrity` red only for files whose patch is missing; every other job of `ci` green; **`CodeQL` reported and green**. Not known: whether CodeQL starts on a change of base. If no run appears within 10 minutes, push one empty commit to `issue/426` through the wrapper, before any review. `protected-labels` may end in `startup_failure`; it is not required (rules for threads).
    Seen: a change of base and "ready" start no CodeQL; a push does. Push one empty commit before the review.
13. Compare GitHub's file list with the local one: `W gh api "repos/wimdotgg/groundwork/pulls/P/files?per_page=100&page=N"` for each page against `git diff --numstat origin/main HEAD`. Record every file without a patch and every wrong count.
14. **Second agent**, another session, by PR number. The review covers: `test-integrity` on complete patches with its result; the list of 13; `.github/` first, then checks, local rules, settings, tests; the body against `epic/334`; items 4, 10 and 11 of spec 7.1; odd closing words in title and body; the accepted risk of #355. First line: the Reviewer line. Every thread resolved.
    Seen: the agent name in the Reviewer line may hold one slash only. Check with `review-queue`: the PR must no longer be listed.
15. From here no push. A push voids the review and the owner's approval: back to 12.

## D. The owner, then the merge

16. **Four proofs before the owner is asked (AC8), all without them:**
    - `W gh api apps/wimdotgg-release --jq .permissions`: Checks, Contents, Issues, Pull requests `write`; Actions, Metadata `read`; nothing else.
    - The installation has accepted them: link the `Gate` that the App posted in the drill (#401, 8.16). It is one installation for all repositories.
    - `W gh api repos/wimdotgg/groundwork/environments` and `W gh api repos/wimdotgg/groundwork/environments/main/deployment-branch-policies`: `main` exists, only for the branch `main`.
    - Its secret and variable: the record of visit 1 of #401 (D-154). No agent can list their names. If they are wrong, nothing breaks at the landing, and the first sweep in `shadow` shows it.
    If one of them fails: `../../issue-401/sitting.md`, B3 and C, only the row for `groundwork`. A new secret needs a new key, because the file is deleted; the older keys stay valid.
    Then write "review done, the four proofs are in the PR" and send `shared/owner-steps/426-landing.md` with its links. The coordinating session asks the owner who does the steps (D-155). An agent that does them reads the two pages of step 2 without a click on them and names every line.
    **Step 2 of the page, four settings, before the approval (D-183).** Expected, from `.github/groundwork/settings.json`: `vulnerability_alerts`, `automated_security_fixes`, `secret_scanning` and `secret_scanning_push_protection` on, `can_approve_pull_request_reviews` false. The last `check` run, 45047718564 on 2026-11-22, was green on all of them with 0 unreadable. Record every value in the PR. **A line that differs:** change nothing. It is no condition of the landing, and the apply of #389 sets it. If it should go sooner: after "landed", one question per setting:

    | Setting | What the change does | Way back |
    |---|---|---|
    | Tick off **Allow GitHub Actions to create and approve pull requests** → **Save** below it | A workflow can no longer open or approve a pull request with its own key. Nothing here does: the App has a key of its own | Tick → **Save** |
    | **Dependabot alerts** on | GitHub reports known holes in the packages used here | Off |
    | **Dependabot security updates** on (needs the alerts) | Dependabot opens a pull request for such a hole; it needs the usual review | Off |
    | **Secret Protection** → **Enable**, **Push protection** on | The first looks for known kinds of keys and reports them, the second refuses a push that holds one | Off |

    AC7 wants no setting changed at the merge.
17. After the labels: find the `ci` run of the head, `W gh run rerun RUN --failed`. `test-integrity` and `Check` turn green. `pr-size` starts by itself.
    Seen: two labels set in one second start two runs of `pr-metadata.yml`. The cancelled one has the higher number and keeps the PR `BLOCKED` although all checks look green: `W gh run rerun RUN`.
18. Check once more: head unchanged since the review, approval on that head, both labels set by the owner, all five rulesets equal to step 9.
19. `W gh pr merge P --auto --squash`. The queue runs the checks once more on the merged tree.

## E. Read back

| What | How | Expected |
|---|---|---|
| One squash | `git fetch origin`, `git log --oneline ea455381..origin/main`; the whole message: `git show -s --format=%B LANDING_SHA` | One commit with the PR title and ` (#P)`. Its SHA is `LANDING_SHA`. The text may hold `Co-authored-by` lines: in the drill the queue added two although `--body ""` was given. Anything else in it: look whether the release PR takes it up |
| The tree | `git diff --stat LANDING_SHA HEAD` on `issue/426` | Empty |
| Gate is off | log of the first `gate` run after the merge | "Gate is off."; `judge` and `post` skipped |
| Sweeps are off | the `gate-sweep` and `release-sweep` runs that the first finished `gate` starts (D-167); no need to wait for the schedule | Every job skipped |
| Rules | all five rulesets against step 9, field by field | Equal; `main` and `epic-branches` still ask for the three old checks |
| Variables | "Gate is off." proves `GATE_MODE`. `GATE_SWEEP_LANES` stands in the step environment of the job `choose`, in the first sweep in `shadow` | Empty |
| Release PR | `W gh pr list --author app/wimdotgg-release --state open` | One, unmerged. Tell the owner that it waits for #427 |
| `failure-alert` | open alert issues | None new |

20. Write to the owner "landed, Gate is off": step 5 of the page sets `GATE_MODE` = `shadow`. Never before the row "Gate is off" is saved.
21. `W node scripts/agent/release.mjs 426 --merged --session S`. Look that #426 is closed as completed.
22. Sync at once: `git switch -c sync/334 origin/epic/334`, `W git merge origin/main`, `W git push origin sync/334`, PR into `epic/334` without a closing word, `W gh pr merge SYNC_PR --merge`. Never squash. Then `git fetch origin` and `git diff --stat origin/main...origin/epic/334`: empty.

## The way back

Before the merge: `W gh pr merge P --disable-auto` if armed, close the PR, leave `epic/334` as it is. The environment may stay.

> **Changed on 2026-12-30 (D-200): the landing alone no longer reverts.** The landing alone no longer reverts: 25 files conflict at da239175, 41 at bba6a6db. All squashes together gave exactly the tree from before the landing, fd16577c, for the seven up to da239175 and for the nine up to bba6a6db, in scratch clones. The steps below are corrected. After the release, measured again at 2021b727: all ten squashes, the one of the release included, give fd16577c; without the one of the release the same tree, but for its three version files. **Settled since (D-207):** the squash of a release stays: its version is published, its three version files stay, and the next version carries the change (D-207). Measured again at 6bbedf0a: all twelve squashes without the two of the releases revert without a conflict, and the tree is that from before the landing but for `version.txt`, `.release-please-manifest.json` and `CHANGELOG.md`. After `#436` there is no `apply-settings` any more: then the owner imports the exported files of the old rulesets by hand, and after that the squashes go out (D-207). That was not tried.

After the merge, tried in a scratch clone:

1. Tell every session: **no sync into `epic/334`**. A synced revert removes all 222 files there.
2. **First the old checks back** (`docs/overhaul/cutover-gate.md`, "After the rules"): until #436 `apply-settings` with `{"requiredChecks":"old"}`, approved by the owner; after #436, which deletes it, the owner imports the exported files of the old rulesets by hand instead (D-207, not tried); then the owner deletes `GATE_SWEEP_LANES`, then `GATE_MODE`; read both rulesets back. The reverted tree has no Gate that could answer.
3. A standalone Chore for `main`, `claim`, then **all squashes since the landing but those of releases, newest first, in one PR**, the landing last: `W git revert --no-edit $(git log --first-parent --format="%H %s" LANDING_SHA^..origin/main | grep -v "chore(main): release" | cut -d" " -f1)`, which leaves the releases out (D-207), so that the bot is author and committer; read both back before the push. Proof: `git diff --stat LANDING_SHA^ HEAD` names only the three version files. At bba6a6db these are nine squashes, 238 files and 38,253 lines. Everything else that came after the landing goes out too, #333 and the Bugs included; the releases and their three version files stay: say so to the owner.
4. Title `revert: ...`. The old checks judge this PR, so both owner **labels** are needed (the size; and `test-integrity` counts every deleted test file), then the rerun of step 17, a review by another session, the owner's approval. `main` stays strict and has no queue, so the merge is `W gh pr merge P --squash --match-head-commit SHA`.
5. A release PR that is still open stays unmerged. After the revert its entry is wrong: ask the owner to leave it, and look at what `release-please` makes of it. Not tried.
6. Afterwards the live rules stay on the old checks. Gate comes back only with a new landing and a new switch.
7. Landing again needs a revert of the revert on `main`, in a task of its own. Merging the synced `epic/334` again changes 0 files. The revert of the revert was tried for the landing alone, on 2026-12-28; for all squashes together it was not.
