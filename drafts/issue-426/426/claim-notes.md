# #426: at the claim

Written 2026-12-26 at db512a5. Files: `runbook.md`, `shared/owner-steps/426-landing.md`, `../trial-landing.md`, `../tools/`.

## Read again
- The issue with its notes, its blockers, and `drafts/shared/open-points.md`.
- `origin/main`: still ea455381? If not, the merge base, the conflicts and the numbers change.
- The final tree: repeat the trial landing. The numbers here are too small.
- Workflows added or changed since: at least `release-sweep.yml` (#406) and `gate-sweep.yml` (#404 to #425). Which of them write with `GATE_MODE` unset?
- `.github/groundwork/rulesets/main.json`: #598 takes the queue out of the file. The live rule keeps its queue until #389.
- The App's permissions as recorded in #401, also the answer about **Workflows**. AC8 of the issue lists the grants without it. On 2026-12-26 the App had neither Checks nor Actions yet.

## Proofs
AC1 runbook 1: every earlier task with its state and reason, PR list · AC2 `git merge-base --is-ancestor origin/main HEAD`, PR view · AC3 runbook 8 · AC4 runbook 10 · AC5 review, approval and labels on one head · AC6 one commit, empty diff after the sync · AC7 read-back table · AC8 runbook 16 and the owner's words

## Notes the issue needs (overseer decides)
- AC7, AC8 and three notes: `issue-text.md`. Look first whether they are posted. Without the new AC7 the owner has to read both variables after the merge as well.

## Gaps
- **[GAP]** CodeQL on the complete difference. Only the landing PR shows it.
- **[GAP]** Whether CodeQL starts on a change of base or on `ready`.
- **[GAP]** GitHub's file list above 20,000 changed lines.
- **[GAP]** The issue forms on GitHub itself. They parse as YAML.
- **[GAP]** What `settings-compare` calls `unreadable`: bypass lists, variables, environments, Actions and security settings.
- **[GAP]** What `release-please` does with its PR after a revert.
- **[GAP]** The links in `shared/owner-steps/426-landing.md`, and its buttons: not clicked through.
