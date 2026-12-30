# Runbook: the rehearsal on a copy, and the way back (#428)

The same steps, with `T` = `wianvdm/winzelle-projects`, are the live run of #430 and #431. Where merged code differs from a command here, the code wins. Every output goes to `.artifacts/issue-428/evidence/run-1`, named after the step.

**One run, with its way back (D-208).** A second one, `run-2`, only if the first needed a repair: a change to the kit, to `project-commit.mjs`, to the decision file or to a step, without which a step would not have shown its proof. A better wording is none. The second run is section 8.

`T` = `wianvdm/gw-copy-428`. `X` = a groundwork checkout at the release tag of #427. `P` = a clone of `T`. `W` = `node scripts/agent/token.mjs exec --`, always typed in full. `D` = the folder with these papers.

**Hard stop.** A step that does not show its proof ends the run. Nothing is written to `winzelle-projects`; the fault gets a Bug issue, and #428 stays open (its AC7, AC8).

## 0. Before visit 1

1. `W gh issue view 129 --repo wianvdm/winzelle-projects --json state,url`: `CLOSED`, or the owner's recorded word that the rehearsal on the copy may run before it (`questions-for-the-owner.md`, answer 1A, with AC1 of #428 changed). Neither: stop. **For the live run (#429 to #431) only `CLOSED` counts,** unless the owner has chosen 1C. #344 closed as completed, #427, #397, #615 and #419 closed.
2. Both Apps are public (visit 1 of #419). Otherwise use its fallback, `../issue-419/runbook.md`, last section: then `X` stands on the commit that names the own Apps. `project-commit.mjs` takes both names from the installed `config.json`. Put the real name of the keeper App into 2.3, 3.2, 4.2, 5.1, 9.2 and the way back of `visits.md`, and the links of the own Apps into 1.2, 1.6, 5.3, 5.5, 7.1 and 7.2, before you send a page.
3. `X`: clone groundwork, `git checkout vX.Y.Z`, `git remote set-url origin https://github.com/T.git`, `git remote set-url --push origin no-push`. Every wrapper call in `X` now acts on `T`. Check: `git tag --points-at HEAD` prints exactly one `vX.Y.Z`.
4. Look twice on the real repository, from an ordinary checkout at the same tag:
   `W node scripts/look.mjs wianvdm/winzelle-projects --type-label type:bug=Bug --type-label type:feature=Feature --type-label type:maintenance=Chore` into `look-1.txt` and `look-2.txt`; `cmp`; compare with `evidence/look-2026-12-27.txt`. A new colliding file needs a row in `decisions.md` first.
5. The decisions are recorded. A row that the owner changes later is rehearsed again.
6. The three live rulesets as import files: `W gh api repos/wianvdm/winzelle-projects/rulesets`, then each by its number, kept as `name`, `target`, `enforcement`, `conditions`, `rules`. The agent cannot read their bypass lists; on the copy `release-tag-creation` gets nobody.

## 1. The copy, during visit 1

The page is `428/visit-1.md`; it needs no link from the agent. On "Apps in": `W gh repo view T --json owner,visibility,defaultBranchRef` says `wianvdm`, `PUBLIC`, `main`. Then:
1. In `P`, branch `issue/1`: all 191 files of the real `main`, nothing left out. One commit, `chore: copy [skip ci]`. Pull request, merged at once by the agent with `--squash --subject "chore: copy [skip ci]"`. The mark in the head commit keeps the workflows of the pull request from starting, the one in the subject those of the push. They could not pass: `PR metadata` runs its script from `main`, which is still empty. **Nobody pushes to `main` directly, here neither.** This is the only merge without checks; the page of visit 1 names it. If a workflow has started all the same, let it end and note it.
2. Tell the owner "copy is in". Before any other push they switch six workflows off (visit 1.8): `Deploy production`, `Rollback production`, `Production smoke`, `Release Please`, `Failure alert` and the check of the hosting account. That is theirs, not the agent's. Read back with `W gh workflow list --all --repo T`: all six `disabled_manually`. Without this the release workflow fails at every push, and the alert workflow opens an issue each time.
3. Labels: `W gh label clone wianvdm/winzelle-projects --repo T --force`, which only reads there; then all 35 equal by name, colour and description.
4. Issues, at most 5 a minute, in this shape and with invented texts: #a open, Feature, a parent (as #90); #b and #c open, `type:maintenance`, children of #a (as #103), each with sections of their own in the text; #d open Feature with #e and #f below it; #g and #h closed; one with an empty text.
5. An open pull request from a branch `old-work`. Dependabot reads its file on the copy and may open real pull requests there; leave them alone and use them as the example for #154. The project's own `PR metadata` lets Dependabot through (green on #154 and #155, read on 2026-12-30); red on the copy is a finding. If none comes, name that gap.
6. **Steps 3 to 5 wait for "visit 1 done":** the six workflows are off and the three rulesets of the project are imported (visit 1.8 and 1.9). Until then nothing else goes into the copy.
7. Read back the rules, then export (section 2) as `before`.

8. **Read back visit 1** before the install: six workflows `disabled_manually`; three rulesets active and equal to the files in Downloads; the environment `main` with one branch rule and the variable name; merge commits allowed. Not readable for the App: the secret, `GATE_MODE`, the squash message, auto-merge, the bypass lists. The owner or the visiting agent says what the pages show.

## 2. Exports, the same command every time

```
W gh issue list --repo T --state all --limit 500 --json number,title,body,state,labels,parent > issues.json
W gh label list --repo T --limit 200 --json name,color,description > labels.json
W gh api repos/T/rulesets > rulesets.json          # then each by its number
W gh repo view T --json visibility,squashMergeAllowed,mergeCommitAllowed,rebaseMergeAllowed,deleteBranchOnMerge > settings.json
W gh workflow list --all --repo T --json name,path,state > workflows.json
W gh release list --repo T --limit 100 --json tagName,isDraft,publishedAt > releases.json
W gh api "repos/T/deployments?per_page=100" > deployments.json
sha256sum *.json > SHA256SUMS
```
Compare issues with `node D/tools/compare-issues.mjs before.json after.json --except N,M`: by number, new issues listed apart. A plain `diff` fails as soon as a new issue exists. Two exports of the real project on 2026-12-27 were equal: 81 issues.

Not in these exports, because the agent App cannot read it: comments, bypass lists, auto-merge, the default squash message, secret and variable names. The owner reads them before (visit 6) and after; write the answers as `settings-owner.txt` beside the export.

## 3. Install (agent)

**After answer 2B,** from here to the end: before every merge, the install and the reverts included, the agent asks the coordinating session and merges only on the owner's yes for that pull request and head. Where a step says "the agent merges", this comes first.

1. `W gh label create type:epic --repo T`, `type:spike`, `size:S` and `size:M`, each with a description. The first two are needed by the install, the sizes by the first task of section 4: `gw on` creates labels only after Gate has passed a pull request.
   Then Look twice on `T`, in `X`, with all five `--type-label` pairs of `decisions.md` 4c; `cmp`. Expected: equal, `BLOCKED` by the three ruleset names and nothing else (AC5).
2. The setup issue: created with `W gh issue create --repo T` and the labels `type:maintenance` and `area:repo`. `gw start` does not work there (F15).
3. `node scripts/gw.mjs install T --clone P --issue S --label type:maintenance --label area:repo` in `X`. It writes `.artifacts/adoption/<owner>-<repo>.json`.
4. Fill in `files` and `leaveOut` from `tools/recommended.json`, `typeLabels` from `decisions.md` 4c. The same command twice: equal previews. Compare the list "Files with a decision" with `decisions.md`, row by row.
5. The same with `--write`. One pull request, one commit of the agent App.
6. On its branch, in a clean clone of `T` with `npm ci`: `node D/tools/project-commit.mjs <X>/.github/groundwork/templates/pull-request.md`, with `--merge ask` after the owner's answer 2B and `--limits 1500/30` after 4B (none of them after 2A and 4A), then the project's formatter on the changed files, then `npm run verify`. It stops when a sentence it replaces has changed: repair the script, never by force. It may have written some files by then, so take them back before the next try: `git restore .` in that clean clone. Commit and push through the wrapper. A comment on the pull request lists the 11 files with their rows.
7. In the same clone the shipped tests, once per run: `node --test --test-reporter=tap "scripts/**/*.test.mjs" > OUTPUT` (`npm run verify` leaves them out). The option is needed: without it the next script prints nothing, even when a test failed. `node D/tools/failed-files.mjs OUTPUT` lists the failing files. Compare with `428/claim-notes.md`: another file is a finding.
8. `Verify` and `PR metadata` are green. On the copy the agent merges (after answer 2B: with the owner's yes); on the real project only the owner does.

**Proof:** `git diff --name-status BASE MERGE` shows only added files and the 10 changed ones of `evidence/rehearse-git.txt`; issues equal except the setup issue; rulesets, settings, releases and deployments equal (deployments of `main` by Gate jobs left out, section 7); labels: four more. After it Look twice again, the same way: 10 unreadable lines instead of 7. The three new ones are about `gate-sweep`; answer them from the code.

## 4. Gate, then the rules

1. In `P`: `git fetch origin && git switch main && git merge --ff-only origin/main`; `scripts/agent/claim.mjs` is there. Create a Chore from `.github/groundwork/templates/chore.md` with `W gh issue create --repo T` and the labels `type:maintenance`, `size:S`, `area:repo`; no parent. `next` offers it, `claim` takes it. A small pull request without a protected file, through the worker loop of `P`, reviewed by a second top-level session: `CONTRIBUTING.md` says that groundwork's block in `AGENTS.md` holds. Its check `Gate` says `passed`. Without it `gw on` refuses.
2. `Verify` green and `Gate` still red for more than a few minutes: GitHub did not start `gate.yml` after `ci`. Note the times; the hourly run repairs it.
3. In `X`: `node scripts/gw.mjs on T --name release-tag-creation=release-tag-creation --name release-tag-immutability=release-tag-immutability --create-labels`. Three files, and the seven labels that are still missing. Under "merge settings to change by hand" it may list `allow_update_branch`, `allow_rebase_merge` and `delete_branch_on_merge` (seen in #419): record them; nobody changes one without a row in `decisions.md`. Copy them to the owner's `Downloads/gw-copy-428/`.
   Its way back names the three `groundwork-` rulesets; one line says that the two tag rulesets of the project stay on. Never disable those.
4. Only if the owner chose groundwork's release App (question 3 of `questions-for-the-owner.md`). With "your own App stays" there is no such pull request; then the task that teaches Gate to trust that App has to be released before #428 starts, or stop here.
   The release pull request, through the whole worker loop: a Chore of its own as in 1, `claim`, evidence, State, `gh pr ready`, review by a second session. It changes three lines in `release-please.yml`: environment `main`, `KEEPER_APP_CLIENT_ID`, `KEEPER_APP_KEY`. The file is protected, so Gate stays red with exactly one reason, `approval-protected`, until the owner approves in visit 2. Another reason: repair it before you send the link.
5. **Visit 2.** On "off": read that `groundwork-main` is disabled and the others active; write "read".

## 5. Drill

1. `GATE_SWEEP_LANES` stays unset (D-148). Read the log of the newest `gate-sweep` run: it names no lane.
2. **A second run only:** it has to make two new issues. If it takes those of run 1, their markers were not removed (section 8): stop, because it would pass without testing.
3. In `X`: `node scripts/gw.mjs drill T --name release-tag-creation=release-tag-creation --name release-tag-immutability=release-tag-immutability`, the same names as `gw on` got, again and again as its output says; up to 90 minutes for the missing signal. The two pull requests that merge go through the worker loop with a second session, which reviews. **Plan one more session for the second of them:** `claim` refuses it to a session that holds another draft, and the session of #428 or #431 holds its own (seen in #419).
4. The repair F2 is in the draft of #615 since 2026-12-28: "3 of 3 required status checks are expected." counts when `main` requires three checks. In both refused merges `Verify` and `PR metadata` are missing, because both drill commits have `[skip actions]`. Save each answer word for word.
   **The second of the two merges, the one that removes the file, needs text under `## Release notes` in its body** (`docs/adopt.md`, "The drill"). **It is merged with `--squash` and with those notes, word for word, as `--body`,** because the project writes only the title into a squash by itself. The first merge gets no text. Without the notes step 6 stays "not proven", with a different text it says FAILED; the merge cannot be undone, and the drill starts anew with new issues (seen on the copy, 2026-12-30). Run the drill after each merge, also between the two: it names what the next one needs.
   The missing signal: 30 minutes after "ready" a full sweep by hand, `W gh workflow run gate-sweep.yml --ref main --repo T`, because the schedule may take hours. Nobody touches the pull request in between.
5. "passed", then compare: issues equal except the setup issue; the drill issues are listed as new.

## 6. Pick up one old issue

1. Take #b. A second run takes #c, because a picked-up issue is no longer on the list of old ones.
2. `node scripts/gw.mjs pick-up --issue N --size S --sections FILE` in `P`: preview, then the command it prints.
3. Compare with `--except S,N`. In #N only the text and the size label changed, every old line is still there, the parent is the same.
4. `next` offers it, `claim`, a small pull request, review, merge, `release N --merged`; closed as completed.

## 7. The way back

**When:** a drill step says FAILED and is not repaired the same day; an old issue differs; a release, or a deployment of another environment than `main`, appears that nobody made; Gate blocks work and cannot be repaired. On the copy: always, at the end of the run. A "deployment" of the environment `main` written by `gate.yml` or `gate-sweep.yml` is not one: until the release with the repair (D-218) GitHub writes one for every Gate job (84 on the copy). Steps 1 and 2 are visit 5.1; before a second run they are visit 3.

Order matters: as long as `groundwork-main` holds, the revert itself needs Gate.

| | Who | Step | Proof |
|---|---|---|---|
| 1 | Owner | `groundwork-main`, `groundwork-epic-branches`, `groundwork-issue-branches` to **Disabled**. No other ruleset | Agent reads: three disabled, the project's three active |
| 2 | Owner | Delete the repository variable `GATE_MODE`. **Not before a second run on the copy:** there it stays, because that run needs it, and without the files nothing reads it | The next hour starts no `gate-sweep` job |
| 3 | Agent | If the release pull request has merged: revert it first. Owner takes the App off the bypass list. On the copy the owner does that together with steps 1 and 2, before the revert: its release workflow is switched off, so nothing can release in between, and one stop is enough | `release-please.yml` equals the export |
| 4 | Agent | Close open groundwork pull requests that are not merged; take nothing else back | List |
| 5 | Agent | Revert the install merge: branch, pull request with one `Closes #N` for an issue made for it, `type:maintenance`, `area:repo` | `Verify` and `PR metadata` green, because the check runs from `main`, where it still passes over the agent App |
| 6 | Owner (copy: agent) | Merge it | `git diff --name-status BASE HEAD` shows only later work of the project |
| 7 | Agent | Copy: delete the 11 labels that this run added, then compare. Real project: they stay until the owner says otherwise | Rulesets equal, apart from the three disabled ones. Settings: copy equal; real project equal apart from the merge settings that visit 7.3 changed, until the owner has done B5. Labels: copy equal; real project equal apart from exactly the 11 added ones |
| 8 | Agent | Issue export, `--except` the picked-up one | "unexpected: none" |
| 9 | Owner | Uninstall both Apps there, delete the environment `main` | Only when the project stays without groundwork |

The picked-up issue keeps its new text: the old one is in it, whole and last. To restore it, put back the text from the export.

Tried here on 2026-12-27 with a local origin, twice, with later work on `main`: after the revert only the later work is left (`evidence/rehearse-git.txt`).

## 8. At the end, and a second run

- **Only before a second run,** after visit 3: in `X` rename the decision file, because the head has moved. Then, **before the export of run 2**, remove line 1, the marker, from the text of both drill issues of the first run (`W gh issue edit N --repo T --body-file FILE`); both belong to the agent App. They still hold the records of run 1, and the second drill would pass without testing. In visit 3 the owner has deleted the three disabled rulesets, or the second import cannot be tried ("Name must be unique"). New setup issue. If the repair is in the kit, `X` first moves to the release that has it. Then sections 2 to 7 again, with visit 4 in the place of visit 2.
- `gw on` in a second run accepts the pass of Gate from the first. So run step 4.1 again and note its result.
- At the end: the outputs of the drill and the comparisons, and `SHA256SUMS`, go to the pull request of #428; then "proof saved" in visit 5. Of the exports only the hashes: attach no issue export, also not of the copy. After "proof saved" and the owner's "deleted": delete `X`, `P` and the folder in Downloads.

## What the rehearsal proves, and what not

| Proves | Does not prove |
|---|---|
| The project's own files, checks and rules live together with ours | A real release and its deployment: those workflows are off on the copy |
| Import, Gate, drill and pick-up on a personal account | That the hosting side ignores a push: only the dashboard shows it |
| The way back, once, with later work in between | The project's bypass lists and secrets: not readable |
| Old issues stay byte for byte, seen by the agent App | Behaviour with 81 real issues and their history; the copy has nine |
| | Real Dependabot pull requests after On |
| | That every step works a second time: the way back and the pick-up are shown live once (D-208). The git part of the way back was tried twice here |

## 9. When Gate of groundwork itself fails during this stage

The project is not touched by it: its Gate runs from the files on its own `main`. Its own way back is section 7. No step of this runbook falls back to the old checks of groundwork.

Only the records of #428 to #431 and syncs go into `epic/334` during this stage. So:

1. **First choice: wait and repair.** Hold the open PRs into `epic/334`. A standalone Chore on `main` repairs Gate, by "Broken Gate" in `docs/overhaul/cutover-gate.md`; Gate runs from `main`, so `epic/334` needs nothing.
2. **The old checks on `main`:** the way back in the same file works at once, because `main` keeps the old jobs until #440. It takes one approval of the owner, for the run.
3. **The old checks on `epic/*`:** not at once, because #397 has taken the jobs out of `epic/334`. The steps:

| | Who | Step | Proof |
|---|---|---|---|
| 0 | Agent, owner | The run of point 2: `apply-settings` with `{"requiredChecks":"old"}`, approved by the owner. It writes the old three checks into **both** rulesets, `epic-branches` too. From here no PR into `epic/334` can merge until step 3 | Agent reads the old three checks, App 15368, in both |
| 1 | Agent | Reopen and claim #397, `git revert SQUASH_OF_397` on its branch, PR into `epic/334`. Another session reviews it | `verify`, `security`, `scripts` and `settings-plan` green. `Check` is red there, and `PR metadata` and `pr-size` are green without having judged: their scripts come from the base |
| 2 | Owner | Approve that head; ruleset `epic-branches` to **Disabled** | Agent reads `disabled` |
| 3 | Agent | Merge that one PR | `git diff` against the commit before #397 shows later work only |
| 4 | Owner | Ruleset `epic-branches` to **Active**. That changes no check: the old three stand in it since step 0 | Agent reads `active` and the old three checks |
| 5 | Agent | Update every open PR into `epic/334` from its base | One run of each old job that judged |

No exception is needed while the ruleset is off. While Gate still answers, do step 1 under Gate and before step 0: the owner's size exception and three integrity exceptions, for `docs/spec.md`, `scripts/agent/plan-lint.test.mjs` and `scripts/groundwork/repository-files.test.mjs`, and no ruleset goes off.

Stage 6C stops while this lasts: a release or a drill of the project does not start before Gate of groundwork decides again. Tried on 2026-12-28 in a scratch clone (`drafts/stage-6d/tools/way-back.sh`): no conflict after five commits of this stage, and the tree of before #397 plus those commits. [GAP: claim of a reopened #397 was not tried.]
