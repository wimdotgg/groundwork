## Outcome
The drill has local `signal` and `judge` workflows for the controlled App Gate probe.

## Serves

## Scope
Add only the two prepared workflow fixtures. Do not change drill behavior outside this probe.

## Touches
- `.github/workflows/signal.yml`
- `.github/workflows/judge.yml`

## Acceptance criteria
- [ ] AC1 The branch adds only `signal.yml` and `judge.yml`, byte-identical to the prepared fixtures with LF line endings.

## Verification plan
Compare both files with the prepared file kept with task wimdotgg/groundwork#380, inspect `git diff --stat origin/main...HEAD`, and run `node --test "scripts/**/*.test.mjs"`.

## Risk
medium: the workflows run during a controlled public drill; rollback is to close the unmerged PR or revert the two files after the probe.

## Context
The owner will see a normal Chore PR. Its checks show whether the prepared workflows pass the drill suite before the Gate sitting.
