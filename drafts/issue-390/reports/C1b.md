# C1b report

R1 — **wrong refusal or dead end**, `scripts/gate/metadata.mjs:170-172`. Input: legacy `issue/L` landing, within both limits, `ownerExceptions: []`. Expected `fail` with exact writable exception lines; actual `fail` says the same result's size/integrity refusals supply them, but both are `pass`. Proof: `node .artifacts/issue-390/C1b/verify.mjs` exit 0. Repair: compute and print the required current-head exception lines in this refusal.

R2 — **wrong refusal or dead end**, `scripts/gate/main.mjs:69-72`. Input: open PRs #7/#8 on one head; repair chooses closing #8. Expected `fail` NEXT includes rerun; actual `fail` only says close all but one, an event `gate-signal` does not subscribe to. Proof: `verify.mjs` exit 0. Repair: append `RERUN_STEP`.

R3 — **wrong refusal or dead end**, `scripts/gate/landing.mjs:63-73`. Input: task #5 closed not planned without a visible Decisions reason. Expected `fail` NEXT includes rerun after the issue edit; actual `fail` omits it (also the hidden-reason variant). Proof: `verify.mjs` exit 0. Repair: append `RERUN_STEP` to issue-only repairs.

R4 — **text / incomplete NEXT**, `scripts/gate/metadata.mjs:136-137`. Input: `Landing requires docs/plans/3.md as a file at the head SHA`. Expected `fail` NEXT names owner plan approval then merge; actual `fail` says only `Merge the plan/3 PR into epic/3.` Proof: `verify.mjs` also derives the plan's protected approval need, exit 0. Repair: prepend `Ask the owner to approve the plan/3 PR, then merge it into epic/3.`

R5 — **text / forbidden command**, `scripts/ci/pr-metadata.mjs:587,618,620,842`, `scripts/gate/metadata.mjs:279`. Input: Epic child on `main`, expected base `epic/3`. Expected `fail` WHAT has no bare write command; actual WHAT says `Retarget with gh pr edit 7 --base epic/3` although NEXT is correctly wrapped. Proof: `verify.mjs` exit 0. Repair: remove retarget advice from WHAT and retain the wrapped NEXT.

R6 — **text / one voice**, `scripts/gate/landing.mjs:29,65,68-73,125`; `main.mjs:25-26`; `requirements.mjs:53,80`; `approvals.mjs:31,54`; `limits.mjs:14,43`; `checks.mjs:74`; `metadata.mjs:70-71`. Expected majority capitals, full stops, `PR`, backticks and `Ask the owner to`; actual deviations and exact replacements are itemized in `refusals.md` §One voice. Proof: `rg -n "Owner:|owner:|the owner|pull request|Re-run|re-run|gh pr edit|GATE_MODE" scripts/gate/*.mjs` exit 0; verdicts remain `fail`.

Untested refusals: **none**. `epicBody-unread` has collector plus generic whole-judge propagation coverage rather than a named case. `approval-size/integrity` are synthetic evaluator-API cases, not whole-judge outputs.

Withstood: all 55 metadata error patterns map to a tested kind/repair — `node --test scripts/gate/metadata.test.mjs` exit 0, 345 pass.
Withstood: all result/review/check/approval/base/landing/size/integrity kinds have tests — individual Gate test commands listed in `refusals.md`, all exit 0.
Withstood: every NEXT `gh` write is wrapped and no NEXT uses `gh api`; referenced repository scripts/templates/paths exist. The bare commands in R5 occur in WHAT, not NEXT.

Full table: `.artifacts/issue-390/C1b/refusals.md`. Detailed proof output: `.artifacts/issue-390/C1b/verify.log`.

Outcome: done, 30 minutes.
