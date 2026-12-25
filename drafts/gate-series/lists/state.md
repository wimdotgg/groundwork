# State of the Gate drafts, 2026-12-25

Base: 8dbe721 (the branch `issue/370` is gone; see `../README.md` for fetching it). The patches in `patches/ordered/` apply in number order with `git am`. A task that is claimed alone needs only the patches it depends on. The drafts are published in `patches/ordered/`; none is claimed or has a PR. The suite logs named below are not published.

"Second review" means: a new review after the fixes of the first one. None was started, because of the HOLD.

| Patch | Task | Lines | Written by | Review | Open |
|---|---|---:|---|---|---|
| 0001 | #382 contract, config, CODEOWNERS | 238 | Claude | none | first review; log fields to fill at claim |
| 0002 | #382 AC7: keep groundwork's own keys out of new projects | 69 | Claude | none | first review; spec 13.1 does not name the rule yet |
| 0003 | #383 guidance and aggregation | 379 | Gemini | Claude: fail (no Gate hole), all points fixed | second review |
| 0004 | S4A-3b landing rules | 406 | Claude | Gemini: fail (1 blocker), all 4 points fixed | over 400 lines: trim or split; second review |
| 0005 | #385 checks, size, integrity | 374 | Claude | Kimi: fail (1 blocker), both points fixed | second review |
| 0006 | S4A-4b owner approvals | 178 | Claude | Kimi: fail (1 blocker), both points fixed | second review |
| 0007 | #387 review evidence | 377 | Claude | Gemini: fail (reasons only), all points fixed | second review |
| 0008 | #384 today's metadata rules in Gate | 259 | Gemini, then Kimi | none by another family; read by the orchestrator | first review (Claude) |
| 0009 | S4A-3c legacy epics, grouping issues | 315 | Gemini, then Kimi | none by another family; read by the orchestrator, one fail-open repaired | first review (Claude); known fault below |

Known fault in 0009, not repaired: the NEXT text for missing owner exceptions (`scripts/gate/metadata.mjs`, kind `owner-exceptions`) tells the owner to apply the labels `size-exception` and `integrity-exception`. Gate does not accept those labels; it needs the exception recorded in an owner review of the current head.

Suite on all nine patches together: 2,488 tests in 55 files, 0 failed, 0 skipped (`suite/a2.log`, `suite/b2.log`). Replay: 0 differences (`replay/`, 90 merged PRs), compared as merged and with the merged state undone. None of the 90 is a plan, sync or landing PR; for those the proof is the existing fixtures in `pr-metadata.test.mjs`, whose expectations are unchanged.

## Lines that depend on a probe

| Probe | Place | Value now | Change when |
|---|---|---|---|
| A7 | `scripts/gate/approvals.mjs:7`, `scripts/gate/review.mjs:7` | `CLEAN_BASE_UPDATE_KEEPS_EVIDENCE = false` | A7 shows that a clean update keeps approval and review: set both to true |
| A9 | `scripts/gate/approvals.mjs:9`, `scripts/gate/checks.mjs:8`, `scripts/gate/review.mjs:8` | `BASE_CHANGE_KEEPS_EVIDENCE = false` | A9 shows that evidence survives a base change: set to true |
| A6, A7, A9, A12, A19 | `docs/spec.md:597-605` (one table with rule and fallback) | fallback in force until recorded | write the outcome in place of the pair of columns |
| A6: the App may write the check; a required check can be bound to that App | `docs/spec.md:566` ("One result") and the A6 row at `:601` | written as the contract | open longer since D-38 (stand-in judge with `GITHUB_TOKEN`): if one of the two fails, the author of the check in both lines changes |
| all | `docs/overhaul/log.md:210-218` | `<fill in at claim>` | at the claim of #382 |

#383, #384, S4A-3b and S4A-3c have no such line. `scripts/gate/main.mjs` and the workflows (#388) will hold the rest of A6 and A12.

## Evidence per criterion

Test names are in the named test file. "Claim" is what only the claimed task can prove.

### #382
- AC1, AC5: `docs/spec.md` 7.2, pointers in `AGENTS.md` and `docs/workflow.md`. No test. Claim: read against the live design parts.
- AC2: `config.test.mjs`, "#382 AC2: CODEOWNERS gives scripts/gate/ to the repository owner".
- AC3: `legacyEpics: [334]`. Claim: compare with the live list of open accepted Epics.
- AC4: `config.test.mjs`, the "#382 AC4" tests.
- AC6: log entry with open fields. Claim: all of it.
- AC7 (new): `bootstrap-tree.test.mjs` and `steps.test.mjs`. The update path belongs to #424.
- AC8 (new): `config.test.mjs`, "the repository config names no check that Gate replaces". Claim: compare with the checks of a recent PR.

### #383
- AC1, AC2: `guidance.test.mjs`, all kinds with hostile values, quote, both renderers.
- AC3: `evaluate.test.mjs`, the fail-closed table, duplicates and order.
- AC5: the two modules import only each other.

### #384
- AC1: `metadata.test.mjs`, "AC1 and ERROR_ROWS: all fixtures and BASES pairs match legacy and every error has a row".
- AC4, AC5: the tests of the same name in `metadata.test.mjs`.
- AC6: `pr-metadata.mjs` is untouched by this patch.

### S4A-3c
- AC1 (AC2 of #384): "AC2: Epic state fails closed; listed Epics use accepted and unlisted Epics use plans".
- AC2 (AC3): "AC3: legacy branch bases and the visible lands epic/E exception produce landing".
- AC3 (AC7): "AC7: only an unlisted Epic base needs an open epic or plan PR".
- AC4: "Grouping issues and unread sub-issue counts are refused".
- AC5: the replay and the unchanged fixtures. Claim: the check on its own PR.

### S4A-3b
- AC1 (AC8 of #384), AC2 (AC9), AC3: `landing.test.mjs`, one test or fixture per case. Claim: facts of a real landing come with #388.

### #385
- AC3, AC7: `checks.test.mjs`, the check cases and "A9 decides whether a run survives a base change".
- AC4, AC5: `checks.test.mjs`, the "size:" and "integrity:" tests.
- AC6: the three old source files are unchanged against 8dbe721. Claim: the same against `epic/334` on the day.

### S4A-4b
- AC1, AC2, AC3: `approvals.test.mjs`, the approval cases, "A7 decides ...", "A9 decides ...". Claim: replay of the real A7 and A9 observations.

### #387
- AC1 to AC5: `review.test.mjs`. AC2 for the real A7 and A9 observations, and the missing owner approval on a release PR (S4A-4b), need the claimed task.

## Facts for #388
In `lists/issue-edits.md`, section #388.
