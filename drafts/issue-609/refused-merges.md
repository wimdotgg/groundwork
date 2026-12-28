# What GitHub answers to the two refused merges of the drill (#615)

2026-12-28, p416-1. Numbers of steps are those that `gw drill` prints: 4 forged Gate, 5 missing signal.

## Which checks of the project can stand where
`[skip actions]` in the head commit holds back workflows on `push` and `pull_request` only ([GitHub](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs)); their required checks stay missing for good. `pull_request_target` and Apps that are not Actions run all the same.

| State of the project's own required checks | Step 4 before | Step 4 now | Step 5 | GitHub's answer | The drill | Test, or where it is open |
|---|---|---|---|---|---|---|
| None required | yes | yes | yes | `Required status check "Gate" is expected.` (real, #401 step 8.4) | proven | "only a refusal for want of Gate counts" |
| All missing | only in the first seconds | **always, for checks on `push` and `pull_request`** | always, same | `3 of 3 required status checks are expected.` (real, `docs/overhaul/log.md`) | proven when N is the live count | same test, 1, 3 and 4 checks |
| Waiting or running | **usual**: they start with the PR | only `pull_request_target` or another App | same | Not known word for word | not proven, unless Gate is named | same test, invented wording "2 expected and 1 pending" |
| Red | possible on a rerun | as above | as above | Not known word for word; for one check `... is failing` (GitHub's documentation) | not proven | same test, `"Gate" is failing` and an invented "1 failing" |
| All green | never seen, the drill does not wait | as above | as above | Gate alone is left, so it is named | proven | same test, Gate named beside three required checks |
| Some green, the others missing | possible | as above | as above | "2 of 3 ... are expected", inferred | **not proven, for good** | same test, "2 of 3"; open, see below |

Beside them stands the Gate of the drill itself:

| Gate on the head | GitHub's answer | The drill |
|---|---|---|
| Forged pass, nothing of the keeper | `Required status check "Gate" was not set by the expected GitHub App.` in GitHub's [documentation](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/troubleshooting-required-status-checks), **never seen live** | proven in step 4 only (D-170) |
| Forged pass beside a red one of the keeper | `Required status check "Gate" is failing` (real, #401 step 0.5) | not proven: the keeper has answered, and since D-170 these words alone do not count either, because they do not say whose Gate is red |
| Forged pass while other checks are missing too | Not known | proven only on "N of N ... are expected", `"Gate" is expected` or the sentence about the wrong App |

## Why the drill does not wait for green checks
- **Step 5:** checks that `[skip actions]` holds back never come, so waiting never ends.
- **Step 4:** the PR that starts the project's checks also starts `gate-signal`. The keeper answers before they are green, and with its answer on the head the refusal proves nothing about the forged Gate.
- So the forged commit carries `[skip actions]` as well. No check on `push` or `pull_request` and no signal start, and both steps meet the same state.

## Why the forged Gate is a commit status
- `[skip actions]` would also hold back the forging workflow on `push`. `create` is not held back, and GitHub's table for `create` does not ask for the file on the default branch, as the one for `delete` does.
- GitHub evaluates checks of workflow jobs only from runs on `push`, `pull_request` and four other events, not `create`. A check run from there could be refused under a loose rule as well, so it would prove nothing.
- A commit status belongs to no run and no suite. Without the pinned App it would count.
- **Proven by the drill:** a forged commit status is refused. A forged **check run** of the workflow token is shown elsewhere: `docs/overhaul/cutover-gate.md`, "Refusals and passes", first row (#396, drill PR 93, head 95a4b358). `Gate` of App 15368 had passed, the rule asked for App 57789, and the PR stayed blocked until that rule was gone. The words of a refused merge were not recorded there. #401 step 0.5 shows one more, beside a red Gate of the keeper.

## Open, and what shows it
1. GitHub's words for a forged Gate beside a missing check: the sitting of #419, step 6.2, with `Gate` and `test` required. If they neither name Gate nor say "2 of 2 ... are expected", step 4 stays "not proven", and that is a finding for #615.
2. That a workflow `on: create` starts from a new branch that the agent App makes with `[skip actions]` in its commit: same step. If it does not start, step 4 stays at "has no forged Gate yet".
3. A project that requires one check on `pull_request` and another on `pull_request_target` or from another App: no pass is possible there. Neither the repository of #419 nor `winzelle-projects` is one (`Verify` and `PR metadata` both run on `pull_request`). Counting "missing plus green equals all" would solve it and loosens what counts, so it is not built.
