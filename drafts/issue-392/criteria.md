# #392 feat(gate): add keeper setup and shadow sweep (S4B-6)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

A keeper-driven scheduled sweep can evaluate open PRs in shadow mode from the default branch, with credentials confined to the `main` environment. After merge, agents refresh the drill repository from `epic/334` by PR and dispatch the shadow sweep there, recording one clean run as entry evidence for #395. This repository gets its own shadow run in #389.

## Touches

- `.github/groundwork/settings.json`
- `docs/setup.md`
- `scripts/gate/sweep.mjs`
- `scripts/gate/sweep.test.mjs`
- `.github/workflows/gate-sweep.yml`
- `scripts/ci/fixtures/gate-sweep.json`

## Acceptance criteria

- [ ] AC1 `settings.json` declares a keeper environment whose only deployment ref is `main` and whose only keeper entries are `KEEPER_APP_CLIENT_ID` and `KEEPER_APP_KEY`; `GATE_MODE` is a repository variable that `settings.json` does not declare, and the settings check does not report it as drift; setup documentation gives the exact owner pages/values and no agent secret-write route.
- [ ] AC2 Given open PRs to `main` and `epic/*`, the sweep collects current heads and Gate evidence, invokes the trusted evaluators, and reports a result per PR without executing PR code; a closed or stale-head PR receives no new verdict.
- [ ] AC3 In shadow mode the sweep never merges, updates, arms, closes, or labels a PR and cannot change a required legacy check; it may post only the designed shadow Gate observation with WHAT/WHY/NEXT and a run link.
- [ ] AC4 `gate-sweep.yml` runs on schedule and explicit dispatch from the default branch, uses the widened keeper App in the `main` environment, mints a fresh token per run, and exits before secret access when `GATE_MODE` is unset; active-mode merge behavior is not implemented here.
- [ ] AC5 After this PR merges, agents refresh the drill from `epic/334` by PR, keeping `judge.yml` and a workflow named `signal` that runs on pull_request and merge_group; that PR touches `.github/`, so it needs one owner approval under the live drill rules. In the drill copy the sweep runs in shadow mode with the stand-in `GITHUB_TOKEN`, and the mode is written in that copy, not set as an environment variable. Comparison with the selected commit excludes `judge.yml`, `signal` and that drill-only edit. Agents dispatch the sweep themselves with Actions write and post the run URL plus observed clean result on this issue. The real shadow sweep posts `Gate (shadow)`, the stub judge `Gate`, so the names tell them apart. #395 must post that evidence as a comment on its PR before any ruleset edit. This repository's shadow run belongs to #389.
- [ ] AC6 The existing `ci.yml`, `pr-metadata.yml`, rulesets, and protected-label behavior remain unchanged, and no real PR is merged or blocked by the shadow run.
