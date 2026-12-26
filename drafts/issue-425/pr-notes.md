# Notes for the claim and PR of #425

## Touches of the issue, to change at the claim (then `plan-lint` once)
Add: `scripts/gate/drift.mjs` (new), `scripts/gate/drift.test.mjs` (new), `scripts/ci/fixtures/settings-drift.json` (new), `.github/workflows/gate-sweep.yml`, `scripts/groundwork/check.test.mjs`.
Remove: `scripts/ci/fixtures/settings-plan.json`, `.github/workflows/ci.yml`. The verification commands with `sweep.test.mjs` then also name `drift.test.mjs`.
`ci.yml` needs no change: the job `settings-plan` already writes its details to the job summary and has no keeper secret (AC6).

## Decisions to name in the PR (coordinating session)
- The issue is written with the job's built-in token, so the keeper token can only read. The author is `github-actions[bot]`: `issue-format` skips it, and `gw status` lists it under "Alert issues".
- The report goes to the job summary and the one issue, not to PRs ("PR or status output", AC5). It blocks nothing.
- `shadow`: summary only. `active`: also the issue.
- The issue has no timestamps. It changes only when the state changes, and it opens again only for a row that was not there before. The owner closes it after checking the unreadable rows.
- Nothing about expected-unreadable fields is hardcoded.

## What depends on A18 and A19
- A18 (#401): the three `permission-*: read` lines of the job `drift` in `gate-sweep.yml`. If the App lacks one of them the token step fails and the job is red. Which rows read `unreadable` follows from the answers by itself.
- A19 (#396): the import steps are one constant in `drift.mjs`; their words hold whether GitHub updates, adds a second ruleset or refuses. Shorten them once A19 is recorded.

## Text for #408 (dated note, spec is not in Touches)
Spec 7.2, after "Sweep": "**Settings drift.** Each sweep also compares the settings files on `main` with the live repository, with a keeper token that can only read. It writes the result to the job summary and, in `active`, to one issue by `github-actions[bot]` that changes only when the state changes. A field the keeper may not read is `unreadable` and the owner checks it; a name groundwork does not declare is `not ours`. The report changes no setting and blocks no merge."
Spec 8.2, `settings-plan`: labels and rulesets that groundwork does not declare read `not ours` there too.

## For #389
The report works as soon as `GATE_MODE` is set. Until the owner switches the rulesets it lists `main` and `epic-branches` as drift; import step 1 tells them to wait for a passed `Gate`.

## Known limits
- The report tells the owner to wait for a passed `Gate`; it does not check that itself, because `gate-rules.mjs` (#612) is not in projects. A ruleset held back for that reason stays listed as drift.
- At most 200 rows under "Nothing to do"; a line says how many more there are.
- A failed job `plan` also skips the drift report.
- Undeclared Actions event policies are not listed. Values of undeclared variables are not shown.
- If somebody edits the issue text, the next sweep writes it again.
