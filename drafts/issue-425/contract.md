# Contract #425: settings drift report

Binding for writer and reviewer. The live issue #425 (AC1 to AC6) wins; decisions marked D are taken by this session.

## What
`node scripts/gate/sweep.mjs drift`, a new job `drift` in `gate-sweep.yml`, compares the settings files on `main` with the live repository and keeps one issue up to date. New module `scripts/gate/drift.mjs`; `sweep.mjs` only gets the command.

## Tokens (AC1)
- Reads of live settings: only with `KEEPER_TOKEN`, minted in that job with `permission-actions: read`, `permission-contents: read`, `permission-issues: read`. An absent token is passed as `''`, so the client refuses it (as in `post.mjs`).
- The issue: only with the job's `GITHUB_TOKEN` (`contents: read`, `issues: write`). D: author is `github-actions[bot]`, so the keeper token stays read-only, `issue-format` skips the issue, no workflow starts from it, and `gw status`/`inbox` already lists it under "Alert issues".
- `drift.mjs` wraps the keeper client: `request` with any method but GET throws before anything is sent.

## How often, and modes
Every sweep (hourly, `gate-sweep` concurrency group, so two never overlap). `off`: nothing. `shadow`: job summary and log only, no issue. `active`: also the issue. Drift ends with exit 0; a failed read other than 403/404 throws, so nothing is written from half a picture. The report changes no Gate result: live rules and Gate block what they block.

