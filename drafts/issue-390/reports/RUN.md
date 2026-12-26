# RUN: merged Gate command, read only, on a133103

## Findings
R1 wrong refusal, scripts/gate/checks.mjs:58-61. Two `ci` pull_request runs of one head created in the same second (07:11:40Z), one cancelled by ci.yml's concurrency group, one success. Read-pr gives every job its run's created_at, so the two tie and the cancelled one refuses.
  Input: PR #560, head b7b2e66b (runs 51913789103 cancelled, 51913789906 success), issue answered open. Expected: pass (GitHub's `Check` was green and it merged). Actual: fail, 8 x check-failed; no other failure.
  NEXT is wrong ("fix the failing step and push"). Repair that works today: rerun the cancelled run (checked on fixtures only).
  Frequency: 2 of 318 heads in the last 400 ci pull_request runs (2026-12-23..26) tied this way; this one bit. The other (issue/513, #556) passed, presumably because its cancelled run had no jobs (not checked).
  Proof: pr-560.json; dup.mjs; proof.mjs (node .artifacts/issue-390/RUN/proof.mjs, exit 0).
  Smallest repair: order runs tied on start time by run id (the success had the higher id in both ties), which means carrying the id from read-pr; at least, for a `cancelled` conclusion NEXT says `gh run rerun <run id>`.

R2 wrong refusal / dead end, scripts/gate/requirements.mjs:69 (PLAN_FOLDER, line 11). Any path under docs/plans/ counts as a plan file, docs/plans/README.md (the plan contract) included.
  Input: PR #547 (merged, child into epic/334, today's PR metadata passed), issue answered open. Expected: pass. Actual: fail base-plan only: "A PR into an epic branch changes plan file `docs/plans/README.md`".
  NEXT cannot be followed: plan/E may only change docs/plans/E.md (spec 7.1), and #334 has no plan file or plan PR. Spec 7.2 says "only plan/E edits the plan file" (singular, E.md). Under an Epic with a branch, the README can then only arrive from main (sync).
  Proof: pr-547.json; proof.mjs.
  Smallest repair: match /^docs\/plans\/\d+\.md$/ in planProblems (FIXED_PATHS keeps the whole folder owner-protected for main and plan PRs).

## Every failure kind seen
- issue-closed (all 40 merged children, 8 merged main): caused by judging after the merge. With the issue answered open, 38 of 40 children pass.
- epic-closed, then epic-plan (8 merged main PRs of Epic #323): after the merge. #323 is closed today, predates plan files and is not in legacyEpics. The only open Epic today is #334.
- check-failed (#560): surprise, R1. base-plan (#547): surprise, R2.
- check-missing (release #282): after the merge. readOtherCloseTime drops runs older than a later closed PR from the reused release-please branch (#320). Read from code and run dates.
- approval-protected x11, review-missing (open Dependabot #333): right. It changes 11 workflows, has no owner approval and no review at all.
- Rollout causes: none. checks.required is NOT empty here: config.json already names the 8 job names of ci.yml, so the brief's second run would have been the same run and was not made.

## Passes
- #479, #562 (open drafts into epic/334): right for checks-only children; GitHub itself refuses to merge a draft. Drafts get State problems as warnings (spec), neither had any.
- #320 (merged release): right, 3 protected items and the owner's APPROVED review on head bc63878e.
- 38 merged children with the issue answered open: child rules only (no review, no approval). No pass that should not be one was found.

## Facts that are of today, not of the merge
Issue and Epic open/closed state and body, labels, plan PRs, the open PR list, base and epic branch tips (clean-update, epic facts), owner reviews, check runs (including reruns), other closed PRs from the same head branch, config, CODEOWNERS and templates (worktree at a133103). Answered open in memory: the target PR; in the extra variants also the closed issue, then the Epic. Gate code unchanged.

## Withstood
- Command and poster agree: every verdict was accepted by readVerdict (run.mjs, accepted flag).
- No unread fact, warning, or crash on any of the 53 PRs (run.mjs).
- Protected files on Dependabot are refused (#333); release PR passes only with the owner's approval present (#320; the unapproved case was not run).

## Untried
merge_group and pull_request_review triggers, active mode, the post job, fork PRs, landing, plan/E and sync/E PRs (none among the sample), main PRs newer than #331 (there are none merged).

## Cost
API calls: run.mjs 29 (trial) + 914 (43 PRs) + 253 + 253 (10 main PRs, two passes) + about 25 other reads, about 1,500 in total. Writes attempted by the Gate client: 0 (client refuses all but GET and GraphQL queries). No GitHub writes. Git fetches went into temp folders only (clean-update).
Scripts: run.mjs (`node scripts/agent/token.mjs exec -- node .artifacts/issue-390/RUN/run.mjs`, append `main` for the 10 main PRs; exit 0), dup.mjs, proof.mjs. Raw verdicts: pr-<n>.json.

Outcome: done. Time used: about 25 minutes.

## Verdicts
Sample: 3 open, last 40 merged (all children into epic/334), plus 10 merged main PRs added to exercise the main rules.

| PR | kind | state | verdict as is | closed issue answered open | epic answered open |
|---|---|---|---|---|---|
| #562 | child | open draft | pass |  |  |
| #479 | child | open draft | pass |  |  |
| #333 | dependabot | open | fail approval-protected, review-missing |  |  |
| #561 | child | merged | fail issue-closed | pass |  |
| #560 | child | merged | fail issue-closed, check-failed | fail check-failed |  |
| #557 | child | merged | fail issue-closed | pass |  |
| #556 | child | merged | fail issue-closed | pass |  |
| #555 | child | merged | fail issue-closed | pass |  |
| #554 | child | merged | fail issue-closed | pass |  |
| #553 | child | merged | fail issue-closed | pass |  |
| #549 | child | merged | fail issue-closed | pass |  |
| #548 | child | merged | fail issue-closed | pass |  |
| #547 | child | merged | fail base-plan, issue-closed | fail base-plan |  |
| #546 | child | merged | fail issue-closed | pass |  |
| #545 | child | merged | fail issue-closed | pass |  |
| #544 | child | merged | fail issue-closed | pass |  |
| #543 | child | merged | fail issue-closed | pass |  |
| #541 | child | merged | fail issue-closed | pass |  |
| #539 | child | merged | fail issue-closed | pass |  |
| #538 | child | merged | fail issue-closed | pass |  |
| #536 | child | merged | fail issue-closed | pass |  |
| #535 | child | merged | fail issue-closed | pass |  |
| #531 | child | merged | fail issue-closed | pass |  |
| #530 | child | merged | fail issue-closed | pass |  |
| #529 | child | merged | fail issue-closed | pass |  |
| #528 | child | merged | fail issue-closed | pass |  |
| #527 | child | merged | fail issue-closed | pass |  |
| #526 | child | merged | fail issue-closed | pass |  |
| #525 | child | merged | fail issue-closed | pass |  |
| #524 | child | merged | fail issue-closed | pass |  |
| #523 | child | merged | fail issue-closed | pass |  |
| #522 | child | merged | fail issue-closed | pass |  |
| #521 | child | merged | fail issue-closed | pass |  |
| #520 | child | merged | fail issue-closed | pass |  |
| #519 | child | merged | fail issue-closed | pass |  |
| #518 | child | merged | fail issue-closed | pass |  |
| #516 | child | merged | fail issue-closed | pass |  |
| #515 | child | merged | fail issue-closed | pass |  |
| #514 | child | merged | fail issue-closed | pass |  |
| #512 | child | merged | fail issue-closed | pass |  |
| #511 | child | merged | fail issue-closed | pass |  |
| #505 | child | merged | fail issue-closed | pass |  |
| #498 | child | merged | fail issue-closed | pass |  |
| #331 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #330 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #329 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #328 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #321 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #320 | release | merged | pass |  |  |
| #319 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #318 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #317 | main | merged | fail issue-closed, epic-closed | fail epic-closed | fail epic-plan |
| #282 | release | merged | fail check-missing |  |  |
