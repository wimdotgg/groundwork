# Proposal for amendment 1: no test App, no key, no environment

Written 2026-12-25 about 19:30Z. Nothing here is applied. Facts were read live unless marked "assumed".

## 1. Owner actions left
One visit, about 3 minutes, no settings page. Approve three prepared PRs in the drill (Files changed, Review changes, Approve):
1. #53 (signal and judge). Needed: it changes `.github/`, which has a code owner. I first add the inline ignore and wait for a green `Check`; after the approval I queue it.
2. #55 (one workflow comment). Needed for the question whether an approval and its checks survive a base change when a workflow is edited. It then goes through the queue.
3. #57 (one docs file). Needed for the question whether an approval survives a clean update from `main`, a sync PR merged into its branch, and a base change, in that order, until it is voided.
All three can be approved in the same visit: nothing is pushed to #55 and #57 between approval and probe.
Smallest possible: #53 and #55. Without #57 a voided approval on #55 ends the test early. #58 is no longer needed and is closed.
No approval needed: signal and judge on both bases (a push and a comment review by the agent App start them), the queue run (a docs PR without a code owner can also show it), the missing signal.
The `pull_request_target` policy step stays only as a fallback. It looks unlikely: `signal` already ran on `pull_request` for #53.

## 2. What is no longer proven here, and where it is made up
| Not proven here | What we have instead | First place it would show |
|---|---|---|
| The keeper App may write the `Gate` check | A `GITHUB_TOKEN` stand-in with `checks: write` posts it | #401, start of that sitting |
| A required check can be bound to the keeper App | The live rules already bind three checks to one App (GitHub Actions, 15368) | #401 |
| The six keeper grants | The release App's present grants in `docs/spec.md` | #401, read again in #426 |
| Main-only environment with the keeper key | `release` environment refuses PR refs (#247); the release App minted a token there, last success 2026-12-02 (run 46989718862) | #401 in the drill, #426 in groundwork |
| Same-name ruleset import (A19) | Nothing | #396, whose owner sitting imports the rules anyway |
| Approval behaviour with stale dismissal off | Dismissal on, which the real rules keep (#395 AC3), so the answer fits better | Not needed |
| Own-diff edit voids an approval | GitHub documents it for dismissal on | #396 drills |

A test App is never needed if #401 uses the existing release App. #401 is a probe sitting with the owner (25 to 30 minutes) and tests keeper updates, merges and releases, which need a real App: runs started with `GITHUB_TOKEN` trigger no further workflows. Extra owner work there: widen the App by Checks write and Actions read, accept it, add the drill to its installation, and put its key in a main-only environment of the drill. That was about 13 minutes for the test App. It comes before #426, so before anything on `main` depends on it.
Cost of that choice: the release key then also lives in the drill. The live drill rules protect workflow files by owner approval, as in groundwork. One organization has one installation per App, so accepting the wider grants also widens it on groundwork (assumed, not checked).

## 3. Criteria that change
- #380 AC3: stand-in judge with `GITHUB_TOKEN`; no secret exists, so "no secret in the PR copy" is shown by empty permissions and the refused PR refs of #247. AC4: no test keeper; cites the release App evidence and lists the two open points with #401. Scope, Owner, Verification and Carried-over lines follow. AC1, AC2, AC5, AC6 keep their text.
- #381 AC1: dismissal on, own-diff edit by documentation, stand-in for the sync on #57. AC3: A19 moves to #396. AC2 stays. Owner line: approvals only.
- #391 AC3 and AC4: read the stand-in evidence and the release App's present grants; the widened grants and the key move to #401.
- #392 AC5: in the drill the sweep runs in shadow mode with the stand-in token and the mode written in the drill's own copy, not as an environment variable. The refresh PR touches `.github/`, so it needs one owner approval under the live rules.
- #395 AC1: evidence comes from the agent's run, without an owner reply block. AC3 keeps the keeper App ID, read from the App's public page data.
- #396 AC1: the reseed PR needs one owner approval. AC2: in the drill `Gate` is required from GitHub Actions, the stand-in; the import answers A19. AC5: "wrong App" is shown by requiring `Gate` from an App that did not post it.
- #401: new criterion for the two open points, before A8 and A10. Its text on the test keeper changes.
- #426 AC8: reads the grants back and creates groundwork's environment; the widening itself has happened in #401.
- #419, #388, #393, #397: no criterion changes. #388's real judge first runs with the App in #401.
- #334: one Decisions line that replaces the test keeper sentence of today.
Extra owner approvals later: two clicks, one in #392 and one in #396. The second falls inside a sitting that already exists.
