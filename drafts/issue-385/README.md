# #385 Gate project checks, integrity and size (S4A-4)

## What this is
Patch 0005: `scripts/gate/checks.mjs`, tests and fixture. Old evaluators are reused, not changed.

## State in one line
Drafted (374 lines); first review failed, both points fixed; no second review.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0005-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with 0003 (with or without 0001, 0002) applied (no tests run). The patch imports nothing from #384, and the issue no longer waits for it.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
Kimi. Verdict: fail (1 blocker); both points fixed afterwards. Written by Claude.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.

## Known faults
none recorded. `scripts/gate/checks.mjs:8` holds the A9 fallback (`BASE_CHANGE_KEEPS_EVIDENCE = false`).

## What is left
1. Read the A9 result of #381 and set the constant: not recorded (minutes).
2. Second review, not by Claude: not recorded.
3. Claim, apply; confirm `pr-size.mjs`, `test-integrity.mjs`, `check-results.mjs` are unchanged against `epic/334`: not recorded.

## Do not do again
- Owner approvals in this task: 506 lines together; they are #485.
- `checks.required` lists the real job names, not `Check`.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
