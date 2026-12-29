> 2026-12-29: #419 has merged and gave most of the answers asked for below; they stand in the entry of stage 6A in `docs/overhaul/log.md`. The workflow `on: create` starts; GitHub's words for the forged Gate were "was not set by the expected GitHub app"; a squash gets `Co-authored-by` lines from GitHub, which the drill accepts now (D-189). Still open: point 4, GitHub's words where a Gate is missing.

> Saved 2026-12-28 from the worktree of `p416-1`, for #419, #428 and #431. Its paths `out/...` are the files beside this one. Since then D-176: #419 lets the drill read the bypass again (its AC11), and corrects the texts named at the end.

# Handover p416-1: #615 merged, the line of work #416, #604, #605, #609, #615 is done

No claim, no lease. Read by p419-1 (#419), and at the claims of #428 and #431.

## #615
- PR #635, squash 0eb997bf318399d1a8a194854f784f70d9dc6f61 on `epic/334`, tree 88ab51cc7106 (the port unchanged). Issue closed as completed, handover comment posted.
- Suite 3,400 of 3,400 on daa1ef8. Kimi round 1 FAIL with R1 (a workflow `on: create` needs its file on `main`), answered from GitHub's documentation, no code changed; round 2 PASS, R1 withdrawn.

## Commands
From a clean groundwork checkout that has 0eb997bf, `GH_TOKEN` unset (gw starts itself through the wrapper):
- `node scripts/gw.mjs on OWNER/REPO [--name KIT=NAME]... [--create-labels]`
- `node scripts/gw.mjs drill OWNER/REPO [--name KIT=NAME]...`, every `--name` the same as in `on`, no `--create-labels`.
- Where the project already has the two tag rulesets under the kit's names (stage 6C), both commands need both:
  `node scripts/gw.mjs on OWNER/REPO --name release-tag-creation=release-tag-creation --name release-tag-immutability=release-tag-immutability --create-labels`
  `node scripts/gw.mjs drill OWNER/REPO --name release-tag-creation=release-tag-creation --name release-tag-immutability=release-tag-immutability`
- Kits: epic-branches, issue-branches, main, release-tag-creation, release-tag-immutability. Default name `groundwork-<kit>`. A new name needs that prefix; without it, only a name that is live already.

## Outputs, word for word
- `gw on`: `out/on-outputs.md`, copied from the source, not from a run.
- `gw drill`: `out/drill-outputs.md`: six runs from nothing to "passed" on the stand-in of the tests, the failures, then every other message as in the source.
- Exit 0 only with `passed: pull requests from before On may now be taken on, one at a time`. Else exit 1, `not passed, missing: ...` on stdout; a refusal before the first write is `drill refused` on stderr.

## Unproven until a live run: write each real answer down word for word
1. A workflow `on: create` starts from the drill's branch, although its file is not on `main` and its commit has `[skip actions]`. GitHub's documentation names no condition; nobody has seen it. If it does not start, step 4 stays at "has no forged Gate yet", exit 1: a finding, never "passed".
2. It may post a commit status (`statuses: write`) where the default token is read-only, and the agent App may create a branch with a workflow file (permission Workflows).
3. GitHub's words for a forged Gate, alone and beside a missing check. `Required status check "Gate" was not set by the expected GitHub App.` is from the documentation. If they neither name Gate so nor say "N of N required status checks are expected" with the live count, step 4 stays "not proven".
4. The words for a merge without Gate where the project requires checks of its own.
5. No signal and no keeper answer on the forged head before the attempt; the sweep's "has no Gate result" after 30 minutes or more.
6. A first merge attempt can fail because GitHub has not yet worked out whether the PR can be merged: rerun.
7. The squash text on `main` has nothing that GitHub adds.
8. The owner can delete `epic/<issue>` with the named ruleset Disabled for that moment.

## Limits to know
- Steps 2, 4 and 5 carry a refusal over from an earlier run, as a comment of the agent App, beside a fresh read of the rules. A bypass on `main` given to the agent App afterwards is not seen. After any change to the rulesets or bypass lists, start the drill anew: the owner removes the marker line from both drill issues.
- `GATE_SWEEP_LANES` stays unset until "passed".
- A project with one required check on `pull_request` and one on `pull_request_target` or from another App cannot pass (`refused-merges.md`, open point 3).
- `scripts/gate/gate-result.mjs` reads the title of a check run, not its conclusion.
- `docs/spec.md` 14.5 and `docs/setup.md` line 291 still say the drill is not built (#609, #615): for #408 or #419. `docs/adopt.md` says it has not passed on a live project: #419 rewrites lines 5, 74 and 76.