## Rows
Results: `match`, `differ`, `missing`, `extra`, `deferred`, `unreadable`, and exactly `not ours`.
- Base: `compareStates` with `readLiveState(..., { environmentNames, eventPolicies: true })` through the wrapper, `readSignals` through the plain keeper client, `resolvePlaceholders`.
- **Unreadable per field, the part A18 can change; one table in `drift.mjs`:** requests that hide one field, not a section: `vulnerability-alerts`, `automated-security-fixes`, `code-scanning/default-setup` (section `security`), `environments/NAME/secrets` and `.../variables` (section `environments`, field `NAME.secrets`, `NAME.variables`). When such a request ends in 403 or 404 (thrown or returned), the wrapper notes the field and answers empty; afterwards every row with that key or below it becomes `unreadable`, live `null`; if there is none, one row for the field is added. A 404 on `vulnerability-alerts` can mean "off" or "not allowed", so it is unreadable. Any other 403/404 makes the whole section unreadable (lib behaviour). No list of expected-unreadable fields is hardcoded: whatever the token gets decides.
- An unreadable section without declared items, and what an unreadable list section (`teamAccess`, `variables`, `environments`, `labels`, `rulesets`) may hold beyond the declared, gets one row: key `(anything not declared)`, `unreadable`.
- An App ID placeholder that cannot be resolved (`SettingsError`): that ruleset's `bypass_actors` row is `unreadable`, never differ or match.
- One undeclared top-level rule parameter gives one row: `differ` stays, its `extra` twin (the one with a non-null `desired`) goes. Only in the drift report; `settings-plan` keeps both (test #366 AC5).
- **Foreign names,** shared helper in `settings-plan.mjs`, used by both: live names of labels, rulesets, environments, variables, teams, and secrets/variables of a declared environment that no declaration covers. `not ours`, name only, no value, no advice. A second ruleset with a declared name, or a name that differs from a declared one only in case, is `differ` with "one of each name; the owner decides which one stays".
- Workflows (drift only): `GET actions/workflows`. Control repository: all files are groundwork's, only paths outside `.github/workflows/` are `not ours`. Project: not `isKitPath` -> `not ours`, by path. 403/404: `unreadable` row.
- `GATE_MODE` comes from the job's environment: always listed under variables as `not ours` unless declared, also when variables are unreadable (note D-99). Once only.

## Issue
Marker `settings-drift`. Found by `creator=github-actions[bot]`, state all, no PR, author checked again, `hasMarker`; the lowest number wins. The text is a pure function of the state: no time, no run link.
- same text -> no write. None and nothing for the owner -> no write. None and rows for the owner -> create.
- changed text -> one PATCH of `body`. With it `state: open` when a row for the owner is not in the old text; `state: closed` when no row for the owner is left; else the state stays. So the owner closes it after checking the unreadable rows, and only something new opens it again. No comments.
- "Rows for the owner": `differ`, `missing`, `extra`, `unreadable`.

## Text
Same text in job summary, log (through `inert`) and issue. Export the function that builds `{ kind, what, why, next }` or the like, so the test runs `assertVoice` on it.
1. `## Settings drift`, then `WHAT:`, `WHY:`, `NEXT:`. WHAT counts drift and unreadable. NEXT starts with "Ask the owner to". Says once that closing the issue is right after the check and that it opens again for something new.
2. Import steps, only when a ruleset row is `differ`, `missing` or `extra` (see below).
3. Table of rows for the owner: section, key, desired, live, result, page link. Drift first, then unreadable.
4. "Nothing to do": rows `deferred`, `not ours`, `match` as section, key, result.
Cells: `quote()` from `guidance.mjs` with `|` replaced by `¦`, so mentions, links, HTML and table breaks stay inert. Longer than 60,000 characters: whole lines are left out at the end, with a line that says how many.
Never in the text: a secret value (only names exist), `apply-settings` or another admin command, a deletion hint for `not ours`.

## Pages (name, path below the repository)
repository: Settings → General, `settings` (keys `security_and_analysis.*`: the security page); teamAccess: Settings → Collaborators and teams, `settings/access`; security: Settings → Advanced Security, `settings/security_analysis`; actions: Settings → Actions → General, `settings/actions` (`eventPolicies.*`: Settings → Actions → Policies, same link); variables: Settings → Secrets and variables → Actions, `settings/variables/actions`; environments: Settings → Environments, `settings/environments`; labels: Issues → Labels, `labels`; rulesets: Settings → Rules → Rulesets, `settings/rules`; workflows: Actions, `actions`.

## Import steps (AC4)
History: written before A19 was answered. GitHub refuses a name that exists; the steps to use are in `claim-notes.md`, "The import steps".
1. Settings → Rules → Rulesets, open the ruleset, **⋯** → **Export ruleset**. Keep the file: it is the way back. (Not when it is missing.)
2. The file: link per drifted ruleset to `REPO/blob/main/.github/groundwork/rulesets/NAME.json`, "Download raw file". A file with an App ID placeholder: name the text to replace and the resolved number.
3. **New ruleset** → **Import a ruleset** → that file → **Create**.
4. What you see: one ruleset of that name, Active. Two: delete the older one, exported in step 1. GitHub refuses the name: open the ruleset and set the values from the table instead.
5. Undo: delete the imported one, import the exported file.
Other rows: open the linked page and set the desired value; the undo is the live value in the row.

## Files and size (limit 400 lines, 20 files; aim 385)
`scripts/gate/drift.mjs` (new), `scripts/gate/drift.test.mjs` (new), `scripts/gate/sweep.mjs`, `scripts/ci/settings-plan.mjs`, `scripts/ci/settings-plan.test.mjs`, `.github/workflows/gate-sweep.yml`, `scripts/groundwork/check.test.mjs` (workflow test: it does not ship). `ci.yml` needs no change: `settings-plan` already writes its details to the job summary without a keeper secret (AC6). `lib/settings.mjs` stays: its section-level 403 behaviour is pinned by tests.
The job `drift` stands between `plan` and `sweep`, so that the #404 test in `check.test.mjs`, which splits the file by job, keeps reading `act` alone.

## Known limits
Undeclared Actions event policies are not listed. Values of undeclared variables are not shown. A18: if the App lacks one of the three read permissions the token step fails and the job is red; nothing is reported then.
