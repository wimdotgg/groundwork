# Contract for #388, rev 3 (2026-12-26, decided in D-64, with the findings of the attack review)

Built on Gate stack `4984501` (gate-draft `v2/final`, base `epic/334` 6a650d8).

## 1. Flow

1. `gate-signal.yml` runs on `pull_request` (opened, edited, synchronize, reopened, ready_for_review, labeled, unlabeled), `pull_request_review` and `merge_group`. No rights, no checkout, no secret. On pull request events GitHub runs the PR's own copy, so nothing it prints or concludes is trusted.
2. `gate.yml` runs on `workflow_run` completed of `gate-signal` **and `ci`**, always from the default branch. Three jobs:
   - `mode`: no environment, no permissions. Reads `vars.GATE_MODE`: unset is off and ends green; `shadow` and `active` go on; anything else fails and names the two values.
   - `judge`: only when the mode is on. No environment, no secret. `GITHUB_TOKEN` with `contents`, `issues`, `pull-requests` and `actions` read. Checks out the default branch, reads the facts, calls the evaluators, hands over a verdict (JSON) as job output.
   - `post`: `environment: main`, `if: always()` and mode on. Mints the keeper token (`checks: write`, `pull-requests: write`), checks out the default branch, validates the verdict, reads the PR again, writes one check run and one comment. It starts no Git on PR objects and parses no PR body.
3. The verdict is a function of the head SHA and the facts at that moment, never of the event that started it. A forged signal, an extra workflow with the same name or a rerun can only cause one more judgement.

Trigger facts from the `workflow_run` payload: `event`, `head_sha`, `head_branch` (written by GitHub). Its `conclusion`, `pull_requests`, `display_title`, artifacts and logs are not used.

## 2. Facts

"Refuses" means a failure with WHAT, WHY and NEXT. A read error never becomes an empty list, a null that has a meaning, or a pass. All calls are GET.

