# #388 feat(gate): add trusted Gate workflows and CLI off by default (S4A-5)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

Gate runs in GitHub Actions as a signal workflow without rights and a trusted workflow from the default branch, both off by default. PR code is never checked out or executed, and today's three checks stay the only ones that decide.

## Touches

- `.github/workflows/gate-signal.yml`
- `.github/workflows/gate.yml`
- `scripts/gate/workflows.test.mjs`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 `gate-signal.yml` handles `pull_request`, `pull_request_review`, and `merge_group` with no branch or path filter; its pull_request types are opened, edited, synchronize, reopened, ready_for_review, labeled and unlabeled, so a corrected PR body or label starts a new Gate run; it has no checkout, no secret access, and `permissions: {}`; it emits enough event/PR/SHA information for the trusted judge to identify the work.
- [ ] AC2 `gate.yml` runs from the default branch when `gate-signal` or `ci` completes, whatever their conclusion. It has three jobs: `mode` without permissions; `judge` with read permissions only and no environment; `post` in the `main` environment, the only job that can read `KEEPER_APP_KEY`. The keeper token gets `checks: write` and `pull-requests: write` and nothing else. Every checkout names the default branch, and no job checks out or executes PR-controlled code.
- [ ] AC3 With `GATE_MODE` unset the workflow ends green after the `mode` job: no environment is entered, no secret read, no check or comment posted. An unrecognized value fails in that job and names `shadow` and `active`. `GATE_MODE` is a repository variable.
- [ ] AC5 The workflow encodes only the A6-observed trusted-start route, including the single exact `pull_request_target` signal-path allowance if that fallback was used; no job that reads PR text and no PR copy receives `KEEPER_APP_KEY`, and every automatic write uses a newly minted keeper token.
- [ ] AC6 Judgements of one head SHA never run side by side and never cancel each other, and `post` runs and refuses when `judge` failed or was cancelled. Event values reach shell commands only through `env`. Existing `ci.yml`, `pr-metadata.yml`, both rulesets, and live `GATE_MODE` remain unchanged.
