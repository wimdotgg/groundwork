# #426: at the claim

Files: `runbook.md`, `../../shared/owner-steps/426-landing.md`, `../trial-landing.md`, `../tools/`.

## Read again
- The issue with its notes, its blockers, and `../../shared/open-points.md`.
- `origin/main`: still ea455381? If not, the merge base, the conflicts and the numbers change.
- The final tree: repeat the trial (runbook 8). With merged tasks no script has to build it.
- Which workflows write with `GATE_MODE` unset? On 2026-12-28: none of the new ones.
- `.github/groundwork/rulesets/main.json` has no merge queue (#598). The live rule keeps its queue until #389 (`../order.md`, "The merge queue").

## Proofs
AC1 runbook 1 · AC2 `git merge-base --is-ancestor origin/main HEAD`, PR view · AC3 runbook 8 · AC4 runbook 10 · AC5 review, approval and labels on one head · AC6 one commit, empty diff after the sync · AC7 read-back table · AC8 runbook 16

## Gaps, only the landing shows them
- CodeQL on the complete difference, and whether it starts on a change of base or on `ready`.
- GitHub's file list above 20,000 changed lines.
- The issue forms on GitHub itself. They parse as YAML (`../tools/forms.js`).
- What `release-please` does with its PR after a revert.
- The links and buttons of the owner's page.
