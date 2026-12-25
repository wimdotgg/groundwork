Proposed text for docs/setup.md:225 (replaces the paragraph on the first update):

A project's first update to a release runs its old `kit-update.mjs`. Releases up to `v0.11.1` have a version that deletes the project's own ignored files under `.claude/skills/groundwork-setup/`, overwrites ignored files under kit paths, adds groundwork's own `legacyEpics` and `checks` to `config.json`, and skips `rulesets/epic-branches.json`. Copy `scripts/kit-update.mjs` from the new tag and commit it on the issue branch first, then run the update.
