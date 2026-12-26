# #564 feat(rules): require Gate only where Gate has passed a pull request (S4B-12)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

A repository gets a ruleset that requires Gate only after Gate has passed a pull request there. Until then it keeps the old required checks, and the output says what the next step is. Without this, no pull request could merge in a new or updated project.

## Touches

- `scripts/groundwork/gate-rules.mjs`
- `scripts/groundwork/gate-rules.test.mjs`
- `scripts/groundwork/apply-settings.mjs`
- `scripts/groundwork/apply-settings.test.mjs`
- `scripts/groundwork/check.mjs`
- `scripts/groundwork/check.test.mjs`
- `scripts/groundwork/bootstrap.test.mjs`
- `scripts/groundwork/admin-run.test.mjs`
- `scripts/lib/settings.mjs`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 In a repository where the keeper has not posted a passing `Gate` or `Gate (epic)`, `apply-settings` and `bootstrap` apply both branch rulesets with the old three checks from GitHub Actions and every other rule as in the files. The output names the rulesets, the reason and the next step. A shadow result, a refusal, or a check of that name by another App does not count.
- [ ] AC2 Once the keeper has passed a pull request there, or a live ruleset already requires Gate, the files apply as they are. A repository never goes back to the old checks because old results are gone.
- [ ] AC3 When a file requires Gate from an App other than the organization's keeper, the run stops before its first ruleset write and names both numbers and both files.
- [ ] AC4 `check` compares with the rulesets that `apply-settings` would apply, so a project without Gate is not reported as drift.
- [ ] AC7 One approved run of `apply-settings` with `{"requiredChecks":"old"}` puts the old three checks back in a repository whose live rules require Gate. It needs no result of Gate and no pull request, and a later run without the argument requires Gate again.
