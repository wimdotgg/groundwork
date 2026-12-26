# #578 feat(kit): hold the Gate rules back in projects and give one setup order (S4B-12b)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

A kit update never brings a project the Epic ruleset that requires Gate before the project itself requires Gate. A new organization follows one setup order in all three places, and its first release PR can merge.

## Touches

- `scripts/kit-update.mjs`
- `scripts/kit-update.test.mjs`
- `scripts/owner/steps.mjs`
- `scripts/owner/steps.test.mjs`
- `.claude/skills/groundwork-setup/SKILL.md`
- `docs/setup.md`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 While the project's `rulesets/main.json` does not require `Gate`, or is missing or unreadable, `kit-update` leaves `rulesets/epic-branches.json` unchanged or absent when the incoming file requires `Gate (epic)`. The output lists it as skipped, with the reason and the next step. In every other case the file is written as before.
- [ ] AC2 `docs/setup.md`, the setup skill and the wizard give the same order: old checks first, the first release, the keeper, one PR that Gate passes, then the second `apply-settings`. A test compares the three.
- [ ] AC3 No text tells the owner to delete the release key before the keeper has it, and the wizard does not offer it.
