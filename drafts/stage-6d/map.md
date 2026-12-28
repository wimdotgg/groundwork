> Since 2026-12-28 #437 is not planned: it moved into #436 with all its criteria (D-163). Where a file here says #437, read "the commits of #436 after the first".

# Map: who still needs what stage 6D takes away

Read on 2026-12-26 on `epic/334` db512a5 ("epic"), and on the same commit with the drafts of #399, #594, #404, #598, #601, #590, #405, #406, #409, #416, #604, #605, #425 and #408 on top ("drafts"). `imports-epic.txt` and `imports-drafts.txt` hold every import and path name; `node tools/imports.mjs CHECKOUT` makes them again.

**No file that stays imports a file that goes**, on either tree. The drafts add no import either; their one new path name is in `scripts/kit-update.test.mjs` (`admin-run.yml` as test data). What does break stands here.

## Must change before or with the deletion

| What goes | Who still needs it | What must happen | Task |
|---|---|---|---|
| `scripts/groundwork/check.test.mjs` (#436) | Five tests in it do not test `check.mjs`. They are the only tests of the shipped rulesets (#366, #395, #370), the merge settings (#366) and `ci.yml` (#366 AC4). The drafts of #404 and #425 add two more there, the only tests of the jobs in `gate-sweep.yml` | Move them to a file that stays, `scripts/groundwork/repository-files.test.mjs` | **#397**, before #436. `436.mjs` refuses while one is left |
| `scripts/groundwork/stubs/setup.test.mjs` (#436) | One test checks that every stub, also the ones that stay, holds no name of ours | Move it to the same file | **#397** |
| `admin-run.yml` (#434) | `scripts/look-files.test.mjs` opens the real file, so the suite is red after the second commit of #434 | One word out of that test; `434.mjs` refuses before it | **#397**, because #434 may change nothing else |
| The policy `protected-labels-events` (#397 AC7) | `check.test.mjs` "#464" requires it in the real `settings.json` | That test goes with it | #397, file missing in Touches |
| The job `Check` and `test-integrity` (#397) | `check.test.mjs` "#366 AC4" requires both in `ci.yml` | The half about `settings-plan` and the triggers stays | #397 |
| `pr-metadata.yml` (#397) | `scripts/lib/adoption.test.mjs` reads it | Read `ci.yml` instead | #397, missing in Touches |
| The five files of the old checks (#397) | `install-tree.mjs` and its test expect them in the kit and leave them out; the test reads the real repository | Take the special case out | #397, missing in Touches |
| The policy of the old check in `pr-metadata.mjs` (#397) | `scripts/ci/pr-size.mjs` judges every Epic pair with it, so with the label `accepted`; also three test files | `pr-size` asks only for the pair contract; Gate already adds the plan (`withGatePair` in `judge.mjs`) | #397, missing in Touches |
| `check-results.mjs`, its test and fixture | Only the job `Check` runs them. No task deletes them | Delete them with the job | #397, missing in Touches |
| The label `no-issue` (D-99) | `labels.json`, `config.json`, `gate/metadata.mjs`, `pr-size.test.mjs`, the planner skill; 36 cases in the fixture of `pr-metadata` | Goes with the freshness rule | #397, missing in Touches |
| The environment `admin` (#437) | `scripts/lib/settings.test.mjs` takes it from the real settings; `scripts/human/inbox.mjs` looks for its approvals | Own test data; the inbox knows only `production` | #437, both missing in Touches |
| `scripts/owner/setup.mjs` (#434) | Two deny rules in `.claude/settings.json` | Dead rules, take them out | #437, missing in Touches |
| `CONTROL_PATHS` (#437) | `scripts/look-tree.mjs` and its test keep their own copy | Change both lists together | #437, missing in Touches |
| The setup stubs (#436) | `stubs/README.md` goes to every new project and names the "Project setup" epic and "setup task 03" | One sentence out | #437, missing in Touches |
| `stubs/setup/epic.md` (#436) | **#419 AC9** writes the first Epic of an installed project from it | The drill of #419 can use it. The guide that #419 writes must not name the path; it can point to `.github/groundwork/templates/epic.md` | **#419** |
| `apply-settings` through `request.mjs` (#434, #436) | "Gate in a project" in `docs/setup.md`, new with **#399**, uses it twice, and `kit-update` sends every updated project there before it deletes a file | Every project that needs that way has finished it before #440 lands; #438 rewrites the steps for On and the import by the owner | **#397 AC10** (inventory), #438 |
| `legacyEpics` (#440) | `next.mjs`, `judge.mjs`, `read-epic.mjs`, `landing.mjs`, `inbox.mjs`, `status.mjs`, `kit-update.mjs` and 20 test files and fixtures, three of them in Touches | See `sizes.md` | #440 |

## Left without a caller

After #436 nothing calls these; only tests do. `node tools/dead-exports.mjs BEFORE AFTER` lists them.

- `gate-rules.mjs`: `rulesetsFor`, `oldRulesets`, `asksForOldChecks`, `wayBackNotice`. On (#416) uses only `assertKeeper`, `countUnpassed` and `requiresGate`. Their tests asked through `rulesetsFor`, so `437-b.mjs` asks the two functions themselves.
- `bootstrap-tree.mjs`: `adoptTreeEntries`, `settingsFiles` and the two `ADOPT_` lists.
- `lib/settings.mjs`: `rulesetNameLiteral`.

#436 stays a pure deletion; #437 takes the first two, #440 the third.

## Has to stay, although it looks dead

- `KIT_PATHS` in `scripts/kit-update.mjs` keeps `protected-labels.yml`, `pr-metadata.yml` and `scripts/admin/`. An update deletes only files under these rows, so without them the old files stay in every project.
- `KIT_EXCLUDED_PATHS` and `.claude/skills/groundwork-setup/` in `CONTROL_PATHS`, as #437 AC2 says.
- The support for `actions.eventPolicies` in `lib/settings.mjs`: a project keeps its own `settings.json`, which an update never writes, and the loader refuses what it does not know.

## What the removed runners did, and what does it afterwards

| Did | Afterwards |
|---|---|
| Rulesets | the owner imports the files that `gw on` writes (#416, #604) |
| Labels | `gw on --create-labels` (#604); nothing deletes foreign labels any more |
| Issue types | the owner, by hand; Look names a missing type and its page (`look-rules.mjs`) |
| Repository, security and Actions settings, environments | the owner, by hand; the drift report names each difference and its page (#425) |
| `GROUNDWORK_READY` and `DEPLOY_ENABLED` | **nobody.** Without the first, `release-please.yml` never runs in a new project. The drift report shows it, but no guide of the new way names it. #438 has to, or the end of `gw on` |
| Push to `main` tried and refused (`request.mjs probe`) | `live-rules.mjs` (#604) reads the rules in force and the drill (#605) tries a forbidden tag; nothing tries a push any more |
| Selftest probes V3, V11, V16 on a throwaway repository | V11 (tags): the drill of #605. V3 (a second claim of one branch) and V16 (a forced push to `issue/*`): the recorded runs in spec 19, never again live |

## Found in the drafts

- **#409 breaks on #594.** `GATE_LINE` in `look-files.mjs` lists the lines of Gate's own workflows. `gate-sweep.yml` gets new ones with #594, #404, #598, #425 and #405. So the test "#409: Gate's own jobs are no deploy" fails with the drafts, and Look would call our sweep a deploy, a blocker for On where a workflow that a push can start reaches it. Repaired in the rebuilt draft of #409 (`issue-409/`, 2026-12-27): it knows the lines of all five, and #425 has nothing to add.
- **#399, #405:** `review-queue.mjs` loads Gate late since #399, and #405 adds plain imports of Gate. Whoever merges second makes them late too.
