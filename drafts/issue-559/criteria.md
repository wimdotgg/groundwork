# #559 feat(inbox): show Gate and sweep state (S4B-7b)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

The owner's `inbox` says when the sweep is down or GitHub cannot be reached, and shows Gate's state and the next action for every PR it lists. `gw status` says the same, because both use the same code.

## Touches

- `scripts/human/inbox.mjs`
- `scripts/human/inbox.test.mjs`
- `scripts/human/status.mjs`
- `scripts/human/status.test.mjs`
- `scripts/human/fixtures/status-world.mjs`
- `docs/spec.md`
- `AGENTS.md`

## Acceptance criteria

- [ ] AC1 `inbox` prints a `sweep-down` notice before its sections when the sweep is missing, failed or older than `staleHours`, and none while Gate is off, while a run is fresh, or for a cancelled run that is not the only kind left. "inbox empty" never stands beside a notice.
- [ ] AC2 When GitHub cannot be read, `inbox` prints the `github-unreachable` notice and exits 1, in text and with `--json`. `gw status` keeps every part it could read.
- [ ] AC3 Each PR that `inbox` lists shows Gate's state and, when it is refused or has no result, the next action. `gw status` shows the same text for the same PR. While Gate is off, nothing about Gate is shown.
- [ ] AC4 Existing orphan, protected-approval, release and alert sections keep their behavior, no text from GitHub reaches the terminal with control characters, and the command only reads.
