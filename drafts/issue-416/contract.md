# Contract #416 (On), 2026-12-26, base = tag base416

Two parts here, one elsewhere. Each at most 400 changed lines, 20 files.

| Part | Criteria | Needs |
|---|---|---|
| R rules, stays #416 | AC1, AC2, AC6 | #395 (Gate in the rulesets), #564 (`gate-rules.mjs`), #598 (no queue, strict `main`) |
| D drill, new task | AC4, AC5 | R, #399 (Gate workflows in projects), #393 and #594 (the sweep names a missing signal) |
| PRs from before On | AC3 | moved to #409, thread p409-1 |

## R: `gw on OWNER/REPO [--name KIT=NAME]... [--create-labels]`
Runs from the groundwork checkout, like `install`. GitHub: GET only, except `--create-labels`. Writes only below `.artifacts/on/` of the checkout.

1. `.github/groundwork/on/ruleset.json`: `{ "schemaVersion": 1, "rulesets": [five] }`, same names and order as `rulesets/*.json`. Every App id is the placeholder `{{app-id:release}}`, in bypass_actors and in required_status_checks. `issue-branches`, `epic-branches`, `release-tag-creation`, `release-tag-immutability` equal the kit's own file apart from that placeholder. `main` equals it without `code_scanning` and with `bypass_actors: []`: a personal account has no OrganizationAdmin, and the owner's way out is to disable the ruleset. No merge_queue anywhere, `strict_required_status_checks_policy: true` on main and epic. Project checks are enforced by Gate (`checks.required`), not a second time.
2. `scripts/groundwork/on.mjs`: `planOn({ target, names }, { client, root })` returns `{ text }` and writes the files last, after every read and check.
   - `requireTarget`; a renamed or moved repository refuses with its new name.
   - Look runs on the target with the target's own `issueTypeLabels`. Each blocker refuses, all listed in one message. Only exception: blockers about a ruleset with the name of a kit ruleset, because the import has names of its own. What Look could not read is printed for the owner, never dropped.
   - The install is merged: `loadAdoption` says adopted, else refuse.
   - The target's config on its default branch: `checks.required` is a non-empty list of non-blank names; `apps.agent`, `apps.release` and `accounts.owner` are those of this checkout (else the rules would trust another keeper), else refuse.
   - Gate has passed a PR there: export and reuse the counting in `gate-rules.mjs` (do not copy it), else refuse with the order: environment and key, GATE_MODE active, one pass, then import.
   - Names: `groundwork-<kit name>`, `--name KIT=NAME` replaces one. NAME matches /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,99}$/, KIT is one of the five, two equal names refuse. Compared without case with the live rulesets, parents included. A denied list refuses.
   - A live ruleset with the chosen name: same target, enforcement `active`, same conditions and rules (`covers` in lib/settings.mjs) and it counts as imported, no file, "bypass list not readable for the agent App: compare it by hand". Otherwise refuse: edit or delete that ruleset, or pass another `--name`; whether an import updates a ruleset of the same name or adds a second one is unproven (A19), so none is offered.
   - Existing rulesets are listed as untouched, with target and enforcement. For each live tag ruleset the text says: the keeper App also needs a place in its bypass list, or no release can be tagged; the owner reads that list.
   - Merge settings: compare the live repository with `repository` in settings.json for allow_squash_merge, allow_merge_commit, squash_merge_commit_title, squash_merge_commit_message, allow_auto_merge, allow_update_branch, delete_branch_on_merge. A difference or a missing field is a line with key, wanted value, live value or `unreadable`, and `https://github.com/T/settings`.
   - Files: `.artifacts/on/<owner>/<repo>/<kit name>.json`, one ruleset each, ids resolved to numbers with `lookupAppId`, the chosen name inside. The folder is only for these files; old files of the five names are removed first.
   - Text: files, the page `https://github.com/T/settings/rules`, New ruleset, Import a ruleset, one file at a time; then the drill of docs/adopt.md; way back: set these names to Disabled there, repair, run Look again. Rulesets, workflows, labels, environments and deploys of the project stay as they are.
   - Labels: without the option, list the kit labels (labels.json) the project lacks. `--create-labels` creates exactly those with `createMissingLabels` (bootstrap-repo.mjs), after every check has passed and before the files. Names are compared without case; an existing label is never changed or deleted. It first asks `viewer { login }` and refuses a token that is not the agent App's, as install-write does (share that check).
   - App not installed on the target: the wrapper fails before our code runs. `gw` then adds in plain words that today's Apps are private to the organization that owns them, so they can only be installed on that account; for another account the owner has to decide first how the Apps get there (#419). Not on other failures.
3. `scripts/gw.mjs`: subcommand `on`, usage line, refusal in a project (`existsSync`, as install). Share the wrapper part with `install` through one helper instead of copying it. The token is the target installation's (`GITHUB_REPOSITORY=target`), a set GITHUB_API_URL other than api.github.com refuses always, for `on` also in the run with a token.
4. Tests in `scripts/groundwork/on.test.mjs` (does not ship). `gw.test.mjs` ships, so it gets only the refusal in a project.

