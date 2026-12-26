# At CLAIM 401: read again, then rebuild

`drill/setup.diff` is **out of date on purpose**: base, `F4`, `bootstrap-sha`, the two variables. Do not apply it. `drill/.github/` and `drill/rulesets/` are the current new files.

## First step: the fourth review round

Granted by the overseer on 2026-12-26, once: Kimi (k-pro) reads the repair in Cleanup 3 of `stage-5.md` (the way back when the keeper cannot post), together with the review of the rebuilt `setup.diff` and of everything about the environment `release` and `GROUNDWORK_READY`: `sitting.md` 1.3, 1.4, visit 3 and "Taking everything back"; `stage-5.md` preparation 2, 0.2, 10.8 and Cleanup 2; `stage-6.md` A18; the sums in `clicks.md`. **Until it has passed, the owner gets no page of this sitting.** The rebuild below comes before it, because both go into one review.

## Read again, in this order

| What | Where | Why |
|---|---|---|
| Is #396 closed as completed, and its PR merged | issue, PR #611 | Nothing starts before |
| `main` of the drill, open PRs, armed or queued PRs, open issues | the drill | Base of S; every practice PR must be closed |
| Rulesets: IDs, names, one per name, every rule | the drill | `<OLD-MAIN>`, `<OLD-EPIC>`; the two files for `back` |
| A19: updated in place, twice, or refused | `docs/overhaul/cutover-gate.md` | Which of three lines stays in 2.1 |
| Bypass list of `main` as the owner saw it | same record | Must equal `1-main.json` |
| `gate.yml`, `gate-sweep.yml`, `gate-sweep-pr.yml`, `gate-signal.yml`, `ci.yml` of the drill and of `epic/334` | both | The mode lines, the stand-in token, new jobs or permissions since #395 |
| `apps.release`, `legacyEpics`, `checks.required`, limits | `config.json`, both | Gate's rules for S, X, Y and R1 |
| The edits p396-1 used last: `drill-edit-395.diff`, `drill-tests-395.diff`, now with `judge.test.mjs` | `drafts/issue-396/` or its record | S has to take back all of them |
| Every test that names the release App, the mode or the client ID: at least `requirements`, `sweep`, `workflows`, `judge` in `scripts/gate/`, `check` in `scripts/groundwork/` | the drill | `judge.test.mjs` is new against the old S, so 15 files may become 16 |
| Rulesets files and `settings.json` of `epic/334` (#608, #612, #614 merged since) | `.github/groundwork/` | `1-main.json` and `2-epic-branches.json` must match them; main without queue and strict, as #401 asks. `main-with-queue.json` is a copy of today's file, for a failed A8 |
| `version.txt`, manifest, tags, releases | the drill | 0.11.2 and 0.12.0 on the page and in the runbook |
| `release-please-config.json`, `release-please.yml` | the drill | `bootstrap-sha`; the release job still wants `GROUNDWORK_READY`, the environment `release`, `RELEASE_APP_CLIENT_ID` and `RELEASE_APP_KEY`, and its runs still end skipped. On 2026-12-26 the file equals `epic/334` |
| Environments of the drill | the drill | None on 2026-12-26; visit 1 creates two |
| Is there a branch `release-please--*` already | the drill | Its old heads would count as seen by the owner |
| `uses:` pins of checkout, setup-node, create-github-app-token, release-please | `epic/334` | The probe files use the same SHAs |
| `scripts/gate/clean-update.mjs`, `scripts/lib/approval-view.mjs` | `epic/334` | The 15 minutes and the sync rule of the runbook |
| The App's permissions | `GET /apps/wimdotgg-release` | Today: Contents, Issues, Pull requests write, Metadata read |
| `main` of `groundwork` and its pins | `groundwork` | `KIT_SHA` of A15; today ea455381 |

## Rebuild

1. Merge F4 in the drill. Note the commit of `main` before it.
2. On the new `main`: take the five Gate and rules files, `config.json` and the tests from `epic/334`, then put back `GATE_MODE: active` (`gate.yml`, `gate-sweep.yml`) and the literal client ID (`gate.yml`, `gate-sweep-pr.yml`). In `gate-sweep.yml` the `if` of `plan` loses `vars.GATE_MODE != ''`.
3. Tests that change with it: in `workflows.test.mjs` the expected client ID, the expected mode line and `count(GATE, 'vars.')` is 0; in `sweep.test.mjs` the `if` of `plan`.
4. Add `drill/.github/` and `bootstrap-sha`.
5. Full suite in two groups side by side, `sh scripts/verify`, actionlint, zizmor, size and integrity. Then the fourth review round (above): the diff and Cleanup 3.
6. Only after that review has passed: fill the links of `sitting.md`, keep one name line, post the note `issue-401-note.md`, then the page.
7. Both records stay under 400 lines together when filled in: 384 now. Results replace `pending` in place; raw output becomes a link.
