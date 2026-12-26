Closes #388

## Summary
- Problem: The Gate command exists, but nothing starts it.
- Change: Two workflows. `gate-signal.yml` has no rights and only says that something happened. `gate.yml` runs from the default branch in three jobs: `mode` stops when Gate is off, `judge` reads and judges without a secret, `post` holds the keeper key and sees only the verdict. Spec 7.2 names the two check names, the shadow name and the mode variable. `GATE_MODE` is unset, so nothing is judged or posted. Gate stays off.
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | `the signal reports every pull request, review and merge group change, with no filter, if or right`; `actionlint` 1.7.12: no findings |
| AC2 | `the three jobs hold only the rights and the time they need`, `only post names the keeper key or an environment, and its token writes only checks and pull requests`, `the jobs use only pinned actions, and every checkout takes the default branch without credentials` |
| AC3 | `an unset GATE_MODE ends green with Gate off, and shadow and active turn it on`, `an unknown GATE_MODE fails and names both known values and what to do`, `judge and post run only when the mode is on and a signal event started the first run` |
| AC5 | `only post names the keeper key or an environment, and its token writes only checks and pull requests`; the start compared with the A6 record of #380 |
| AC6 | `Gate starts when the signal or ci completes and never judges one head SHA twice at once`, `judge and post run only when the mode is on and a signal event started the first run`, `the scripts get their inputs through env, and no expression stands inside a run block` |

The tests were committed first and failed (x).

## Executed checks
- [x] `node --test scripts/gate/*.test.mjs`: g
- [x] `node --test "scripts/**/*.test.mjs"`, in two groups that cover every test file: s
- [x] `git diff --check origin/epic/334...HEAD`: clean
- [x] Outside review by another vendor than the writer (written by Claude, read by Kimi), two rounds: first fail with three gaps in the test, then pass; the contract had its own attack review
- [x] The merged command run locally on 2026-12-26 against the four open pull requests of this repository, reading only (137 calls, no write): #479 passes; #561 and #562, still being built, are refused for missing evidence; the Dependabot update #333 is refused for 11 workflow files without the approval of the owner and for the missing second-agent review. The posting code accepts every verdict

## Unexecuted checks
- [ ] A run on GitHub: the workflows start only from the default branch, so the first live run is the drill of #392. `zizmor` ran without its online checks; `Check` runs them

## Risk and rollback
- Risk: high. After the cutover this workflow decides merges and holds the keeper key. Until #389 it is off.
- Rollback: revert this commit on `epic/334`.

Known limits:
- A required check belongs to a commit. Two pull requests with the same base and the same commit share a green result until Gate judges again, and then both are refused.
- Session ids are self-declared, so Gate cannot prove who wrote or reviewed a pull request, as in the review queue today.
- The agent App can cancel a judgement by force, and a pull request can take events out of its own copy of the signal. An older green result on the same commit then stays until the sweep of #393 judges again.
- Only the branch rule of the environment `main` keeps a workflow of another branch from the keeper key (A12).
- A workflow can post a check named `Gate` as GitHub Actions. The rulesets of #395 therefore ask for the keeper App as the source.

## Release notes

## State  (checkpoint 0 · 2026-12-26 02:10 · claude-opus-5-6/claude-code · session {{SESSION_ID}})
Done:        none
In progress: claimed, nothing built yet
Next:        start the first acceptance criterion
Proven:      none
Unproven:    all
Rejected:    none
Gotchas:     none
Open:        none

## Review log
- The test did not notice renamed step ids, a changed signal or missing time limits: fixed in abc1234
- A run of another workflow named `ci` could push a waiting judgement out of the queue: fixed in abc1234
- The comment `zizmor: ignore[dangerous-triggers]` in `gate.yml` is needed because the workflow has to run from the default branch after an untrusted event. It checks out no code of the pull request and uses no artifact or log of the first run, as `failure-alert.yml` explains for itself

🤖 Generated with [Claude Code](https://claude.com/claude-code)

---
Agent: claude-opus-5-6/claude-code · session {{SESSION_ID}}
