# Runbook of the agent for #419

Repository `T` = `wianvdm/gw-fresh-419` (free on 2026-12-26; check again). Save every output under `.artifacts/issue-419/evidence/`, named after the step. Where merged code differs from a command here, the code wins.

`X` = the scratch checkout of groundwork from step 0. `P` = the clone of `T`. `W` = `node scripts/agent/token.mjs exec --`, typed in full. `tools/` = `drafts/issue-419/tools/`, whose files the sitting uses as they are.
`gw.mjs` calls the wrapper itself, so it stands without `W`.

**Rehearsed without GitHub on 2026-12-28** (`tools/rehearse.mjs`, results in `rehearsal.md`): the texts and refusals of steps 2, 3, 4.9, 6.2 and 6.6, and the way back of the files. Run it once more on the merged code: `node tools/rehearse.mjs X OUTPUT_FOLDER`, all rows `ok`, about 30 seconds. It wants the tag of step 0.2.

## 0. Before visit 1

1. All of #409, #620, #416, #604, #605, #609, #615, #399, #598 and #408 merged; `gate.yml` and `gate-sweep.yml` on `epic/334` in their final form; the keeper App has Checks read/write and Actions read (#401).
2. `X`: clone groundwork from GitHub, check out the head of `epic/334` (it must be on GitHub: `ci.yml` of `T` will name it), `git tag v0.0.419` **locally only**. Then `git remote set-url origin https://github.com/wianvdm/gw-fresh-419.git` and `git remote set-url --push origin no-push`. Now every wrapper call in `X` acts on `T`, without `GITHUB_REPOSITORY`. Never push from `X`.
3. Run `node scripts/look.mjs T` through the wrapper in `X` once: it has to refuse with "no installation of this App". That is the before of AC4.
4. Look twice on `wimdotgg/groundwork-drill`, which holds groundwork's own control files (`admin-run.yml` among them). Run it from an ordinary checkout of the head of `epic/334`, not from `X`: the token has to be the organization's. It only reads and costs the owner nothing. `cmp`, and record the verdict with each blocker.
   **Expected: `BLOCKED`**, once per live ruleset with the name of one of ours (`main`, `epic-branches`, and the two tag rulesets): the drill repository already has our rules under our names, which On would refuse to add twice. No other blocker: the native types exist there, and `admin-run.yml` starts only by hand, so it must not be called a deploy. If it is, a workflow there starts others without naming them; name that workflow. Any other blocker is a finding.
5. Snapshot of `wianvdm/winzelle-projects`, GET only, as in `docs/overhaul/conversion/look.md`: issues, labels, rulesets, workflows, pull requests, latest deployment. Compare it again in step 8.
6. Copy `tools/project-main.json` to `Downloads/gw-fresh-419/`. Write the texts of steps 1, 4.3 and 5.1 beforehand: they decide how long the owner waits in visit 2.

## 1. Visit 1

1. On "created": read the two numbers with `W gh api repos/T --jq .id` and `W gh api users/wianvdm --jq .id`, from the ordinary checkout, because `X` has no installation yet. Send the owner both links: `https://github.com/apps/wimdotgg-agent/installations/new/permissions?suggested_target_id=USER&repository_ids[]=REPO`, and the same with `wimdotgg-release`. GitHub documents this form under "Migrating OAuth apps to GitHub Apps". Without `repository_ids[]` it would select all repositories, so check the link before you send it.
2. After "visit 1 done": `W gh repo view T --json owner,visibility,defaultBranchRef` in `X`: owner personal, public, `main`. The token came from `GET /repos/OWNER/REPO/installation`: AC4, resolved through the repository.
3. Read the list of rulesets of `T`: one, `project-main`, active.
4. Labels, with `W gh label create`: `type:epic`, `type:feature`, `type:bug`, `type:chore`, `type:spike` (a personal account has no native types), `size:S`, `size:M`.
5. `P`: clone `T`. One branch and one pull request with everything in `tools/project/`, merged by the agent on its green check `test`, which `project-main` requires. Its body is the project's own template, filled in; without the heading `## What changed` the check is red. What the files are for:

| File | Why |
|---|---|
| `.github/pull_request_template.md`, without `Closes` and without `## State` | stays (`keep`); #620 |
| `test/format.test.mjs`, and `npm test` over all files | F1: the install commit turns it red |
| `tools/pr-text.mjs`, a rule for the text of pull requests | F4: groundwork's texts do not follow it |
| `.github/workflows/test.yml`, only for pull requests into `main` | F6: a pull request into an Epic branch gets no `test` |
| `.gitignore`, `AGENTS.md`, `SECURITY.md`, `docs/README.md` | collide with ours |

6. Issues before the adoption: #a open, #b closed, #c open with #a as parent (a parent that is no Epic). One pull request left open on the branch `old-work`. Then the setup issue #s, type Chore by label.
7. Export the issues as JSON: the before of the baseline proof.

## 2. Look twice (AC3)

In `X`, twice, into two files: `W node scripts/look.mjs T --type-label type:epic=Epic --type-label type:feature=Feature --type-label type:bug=Bug --type-label type:chore=Chore --type-label type:spike=Spike`. Then `cmp` and `sha256sum`.

Expect exit 0, `NOT PROVEN`, no blocker, and `project-main` under `rulesets`. Any blocker: stop; `dependency graph is off` or a merge setting goes back to visit 1. Until #426 the rows `differs` compare with groundwork's `main`: name them as such.

Unreadable for the agent App are two fields, and the owner checks both: the installation of the release App (visit 1.6) and the repository secrets (visit 2.3). Record their words. Any other row is new: say so, and add its check to visit 2 before the owner starts it.

## 3. Install (AC2, AC3)

1. In `X`: `node scripts/gw.mjs install T --clone P --issue s --label type:chore`. It writes the decision file.
2. Decisions: `.gitignore` and `AGENTS.md` `merge`, `SECURITY.md` `add-beside`, `docs/README.md`, `README.md` and `.github/pull_request_template.md` `keep`. `typeLabels`: the five labels.
3. The same command: preview, save it. Moved-head proof: merge a one-line pull request in `T` between preview and write, show the refusal ("the decision file has head ..."), rename the decision file, `git fetch` and fast-forward in `P`, run again: the new file has `keep` everywhere. Carry the words and `typeLabels` over from the renamed one, and preview once more.
4. With `--write`: one pull request on `issue/s`. Read it back: one commit of the agent App, no file replaced without `merge`. Its check `test` is red: save the run (F1 and F4).
5. In a checkout of `issue/s`: `node tools/project-commit.mjs`, and push it as the second commit through the wrapper. It names `test` in `checks.required`, keeps the project's format and tests off groundwork's files, lets `test` run for `epic/*`, and leaves the pull requests of the two Apps to Gate. The project's template is not touched. `test` is green now: save the run. Say in a comment on the pull request what the commit does and why; do not edit its text.
6. **Visit 2.** Link: that pull request. Not before `test` is green.

## 4. Inside visit 2, until "ready"

The owner merges, stores the key and waits. Do 1, 3, 4, 6, 7 and the plan pull request of 5.1 first, then 9, which alone sends "ready"; 5 and 8 can follow while the owner imports.