| Fact | Call | Permission (read) | When it cannot be read |
|---|---|---|---|
| The PR of a head | `/pulls?state=open`, all pages, `head.sha` equal to the trigger's | pull-requests | Refuses on the SHA. No open PR has this head: nothing is posted, the log says so. More than one: refuses and names them |
| The PR of a merge group | number from `head_branch` (`gh-readonly-queue/BASE/pr-N-SHA`), then `/pulls/N` | pull-requests | Refuses on the group SHA, also when the name does not parse |
| Live PR (title, body, draft, author, base, head, `changed_files`, `created_at`) | `/pulls/N` | pull-requests | Refuses. A moved head ends the run without a verdict |
| Metadata facts, labels with their timeline, issue, ancestors, blockers | `collect` of `pr-metadata.mjs`, unchanged | issues, pull-requests, contents | `metadata` refuses |
| Size and integrity facts | `collect` of `pr-size.mjs` and `test-integrity.mjs` | same | `size` or `integrity` refuses |
| Complete file list | `/pulls/N/files`, length compared with `changed_files` | pull-requests | Shorter list: `integrity` and `approvals` refuse (`size` already does) |
| `contentUnchanged` of a file without patch and counts | blob IDs at the merge base (old name) and at the head | contents | never `true`: `integrity` refuses |
| Reviews | `/pulls/N/reviews` | pull-requests | `review` refuses, `approvals` refuses when an approval is needed, and no exception counts |
| Commit authors | `/pulls/N/commits` for every PR to `main`; empty or 250 and more is unread | pull-requests | the list of needed approvals is unread: `approvals` refuses |
| Newest base change | timeline and issue events `base_ref_changed`, `automatic_base_change_succeeded`, `base_ref_force_pushed` | issues | `undefined`: `checks`, `review`, `approvals` refuse. `null` only after both complete lists without such an event |
| Project checks | `/actions/runs?head_sha=S&event=pull_request`, then `/actions/runs/ID/jobs` (latest attempt) | actions | `checks` refuses |
| Start time of a check | `created_at` of the run, not of its rerun or job | actions | same |
| Footer | `parseFooter`, `footerRefusal` on the live body | none | `ok`, `none` (no line that looks like a footer) or `unreadable` |
| Clean updates | `findCleanUpdates` (#496) with the read token | contents | `from: null`: a fresh review is needed |
| Epic state | `/issues/E` | issues | `null`: `metadata` refuses |
| Epic plan | `/pulls?head=OWNER:plan/E&state=all`, reviews of the newest merged one. Approved: the owner's newest decision on its final head is an approval | pull-requests | `null`: `metadata` refuses. Not read for a listed Epic, which does not use it |
| Open Epic and plan PRs | the open list of row 1, heads in this repository only | none extra | `null`: `metadata` refuses |
| `epic/E` exists | `expectedBase` of the metadata facts | contents | `null`: `metadata` refuses |
| Everything below the Epic, any depth | `/issues/N/sub_issues`, each count compared with `sub_issues_summary.total` | issues | `readError` holds the first failure: `landing` refuses |
| CODEOWNERS, config, templates | files of the default-branch checkout | none | the job fails, `post` writes the crash refusal |

Jobs instead of check runs: a workflow of the PR can create a check run with any name through its own token, but no job of another run. Only runs of the PR's own branch count, and none created before the PR was opened or before another PR on the same head was closed, because they may have tested another base. The failing command is not passed on: its text comes from the PR's workflow, and an agent might run it.

## 3. Which rules count

| PR | Told apart by | Required evaluators |
|---|---|---|
| release | author is the release App, head `release-please--*` in this repository, base `main` | metadata, approvals, checks, size, integrity |
| Dependabot | author Dependabot | the same and review. A base other than `main` refuses (AC7) |
| child | base `epic/E` | metadata, approvals, checks, size, integrity |
| main | base `main` | the same as child, and review |
| anything else | | refuses |

`landing` is required as well when `evaluateMetadata` returns a landing.

Owner approval is needed, for base `main`, for: each changed file (old name included) under the fixed paths, CODEOWNERS or `protected`; an Epic landing; commits by an author outside `trustedAuthors` (adoption); a Dependabot update that is major or cannot be classified, while `dependency.majorApproval` is `on`; every release PR. A `plan/E` PR needs it for the plan file.

Exceptions: only lines in an approving owner review of the current head, `size-exception: 512/21` and `integrity-exception: PATH`, one per item, spelled as WHAT names it. Any other form counts for nothing.

## 4. Posting

- The check goes on the judged SHA. Each judgement creates a new check run; the newest decides on GitHub.
- Only pending project checks left: the check run stays `in_progress` ("waiting for project checks"), which blocks like a failure without a red mark. The completion of `ci` starts the next judgement.
- One comment by the keeper with the marker `groundwork:gate`. Updated in place, left alone when its text is equal, created only for a refusal. A comment with that marker by anyone else is ignored.
- Just before writing, `post` reads the PR again. Closed or a new head: nothing is written. Another base, title, body or draft state than judged: a refusal "the PR changed while Gate judged it".
- No verdict, a malformed one or one over 60 KB: a refusal that names the judge run. Lists are cut to 50 failures and the number left out is named.
- The same text goes to the job log and, as `::error`, to the annotations.

## 5. Rerun, and two runs that meet

- Concurrency group: `gate-` and the head SHA; the running one is never cancelled. GitHub keeps one waiting run and drops an older waiting one. That is safe because every run of a group judges the same SHA with fresh facts. The group does not use the branch name: a fork could pick the same name and push out another PR's run.
- A rerun of the signal or of the judge judges the live state. The checkout names the default branch, not the SHA of the first run, so an old run cannot bring back an old Gate.
- Two heads of one PR: the run of the older head sees that the head moved and writes nothing.
- A judge that crashes or is cancelled: `post` still runs and refuses. A forced cancel writes nothing; an older result then stands (limit L2).

## 6. Switches that wait for a probe (the safe side is the default)

| Probe | Switch | Default |
|---|---|---|
| A6 | trigger of `gate-signal.yml` | `pull_request`; the fallback `pull_request_target` is a one-line change, tested as a fixture |
| A7 | constant in `approvals.mjs` | every update needs a new owner approval |
| A9 | constants in `checks.mjs`, `approvals.mjs`, `review.mjs` | every base change voids evidence |
| A12 | environment name `main` | as in the A6 judge |

## 7. Known limits, for the attack review

- L1 A required check belongs to a SHA, not to a PR or a base. A child that is green on `epic/E` can be retargeted to `main` and merged on the old green before the next judgement. Two check names close this between `main` and `epic/*`. Between two PRs with the same base and commit the old green stands until Gate judges again and refuses both; what could merge is the reviewed code under another title and body.
- L2 The agent App has Actions write and can force-cancel a judge. A green result then outlives a change on the same head (title, body, label, dismissed review) until the next judgement or the sweep.
- L3 Inside an Epic a child may change its own project workflows, so its checks prove what the child says they prove. The design accepts this; the landing lists them for the owner.
- L4 A missing signal posts nothing. Missing blocks; #393 reports it.
- L6 Sessions are self-declared: every agent acts as one App, so a session that rewrites its footer or invents a reviewer session is not caught. The queue of today has the same limit.
- L5 A fact that changes outside the PR (label on the Epic, a closed blocker) starts no judgement; NEXT asks for a rerun.

## 8. Decided (D-64): all seven accepted

Added with the decision:
- The agent App has no Variables permission (its public list: actions, contents, issues, pull requests and workflows write; metadata and statuses read), so it cannot switch Gate off.
- Settings drift: `compareVariables` in `scripts/lib/settings.mjs` looks at declared variables only, so an undeclared `GATE_MODE` is not reported.
- Every refusal comes with `gh run rerun` for the judge's own run, printed by the command. The sentence itself comes from `scripts/gate/guidance.mjs`.
- Each refusal that can be lifted prints the exact exception line (`limits.mjs`). An exception carried by a clean update waits for A7.
- #393: the sweep judges again when the last judgement was cancelled or is older than the last change (L2).

1. **Two check names.** `Gate` for base `main` and merge groups, `Gate (epic)` for `epic/*`. It closes L1 between the two kinds of base: `main` never accepts a result that was judged for an Epic. Changes AC2 and one line in the ruleset task (#395) and spec 7.2.
2. **Shadow name.** In shadow the result is `Gate (shadow)` with the conclusion `neutral`. GitHub documents `neutral` as a success for dependent checks, so a neutral `Gate` could authorize a merge if the mode falls back to `shadow` after the cutover. Changes AC2 and the wording of #392 AC5.
3. **`GATE_MODE` as a repository variable**, not in the environment as #392 AC1 says. An environment variable exists only after a job with that environment has started, and naming a missing environment creates it without protection.
4. **AC2 permissions.** The judge needs four read permissions and no `checks: write`; the keeper token has `checks: write` and `pull-requests: write` (the comment of E1).
5. **`ci` as a second trigger.** The signal ends within seconds, the project checks take minutes. Without a trigger at their end Gate would stay on "pending" until someone reruns it.
6. **The sentence "Re-run the Gate job from the Checks tab of this PR"** in the evaluators cannot be followed: `Gate` is posted by an App and nobody listens to its re-run button. It should say "Re-run the gate-signal job from the Checks tab of this PR."

## 9. Cut

Honest size: about 1,600 lines with tests, six tasks. Numbers are estimates of changed lines.

| Task | Files | Lines | Blocked by |
|---|---|---|---|
| F1 PR evidence: open PRs, PR at a head or in a merge group, reviews, base change, project runs, footer, file list | `scripts/gate/read-pr.mjs`, test | 290 | #385 |
| F2 Epic evidence: state, plan, open pair PRs, everything below the Epic | `scripts/gate/read-epic.mjs`, test | 230 | #383 |
| F3 Requirements: PR kind, required evaluators, needed owner approvals, recorded exceptions, AC7 | `scripts/gate/requirements.mjs`, test | 310 | #485, #500, #387 |
| F4 Command: mode, collect, judge, verdict, log and annotations | `scripts/gate/main.mjs`, test | 300 | F1, F2, F3, #484, #481, #496 |
| F5 Posting: check run and one comment, last look at the PR | `scripts/gate/post.mjs`, test | 270 | #383 |
| #388 Workflows, their tests, spec 7.2 | `gate-signal.yml`, `gate.yml`, `scripts/gate/workflows.test.mjs`, `docs/spec.md` | 260 | F4, F5 |

Room: #345 has 8 of 12 sub-issues, #346 has 9 of 12. Proposal: F1, F2, F3 under #345, F4 and F5 under #346, built with stage 4A like #484 and #485.

`scripts/gate/` in `KIT_PATHS` belongs to #399, which carries Gate into the kit.

Criteria that move: AC4 to F4 (collecting to F1 and F2), AC7 to F3, AC3's mode rule to F4 with the workflow half in #388, AC6's fixtures to the module that owns the case. AC1, AC2 and AC5 stay in #388.
