# Runbook of the agent for #419

**State 2026-12-29T13:56Z: #419 is claimed and both visits are done, so sections 0A to 5 are history where they speak of a visit, a yes or a step of the owner.** An agent did those steps on the owner's words, the key too, by an exception for that one key. Steps 1 to 5 of the drill (section 6) are proven live, and step 6 failed for a fault of the drill, which AC15 repairs (D-189); the PR of #419 says what is left.

Repository `T` = `wianvdm/gw-fresh-419` (free on 2026-12-26; check again). Save every output under `.artifacts/issue-419/evidence/`, named after the step. Where merged code differs from a command here, the code wins.

`X` = the scratch checkout of groundwork from step 0. `P` = the clone of `T`. `W` = `node scripts/agent/token.mjs exec --`, typed in full. `tools/` = `drafts/issue-419/tools/`, whose files the sitting uses as they are.
`gw.mjs` calls the wrapper itself, so it stands without `W`.

**Rehearsed without GitHub on 2026-12-28 with the merged commands** (`tools/rehearse.mjs`, results in `rehearsal.md`): the texts and refusals of steps 2, 3, 4.9, 6.2 and 6.7, and the way back of the files. Run it once more on `X`: `node tools/rehearse.mjs X OUTPUT_FOLDER`, all 38 rows `ok`, about 20 seconds. It wants the tag of step 0.2.

## 0A. Visit 1, before the claim (D-178)

Visit 1 is asked for beside visit 2 of #408, with the page `visit-1.md`, as a question of its own with its own yes; visit 2 of #408 goes first. Sections 0 to 8 wait for the claim. **The visiting agent** is the one that asked the owner (the overseer, or the session it names). It answers "created" itself.

`L` = `<worktree of p419-1>/.artifacts/look-419`, a detached worktree at `epic/334` 0eb997bf. `V` = `<worktree of p419-1>/.artifacts/issue-419/tools/visit-1.mjs`. Both commands work from any folder with Node 24. Another merge into `epic/334` does not matter: `L` stays where it is until the takeover below.

**What an agent of the App may do in `T` before the claim: read it with the two commands below, and nothing else.** They are Look and a few GETs: the repository itself, the number of repositories that the App sees, the commit of `main` and the text of the rulesets. No label, branch, commit, issue, comment, pull request, workflow run or setting, also when something looks wrong: then the owner puts it right on the page, or it waits for the claimed session. In answer A the clicks 1.1 to 1.6 are the owner's, done by an agent under their yes; that yes covers no other click.

1. **Before asking:** `Downloads/gw-fresh-419/project-main.json` is there, 422 bytes, equal to `tools/project-main.json` (put there on 2026-12-28; the folder did not exist before). `T` is still free: `node V L created` says `STOP: GitHub does not show wianvdm/gw-fresh-419`.
2. **After step 1.2 ("created"), before 1.6:** `node V L created`. About 10 seconds. In this order it
   - reads `T` through the token of `wimdotgg` and checks name, personal account, public, `main`;
   - runs the first Look (step 0.3), in `L` with `GITHUB_REPOSITORY=wianvdm/gw-fresh-419`: `node scripts/agent/token.mjs exec -- node scripts/look.mjs wianvdm/gw-fresh-419`. It has to refuse: `token: wianvdm/gw-fresh-419: no installation of this App (HTTP 404 Not Found); ...`, exit 1. The wrapper stops after one GET, before it has a token. Saved as `evidence/0.3-look-before-install.txt`;
   - prints the two links for 1.6. They come only after the refusal is saved, so 1.6 cannot overtake it. Send them to the owner as they are.

   `STOP`: send no link, and settle the reason first. "did not refuse as expected" with exit 0 means that the App is installed already: the proof is then possible only after an uninstall (1.6, Undo).
