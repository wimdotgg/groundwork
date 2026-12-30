# What was tried, and what was found

**The newest state is the last part, "Tried again on 2026-12-30".** Where a number in the first tables differs, the last part counts.

2026-12-27, 20:06Z to 21:00Z. Nothing was written to GitHub.

**Kit:** `epic/334` bb712135 plus the whole row of `drafts/334` bc3651b (#404 to #615, #425 last), final tree `be013abbd286`. All 26 trees equal `trees.md`. #401 and #408 are not in it. All trials ran first on the older row (tree `4ca65898a008`) and gave the same results. The tag `v0.12.0` was local.
**Project:** public clone of `wianvdm/winzelle-projects`, `main` at e1606ee7. Look ran live, GET only. Install, On and pick-up ran against recorded real answers, with two labels and a setup issue added by the stand-in (`tools/standin.mjs`).

## Results

| Trial | Result |
|---|---|
| Look twice, live | Equal bytes. `BLOCKED (5 blockers, 7 unreadable)`: no type Epic, no type Spike, three rulesets with our names. On 2026-12-26 it was 10 blockers; the false alarms and the merge queue are gone |
| Look with the labels `type:epic` and `type:spike` | 3 blockers, the three ruleset names. They stay for good, because the project's rulesets stay. `gw on` passes over them |
| Install without those two labels | Refused: "the target has no label type:epic". They have to exist before the install |
| Install, first run | 24 collisions, each with its possible words (`decisions.md`) |
| Preview with `keep` everywhere, with every `merge`, with every `add-beside`, and as recommended | 199, 203, 211 and 201 files; each preview twice the same. Nobody but the owner owns a protected path with `merge`; with the other two, 31 protected paths have no owner |
| Project's checks on the installed files | **Fail**, see F1. With the project commit: format, lint and types pass, its build passes, and all tests but one. That one also fails here on the untouched project (5 seconds are too short on this computer) |
| `gw on` | Refuses without `checks.required`, refuses until Gate has passed one PR, then writes five files, or three with `--name` for the two tag rulesets. No write to GitHub |
| Way back, git part, twice, local origin, with later work on `main` | Only the later work is left; without it the tree equals the one before the install |
| Pick-up preview of #103 and #133 | Both work, type `Chore` from `type:maintenance`, parent stays, nothing written |
| Release handed to the keeper App (3 lines) | Look says the same before and after |

Not tried, because it needs GitHub: `--write`, both Apps on a personal account, the import, Gate live, the drill, a release.

## Findings

**Repair before the release of #427**, because every project with rules of its own meets them:

| | Finding | Proof | Repaired by |
|---|---|---|---|
| F2 | **The drill can never say "passed" in this project.** It counts a refused merge only when GitHub names `Gate`. With several checks missing GitHub answers with a number. The project's `main` requires `Verify` and `PR metadata`, and with Gate that makes three; the drill's commit has `[skip actions]`, so all three are missing | Real answer in `docs/overhaul/log.md`: "3 of 3 required status checks are expected." `NAMES_GATE` in `drill-merges.mjs` does not match it | **#615, before its claim**: count "N of N required status checks are expected" when N is the number of all checks that the live rules of `main` require. The text is in `issue-corrections.md`. **In the draft since 2026-12-28**, with the live count from #604. Not seen live yet |
| F2b | #419 would not notice: its small project has no ruleset of its own | `issue-419/runbook.md` | #419: one ruleset of the project's own that requires `test`, imported in visit 3 (about 5 clicks) |
| F5 | **A kept PR template breaks every claim.** `claim` fills `.github/pull_request_template.md` of the project. With the project's own there is no `Closes #N`, no State, no Evidence and no session | `tools/5-claim-template.mjs` | Settled by the claim task: `claim` never reads the project's template. The project commit puts the three questions into `.github/groundwork/templates/pull-request.md` and lists it in `kept-files.json`. |
| F7 | **The way back that `gw on` and the drill print can name the project's own rulesets.** With `--name release-tag-creation=release-tag-creation` `gw on` lists that name under "set these names to Disabled". A failed step of the drill names every ruleset that requires a check on `main`, so also the project's `main` | Output `evidence/on.txt`; `gateRulesets` in `drill-merges.mjs`, read, not run | Repaired in the drafts on 2026-12-28 (D-165): the way back names a ruleset only when it begins with `groundwork-` and is one of the names of this run. The visits still name the three rulesets that may be disabled |

**Settled by the project commit** (`tools/project-commit.mjs`, second commit of the install PR; its size today: last part):

| | Finding | Proof |
|---|---|---|
| F1 | The install PR cannot merge as `gw install` makes it. The project's `Verify` checks all files: 172 of ours fail the format check, lint finds 17 errors, and its test runner takes 67 of our test files and finds no tests in them | Run on the installed tree |
| F4 | The project's required check `PR metadata` refuses groundwork's PRs. `claim` sets no labels, and an Epic landing closes no issue | The project's own check, run with five of our PRs: only the install PR passes |
| F6 | No Epic could be built. `Verify` runs only for PRs into `main`, and Gate wants it on every PR into `epic/E` too | `ci.yml` there; Gate: "Required check `Verify` has no run on the current head" |
| F6b | `gate.yml` starts again when the workflow `ci` ends; the project's is called `CI`. Not known whether GitHub tells them apart. If it does, Gate answers only at the next hourly run | Read, not proven; the commit writes `ci` |

F1, F4 and F6 belong as three sentences in `docs/adopt.md`, best with #419: a project with its own format, lint or PR rules needs such a commit.

**Needs a decision of the owner** (`decisions.md`):

| | Finding | Row |
|---|---|---|
| F3 | **After On the project cannot release any more.** Gate trusts only the keeper App for release PRs. The project's own release App counts as an unknown author: `closing-ref`, `branch-name`, `state-section`, `approval-adoption`, `review-footer`. So the recommendation in #429 (keep the project's own App) does not work with today's code. Shown with Gate's own test and the other name | Q2 |
| F10 | **The first picked-up issue may not exist.** #129 has to be closed first. After that only #90, a parent, and #103, a checklist by hand without code, are open. Neither can have a PR | Q7 |
| F10b | **#129 is open with 21 of 21 sub-issues open**, last change 2026-11-30. Stage 6C, stage 6D and the end of #334 wait for it | Q8 |
| F13 | The owner cannot approve a PR of their own. After On their own PRs that touch protected paths cannot merge; an agent opens them | Q1 |

