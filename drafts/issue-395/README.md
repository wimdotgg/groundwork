# #395 both rulesets require Gate alone

- State: written and reviewed (Claude, Kimi: pass), not claimed. Waits for #393 and #559, and AC1 needs a clean shadow run in the drill. Handover: `../handover/s4b-6.md`.

| File | Use |
|---|---|
| `395.diff` | the task, 67 lines, 5 files |
| `evidence-comment.md` | AC1 and AC2: fill every FILL and post it **before** the first ruleset commit |
| `drill-edit-395.diff` | the drill copy's edits from this commit on; replaces `drill-edit-393.diff` |
| `drill-mode-active-396.diff` | the later drill PR of #396 AC2: `shadow` to `active`, on top of `drill-edit-395.diff` |
| `red.txt` | the tests that failed before the code |

Owner lists: `../shared/owner-steps/389-switch-on.md` and `396-rehearsal.md`. #395 itself needs no owner step.

## Apply
On the live ff438840 it applies after #388, #392 and #393, with or without #559. Both drill edits apply too, tried after the older #392. **No test has run on ff438840.** Rebuild after #572.

## For the PR
- `settings.json` and `config.json` need no change: `checks.required` holds exactly the 8 project checks of a PR (read on #554). They leave the Touches; `scripts/groundwork/check.test.mjs` joins them.
- Keeper App ID 5796650 stands as a number in both files: the loader allows no placeholder there, and a file with one cannot be imported by hand.
- Every other rule of both files is as before (compared by script).
- Commit order: evidence comment, tests, rulesets.
- Nothing is applied to the live repository in this task; the live switch is #389, in the order of D-92.
