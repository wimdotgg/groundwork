# #393 feat(gate): add missing-result recovery and inbox status (S4B-7)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

A missing signal or Gate result becomes an explicit failing Gate with a concrete recovery action, and the owner inbox exposes Gate and sweep health. Removed signals, fork approval waits, and missed events cannot be mistaken for permission to merge.

## Touches

- `scripts/gate/sweep.mjs`
- `scripts/gate/sweep.test.mjs`
- `scripts/gate/observe.mjs`
- `scripts/gate/gate-result.mjs`
- `scripts/gate/main.mjs`
- `scripts/gate/post.mjs`
- `.github/workflows/gate-sweep.yml`
- `.github/workflows/gate-sweep-pr.yml`
- `scripts/ci/fixtures/gate-sweep.json`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 For an open PR with no current-head Gate result, the sweep posts a failing keeper Gate naming the missing signal/result, why absence is unsafe, and the exact rerun or workflow-inspection next step; absence never produces success.
- [ ] AC2 Fixtures distinguish a removed signal, a fork PR awaiting approval, a crashed judge, and events missed during a GitHub outage; once GitHub is reachable, each is found without executing PR code or exposing a secret.
- [ ] AC3 Repeated sweeps update the one designed Gate observation instead of flooding comments, never revive a stale-head verdict, and leave an already valid current-head result unchanged. They judge again when the last judgement of that head was cancelled or is older than the last change of the PR.
- [ ] AC5 The specification defines one rerun for a transient fault, a tooling issue and owner question after repeated faults, and continued merge blocking.
- [ ] AC6 Shadow behavior still performs no update, merge, label, close, or rule change, and the real clean-shadow prerequisite for #395 remains visible after this repair merges.
