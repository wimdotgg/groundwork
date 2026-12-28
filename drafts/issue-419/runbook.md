# Runbook of the agent for #419

Repository `T` = `wianvdm/gw-fresh-419` (free on 2026-12-26; check again). Decision on AC3 assumed: option B of `ac3-options.md`. Save every output under `.artifacts/issue-419/evidence/`, named after the step. Where merged code differs from a command here, the code wins.

`X` = the scratch checkout of groundwork from step 0. `P` = the clone of `T`. `W` = `node scripts/agent/token.mjs exec --`, typed in full.

## 0. Before visit 1

1. All of #409, #620, #416, #604, #605, #609, #399, #598 and #408 merged; `gate.yml` and `gate-sweep.yml` on `epic/334` in their final form; the keeper App has Checks read/write and Actions read (#401).
2. `X`: clone groundwork from GitHub, check out the head of `epic/334` (it must be on GitHub: `ci.yml` of `T` will name it), `git tag v0.0.419` **locally only**. Then `git remote set-url origin https://github.com/wianvdm/gw-fresh-419.git` and `git remote set-url --push origin no-push`. Now every wrapper call in `X` acts on `T`, without `GITHUB_REPOSITORY`. Never push from `X`.
3. Run `node scripts/look.mjs` through the wrapper in `X` once: it has to refuse with "no installation of this App". That is the before of AC4.
4. Look twice on `wimdotgg/groundwork-drill`, which holds groundwork's own control files (`admin-run.yml` among them). Run it from an ordinary checkout of the head of `epic/334`, not from `X`: the token has to be the organization's. It only reads and costs the owner nothing. `cmp`, and record the verdict with each blocker.
   **Expected: `BLOCKED`**, once per live ruleset with the name of one of ours (`main`, `epic-branches`, and the tag rules if #401 left them): the drill repository already has our rules under our names, which On would refuse to add twice. No other blocker: the native types exist there, and `admin-run.yml` starts only by hand, so it must not be called a deploy. If it is, a workflow there starts others without naming them; name that workflow. Any other blocker is a finding.
5. Snapshot of `wianvdm/winzelle-projects`, GET only, as in `docs/overhaul/conversion/look.md`: issues, labels, rulesets, workflows, pull requests, latest deployment. Compare it again in step 9.

6. During visit 1, on "created": read the two numbers with `W gh api repos/T --jq .id` and `W gh api users/wianvdm --jq .id`, from the ordinary checkout, because `X` has no installation yet. Send the owner both links: `https://github.com/apps/wimdotgg-agent/installations/new/permissions?suggested_target_id=USER&repository_ids[]=REPO`, and the same with `wimdotgg-release`. GitHub documents this form under "Migrating OAuth apps to GitHub Apps". Without `repository_ids[]` it would select all repositories, so check the link before you send it.

## 1. After visit 1: a small project

1. `W gh repo view T --json owner,visibility,defaultBranchRef` in `X`: owner personal, public, `main`. The token came from `GET /repos/OWNER/REPO/installation`: AC4, resolved through the repository.
2. Labels, with `gh label create`: `type:epic`, `type:feature`, `type:bug`, `type:chore`, `type:spike` (a personal account has no native types), `size:S`, `size:M`.
3. One branch and one pull request with the project's own files, merged by the agent (no rule and no groundwork there yet; never a push to `main`): `package.json`, `test/a.test.mjs`, `.github/workflows/test.yml` with the job `test` on `pull_request`, `permissions: contents: read` and actions pinned by commit, and files that collide: `.gitignore`, `AGENTS.md`, `SECURITY.md`, `docs/README.md`, and a `.github/pull_request_template.md` of its own, without `Closes` and without `## State`.
4. Issues before the adoption: #a open, #b closed, #c open with #a as parent (a parent that is no Epic). One pull request left open on the branch `old-work`. Then the setup issue #s, type Chore by label.
5. Export the issues as JSON: the before of the baseline proof.

## 2. Look twice (AC3)

In `X`, twice, into two files: `W node scripts/look.mjs T --type-label type:epic=Epic --type-label type:feature=Feature --type-label type:bug=Bug --type-label type:chore=Chore --type-label type:spike=Spike`. Then `cmp` and `sha256sum`.
Expect exit 0, `NOT PROVEN`, no blocker. Any blocker: stop; `dependency graph is off` or a merge setting goes back to visit 1. Until #426 the rows `differs` compare with groundwork's `main`: name them as such.
List each `unreadable` row with its check for visit 3.1.

## 3. Install (AC2, AC3)

1. `P`: clone `T`. In `X`: `node scripts/gw.mjs install T --clone P --issue s --label type:chore`. It writes the decision file.
2. Decisions: `.gitignore` and `AGENTS.md` `merge`, `SECURITY.md` `add-beside`, `docs/README.md` and `.github/pull_request_template.md` `keep`; `LICENSE` and `README.md` appear only if the project has them, and stay `keep`. `typeLabels`: the five labels.
3. The same command: preview, save it. Moved-head proof: push one commit to `main` is not allowed, so merge a one-line pull request between preview and write, show the refusal, rename the decision file, run again: the new file has `keep` everywhere. Carry the words, `leaveOut` and `typeLabels` over from the renamed one, and preview once more.
4. With `--write`: one pull request on `issue/s`. Read it back: one commit of the agent App, no file replaced without `merge`.
5. Save the read-back of the one install commit first. Then add a second commit to the same branch, through the wrapper: `"checks": { "required": ["test"] }` in `.github/groundwork/config.json`, the name of the project's real test. The install leaves the list out, and Gate refuses every pull request without it. Say so in a comment on the pull request; do not edit its text.
6. **Visit 2.** Link: that pull request.

## 4. After visit 2

0. In `P`: `git fetch origin` and `git merge --ff-only origin/main`. The install made its commit in a worktree of its own, so `P` still stands before it. Check that `scripts/agent/next.mjs` and `.github/groundwork/config.json` are there; steps 4 to 7 run the scripts of `P`.
1. Compare with the exports: every old issue byte for byte the same, `old-work` with the same head and author, labels only as made by the agent. `kit-version.txt` is `v0.0.419`; `ci.yml` pins the commit of the tag `v0.0.419` in `X` (the head of `epic/334`, or the recorded commit of the fallback), and its run on a pull request finds the reusable workflows.
2. `issue-format` and `plan-lint`, real runs (#504), three links: on a new typeless issue add a type label, wait for the run and read the labels (`needs-format` is gone); remove it, wait for the second run and read again (`needs-format` is back); mark an Epic with `type:epic` and read the plan report. Save each run link and each read-back.
3. `config.json` on `main` names `test`.

## 5. AC9, before the owner acts

1. Write the Epic "Project setup" from `scripts/groundwork/stubs/setup/epic.md` with the label `type:epic`, and one task from `01-stack-and-verify.md` as its sub-issue, with the labels `type:feature` and `size:M` (`next` takes no task without a size). Create `epic/E` at the head of `main` and the pull request `plan/E` with `docs/plans/E.md`, which lists that task as `#N`.
2. `W node scripts/agent/next.mjs` in `P`. Expect the owner's approval of the plan as the missing step. Save it. Do not claim.

## 6. One pass, then the rules (AC3)

1. Keeper key, before anything trusts it: push a branch with a workflow that names the environment `main` and prints only whether the secret is empty. Expect GitHub to refuse the job because the branch may not deploy to `main`. Delete the branch. AC4, off-`main`.
2. One small standalone task through the worker loop, reviewed by a second session. Its check `Gate` shows `passed` from the keeper App. Without it `gw on` refuses.
3. Look twice again, now with groundwork inside: `cmp`, and explain each row.
4. In `X`: `node scripts/gw.mjs on T --create-labels`. Save the output. It lists `allow_update_branch` and `delete_branch_on_merge` as different: the owner left them on purpose, and neither the rules nor the drill need them. Copy the five files to `Downloads/gw-fresh-419/`.
5. Read what the agent App can read: `protected` and its source for `main` (classic branch protection), the environments and their branch rule. Answer in one comment on the setup issue what 3.1 of the visit asks, those two included: `scripts/gate/` equals the folder at the tag (`git diff --no-index`), `release-please.yml` neither deploys nor releases without a checked pull request, the parents of the old issues.
6. **Visit 3.** On "off": read that `groundwork-main` is Disabled and the other four active, write "read". After it is Active again, compare all five with the read before. That is the rollback result for AC6.

## 7. The drill, at once

0. `GATE_SWEEP_LANES` stays unset until the drill has said "passed" (D-148): a lane may merge or update the drill's pull requests before their proof is made. Read the log of the newest `gate-sweep` run of `T`: it has to say "GATE_SWEEP_LANES turns on no lane". If a lane is named, stop and ask the owner to delete the variable from the environment `main`.
1. Read back the live rules (`gh api` GET, no `-f` in the line). A field that is unreadable is recorded as such.
2. In `X`: `node scripts/gw.mjs drill T`. Repeat it as its output says; the hourly sweep needs up to 90 minutes for the missing signal. It covers the forbidden merge, the forbidden tag, the missing signal, the forged Gate, the Epic branches, both squash texts, and removes its file.
3. The two drill pull requests that are merged go through the worker loop; the review comes from a second top-level session on the same computer.
4. "not passed": do not go on. Tell the owner the named rulesets (end of visit 3), repair as its own task on `epic/334`, new tag and new `X`, Look, `gw on`, drill again.
5. No admin App and no admin environment: the owner's installation page in 1.8 lists two Apps for `T` and no `wimdotgg-admin`; the list of environments (step 6.5) has no `admin`; `admin-run.yml` does not exist in `T`; no run of `admin-run` in `groundwork` names `T`.
6. AC9: merge the approved plan pull request, `next` offers the task, `claim` accepts it. Save both outputs. Save the body of the PR that claim opened: Closes, State and the session are there, the project's text is not. The draft claim stays as it is: `release` has no way to end a task without a merge or a question.
7. Only now the old pull request `old-work`: link it to an open trusted issue. Its branch, head and author stay.
8. The checked release path of `T`: `release-please.yml`, skipped while `GROUNDWORK_READY` is unset. Name it; do not start it.

## 8. The way back

The rules: step 6.6. The files: the revert of the install pull request is only prepared as a branch in `P` and compared with the tree before the install; it is not merged, because #397 needs the repository.

## 9. Close

1. `winzelle-projects` again, compare with step 0.5.
2. AC8: list the open sub-issues of #344 (`W gh api repos/wimdotgg/groundwork/issues/344/sub_issues`). For each: do the files in Touches exist on the current `epic/334`, are the blockers right, does the estimate still hold. Correct the issue text through `W gh issue edit N --body-file FILE` with a dated note, links with `--add-blocked-by` and `--remove-blocked-by`. Then `W node scripts/agent/plan-lint.mjs 334 --json` in the background (10 to 15 minutes); it has to exit 0. Save list, changes and output for the log.
3. Fill the gaps of `419.patch` from the evidence; then the checks of `claim-notes.md`.
4. Delete `X`, `P` and `Downloads/gw-fresh-419`. `T` stays until #397 (D419-2); then visit 4.

## With the fallback of separate Apps

`gw install`, `gw on` and the drill read the names from their own checkout, so `X` needs them for the whole sitting: `apps.agent`, `apps.release` and `accounts.agent` in `config.json`, and the App ID of `wianvdm-gw-keeper` in `rulesets/main.json` and `rulesets/epic-branches.json`. The commit has to be on GitHub, because `ci.yml` of `T` names it.

1. Make that commit on `issue/419` in the ordinary worktree of #419, not in `X`, and push it through the wrapper.
2. In `X`: `git fetch https://github.com/wimdotgg/groundwork issue/419`, `git checkout --detach FETCH_HEAD`, then `git tag -f v0.0.419`. `X` stays on this commit until step 9.
3. Before the pull request of #419 is marked ready, revert the commit on `issue/419` in the ordinary worktree. `X` does not follow. The squash of #419 then holds neither, and the pull request keeps the commit reachable. Say this in the PR.

The install starts only after this. If `T` was already installed from the other checkout, begin again with a new repository.
