## Outcome

Stage 3 closes with evidence for every repair and the seven invariants. PR #333 stays untouched and is recorded as waiting for #426, with recovery in #389. No release is affected.

## Serves

E4 E10

## Scope

In:
- Verify #377 is closed and its repair is on `epic/334`; record PR #333's waiting state without updating it.
- Update repair/adoption notes and the overhaul log with focused and full-suite evidence.
- Answer the seven end-of-stage invariant questions and close #339.

Out:
- PR #333 recovery belongs to #389 after #426.
- Further defect implementation requires a fix child or a standalone repair.
- Removing protected-label automation or changing Gate belongs to later tasks.

## Touches

- `docs/spec.md`
- `docs/adopt.md`
- `docs/overhaul/log.md`
- `docs/setup.md`

## Acceptance criteria

- [ ] AC1 This task starts only after #377 is closed as completed; its PR targets `epic/334`, and PR #333 has not been updated before that point.
- [ ] AC2 PR #333 is untouched and recorded as “waits for #426, recovered in #389”.
- [ ] AC3 `docs/spec.md` and `docs/adopt.md` match the merged repair contracts, including exact/prefix hotspot migration and Git Bash bootstrap guidance, and `docs/overhaul/log.md` links every Bug's failing-first and after-fix evidence.
- [ ] AC4 The log answers all seven invariant questions with links or command output, including one merge authority, unchanged live settings, rollback on `epic/334`, generated-project next actions, and PR #333's waiting state.
- [ ] AC5 After this PR merges into `epic/334`, the session closes #339 as completed; no release is affected.
- [ ] AC6 Before this task is claimed, #370 and #338 are closed as completed, `origin/epic/334` contains #370, and the seven Stage 2 invariant answers are in `docs/overhaul/log.md`. The log entry of this task records it.

## Verification plan

AC1: Run `node scripts/agent/token.mjs exec -- gh pr list --state merged --head issue/377 --base epic/334` and confirm #377 is closed; inspect this task's PR base before ready.
AC2: Read PR #333 through `node scripts/agent/token.mjs exec -- gh pr view 333 --json headRefOid,baseRefName,state,updatedAt`; confirm it was not rebased, merged, closed or approved here and inspect the waiting record.
AC3: Run `node --test "scripts/**/*.test.mjs"`, `git diff --check`, and compare every repaired clause with the merged child PR bodies and evidence links.
AC4: Read the seven dated answers and their evidence against Context part 06; any missing answer blocks ready.
AC5: After merge run `node scripts/agent/token.mjs exec -- gh issue close 339 --reason completed`, verify #380 is unblocked, and confirm no release PR or tag changed.
AC6: Run `node scripts/agent/token.mjs exec -- gh issue view 370 --json state,stateReason` and the same for 338; run `git fetch origin` and `git merge-base --is-ancestor 370_MERGE_SHA origin/epic/334`; link the stage 2 closing entry in `docs/overhaul/log.md`.

## Risk

medium; a false repair or PR #333 record could misdirect the later recovery. Back-out: revert this documentation child on `epic/334` and reopen #339 if its evidence was incomplete. Leave PR #333 open and blocked; never use Update branch, force it or treat a failed hygiene run as proof that actor checks passed.

## Context

Re-check first: read #377's actual merge and PR #333's state, since Dependabot may have rebased or closed it while Stage 3 waited; confirm K2 protected-label event-policy status and current required checks. If #333 changed unexpectedly, record that fact for #389 but do not recover it here.
Code at ea45538: `scripts/ci/pr-metadata.mjs:299` shows the old classifier that blocks #333; `.github/groundwork/rulesets/main.json:15` requires its workflow owner review; `docs/adopt.md:14` carries the JSON bootstrap command; `docs/spec.md:1217` carries the old 20-minute estimate corrected in #376.
Lands on: `epic/334`; obtain the stage-closing second-agent comment review before merge.
Depends on / unlocks: blocked by #370, #377, #464, #467, and #477; unlocks #380.
Size: about 100 changed lines in 4 files. Keep PR #333's record in the log rather than growing this PR with recovery evidence.
Owner: none. PR #333 recovery and its owner review happen in #389.
Background: the repaired Dependabot route is recorded now but exercised only after #426 gives PR #333 a repaired `main` base. See Context part 08's PR #333 runbook for that later recovery.
2026-12-25, from #373: the closing review weighs three named limits of `test-integrity`: two slow inputs that can stall the required job, and a removed test that passes unseen on a line after an unmatched slash. Examples are in the body of PR #471. Merging with them was decided by the coordinating session after a failed last review round.
2026-12-25, from #377: this task updates the `parseFooter` row of `docs/spec.md` (13.1): the footer is read from visible text only, and a second footer, visible or in an unclosed comment or fence, gives no session.
2026-12-25, from stage review finding 16: `docs/setup.md` joins Touches because a project with a glob hotspot gets a red kit-update PR.
