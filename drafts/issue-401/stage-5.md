# Stage 5 probes: A8 sweep, A10 keeper release

**Status:** runbook ready, nothing has run. Record of [#401](https://github.com/wimdotgg/groundwork/issues/401). A15 and A18 of [#420](https://github.com/wimdotgg/groundwork/issues/420) use the same sitting and have [their own record](stage-6.md). Times are UTC.

Repository: `wimdotgg/groundwork-drill` only (public, GitHub Free). Keeper: the release App `wimdotgg-release`, App ID 5796650. No test App. Starts after #396: Gate alone decides in the drill, posted by GitHub Actions (15368) until this sitting.

## Before the sitting: the PR of #401

After the claim. The PR text holds these and nothing private:

- **Summary:** a link to the merged #396 PR and its record; the state of the drill it left (commit, ruleset IDs).
- **Owner steps of this sitting:** the headings of the owner's page, with the real links.
- **`plan-lint`:** the passing output of the first command below.
- **Log entry:** date, both probe results, fallbacks, run and PR links. #408 copies it; this PR does not change `docs/overhaul/log.md`.

```sh
W node scripts/agent/plan-lint.mjs 334 --json                              # AC1
W gh pr view PR --json baseRefName --jq .baseRefName                       # AC5: epic/334
git ls-remote --heads origin epic/342 sync/342                             # AC5: no output
git diff --check && node --test "scripts/**/*.test.mjs"                    # AC4
```

The commands of AC5 run again right before the PR is marked ready. #401 keeps `needs-decision` until every row below has a result or a fallback.

## Rules of the run

- `W` stands for `node scripts/agent/token.mjs exec --`, `D` for `wimdotgg/groundwork-drill`, `SHA` for the full current head of the PR.
- Letters stand for drill numbers, filled in at the start. `S`, `F0` to `F7` are standalone tasks, `X` and `Y` Epics, `R1` and `R2` the release PRs.
- One write to `main` at a time. The next step starts when the read-back of the last one is saved.
- **15 minutes before an approval, no push to that PR.** Gate counts every head of the last 15 minutes as seen by the owner (`scripts/lib/approval-view.mjs`) and refuses the approval when one of them is not a clean update. This applies to X and Y before part B and to R1 and R2 before parts C and D.
- A refusal is a result: save status, message and time, then take the fallback. Never repeat a refused write in another form, apart from the control runs named below.
- The second-agent review of S, F1, F2, F3, F5, X and Y comes from a session with another id.

Stop at once when an owner identity appears in agent hands, a secret value appears in a log, a write lands outside the drill, or a PR merges with a red, missing or foreign Gate.

### Reading (before and after every step, saved with its time)

```sh
W gh pr view PR --repo $D --json headRefOid,baseRefName,baseRefOid,mergeStateStatus,mergeable,reviews,statusCheckRollup,mergedAt,mergedBy,autoMergeRequest
W gh api repos/$D/pulls/PR/reviews --jq '.[]|{id,state,commit_id,submitted_at,user:.user.login}'
W gh api "repos/$D/commits/SHA/check-runs?per_page=100" --jq '.check_runs[]|{id,name,app:.app.id,conclusion,started_at}'
```

### Keeper write

```sh
W gh workflow run probe-keeper.yml --repo $D -f action=update -f pr=PR -f head_sha=SHA
W gh workflow run probe-keeper.yml --repo $D -f action=merge -f pr=PR -f head_sha=SHA
W gh run list --repo $D --workflow probe-keeper.yml --limit 1 --json databaseId,url,status,conclusion
W gh run watch RUN --repo $D --interval 30 --exit-status
W gh run view RUN --repo $D --log
```

The run makes one write and prints its status, the PR, the commit, its parents and its full message. A red run is the expected form of a refusal.

## Preparation, no owner

1. **Setup change S.** It starts from the drill's `main` as #396 leaves it: refreshed from `epic/334`, mode `active`, with the drill's own stand-in edits (`drill-edit-395.diff`, `drill-mode-active-396.diff`) and their test edits (`drill-tests-395.diff`); every practice PR closed, one ruleset per name, nothing armed. Read the merged Stage 4B files and the record of #396 first, then rebuild S on that commit.
   - Taken back, exactly as `epic/334` has them: `config.json` (`apps.release`), `rulesets/main.json`, `rulesets/epic-branches.json`, `gate.yml`, `gate-sweep.yml`, `gate-sweep-pr.yml`, and the expected values in `requirements.test.mjs`, `sweep.test.mjs`, `workflows.test.mjs` (all `scripts/gate/`) and `scripts/groundwork/check.test.mjs`. So the keeper posts from the environment `main`, the mode comes from the repository variable `GATE_MODE`, and the sweep also runs hourly.
   - Kept: `signal.yml`, `docs/drill-396/` and everything else of the drill.
   - Added: `probe-keeper.yml`, `probe-release.yml`, `probe-keeper-reads.yml`, `.github/probes/keeper-reads.mjs`, and `"bootstrap-sha"` in `release-please-config.json`: the full SHA of the drill's `main` before S. The drill has version 0.11.1 but no tag, so without it the notes would hold the whole history.
   - Size: about 385 lines in 15 files when prepared, so no size exception. After #396 the drill reads exceptions from the owner's review text, not from a label. If the rebuild passes 400 lines, take `probe-keeper-reads.yml` and its script out into a second setup PR; that is one more approval.
   - Before the PR opens, on its exact tree: the full test suite, `sh scripts/verify`, actionlint, zizmor and the size and integrity rules. Gate requires those jobs in the drill.
2. Create the issues, at most 5 a minute: `W gh issue create --repo $D --title TITLE --body-file FILE`, then `W gh issue edit N --repo $D --type TYPE`, plus `--add-label size:S` for a standalone task or `--parent E` for X1 and Y1.
3. Open the PR of S (`issue/S`, base `main`). For X and Y each, with E the Epic, C its child:
   ```sh
   git -C "$DRILL" fetch origin && git -C "$DRILL" switch -c epic/E origin/main && W git -C "$DRILL" push origin epic/E
   git -C "$DRILL" switch -c plan/E                       # add only docs/plans/E.md, commit
   W git -C "$DRILL" push origin plan/E
   W gh pr create --repo $D --base epic/E --head plan/E --title "docs(probes): plan Epic E" --body-file FILE
   ```
4. Post the second-agent review of S. All checks of `checks.required` are green on its head. Require: S has only the owner's approval missing, both plan PRs the same.
5. Save the four files for the owner in the folder `groundwork-visit` in their Downloads folder. Post the owner's page once on #401, with the real links.

**Owner, part A** (steps 1 to 7 of the page): grants, installation, environment, key, `GATE_MODE`, tag rulesets, approval of S and of both plans.

6. While GitHub Actions still posts `Gate (epic)`, for X and then Y: merge the plan, build the child from the new Epic branch, open the draft landing, merge the child.
   ```sh
   W gh pr merge PLAN_PR --repo $D --squash --match-head-commit SHA
   git -C "$DRILL" fetch origin && git -C "$DRILL" switch -c issue/C origin/epic/E      # add the child's one file, commit
   W git -C "$DRILL" push origin issue/C
   W gh pr create --repo $D --base main --head epic/E --draft --title TITLE --body-file FILE
   W gh pr create --repo $D --base epic/E --head issue/C --title TITLE --body-file FILE
   W gh pr merge CHILD_PR --repo $D --squash --match-head-commit SHA && W gh issue close C --repo $D --reason completed
   ```
   Then S: `W gh pr merge PR --repo $D --auto --squash`. Require both children closed before S merges: afterwards nothing merges into `epic/*` until part B.
7. After S is on `main`, branch F0 to F7 from it and open their PRs, one push each:

| PR | Change | Owner | Use |
|---|---|---|---|
| F0 | one docs file, no second-agent review | no | foreign Gate does not count |
| F1 | `fix`: one comment in `.github/pull_request_template.md` | yes | standalone, protected, unarmed, behind; the patch release |
| F2 | one line in `docs/probe-401-line.md` | no | standalone, armed, current; moves `main` |
| F3 | one docs file | no | standalone, armed, behind by a workflow change |
| F5 | the setup-node bump of Dependabot's drill PR #1, in `issue-format.yml` only | yes | dependency-shaped, changes a workflow |
| F6 | deletes `gate-signal.yml`; never merged | no | missing signal |
| F7 | another first line in `docs/probe-401-line.md`; never merged | no | conflict |

Dependabot's own PR is not touched. F5 has its shape and its files; the bot as author stays for #405 and #408.

8. Landings X and Y: `W gh pr ready PR --repo $D`, second-agent review, no push from then on. 15 minutes later part B can start.

## AC6: grants, environment, Gate from the keeper

| Step | Command or page | Expected | Observed |
|---|---|---|---|
| 0.1 | `W gh api apps/wimdotgg-release --jq '{id,permissions}'` | `checks: write`, `actions: read`, and the old four: contents, issues, pull requests write, metadata read | pending |
| 0.2 | `W gh api repos/$D/environments --jq '.environments[]\|{name,deployment_branch_policy,rules:[.protection_rules[].type]}'` and `W gh api repos/$D/environments/main/deployment-branch-policies` | `main` exists, custom policy, one branch `main`. Checked **before** S merges: a job that names a missing environment creates it without protection | pending |
| 0.3 | The first Gate on F0 to F7 | `Gate` with App 5796650. This proves the grant, its acceptance, the installation, the key and both variables together. The agent cannot read variables: a `gate` run that says "Gate is off." means `GATE_MODE` is missing | pending |
| 0.4 | **Owner, part B:** import `main.json` and `epic-branches.json` | `W gh api repos/$D/rulesets/ID`: `Gate` and `Gate (epic)` from 5796650, no `merge_queue`, strict on, the rest as before | pending |
| 0.5 | F0: `W gh workflow run probe-keeper.yml --repo $D -f action=foreign-gate -f head_sha=SHA`, then a keeper merge | Two `Gate` runs, a failing one from 5796650 and a passing one from 15368. The PR stays `BLOCKED`, the merge gets HTTP 405 | pending |

GitHub's page on rulesets says that an App can be picked as the source of a check when it is installed with `statuses:write`, posted recently and is tied to a check in the ruleset. The keeper has no Commit statuses grant and none is asked. An imported file names the App by number and does not use that picker; 0.4 shows whether GitHub accepts it.

**0.3 fails** (no Gate from the keeper): no import. Read the refusal in the `gate` run. Repair a missing owner step once. Otherwise open a PR that reverts S, get its approval, and post `foreign-gate` on its head and on its merge-group commit: the old rule still takes Gate from GitHub Actions. A8 and A10 take their fallbacks.

**Names:** #396 records whether an import replaces a ruleset of the same name, adds a second one or is refused. Put that one case into step 8 of the owner's page before posting it.

**0.4 fails:** the owner imports the two #396 files again, S is reverted the same way, the exact refusal goes here and to #389. Next candidate for the owner: Commit statuses, read and write, on the App. Never require `Gate` without an App: any workflow could post it.

## A8

After part B, in this order. **Owner:** approves F1, F5 and the landings X and Y in part B. No later approval is needed for any of them.

| Step | Action | Expected | Observed |
|---|---|---|---|
| 8.1 | F6: `W gh workflow run gate-sweep.yml --repo $D` | The sweep posts a failing `Gate` from 5796650 that names the missing signal | pending |
| 8.2 | F2: `W gh pr merge PR --repo $D --auto --squash` | Armed, current: merges without a queue once Gate is green; `main` moves without a workflow change | pending |
| 8.3 | F7: keeper update | Refused as a conflict (HTTP 422); the run names the PR; the head is unchanged | pending |
| 8.4 | F1, now behind: keeper merge **before** the update | Refused, HTTP 405: strict updates hold | pending |
| 8.5 | F1: keeper update | HTTP 202; the new head has the old head and `main` as parents, author `wimdotgg-release[bot]` | pending |
| 8.6 | F1: read reviews and Gate on the new head (**question 4**, and 3) | Review still `APPROVED`; new checks started by the keeper's push; Gate from 5796650 passes with the old approval and the old second-agent review | pending |
| 8.7 | F1: keeper merge, no session armed it | HTTP 200, merged by `wimdotgg-release[bot]`. Message (**question 2**): title, then nothing or only `Co-authored-by` lines | pending |
| 8.8 | F5, behind, changes a workflow: keeper update (**question 1a**) | Open | pending |
| 8.9 | F5: keeper merge after a green Gate (**1b**) | Open | pending |
| 8.10 | F3: arm it, then keeper update. `main` now brings a workflow change into a branch that has none (**1c**) | Open. After the update and Gate, auto-merge merges it: armed, behind | pending |
| 8.11 | Landing X: keeper update on the landing PR | Refused: `epic-branches` takes changes through a PR only. If GitHub accepts it, record it as a finding for #404, #598 and #590 | pending |
| 8.12 | Sync X, commands below; keeper merge of the sync PR with `-f method=merge` | A merge commit on `epic/X`; the landing is current; the approval of part B is still `APPROVED`, and Gate passes with it and with the old second-agent review (#572) | pending |
| 8.13 | After part C: landing X, `W gh pr merge PR --repo $D --auto --squash --subject "TITLE (#PR)" --body ""` | Armed: merges alone, one squash commit; R1 is now behind | pending |
| 8.14 | After 10.5: landing Y, sync as 8.12, green Gate, keeper merge with `-f message="TEXT"`, the text under Release notes | Unarmed Epic, no new approval: HTTP 200, one squash commit, body is the Release notes | pending |

Sync of E, X or Y:

```sh
git -C "$DRILL" fetch origin && git -C "$DRILL" switch -c sync/E origin/epic/E
git -C "$DRILL" merge --no-ff --no-edit origin/main
W git -C "$DRILL" push origin sync/E
W gh pr create --repo $D --base epic/E --head sync/E --title "chore(probes): sync Epic E" --body-file FILE
```

**Control for 8.8 to 8.10.** When the keeper is refused with a message about workflows, the agent App sends the same request once: `W gh pr update-branch PR --repo $D`, or `W gh pr merge PR --repo $D --squash --match-head-commit SHA`. That App has Workflows write, so a success shows that this grant alone is missing. No grant is added to the keeper.

**Release PR by the real App:** R1 (10.1) is written by `wimdotgg-release`, not a copy of its shape. #396 replays the release PR from fixtures, because the drill has no App key before this sitting, so this is the first live proof. Nobody posts a second-agent review on R1 or R2.

| Step | Action | Expected | Observed |
|---|---|---|---|
| 8.15 | R1 before the owner's approval: read Gate, then a keeper merge | Gate from 5796650 fails and names only the missing owner approval, not a second-agent review; the merge gets HTTP 405 | pending |
| 8.16 | R1 after the approval (part C), still without a second-agent review | Gate passes. 8.13 then moves `main`, so R1 is behind: update and merge in 10.3 | pending |

**Pass:** 8.1, 8.3, 8.5 to 8.7, 8.13 to 8.16 and 10.3 as expected. The dispatch by the agent stands in for the schedule: nobody arms or merges F1, and the owner may approve from a phone with no session open.

**Fallback:** the sweep only reports, `main` keeps its merge queue, strict updates stay off; #404, #598 and #590 carry it. If only 8.8 to 8.10 are refused, A8 passes, Workflows write becomes the owner's choice at #389, and the sweep skips PRs whose own change or whose update holds a file under `.github/workflows/`, and says so.

**The longer way, when #572 is not merged or 8.12 shows that Gate drops the evidence:** then neither the owner's approval nor the second-agent review covers the synced head. Keep the finished sync, do not repeat it. For each landing: a session with another id posts a new comment review on the synced head, nobody pushes for 15 minutes, then the owner approves. X goes with R1 in part C. Y follows its own sync after 10.5, in an extra visit before part D. Record it as a finding for #572 and #404. It does not fail A8.

## A10

| Step | Action | Expected | Observed |
|---|---|---|---|
| 10.1 | After 8.10: `W gh workflow run probe-release.yml --repo $D` | One PR by `wimdotgg-release[bot]`, `chore(main): release 0.11.2`; notes hold only F1; `version.txt`, manifest and `CHANGELOG.md` agree; its checks started | pending |
| 10.2 | Step 8.15, wait 15 minutes, then part C: the owner approves R1; then 8.13 | Gate passes on R1; X merges, R1 is behind | pending |
| 10.3 | R1: keeper update, Gate, keeper merge | Approval kept, HTTP 200, merged by the keeper | pending |
| 10.4 | `probe-release.yml` again | Release and tag `v0.11.2` on the merge commit of R1, both by `wimdotgg-release[bot]`. The range holds workflow changes (S, F5), so this also shows whether a release needs Workflows write | pending |
| 10.5 | `W gh workflow run probe-keeper.yml --repo $D -f action=foreign-tag`, then `-f action=change-tag -f tag=v0.11.2` | GitHub Actions cannot create `v0.0.0-probe`; the keeper can neither move nor delete `v0.11.2`. A run is green only when each answer is HTTP 422 and names a rule violation, and it stops at the first other answer. `before` and `after` are the same SHA | pending |
| 10.6 | `W gh run list --repo $D --event release --limit 5`, `--event push`, `--event pull_request` | A `deploy` run for the release, skipped because `DEPLOY_ENABLED` is not set; `ci` on the push to `main`; `release-please` on the closed PR | pending |
| 10.7 | After 8.14: `probe-release.yml` | R2, `chore(main): release 0.12.0`, notes hold only landing Y. No second-agent review. 15 minutes, approval (part D), keeper merge | pending |
| 10.8 | `probe-release.yml`, then read | Release and tag `v0.12.0` | pending |

```sh
W gh release view TAG --repo $D --json tagName,author,isDraft,isPrerelease,targetCommitish,body
git ls-remote --tags https://github.com/wimdotgg/groundwork-drill.git TAG
W gh api repos/$D/rulesets --jq '.[]|select(.target=="tag")|{id,name,enforcement}'
```

The bypass list of `release-tag-creation` is not readable with the agent's token. The owner reads it on the page: only `wimdotgg-release`.

**Pass:** each case is one PR, the right version, only its own notes, one tag by the keeper that nobody can move, and the runs of 10.6.
**Fallback:** the owner keeps approving release PRs and publishing; #406 shrinks to the first-push gitleaks repair.
**If 10.1 collects older commits:** close the PR, set `last-release-sha` instead of `bootstrap-sha` in a new setup PR (one more owner approval), and record it.

**If 10.5 changes a tag:** A10 failed. Save the run and send nothing more to a tag. The owner repairs it on the drill's pages: **Settings → Rules → Rulesets**, set both release-tag rules to **Disabled**. For `v0.0.0-probe`: **Tags**, delete it. For a moved or deleted `v0.11.2`: delete the release and the tag, **Draft a new release**, tag `v0.11.2`, target the commit that `before` names, publish. Then set both rules to **Active** and the agent reads them back.

## The four extra questions

| Question | Where | Answer |
|---|---|---|
| 1. Does the keeper need Workflows write to update or merge a PR with workflow changes? | 8.8 to 8.10 | pending |
| 2. Does an empty squash message stay empty through the API? | 8.7 | pending |
| 3. Does `require_extra_approval_for_unattributed_changes` react to a keeper update? | No probe. GitHub: "When Copilot opens a pull request without a human collaborator, require one more approving review if a non-zero approval count is required" ([REST: rules](https://docs.github.com/en/rest/repos/rules), read 2026-12-26). `main` and `epic-branches` require 0 | **No, answered by the documentation** |
| 4. Does the owner's approval survive a keeper update? | 8.6; the pushed update and the **Update branch** button are proven in [stage 4](stage-4-approvals.md) | pending |

## Record fields

| Field | Record |
|---|---|
| Actors | Owner: grants, key, rulesets, approvals. Agent App: PRs, dispatches. Keeper: Gate, updates, merges, releases |
| Base and workflow SHAs | pending |
| Non-secret App IDs | GitHub Actions 15368, keeper 5796650 |
| Run and PR URLs | pending |
| Owner clicks and minutes | pending |
| Fallbacks taken | pending |
| Cleanup state | pending |

## Cleanup

1. `W gh pr close PR --repo $D` for F0, F6 and F7, `W gh issue close N --repo $D --reason "not planned"` for their issues. Epics X and Y stay open: only the owner closes an Epic. Record them as left open.
2. Stay until #408: the environment `main`, the key, the grants, the queue-free `main` rules, the tag rules. #408 drills the real lanes with them. The three probe workflows leave the drill with its next refresh.
3. After a failed A8 the owner imports the `main` file of #396 again (queue on, strict off), and the drill's Gate stays with the keeper only if 0.3 passed.
4. The owner's way back for everything is on the owner's page.
