# #415 feat(adopt): build additive install PR generator with per-file decisions (S6A-5)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

With `--write`, `gw install` turns the previewed plan into one commit on `issue/N` and one install PR in the project. It never writes to the project's default branch and applies no live setting.

## Touches

- `scripts/groundwork/install-write.mjs`
- `scripts/groundwork/install-write.test.mjs`
- `scripts/gw.mjs`
- `scripts/gw.test.mjs`

## Acceptance criteria

- [ ] AC1 Only `--write` writes, and only after every check of the preview has passed again on fresh data. A moved head refuses before the first write.
- [ ] AC2 The agent App pushes the commit of #576 to `issue/N` of the project and opens one PR to its default branch, with the previewed text and the labels given with `--label`. The push goes to the project on github.com with the token of the App, whatever remote or rewrite rule the clone has.
- [ ] AC3 A rerun after an interruption goes on from what exists: the local commit, the pushed branch, or the open PR, whose missing labels it adds when it has none at all. It makes no second commit or PR. Any other content on the remote `issue/N`, and a closed or changed install PR, refuses with its name or URL. It never forces or deletes a branch.
- [ ] AC4 A refused or failed push or PR leaves nothing half done on GitHub but the branch or the PR it names, and the next run goes on from there.
- [ ] AC5 It writes nothing to the default branch, issues, existing labels, settings, rulesets or deploys, and does not merge its own PR.
- [ ] AC6 Existing `buildBootstrapTree` and legacy bootstrap behavior remain valid until Stage 6D removes them; their tests pass unchanged.
