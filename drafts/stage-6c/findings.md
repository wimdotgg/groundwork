# What was tried, and what was found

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

**Settled by the project commit** (`tools/project-commit.mjs`, second commit of the install PR, 10 files, 92 lines added):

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
| L1 | A project's own rule for the text of pull requests turns Dependabot's PRs red too (PR 9 there). The second commit of the install lets through groundwork's two Apps only. Here the rule is `PR metadata`, and it is required on `main`: red, it holds an update that Gate has passed | `runbook.md` 1.5; #428 looks at a Dependabot PR on the copy, #429 asks the owner if it is red, #431 for #154 and #155 |
| L2 | `gw on` lists `allow_rebase_merge` too under "merge settings to change by hand", when rebase merging is allowed, beside `allow_update_branch` and `delete_branch_on_merge`. `visits.md` 1.4 and 7.3 change none of the three; 7.3 says "Leave the rest" | `runbook.md` 4.3; #429 gives each a row for the owner |
| L3 | One session cannot do both PRs of the drill while it holds another draft PR: `claim` refuses a second task | `runbook.md` 5.3; #428 and #431 plan a second session before they start |
| L4 | 18 installed tests failed there. #638 and #639 repair that before the release, so no installed test is expected to fail here (D-185, D-190) | `428/claim-notes.md` |