3. **After "visit 1 done", while the owner is still there:** `node V L done`. Under a minute. One Look, GET only (the wrapper's POST for its own token writes nothing in `T`), the number of repositories that the agent App sees, the commit of `main` and the text of every ruleset. Expected: `visit 1 is as expected: Look wianvdm/gw-fresh-419: BLOCKED (4 blockers, 2 unreadable)`. The four belong to an empty project: no label yet for Chore, Epic and Spike, and no test command. `STOP` names the step that is missing; the owner repairs it at once, then the same command again. Saved as `evidence/1-look-after-visit-1.txt`.
4. Write to `evidence/visit-1.md`: day and time, A or B, the answer on the Apps, the owner's words on the release App (1.6), the empty bypass list (1.5) and the reload in 1.4, the two numbers and the links. Then send the last sentence of the page.
5. **The owner makes two Apps of their own** (answer no, or 1.6 does not offer the account): after a no, run `created` as above, but do not send its links. In both cases, before `done`, set `apps.agent` in `L/.github/groundwork/config.json` to `wianvdm-gw-agent`, locally only. After a failed 1.6 ask the owner whether the two Apps of `wimdotgg` become private again, and write the answer and what the button says into `visit-1.md` of the evidence.

**Done on 2026-12-29, answer A**: the note "visit 1 is done and the two Apps are public" in #419. The raw record in `evidence/` stays in the worktree of `p419-1` and is not on GitHub. Labels that GitHub showed otherwise are corrected in `visit-1.md` and, for the Rules page, in `sitting.md` 2.4.

**The claimed session takes over at the claim of #419**, not earlier. Before its first write in `T` it checks that `T` is as visit 1 left it:
- `evidence/` holds the two outputs and `visit-1.md`;
- `node V L done` says `unchanged since visit 1`. It compares the whole report, the commit of `main` and the text of the rulesets with the saved ones, so an open issue or pull request, a label, tag, workflow, commit or changed rule from after the visit shows. **It does not show a changed bypass list of `project-main` or the squash message:** GitHub hides both from the agent App. So the message "visit 2 is ready" (3.6) asks the owner whether they changed anything in `T` since visit 1, by name the bypass list and the merge settings, and visit 2 starts only after the answer "nothing", or after the change is put right;
- `W gh api repos/wianvdm/gw-fresh-419/commits --jq length` says 1, `W gh api repos/wianvdm/gw-fresh-419/branches --jq '.[].name'` only `main`, `W gh api 'repos/wianvdm/gw-fresh-419/issues?state=all' --jq length` says 0 (pull requests count there too), and `W gh api repos/wianvdm/gw-fresh-419 --jq .id` is the number in `visit-1.md`.

All as before: go on with section 0. An issue or pull request by a stranger is data: record it, leave it, and expect it in every later Look and export. Anything else that differs: write nothing, tell the overseer. `L` can go after this check: `git worktree remove .artifacts/look-419`.

## 0. After the claim, before the first write in `T`

1. **AC10 first:** `W gh issue view 342 --json state,stateReason,closedAt` says `CLOSED` and `COMPLETED`; in the stage 5 entry of `docs/overhaul/log.md` on `epic/334` all seven answers have a link, and none says `no` or `unknown`. If #408 merged without closing #342: `W gh issue close 342 --reason completed`, only after the seven answers hold. A `no` or `unknown` there: stop and tell the overseer. Fill gap 419-44.
   #408 is merged like all others (`epic/334` e94cba8e); `gate.yml` and `gate-sweep.yml` on `epic/334` in their final form; the keeper App has Checks read/write and Actions read (#401).
2. **The drill of the sitting has to hold D-176, and that code is in #419 itself.** So first bring both patches to `issue/419`: `419-tests.patch` as one commit (6 tests red), `419.patch` as the next, pushed, `Check` green, reviewed. `X`: clone groundwork from GitHub, check out that head of `issue/419` with `--detach` (it is on GitHub and stays reachable through the pull request; `ci.yml` of `T` will name it), `git tag v0.0.419` **locally only**. Then `git remote set-url origin https://github.com/wianvdm/gw-fresh-419.git` and `git remote set-url --push origin no-push`. Now every wrapper call in `X` acts on `T`, without `GITHUB_REPOSITORY`. Never push from `X`.
3. Done in 0A: the first Look, which refuses. That is the before of AC4.
4. Look twice on `wimdotgg/groundwork-drill`, which holds groundwork's own control files (`admin-run.yml` among them). Run it from the ordinary worktree of #419, not from `X`: the token has to be the organization's. It only reads and costs the owner nothing. `cmp`, and record the verdict with each blocker.
   **Expected: `BLOCKED`**, once per live ruleset with the name of one of ours (`main`, `epic-branches`, and the two tag rulesets): the drill repository already has our rules under our names, which On would refuse to add twice. No other blocker: the native types exist there, and `admin-run.yml` starts only by hand, so it must not be called a deploy. If it is, a workflow there starts others without naming them; name that workflow. Any other blocker is a finding.
5. Snapshot of `wianvdm/winzelle-projects`, GET only, as in `docs/overhaul/conversion/look.md`: issues, labels, rulesets, workflows, pull requests, latest deployment. Compare it again in step 8.
6. Done in 0A: `project-main.json` is in Downloads.
7. **Prepared before the first write**, so that visit 2 comes soon. All of it needs the claim and nothing of the owner:
   - The pull request of #419 with everything but the gaps: code, documents, full suite, review by the other vendor, `Check` green.
   - `P` as a local folder: the files of `tools/project/`, `npm test` green, the first commit ready; it gets its remote in 1.5.
   - As files: the bodies of #a, #b, #c, #s and of the first pull request (1.5, 1.6), the seven label commands (1.4), the decisions of 3.2, the comment on the second commit (3.5), the task and its pull request text of 4.3, the workflow of 4.4, the three answers of 4.7, the Epic, its task and `docs/plans/E.md` of 5.1, and the texts of both drill pull requests (6.6), the second with `## Release notes`.
   - The second session for the reviews of 4.3 and 6.6 is started and has its order.
   - Three messages to the owner, worded and with the links that are known: "visit 2 is ready" (3.6, with the question of 0A), "ready" (4.9), "read" (5.4).

## 1. The project goes in

1. Done in 0A: the numbers and the links. GitHub documents their form under "Migrating OAuth apps to GitHub Apps"; without `repository_ids[]` a link selects all repositories.
2. `W gh repo view T --json owner,visibility,defaultBranchRef` in `X`: owner personal, public, `main`. The token came from `GET /repos/OWNER/REPO/installation`: AC4, resolved through the repository.
3. Read the list of rulesets of `T`: one, `project-main`, active.
4. Labels, with `W gh label create`: `type:epic`, `type:feature`, `type:bug`, `type:chore`, `type:spike` (a personal account has only the native types Task, Bug and Feature, read from GitHub on 2026-12-28), `size:S`, `size:M`. Without `type:chore` the drill refuses.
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

Expect exit 0, the first line `Look wianvdm/gw-fresh-419: NOT PROVEN (2 unreadable)`, no line with `[blocks: yes]`, four findings `[blocks: no]` (the labels that stand for `Chore`, `Epic` and `Spike`, and the merge queue), and under `rulesets` the line `"project-main" | target: "branch" | enforcement: "active" | source: "wianvdm/gw-fresh-419"`. Any blocker: stop; `dependency graph is off` or a merge setting was changed after 0A: ask the owner, in visit 2 at the latest. Until #426 the rows `differs` compare with groundwork's `main`: name them as such.

Unreadable for the agent App are two fields, and the owner checks both: the installation of the release App (visit 1.6) and the repository secrets (visit 2.3). Record their words. Any other row is new: say so, and add its check to visit 2 before the owner starts it.

## 3. Install (AC2, AC3)

1. In `X`: `node scripts/gw.mjs install T --clone P --issue s --label type:chore`. It writes the decision file and prints `decision file written, every collision is set to keep:`, then the six collisions with their possible words.
2. Decisions: `.gitignore` and `AGENTS.md` `merge`, `SECURITY.md` `add-beside`, `docs/README.md`, `README.md` and `.github/pull_request_template.md` `keep`. `typeLabels`: the five labels.
3. The same command: preview, save it. Moved-head proof: merge a one-line pull request in `T` between preview and write, show the refusal (`install refused`, then `the decision file has head "<old>", not "<new>"; rename it, rerun for a new one and carry the decisions over`), rename the decision file, `git fetch` and fast-forward in `P`, run again: the new file has `keep` everywhere. Carry the words and `typeLabels` over from the renamed one, and preview once more.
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
9. In `X`: `node scripts/gw.mjs on T --create-labels`. Save the output. Expected, word for word as the merged code prints it:

   ```text
   ruleset files:
     <X>\.artifacts\on\wianvdm\gw-fresh-419\epic-branches.json
     (the same for issue-branches, main, release-tag-creation and release-tag-immutability)
   to import them, the owner opens https://github.com/wianvdm/gw-fresh-419/settings/rules, New ruleset, Import a ruleset, one file at a time; then the drill of docs/adopt.md, with the same --name
   way back: set these names to Disabled at https://github.com/wianvdm/gw-fresh-419/settings/rules, repair, then run Look again
   names:
     "groundwork-epic-branches"
     "groundwork-issue-branches"
     "groundwork-main"
     "groundwork-release-tag-creation"
     "groundwork-release-tag-immutability"
   live rulesets, untouched:
     "project-main" | target: "branch" | enforcement: "active"
   merge settings to change by hand:
     allow_update_branch | wanted: true | live: false | https://github.com/wianvdm/gw-fresh-419/settings
     delete_branch_on_merge | wanted: true | live: false | https://github.com/wianvdm/gw-fresh-419/settings
   labels created:
     (16 names, from "accepted" to "autorelease: tagged")
   Look could not read, for the owner to check:
     (8 lines that begin with WHAT)
   the rulesets, workflows, environments and deploys of the project stay as they are, and its existing labels are unchanged
   ```

   The two merge settings differ because the owner left them on purpose. No `--name` here: the project has no ruleset with one of our names. Both `--name` pairs of stage 6C (`release-tag-creation=release-tag-creation`, `release-tag-immutability=release-tag-immutability`) are rehearsed: three files, and the line `left out of the names, because these are the project's own and stay on: "release-tag-creation", "release-tag-immutability"`. The eight points: what `ci.yml` calls, the code of the three workflows of Gate, deployment by `gate-sweep.yml` and by `release-please.yml` (all six in the answers of 7), the release App and the secrets (visits 1.6 and 2.3). Copy the five files to `Downloads/gw-fresh-419/` and send "ready", once, with the answers of 7 and the link for 2.6.

## 5. AC9 and the import

1. Before visit 2.6: write the Epic "Project setup" from `scripts/groundwork/stubs/setup/epic.md` with the label `type:epic`, and one task from `01-stack-and-verify.md` as its sub-issue, with the labels `type:feature` and `size:M` (`next` takes no task without a size). Create `epic/E` at the head of `main` and the pull request `plan/E` with `docs/plans/E.md`, which lists that task as `#N`; no line over 100 characters, the format rule of the project reads it. `test` runs on it, because of 3.5: save the run (F6).
2. `W node scripts/agent/next.mjs` in `P`. Expect the owner's approval of the plan as the missing step. Save it. Do not claim.
3. After the imports: read the six rulesets back, one by one with their id, and compare the five with the files. Bypass lists are not in the answer; the owner has read them. **Each of the five has to say `"current_user_can_bypass": "never"`**, read by the agent App with the ruleset's id. Without that field the drill refuses (D-176): then stop before 2.5, record the answer and tell the overseer.
4. On "off": `groundwork-main` is Disabled, the other five are active, and the rules that GitHub lists for the branch `main` still hold the one of `project-main`. Write "read". After "visit 2 done": all six active, and the five as before. That is the rollback result for AC6.

## 6. The drill, at once

1. `GATE_SWEEP_LANES` stays unset until the drill has said "passed" (D-148): a lane may merge or update the drill's pull requests before their proof is made. Read the log of the newest `gate-sweep` run of `T`: it names no lane. If it names one, stop and ask the owner to delete the variable from the environment `main`.
2. In `X`: `node scripts/gw.mjs drill T`, always without `--name`, as `gw on` ran. Exit 1 is an ordinary answer until the last run. The runs, `#A` and `#B` being the two drill issues:

   | Run | When | What changes in the output |
   |---|---|---|
   | 1 | at once | `1 issues: proven: #A adds groundwork-drill.txt, #B removes it`; `2 tag: proven: a repository rule refused to create the tag v0.0.0-groundwork-drill`; `3 epic branches: proven: the agent App created epic/A and plan/A at the head of main, and plan/A is deleted again; the owner deletes epic/A, ...`; `4 forged Gate: not proven: WHAT: Commit <sha> of drill/gate-A has no forged Gate yet. ...` |
   | 2 | after step 3 | `4 forged Gate: proven: GitHub answered 405 ... to the merge of PR #N with head <sha>` |
   | 3 | the pull request of #A is ready, with `[skip actions]` in its last commit | `5 missing signal: not proven: WHAT: The keeper has not answered yet that <sha> has no Gate result. ...` |
   | 4 | after step 5 | `5 missing signal: proven: GitHub refused to merge <sha> without a Gate result, and the keeper answered there with WHAT, WHY and NEXT` |
   | 5 | the pull request of #A is merged | `6 merges through Gate: not proven: WHAT: No PR from issue/B is merged into main yet. ...` |
   | 6 | that of #B too | `6 merges through Gate: proven: the PRs of #A and #B left the right text on main, and groundwork-drill.txt is gone`, then `passed: pull requests from before On may now be taken on, one at a time`, exit 0 |

   Until run 6 the last two lines are `not passed, missing: <steps>` and `Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"`. Save every run.
   `drill refused` with `it is not proven that ruleset <name> binds the agent App; ...`: nothing was written. Read that ruleset by its id (5.3), and go on only when it is Active and says `never`.
3. **The first thing to watch, one minute after run 1: did the workflow `on: create` start?** Nobody has seen it yet. In `P`: `W gh run list --branch drill/gate-A --json databaseId,name,event,status,conclusion`. Expected: one run `groundwork drill`, event `create`, `success`. Then read the commit statuses of that commit: one status `Gate`, `success`, by `github-actions[bot]`. Save both, then run 2.
   - Step 4 stays at `has no forged Gate yet` then, which is right. Never post a Gate by hand.
   - **A failed run:** save its log. Only then delete `drill/gate-A` and rerun the drill twice: the first run makes a new commit, the second tries it. The drill's NEXT asks the owner for that deletion; no visit is needed for it, because the agent App made the branch, no rule holds it, and the drill deletes it itself after every attempt. It fails the same way again: `BLOCKED` to the overseer with the log.
   - **No run after five minutes:** save the list, leave the branch, `BLOCKED` to the overseer with the answer. A new commit would end the same way.
   - Either way go on with 5 to 9: they do not need step 4 of the drill.
4. **What GitHub answers to the refused merges is the point of D-160.** `main` requires two checks here, `Gate` and `test`, and on both commits (forged Gate, missing signal) `[skip actions]` keeps `test` away. Three answers count in step 4 of the drill: `Required status check "Gate" is expected`, `2 of 2 required status checks are expected`, and `Required status check "Gate" was not set by the expected GitHub App`; for the merge without a Gate only the first two. Save each answer word for word (D-170).

   **When step 4 says `not proven`,** no rule is switched off and the owner has nothing to do:

   | WHAT begins with | The session |
   |---|---|
   | `Commit <sha> of drill/gate-A has no forged Gate yet` | does point 3 |
   | `GitHub answered <code> ... to the merge of PR #N` | saves the answer; the drill has closed the pull request and deleted the branch. It reruns twice for one new round: the first run makes a new commit, the second tries it. A first attempt can fail because GitHub has not worked out yet whether the pull request can merge. **After three rounds with the same answer it stops:** `BLOCKED` to the overseer with the answer word for word. The words go into the code as a reviewed repair, never around it; then a new `X`, and the drill again |
   | `Gate answered on <sha> beside the merge attempt` or `An earlier run broke off with a PR on drill/gate-A` | reruns |
   | `GitHub gave no usable answer` | waits a minute and reruns, up to three times |
   | `Branch drill/gate-A is at <sha>, and no record` or `PR #N comes from the branch of the drill` | stops: somebody else wrote there. It tells the overseer |

   The other steps of the drill go on meanwhile; "passed" needs all six.
5. The missing signal: leave the pull request of #A alone for 30 minutes after run 3, then `W gh workflow run gate-sweep.yml` in `P`, and rerun the drill when the run has finished. The scheduled sweep can take hours (D-161). If run 3 says `PR #N already has a Gate result on <sha>`, push an empty commit with `[skip actions]` and rerun.
6. The two drill pull requests that are merged go through the worker loop; the review comes from a second top-level session on the same computer. No admin App and no admin environment: 1.6 of the visit shows two Apps for `T` and no `wimdotgg-admin`; the list of environments (4.6) has no `admin`; `admin-run.yml` does not exist in `T`; no run of `admin-run` in `groundwork` names `T`.
7. AC9 and #620: merge the approved plan pull request, `next` offers the task, `claim` accepts it. Save both outputs and the body of the pull request that `claim` opened: `Closes #N`, `## Evidence`, `## State` with checkpoint 0, `## Review log` and the footer with the session are there, `## What changed` and `## How was it tested` are not. The draft claim stays as it is: `release` has no way to end a task without a merge or a question.
8. The checked release path of `T`: `release-please.yml`, skipped while `GROUNDWORK_READY` is unset. Name it; do not start it. No release PR arises in this sitting.
9. Only now the old pull request `old-work`: link it to an open trusted issue. Its branch, head and author stay.

**"not passed" with a step `FAILED`:** do not go on. The drill names the rulesets to disable; `project-main` is not among them, and when the failed step is about `main` it stands under "not named, because they are the project's own". Send the owner to the end of visit 2, repair (on `issue/419`, or as its own task on `epic/334` when it is large), new tag and new `X`, Look, `gw on`, then the owner sets the rulesets to Active, drill again.

## 7. The way back of the files

Prepare the revert of the install pull request as a branch in `P` at the merge commit (`git revert -m 1` if the owner made a merge commit), and compare the tree with the one before the install: equal in the rehearsal. It is not merged, because #434 needs the repository.

## 8. Close

1. `winzelle-projects` again, compare with step 0.5.
2. AC8: list the open sub-issues of #344 (`W gh api repos/wimdotgg/groundwork/issues/344/sub_issues`). For each: do the files in Touches exist on the current `epic/334`, are the blockers right, does the estimate still hold. Correct the issue text through `W gh issue edit N --body-file FILE` with a dated note, links with `--add-blocked-by` and `--remove-blocked-by`. Then `W node scripts/agent/plan-lint.mjs 334 --json` in the background (10 to 15 minutes); it has to exit 0. Save list, changes and output for the log.
3. Fill the gaps of `419.patch` from the evidence; then the checks of `claim-notes.md`. After `X` was made only documents may have changed: the diff of `scripts` and `.github` between the commit of `X` and `issue/419` holds nothing but what `epic/334` brought in. Otherwise run the drill once more from a new `X`.
4. Delete `X`, `P` and `Downloads/gw-fresh-419`. After the merge of #419: delete the new key of the release App by its whole fingerprint, never the two older ones, and `GATE_MODE` in `T` (the owner's yes, until 2026-12-30, 18:00Z). `T` stays until #434 has used it (its AC16), with the left-over branch `epic/15`; #434 needs a new key. The rest of the clean-up goes into any visit after #434.

## With two Apps of the owner's own

`gw install`, `gw on` and the drill read the names from their own checkout, so `X` needs them for the whole sitting: `apps.agent`, `apps.release` and `accounts.agent` in `config.json`, and the App ID of `wianvdm-gw-keeper` in `rulesets/main.json` and `rulesets/epic-branches.json`. The commit has to be on GitHub, because `ci.yml` of `T` names it.

1. Make that commit on `issue/419` in the ordinary worktree of #419, on top of those of step 0.2, not in `X`, and push it through the wrapper.
2. In `X`: `git fetch https://github.com/wimdotgg/groundwork issue/419`, `git checkout --detach FETCH_HEAD`, then `git tag -f v0.0.419`. `X` stays on this commit until step 8.
3. Before the pull request of #419 is marked ready, revert the commit on `issue/419` in the ordinary worktree. `X` does not follow. The squash of #419 then holds neither, and the pull request keeps the commit reachable. Say this in the PR.

The install starts only after this. The key is made after it, in visit 2, so none has to be replaced.
