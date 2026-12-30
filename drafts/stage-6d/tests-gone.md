> Since 2026-12-28 #437 is not planned: it moved into #436 with all its criteria (D-163). Where a file here says #437, read "the commits of #436 after the first".

# Tests that go, and where each proof stands afterwards

For the owner's integrity exception: one line `integrity-exception: PATH` per file in the approving review, not the label (D-200). The files are what Gate's own rule refuses, asked with `node tools/exceptions.mjs CHECKOUT FROM TO JUDGE`; the numbers are of 2026-12-26 with the drafts. Every single test name with its line: `tests-gone.txt`.

## #397

| File | Proved | Proven afterwards |
|---|---|---|
| `scripts/ci/protected-labels.test.mjs`, `fixtures/protected-labels.json` | A label of the owner put on by somebody else is taken off again | Such a label never counts: `lib/trust.test.mjs`, `gate/requirements.test.mjs`. The label itself now stays visible |
| `scripts/ci/check-results.test.mjs`, `fixtures/check-results.json` | `Check` is red when one job is red | `gate/checks.test.mjs`: Gate waits for each name in `checks.required` |
| `scripts/groundwork/check.test.mjs`, 8 tests | 1: the event policy is declared. 7: rulesets, merge settings, `ci.yml`, `gate-sweep.yml` | 1: goes with its object. 7: moved unchanged to `repository-files.test.mjs`, only the half about the job `Check` is gone |
| `stubs/setup.test.mjs`, 1 test | No name of ours in a stub | Moved unchanged |
| `fixtures/pr-metadata.json`, 36 cases | When `no-issue` counts: the freshness rule | Goes with its object. An exception of the owner is bound to the exact head: `gate/requirements.test.mjs` |
| `ci/pr-size.test.mjs`, 1 test | `no-issue` lifts no size limit | Goes with its object |
| `gate/metadata.test.mjs`, 2 tests | Old and new policy agree on every fixture | Every fixture now runs through Gate itself in `ci/pr-metadata.test.mjs`, and each refusal must have a row. **Weaker in one point:** the comparison also held the exact list of refusals, warnings and `details` of the two policies side by side. With one policy there is nothing to compare, and the fixtures ask only for the refusals they name. So a refusal too many on a case that fails anyway, or another text in `details`, is no longer noticed there. Closing it means the full list in each failing case, about 130 lines; #397 decides |

## #434

| File | Tests | Proved | Proven afterwards |
|---|---|---|---|
| `admin/request.test.mjs` | 22 | Requests of an admin run, and the push probe | Goes with its object. The push probe has no live successor: `live-rules.mjs` only reads the rules in force |
| `owner/setup.test.mjs`, `owner/steps.test.mjs` | 69 | The wizard under the owner's login | Goes with its object |
| `admin-run.test.mjs` | 90 | Token only after approval, masked, revoked; exact grants | Goes with its object: no admin token exists any more. The agent's own token: `agent/token.test.mjs` |
| `selftest.test.mjs`, `selftest-probes.test.mjs`, `script.test.mjs` | 44 | The throwaway repository and one-off scripts | Goes with its object. See "What the removed runners did" in `map.md` for V3 and V16 |
| `create-issue-types.test.mjs` | 12 | Creates and renames issue types | Goes with its object. That a type is missing: `look-rules.test.mjs` |

## #436

| File | Tests | Proved | Proven afterwards |
|---|---|---|---|
| `bootstrap.test.mjs`, `bootstrap-repo.test.mjs`, `bootstrap-pass2.test.mjs`, `setup-epic.test.mjs` | 140 | A new repository from the template, in two passes | Goes with its object. The new way: `install-*.test.mjs`, `on.test.mjs`, `drill.test.mjs` |
| `app-token.test.mjs` | 24 | The admin token is exactly what was asked for, else revoked | Goes with its object. The agent's token: `agent/token.test.mjs` |
| `apply-settings.test.mjs` | 42 | Writes settings and rulesets, never with Gate before Gate works | Goes with its object: no code writes them. "Never before Gate works": `on.test.mjs`, `gate-rules.test.mjs` |
| `check.test.mjs`, the rest | 22 | The table of the check | The comparison itself: `lib/settings.test.mjs`, `gate/drift.test.mjs` |
| `stubs/setup.test.mjs`, the rest | 6 | The setup epic is a valid plan | Goes with its object |

`scripts/look-files.test.mjs` loses no test: it stops opening `admin-run.yml` (#397).

**Lost, if #397 does not move them first:** the seven tests of repository files and the one of the stubs. Without them no test notices when somebody loosens `rulesets/main.json` or lets the sweep write from another job.

## #437 (its old text asked for no exception)

| File | Proved | Proven afterwards |
|---|---|---|
| `bootstrap-tree.test.mjs`: 35 tests before, 26 after (the rule counts 10 gone, 1 new) | 1: `scripts/owner/` stays out of a project. The others: the old way to adopt | The path is gone. Adopting: `install-tree.test.mjs`, `install-merge.test.mjs` |
| `gate-rules.test.mjs`: 8 tests before, 6 after (the rule counts 7 gone, 5 new) | The old checks stay until Gate has passed a PR | That a refused, waiting, shadow or foreign check is no pass, and that a failed read is no answer, is asked of `countUnpassed` itself. "The old checks stay" goes with its object |

## #440

| File | Goes | Proven afterwards |
|---|---|---|
| `fixtures/pr-metadata.json`, 7 cases | The Epic lacks a valid `accepted` | `lib/epic-plan.test.mjs`, `gate/metadata.test.mjs` "every unread or unapproved fact refuses" |
| `gate/metadata.test.mjs`, `gate/judge.test.mjs` | The landing from `issue/L`, its two exceptions, the label | Goes with its object. A landing from `epic/E`: `gate/landing.test.mjs`, "#571 AC6" |
| `agent/next.test.mjs`, `human/inbox.test.mjs`, `lib/issue-model.test.mjs`, `lib/config.test.mjs` | Readiness by label, the key `legacyEpics` | Readiness by plan in the same files; the key is refused as unknown |
| `lib/settings.test.mjs` | A ruleset name as text for `--args` | Goes with its object |

`gate/landing.test.mjs` keeps every rule. Three cases go with their object: two said that the own task L is left out, one that an Epic in `legacyEpics` needs no list of tasks. Such an empty value is now refused like any other unreadable list.