1. In `P`: `git fetch origin` and `git merge --ff-only origin/main`. Compare with the exports: every old issue byte for byte the same, `old-work` with the same head and author, labels only as made by the agent. `kit-version.txt` is `v0.0.419`; `ci.yml` pins the commit of the tag in `X`; `config.json` names `test`; `pr-metadata.yml`, which holds the jobs `PR metadata` and `pr-size`, does not exist, and no pull request has a check of either name. On a pull request the run of `ci.yml` finds the reusable workflows, and `Check` is not required.
2. From here on run the scripts of `P` for the work in `T`.
3. After "key done": one small standalone task through the worker loop, reviewed by a second session. Its check `Gate` shows `passed` from the keeper App; without it `gw on` refuses. If `test` finishes after `ci`, nothing tells Gate: `W gh workflow run gate-sweep.yml` in `P`.
4. The place of the key, before the rules trust it: push a branch with a workflow that names the environment `main` and prints only whether the secret is empty. GitHub refuses the job, because the branch may not deploy to `main`. Delete the branch. AC4, off-`main`.
5. `issue-format` and `plan-lint`, real runs (#504), three links: on a new typeless issue add a type label, wait for the run and read the labels (`needs-format` is gone); remove it, wait for the second run and read again (`needs-format` is back); the Epic of 5.1 gives the plan report.
6. Read `protected` and its source for `main`, and the environments with their branch rule: no classic branch protection, `main` with the one rule `main`, no `admin`. The agent App may read environments (Actions read; #401 read those of `groundwork` that way), only not change them or see values. If GitHub refuses it here, ask the owner for the names on the environments page.
7. Three answers for the owner, who has to confirm them: what `ci.yml` calls (the reusable workflows at the pinned commit, which neither deploy nor release), `scripts/gate/`, which `gate.yml`, `gate-sweep.yml` and `gate-sweep-pr.yml` run, equals the folder at the tag (`git diff --no-index`), `gate-sweep.yml` neither deploys nor releases, and `release-please.yml` neither deploys nor releases without a checked pull request. Only write them here; 9 sends them. After the owner's "checked": one comment on the setup issue with all eight points that `gw on` leaves to the owner, and their words.
8. Look twice again, now with groundwork inside: `cmp`, and explain each row.
9. In `X`: `node scripts/gw.mjs on T --create-labels`. Save the output. Expected: five files; "way back" names the five `groundwork-` rulesets and not `project-main`, which stands under "live rulesets, untouched"; `allow_update_branch` and `delete_branch_on_merge` differ, because the owner left them on purpose. "Look could not read" lists eight points: what `ci.yml` calls, the code of the three workflows of Gate, deployment by `gate-sweep.yml` and by `release-please.yml` (all six in the answers of 7), the release App and the secrets (visits 1.6 and 2.3). Copy the five files to `Downloads/gw-fresh-419/` and send "ready", once, with the answers of 7 and the link for 2.6.

## 5. AC9 and the import

1. Before visit 2.6: write the Epic "Project setup" from `scripts/groundwork/stubs/setup/epic.md` with the label `type:epic`, and one task from `01-stack-and-verify.md` as its sub-issue, with the labels `type:feature` and `size:M` (`next` takes no task without a size). Create `epic/E` at the head of `main` and the pull request `plan/E` with `docs/plans/E.md`, which lists that task as `#N`; no line over 100 characters, the format rule of the project reads it. `test` runs on it, because of 3.5: save the run (F6).
2. `W node scripts/agent/next.mjs` in `P`. Expect the owner's approval of the plan as the missing step. Save it. Do not claim.
3. After the imports: read the six rulesets back, one by one with their id, and compare the five with the files. Bypass lists are not in the answer; the owner has read them.
4. On "off": `groundwork-main` is Disabled, the other five are active, and the rules that GitHub lists for the branch `main` still hold the one of `project-main`. Write "read". After "visit 2 done": all six active, and the five as before. That is the rollback result for AC6.

## 6. The drill, at once

1. `GATE_SWEEP_LANES` stays unset until the drill has said "passed" (D-148): a lane may merge or update the drill's pull requests before their proof is made. Read the log of the newest `gate-sweep` run of `T`: it names no lane. If it names one, stop and ask the owner to delete the variable from the environment `main`.
2. In `X`: `node scripts/gw.mjs drill T`. Repeat it as its output says. Rehearsed: four runs, when every wait is over. If step 4 still says "has no forged Gate yet" after five minutes, look at `https://github.com/T/actions`: the workflow `groundwork drill` has to have run once for the event `create`. No run is a finding for #615.
3. **What GitHub answers to the refused merges is the point of D-160.** `main` requires two checks here, `Gate` and `test`. On both drill commits `[skip actions]` holds `test` back, so `Gate` and `test` are missing in step 4 (forged Gate) and in step 5 (missing signal): expect "2 of 2 required status checks are expected", and "proven". Save the full output of both steps, GitHub's words included, letter by letter. In step 4 a forged pass stands beside: GitHub may also say `Required status check "Gate" was not set by the expected GitHub App.`, which counts there. That sentence comes from its documentation and was never seen live. `Required status check "Gate" is expected.` counts in both steps. Any other answer is "not proven": rerun three times, then write it down as a finding for #615, and do not go around the drill.
4. The missing signal: leave the pull request alone for 30 minutes, then `W gh workflow run gate-sweep.yml` in `P`, and rerun the drill when the run has finished. The scheduled sweep can take hours (D-161).
5. The two drill pull requests that are merged go through the worker loop; the review comes from a second top-level session on the same computer. No admin App and no admin environment: 1.6 of the visit shows two Apps for `T` and no `wimdotgg-admin`; the list of environments (4.6) has no `admin`; `admin-run.yml` does not exist in `T`; no run of `admin-run` in `groundwork` names `T`.
6. AC9 and #620: merge the approved plan pull request, `next` offers the task, `claim` accepts it. Save both outputs and the body of the pull request that `claim` opened: `Closes #N`, `## State` and the footer with the session are there, `## What changed` is not. The draft claim stays as it is: `release` has no way to end a task without a merge or a question.
7. The checked release path of `T`: `release-please.yml`, skipped while `GROUNDWORK_READY` is unset. Name it; do not start it. No release PR arises in this sitting.
8. Only now the old pull request `old-work`: link it to an open trusted issue. Its branch, head and author stay.

**"not passed" with a step `FAILED`:** do not go on. The drill names the rulesets to disable; `project-main` is not among them, and when the failed step is about `main` it stands under "not named, because they are the project's own". Send the owner to the end of visit 2, repair as its own task on `epic/334`, new tag and new `X`, Look, `gw on`, then the owner sets the rulesets to Active, drill again.

## 7. The way back of the files

Prepare the revert of the install pull request as a branch in `P` at the merge commit (`git revert -m 1` if the owner made a merge commit), and compare the tree with the one before the install: equal in the rehearsal. It is not merged, because the gate in #434 needs the repository.

## 8. Close

1. `winzelle-projects` again, compare with step 0.5.
2. AC8: list the open sub-issues of #344 (`W gh api repos/wimdotgg/groundwork/issues/344/sub_issues`). For each: do the files in Touches exist on the current `epic/334`, are the blockers right, does the estimate still hold. Correct the issue text through `W gh issue edit N --body-file FILE` with a dated note, links with `--add-blocked-by` and `--remove-blocked-by`. Then `W node scripts/agent/plan-lint.mjs 334 --json` in the background (10 to 15 minutes); it has to exit 0. Save list, changes and output for the log.
3. Fill the gaps of `419.patch` from the evidence; then the checks of `claim-notes.md`.
4. Delete `X`, `P` and `Downloads/gw-fresh-419`. `T` stays until the gate in #434 has used it (D419-2, D-171); its clean-up goes into a later visit.

## With two Apps of the owner's own

`gw install`, `gw on` and the drill read the names from their own checkout, so `X` needs them for the whole sitting: `apps.agent`, `apps.release` and `accounts.agent` in `config.json`, and the App ID of `wianvdm-gw-keeper` in `rulesets/main.json` and `rulesets/epic-branches.json`. The commit has to be on GitHub, because `ci.yml` of `T` names it.

1. Make that commit on `issue/419` in the ordinary worktree of #419, not in `X`, and push it through the wrapper.
2. In `X`: `git fetch https://github.com/wimdotgg/groundwork issue/419`, `git checkout --detach FETCH_HEAD`, then `git tag -f v0.0.419`. `X` stays on this commit until step 8.
3. Before the pull request of #419 is marked ready, revert the commit on `issue/419` in the ordinary worktree. `X` does not follow. The squash of #419 then holds neither, and the pull request keeps the commit reachable. Say this in the PR.

The install starts only after this. The key is made after it, in visit 2, so none has to be replaced.
