# #395 chore(rules): switch rulesets and settings to Gate (S4B-8)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

The repository's declarative `main` and `epic/*` rulesets name keeper `Gate` as the sole required merge result while every legacy job still runs. The PR first records the clean shadow run and read-back, and live cutover remains a separate owner-applied task.

## Touches

- `.github/groundwork/rulesets/main.json`
- `.github/groundwork/rulesets/epic-branches.json`
- `.github/groundwork/settings.json`
- `.github/groundwork/config.json`
- `docs/setup.md`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 A comment on this PR holds the drill repository's agent-recorded clean shadow run and working judge evidence, with run URL, head/base observations, the drill seed commit and the shadow mode as written in the drill's own copy; no commit that changes a ruleset file is older than that comment. The evidence comes from the agent's run, without an owner reply block.
- [ ] AC2 Before the ruleset commit, that comment records PR `#333` as waiting for #426 and recovered in #389. Nothing is applied to this repository in this task.
- [ ] AC3 The declarative `main` ruleset requires only keeper-authored `Gate` using the recorded keeper App identity, while retaining code-owner review, stale-review dismissal, resolved threads, `strict_required_status_checks_policy: false`, squash-only merging, the merge queue, deletion/non-fast-forward/linear-history rules, and CodeQL.
- [ ] AC4 The `epic/*` ruleset likewise requires only the keeper's `Gate (epic)`, while retaining strict freshness, `do_not_enforce_on_create: true`, no merge queue, no code-owner review on children, squash plus merge-commit support, and deletion/non-fast-forward protection.
- [ ] AC5 Settings/config migration is accepted by the loader already on the base, introduces no new top-level `settings.json` key, preserves `legacyEpics`, lists under `checks.required` the check names that `verify`, `security`, `scripts` and `settings-plan` report on a current PR, and leaves this repository's `GATE_MODE` unset; the drill remains shadow until #396 and live activation belongs to #389 (B20).
- [ ] AC6 Documentation orders the drill apply/read-back in #396, landing in #426, live export/check/apply/read-back in #389 and old-job removal in #397; the PR diff leaves `ci.yml`, `pr-metadata.yml`, and every legacy job definition intact (B10).
