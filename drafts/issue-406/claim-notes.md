# #406: at the claim

Draft: the five patches in `patches/`; how to apply them stands in `README.md`. Base 854c73a. 377 changed lines, 4 files. Patches 1 and 2 are part A and need nothing. Patches 3 to 5 are part B and need A10.

## Issue text to change (dated note)
- Touches: add `.github/workflows/release-sweep.yml`; remove `.github/workflows/release-please.yml` (unchanged). Run `plan-lint 334` once.
- AC1: "updated if behind" stays; the update does not itself ask for the approval, the merge does.
- AC3: the run prints release PR, version, tag, actor and follow-on runs; release-please.yml keeps its own token and group.
- AC7: the lane job sits in release-sweep.yml, runs hourly or by hand on `main`, and also needs repository variable GATE_MODE = active. Reason: a project has no `main` environment, and a job that names a missing one creates it unprotected. A job `if` sees repository variables only.
- AC5 and Verification of AC2, AC3, AC7: read release-sweep.yml too.

## PR text
- Why not in release-please.yml: failure-alert.test.mjs allows no shell and no second dispatch job there, and a green run that only dispatches would close an open release alert.
- Why not in gate-sweep.yml: sweep.test.mjs forbids an environment and further run lines there.
- Failing first: patch 1 (first push selects 1 of 3 commits), patch 3 (32 tests, file missing).

## If A10 failed
Apply patches 1 and 2 only. Add to spec 11: "The owner approves release PRs and publishes releases; the keeper lane was dropped after probe A10 (#401)."

## Only the owner's login (none for the claim or the merge into epic/334)
1. Before A10: the grants, environment, key and rulesets of the owner's page of #401.
2. Lane on, in the drill for #408 and later in groundwork with #389, only after `main` has no merge queue and strict updates are on:
   a. Settings → Secrets and variables → Actions → Variables: repository variable GATE_MODE = active.
   b. Settings → Environments → main → Environment variables: GATE_SWEEP_LANES = release (or add `release` to the comma-separated list).
   c. In groundwork not before #427 has merged.
   d. Off again: remove `release` from that variable.
3. Approve each release PR. A run, at minute 47 or dispatched by an agent, merges it only when its state is CLEAN, Gate is green and release-please.yml has finished for the head of `main`. If the PR is BEHIND, that run updates it and does not merge.

## Unproven
- The keeper's two writes with the real App: update-branch and merge (A10 10.3), with an update that brings workflow changes (8.8 to 8.10), and the empty squash body (8.7).
- mergeStateStatus on a release PR that is approved and behind: BEHIND expected; BLOCKED would make the lane wait for ever. A10 10.3 should record it.
- That release-please leaves an updated release PR alone when its notes did not change.
- `app-slug` equal to the `Gate` check run's app slug, live. A wrong value only waits.
- That a merge by the App starts the closed run and its dispatch (10.6).
- The new tests on Linux bash: first CI run.
- C12 on GitHub with a real first push: #408. Locally proven with gitleaks 8.30.1.

## For later tasks
- kit-update does not list release-sweep.yml: new projects get it at bootstrap, existing ones do not. For #408 or the kit task to decide.
- failure-alert does not watch release-sweep.yml: a refused write shows as a red run only.
- A failed read after a successful write turns the run red although the write happened.
- A first push of a branch with an old secret in its history now fails. The history of groundwork itself has no finding (302 commits), so a control-repository copy needs no owner decision.
