# #426: at the claim

> Done on 2026-12-29, history: `result.md`.

Files: `runbook.md`, `../../shared/owner-steps/426-landing.md`, `../trial-landing.md`, `../tools/`.

## Read again
- The issue with its notes, its blockers, and `../../shared/open-points.md`.
- The tree: tried on 2026-12-29 with e6ae535f, the head of #419 on that day. #419 still fills its log.
- `origin/main`: still ea455381? If not, the merge base, the conflicts and the numbers change.
- The final tree: repeat the trial (runbook 8). With merged tasks no script has to build it.
- Which workflows write with `GATE_MODE` unset? On 2026-12-29: none of the new ones.
- `.github/groundwork/rulesets/main.json` has no merge queue (#598). The live rule keeps its queue until #389 (`../order.md`, "The merge queue").

## Proofs
AC1 runbook 1 · AC2 `git merge-base --is-ancestor origin/main HEAD`, PR view · AC3 runbook 8 · AC4 runbook 10 · AC5 review, approval and labels on one head · AC6 one commit, empty diff after the sync · AC7 read-back table · AC8 runbook 16

## Gaps, only the landing shows them
- CodeQL on the complete difference, and whether it starts on a change of base or on `ready`.
- GitHub's file list above 20,000 changed lines (this one had 37,351 in 222 files; 46 came without text, 44 of them with 0 changed lines).
- **The four settings of `groundwork` (D-183):** the owner looks at them in step 2 of the page, before the approval, because no agent can read them (403, `administration=read`, tried on the alerts). This task changes none; a value that differs goes to the apply of #389, or to the owner as a question of its own.
- The issue forms on GitHub itself. They parse as YAML (`../tools/forms.js`).
- What `release-please` does with its PR after a revert.
- The links and buttons of the owner's page.