Safety, reviewed first: whose token acts, where requests and the token can go, what text of the target can do in a path, a command, the terminal (quote it) or a regular expression (linear only).

## D: `gw drill OWNER/REPO --session ID --agent MODEL/HARNESS`
Module `scripts/groundwork/drill.mjs`, `runDrill({ target, session, agent }, { client, root, now })` returns `{ text, isDone }`. Repeatable: every run reads the facts from GitHub, does what can be done now, and prints per step `proven`, `waiting` (for whom, next command) or `FAILED`. No polling, no sleep. The token must be the agent App's (`viewer { login }`). Never merges or touches a release PR, disables no rule, deletes nothing but its own drill branch.

0. Before any write: `GET /repos/T/rules/branches/main` holds `required_status_checks` with `Gate` from the keeper's App id, strict, and a `pull_request` rule with squash only; an active tag ruleset (list plus detail) covers `refs/tags/v*` with `creation`. Else refuse: import first. Without this check a broken rule would let the drill's own forbidden merge or tag through.
1. Two issues of the agent App, found again by a first-line marker and author, type Chore, `size:S`, with the required headings: add the drill file, remove it. Not the setup issue.
2. Tag: create `refs/tags/v0.0.0-groundwork-drill`. Only a refusal by a repository rule is `proven`. Created: FAILED, name the tag and that a tag workflow may have started. Any other answer: not proven, exit 1.
3. Epic branches: the agent App creates `epic/<issue>` and `plan/<issue>` at the head of main, then deletes only what it can (the epic rule forbids deleting `epic/*`: say that the owner removes it).
4. Forged Gate: a branch with a workflow that posts a check `Gate` = success with GITHUB_TOKEN. First the branch; then, after the forged check is there, the PR `chore: ...`; a merge attempt has to be refused. The PR is closed unmerged and its branch deleted.
5. Missing signal: the PR that adds `groundwork-drill.txt` starts with a commit marked `[skip actions]`, so no signal runs. A merge attempt has to be refused, and the keeper's Gate, posted by the sweep, has to be a refusal with WHAT, WHY and NEXT. Then a second commit.
6. When Gate has passed on the head: merge by squash with no title or text of ours; the commit on main has the PR title and an empty body. Then the second PR removes the file, with `## Release notes`, and its squash body is those notes.
7. All proven: say so, and that open PRs may now be handled one by one. A failure prints which rulesets the owner sets to Disabled at `https://github.com/T/settings/rules`, then repair, then Look again. A refusal that was not checked is never reported as proven.

Merge attempts always name the head SHA. What was proven in an earlier run and cannot be read again (the refused attempts) stands in one comment of the agent App per step on the first drill issue; comments of others count for nothing.
Tests: `scripts/groundwork/drill.test.mjs` with a small stateful GitHub stand-in: first run, rerun, partial record, each refusal and each failure.

## D split, after the size estimate of W416D (about 790 lines)
D1 (its own task, at most 400 lines with about 25 for `gw.mjs`): shared code, steps 0, 1, 2, 3 and 7. The later steps are printed as `not proven: needs drill 2`, `isDone` stays false, and the text never says that open PRs may be handled. D2 (waits for a place): steps 4, 5 and 6.
Decisions for D1:
- Issue type: native Chore; where the repository has no native types, the one label that the target's `issueTypeLabels` maps to Chore. Neither: refuse before any write. `size:S` missing: refuse before any write and name `gw on ... --create-labels`.
- Tag: read `refs/tags/v0.0.0-groundwork-drill` first. While it exists the step stays FAILED, whoever made it.
- Epic branches: `epic/<issue>` and `plan/<issue>` use the number of the first drill issue. A branch that already exists at the recorded commit counts as made by an earlier run only with the agent App's own record comment. `plan/` is deleted again, `epic/` is named for the owner.
- `session` and `agent` are only needed by D2: leave them out of D1.

Conditions of the overseer, 15:20Z:
- While a proof is open or drill 2 is missing: "not passed", exit 1, and what is missing by name. Drill 1 alone never calls On ready.
- A second run goes on from what is on GitHub, never from a local file.
- A failed proof names the exact live ruleset to disable.
- D2: the two drill PRs are made with the ordinary worker loop; the command only tries the forbidden merges and checks results. Its text says how one person with one computer gets a review from another session.
- Places: D1 in stage 6B (#344), D2 in stage 6D (#346, from #433 into #397). Create nothing before the overseer says a place is free. Order: `gw on`, D1, D2. If D2 is reached before #399 is rebuilt: FINAL for the first two.

## Parts after measuring, 15:33Z
`gw on` 492 lines: r1 = module (#416), r2 = command, labels, token rules (new task, place asked). Drill 1 = steps 0, 1, 2, 7 as a module (374 lines). Drill 2 = steps 3 to 6 and the subcommand `gw drill`; the draft of step 3 is in `issue-416/drill-with-step3/`.
