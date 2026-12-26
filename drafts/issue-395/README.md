> Saved 2026-12-26. `395.diff` and `owner-steps.md` are newer than the text below: #389 switches Gate to active and lets it pass a real pull request before the rules change (D-92). Line counts below are of the version before. The proposed task became #564. Applies on `epic/334` f214795 after #388, #392, #393 and #559. The review of the newest version is not recorded here.

# #395 draft (S4B-8), 2026-12-26

Base: `epic/334` 848fa36, then the open work of #513, #509, #388, #392, #393, #559. 67 changed lines in 5 files.

| File | Use |
|---|---|
| `395.diff` | the task |
| `evidence-comment.md` | AC1 and AC2: post it before the first ruleset commit |
| `drill-edit-395.diff` | the drill copy's edits from this commit on (sweep, `gate.yml`, both rulesets); replaces `drill-edit-393.diff` |
| `drill-mode-active-396.diff` | the later drill PR of #396 AC2: `shadow` to `active`, nothing else |
| `owner-steps.md` | #396 and #389; #395 needs none |

## For the PR
- `settings.json` and `config.json` need no change: `checks.required` (from #382) holds exactly the 8 project checks of a current PR (read on #554), and no new key is needed. They leave the Touches; `scripts/groundwork/check.test.mjs` joins them.
- Keeper App ID 5796650, read with `GET /apps/wimdotgg-release`. The files need the number: the loader on the base refuses the App placeholder outside `bypass_actors`, and a file with a placeholder cannot be imported by hand.
- Every other rule of both files is equal to before (compared by script).
- Commit order: evidence comment, then tests, then the rulesets.