**Texts of the issues** (`issue-corrections.md`): F8 `release.mode: existing-pr` exists in no code. F9 priority labels cannot be told apart from groundwork's. F11 Look cannot read secret names, so it names none. F14 as soon as `GATE_MODE` is `active`, Gate writes a check and a comment on #154 and #155.

**Known, only to plan for:**
- F12: the project allows no merge commits. Syncs into an Epic branch need them; its `main` stays squash only by its own ruleset.
- F15: `gw start --type Chore` cannot create an issue there: it asks GitHub for the native type, and the project has only Task, Bug and Feature. The agent creates it with labels. A small task for later.
- F16: some of our shipped tests fail inside the project, because they read files it keeps: list in `428/claim-notes.md`. No workflow of the project runs them.
- F17: the drill leaves the branch `epic/<issue>`, which only the owner can delete, with `groundwork-epic-branches` disabled for that moment.
- F18: on the same copy a second run of the drill would read the first run's records and pass without testing. The runbook removes the marker lines first.

## Seen live in #419 (2026-12-29), in the small project `gw-fresh-419`

| | Finding | Where it goes |
|---|---|---|
| L1 | A project's own rule for the text of pull requests turns Dependabot's PRs red too (PR 9 there). The second commit of the install lets through groundwork's two Apps only. Here the rule is `PR metadata`, and it is required on `main`: red, it holds an update that Gate has passed | **No problem here, read on 2026-12-30:** the project's script lets Dependabot through by its label and account, and `PR metadata` is green on #154 and #155. No question to the owner |
| L2 | `gw on` lists `allow_rebase_merge` too under "merge settings to change by hand", when rebase merging is allowed, beside `allow_update_branch` and `delete_branch_on_merge`. `visits.md` 1.4 and 7.3 change none of the three; 7.3 says "Leave the rest" | **Settled on 2026-12-30:** in the real project rebase merging is off and merged branches are deleted, so only `allow_merge_commit` has to change; `allow_update_branch` is not readable for the App. A new copy has GitHub's own defaults, so there the list is longer |
| L3 | One session cannot do both PRs of the drill while it holds another draft PR: `claim` refuses a second task | `runbook.md` 5.3; #428 and #431 plan a second session before they start |
| L4 | 18 installed tests failed there. #638 and #639 repair that before the release, so no installed test is expected to fail here (D-185, D-190) | `428/claim-notes.md` |

## Found on 2026-12-30, read and tried on `v0.12.0`

