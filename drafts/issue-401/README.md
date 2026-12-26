# #401 with #420: the keeper probes in the practice repository

State: drafts, passed by Kimi after three rounds. No probe has run and nothing was written to GitHub. The sitting comes after #396 (D-111).

| File | For |
|---|---|
| `stage-5.md` | #401: runbook and record, becomes `docs/overhaul/probes/stage-5.md` |
| `stage-6.md` | #420: runbook and record, becomes `docs/overhaul/probes/stage-6.md` |
| `sitting.md` | the owner's page for both, about 100 clicks. Before it goes to the owner: look for steps that an agent can do |
| `issue-401-note.md` | the note to post at the claim of #401 |
| `extra-questions.md` | the four extra questions and their answers (D-110) |
| `drill/setup.diff` | the setup PR of the practice repository, 384 lines, 15 files |
| `drill/.github/`, `drill/rulesets/`, `drill/texts.mjs` | its new files, the four rule files to import, the issue and PR texts |
| `a15/` | two workflows for the probe branch of #420 |

- Rebuild `drill/setup.diff` on the real `main` of the practice repository after #396 and run the full suite there.
- **#420 is folded into #401 (D-127):** where these files give it its own session, PR or claim, read #401. A15 needs only the claim: no owner, no merge, no sitting.
- Both records together have 380 lines: summarize raw output before a line is dropped.
- **Where these files name #572 as the repair that keeps an approval across a sync, read #588** (D-109).
- For #404: a merge with an empty message can still carry `Co-authored-by` lines, so its read-back must allow them.
- For #389: if GitHub does not take the App as the source of a check, Commit statuses is the next permission to try. Step 0.4 shows it.

Left out: the offline check script `check.mjs`, scratch trees and logs.
