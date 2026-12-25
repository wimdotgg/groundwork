## Outcome
A prepared fallback signal can use `pull_request_target` if GitHub starts no signal run for the `pull_request` event.

## Serves

## Scope
Add only the prepared fallback `signal.yml`. Open its PR only when the runbook classifies the first failure as the fallback case.

## Touches
- `.github/workflows/signal.yml`

## Acceptance criteria
- [ ] AC1 The branch adds only `signal.yml`, byte-identical to the prepared `signal-target-fallback.yml` with LF line endings.

## Verification plan
Compare the workflow with the prepared file kept with task wimdotgg/groundwork#380, inspect `git diff --stat origin/main...HEAD`, and run `node --test "scripts/**/*.test.mjs"`.

## Risk
medium: `pull_request_target` changes the signal event; the workflow has empty permissions and runs no head code. Rollback is to close the PR or revert the file.

## Context
The owner will see this PR only if the first signal needs the documented fallback. It applies after the fixture merge and then requires an update from `main`.