| | Finding | Where it goes |
|---|---|---|
| N1 | **On the copy `Verify` could never be green.** It builds with `CI=true`, and the build stops without the repository variable `VITE_WEB3FORMS_ACCESS_KEY`, which a copy does not have. With the project's `main` rules imported nothing would merge, not even the install. The earlier local trial did not see it, because `CI` was not set. Tried: `CI=true node scripts/check-public-env.mjs` exits 1 without and 0 with an invented value | `visits.md` 1.7: a second variable, about 4 clicks |
| N2 | A push to `main` of the project starts a build at the hosting account, and that is no deployment: it uploads a version. The check of 2026-11-18, 16:13Z ran on a merge without a release | `decisions.md`, `visits.md` 6.2 |
| N3 | #155 is no ordinary update: one test of the project fails with the new versions | `decisions.md` |
| N4 | 15 of the last 16 changes there are larger than groundwork's limit | Question 4 for the owner |
| N5 | **The project commit hid most of a pull request's text from Gate.** The three questions of the project are written as `<...>`, which reads as HTML. Gate then counted 29 of 55 lines as hidden, State and footer among them, so no task could have passed. The commit writes these four prompts as `(...)` now and stops when it finds another `<`; the project's own page stays as it is | Repaired in `tools/project-commit.mjs` |
| N6 | `failed-files.mjs` prints nothing on Node's default output, even with a failed test. That reads like "no failure" | `runbook.md` 3.7: `--test-reporter=tap` |
| N7 | After the install Look names 10 unreadable things instead of 7. The three new ones are about `gate-sweep`, our own workflow | Expected. The session answers the three from the code and records it (AC5 of #428); nothing for the owner |

### Tried again on 2026-12-30, nothing written to GitHub

Project at e1606ee7, still its live `main`. Kit: the released tags `v0.12.0` (2021b727) and `v0.12.1` (6bbedf0a).

| Trial | `v0.12.0` | `v0.12.1` |
|---|---|---|
| The project itself | All 81 issues equal to the export of 2026-12-27 (number, title, text, state, labels, parent) | |
| Look, live | Twice equal, and equal to 2026-12-27: `BLOCKED (5 blockers, 7 unreadable)`; 3 blockers with the two new labels | Equal |
| Install without the two labels | Refused | Not repeated |
| Install, first run | 24 collisions, the same as before | Equal |
| Previews: keep, merge, add-beside, recommended | 203, 207, 215 and 205 files, 4 more than on 2026-12-27; each twice the same. 32 protected paths without an owner, unless `merge` | Equal, but for the changed files of the release |
| Project commit | 11 files, 72 lines added, 6 deleted once the project's formatter has run (`evidence/project-commit.diff`) | The same script |
| Project commit with `--merge ask` and `--limits 1500/30`, the other answers to questions 2 and 4 | Not tried | Changes `CLAUDE.md` and `config.json` only; format, lint, types pass; 2,678 of 2,678 installed tests pass. Gate's own size rule then lets 1,200 lines in 25 files through and refuses them with 400/20 |
| The project's `Verify`, with `CI=true` | Format, lint, types and build pass; workflow lint passes, without its shell part, which is missing here. One test runs into its limit of 5 seconds on this computer and passes with more time | Not repeated |
| Installed tests | 1 of 2,672 failed: N5 | 2,678 of 2,678 passed, with the repair of N5 in |
| `gw on` | Refuses twice as it should, then five files, or three with both `--name` | Equal |
| The text that `claim` writes | `Closes`, State, Evidence and the three questions; the project's own page unchanged (F5) | Not repeated |
| Pick-up preview of #103 and #133 | Works, nothing written | Equal |
| Release pull request in Gate's own code | The project's App is unknown, groundwork's App passes as a release (F3 stands) | Equal |
| GitHub's answer "3 of 3 required status checks are expected" | Counts as proof now (F2 repaired) | Equal |
| Way back, git part | Only the later work of the project is left | Not repeated |

**Commands:** every command and option of `runbook.md`, `visits.md` and the claim notes was compared with the usage text or the code of `v0.12.0`. The wrong ones are repaired here. `gw start --type Chore` still does not work there (F15).
**Size limit:** a project can set its own. Gate reads `limits` from the project's default branch, also for pull requests into an Epic branch, and an update of the kit keeps a changed value (read in the code, not run).
**Not tried, because it writes to GitHub or needs the owner:** `--write`, both Apps on the project, the import, Gate live, the drill, the pick-up itself, a release, and every page in `visits.md`.

## Found live on the copy, 2026-12-30

| | Finding | Where it goes |
|---|---|---|
| D1 | The sweep's issue "Settings drift" is wrong in an adopted project. It calls the project's own ruleset `main` drifted and describes how to import ours and delete theirs, reads `groundwork-epic-branches` and `groundwork-issue-branches` as missing although they are live, and wants nine kept labels changed. `docs/adopt.md` says "`not ours` and stay". `scripts/gate/drift.mjs` compares by the names in our files. It changes nothing by itself | A standalone Bug on `main` before #430 (D-214); `visits.md` visit 10; `430/claim-notes.md` |
| D2 | The first drill did not pass: the second merge had no Release notes. A slip in the runbook and of the session, no fault of a rule or of Gate | `runbook.md` 5; the drill ran anew (D-213) |
| D3 | GitHub starts `gate.yml` by itself after the workflow `ci` (open since F6b) | Settled |
| D5 | Every job of `gate.yml` and `gate-sweep.yml` leaves an entry under "Deployments" of the repository, because it uses the environment `main`: 84 on the copy, 28 and 56. Nothing is deployed. The project's release job has `deployment: false` and left none | Repaired by #676, out in `v0.12.3` (D-218). In an older release only a deployment of another environment counts as an alarm: `runbook.md` 3 and 7, `430/claim-notes.md` |
| D4 | N1 and F1 showed live: without the variable, and without the second commit, `Verify` is red | Settled, as planned |

