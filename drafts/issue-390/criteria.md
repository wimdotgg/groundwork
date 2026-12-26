# #390 chore(docs): record stage 4a shadow-ready Gate evidence (S4A-C)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

Stage 4A closes with Gate on `epic/334`, inert, and not yet on `main`. Probe and evaluator evidence and the seven invariant answers are recorded; no release is affected.

## Touches

- `docs/workflow.md`
- `docs/overhaul/log.md`

## Acceptance criteria

- [ ] AC1 This task starts after #388 is closed as completed; `gate.yml`/`gate-signal.yml` are on `epic/334` but remain inert with `GATE_MODE` unset, and Gate is not yet on `main`.
- [ ] AC2 The log links the A6, A12, A17, A7 and A9 records, says that A19 moved to #396, and links every child PR and its tests and the final full-suite/actionlint/zizmor results.
- [ ] AC3 The seven invariant answers explicitly cover traceability, current-head checks, actionable blocks, today's checks as the only authority, unchanged permissions/rulesets, rollback on `epic/334`, and named next actions for generated projects and PR `#333`.
- [ ] AC4 `docs/workflow.md` states that Gate code and workflows are present off by default, shadow cannot authorize or block, and #391 is the next task; no instruction tells a session to enable Gate early.
- [ ] AC5 This PR closes #340 as completed after it merges into `epic/334`; no release is affected.
- [ ] AC6 The log names the three leftovers of #480 with the decision on each: a footer without an exact `---` line above it counts as none, so its session can hold a second task and clear its own review; a lone carriage return in a State field can damage the footer; and `resolve-thread` compares repository names case-sensitively.
- [ ] AC7 Every outcome and fallback of #380 and #381 is recorded and the Gate rules agree with it: the probe table in `docs/spec.md` 7.2, `scripts/gate/` and the workflows of #388. This includes the constants for a clean base update and a base change in `approvals.mjs`, `checks.mjs` and `review.mjs` (A7, A9), and whether the `commit_id` of an approval can be trusted after a pushed merge with a hidden edit.
