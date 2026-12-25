Closes #380

<!-- Ready draft: replace every {{...}} with observed evidence. Do not mark ready while a result or required check is unresolved. -->

## Summary
- Problem: Stage 4A needs a re-checked gate, a complete drill procedure, and observed signal/judge, keeper/environment, and repository-secret answers before Gate implementation.
- Change: Record the Stage 4A gate, owner and agent runbook, verbatim fixtures, safety stops, A6/A12 results, fallbacks, cleanup, and the documented A17 answer.
- Live outcome: A6 {{A6_OUTCOME_AND_FALLBACK}}; A12 {{A12_OUTCOME_AND_ENVIRONMENT_REFUSAL}}; A17 answered by GitHub documentation without a live secret.
<!-- Only plan/E and epic/E PRs may fill the next line; other PRs leave it empty. -->
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | `docs/overhaul/probes/stage-4-apps.md` records the current `epic/334` re-check, base SHAs, open predecessor work, every task/bridge, owner steps, and `legacyEpics`. `plan-lint 334 --post` exited 0 at 2026-12-25 16:51Z. Final accepted-Epic read: {{LEGACY_EPICS_FINAL_AND_URL}}. The dated Epic decision line is post-merge work. |
| AC2 | The record contains every agent command, owner page/field/value, expected/observed fields and safety stops. Checklist comment: {{ISSUE_380_CHECKLIST_URL}}. The session retained its claim and renewed it through checkpoints: {{CHECKPOINT_URLS}}. No decision hold was used during the sitting. |
| AC3 | Main signal/judge/Gate: {{MAIN_RUN_AND_CHECK_URLS_SHAS}}. Merge-group signal/judge/Gate: {{GROUP_RUN_AND_CHECK_URLS_SHA}}. Epic signal/judge/Gate: {{EPIC_RUN_AND_CHECK_URLS_SHA}}. Isolation and missing-signal results: {{ISOLATION_AND_MISSING_SIGNAL_RESULTS_URLS}}. Classification and selected fallback: {{A6_CLASSIFICATION_AND_FALLBACK}}. |
| AC4 | Keeper {{KEEPER_APP_ID}} permission read or owner-step fallback: {{PERMISSION_EVIDENCE_URL}}. Drill-only installation: {{INSTALL_EVIDENCE_URL}}. Off-main environment run {{ENV_ACCESS_RUN_URL}} at head {{ENV_ACCESS_HEAD_SHA}}: {{EXACT_REFUSAL_AND_BEFORE_JOB_START_RESULT}}. Private-App documentation links are in the record; personal installation remains #419. |
| AC5 | https://docs.github.com/en/actions/reference/security/secure-use states that users with write access can read repository Actions secrets. Repository secrets therefore count as visible to every branch workflow, and On requires main-only environments. No live secret or marker workflow was created. |
| AC6 | A6/A12/A17 tables carry UTC times, actor/session kinds, public organization Free repository, SHAs, non-secret ids, actions, expected/observed results, run/PR URLs, fallbacks and cleanup. Raw A7/A9/A19 evidence comment for #381: {{RAW_EVIDENCE_COMMENT_URL}}. Final cleanup and retained resources: {{CLEANUP_EVIDENCE_URLS}}. Every failed probe outcome or parked lock: {{FAILED_PROBE_OUTCOMES}}. |

## Executed checks
- [x] `node scripts/agent/token.mjs exec -- node scripts/agent/plan-lint.mjs 334 --post`: exited 0 at 2026-12-25 16:51Z after the Touches correction.
- [x] Embedded `signal.yml`, `judge.yml`, `signal-target-fallback.yml`, `env-access.yml`, and `probe-main.json` comparison: byte-identical during preparation.
- [x] `git diff --check`: {{FINAL_DIFF_CHECK_RESULT_TIME_Z}}.
- [x] `node --test "scripts/**/*.test.mjs"`: {{FULL_SUITE_RESULT_COUNTS_TIME_Z}}.
- [x] Evidence URL and secret-material inspection: {{URL_AND_SECRET_SCAN_RESULT_TIME_Z}}.
- [x] Final fixture states, ruleset read-back and accepted-Epic list: {{FINAL_READ_BACK_RESULTS_TIME_Z}}.

## Unexecuted checks
- [ ] Dated Epic decision line: post after merge as AC1 requires.
- {{UNEXECUTED_CHECKS_NONE_OR_EXACT_REMAINING_ITEM}}

## Risk and rollback
- Risk: high. A6 is the feasibility gate for dependent stages, and a probe mistake could expose a credential or write outside the disposable drill.
- Rollback: stop the sitting and revert this record. Revoke only an exposed test credential through the owner. After two A6 failures, park S4A, S4B, S5 and S6A through S6D except S6D-F; with the owner's yes, follow the stop-after-Stage-3 route. A fallback signal leaves deletion behavior unproven for #393.
- Observed fallback or parked stages: {{SELECTED_FALLBACK_OR_NONE}}.

<!-- Only plan/E and epic/E PRs use this section; other PRs leave it empty. An empty section keeps the squash body empty. -->
## Release notes

## State  (checkpoint {{CHECKPOINT_NUMBER}} · {{CHECKPOINT_TIME_Z}} · {{MODEL_HARNESS}} · session {{SESSION_ID}})
Done:        {{DONE_SUMMARY_WITH_RESULTS_AND_CLEANUP}}
In progress: none
Next:        post the dated Epic decision line after merge
Proven:      {{PROVEN_AC1_TO_AC6_EVIDENCE_LINK}}
Unproven:    {{UNPROVEN_NONE_OR_EXACT_LIMITATION}}
Rejected:    {{REJECTED_ATTEMPTS_OR_NONE}}
Gotchas:     {{FALLBACK_MISSING_SIGNAL_OR_OTHER_LIMITATION}}
Open:        {{OPEN_NONE_OR_OWNER_DECISION}}

## Review log
- 2026-12-25: the first preparation review failed the owner page on the missing Active `main` check; the second review passed. All findings were fixed except the retained title/back-out nit.
- {{FINAL_REVIEW_HEAD_SHA_REVIEW_URL_AND_FINDINGS}}

---
Agent: {{MODEL_HARNESS}} · session {{SESSION_ID}}
