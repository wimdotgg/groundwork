# #484 Gate legacy epics and grouping issues (S4A-3c)

## What this is
Patch 0009: policy parameter in `scripts/ci/pr-metadata.mjs`, Gate rules in `scripts/gate/metadata.mjs`, two lines of `docs/spec.md`.

## State in one line
Drafted (315 lines), not reviewed by another family; one known fault.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index .artifacts/drafts/gate-series/patches/ordered/0009-*.patch
```

Commit through the wrapper, with the patch's subject line; no `git am` on the issue branch (see the series README).

On badcc58: `git am` succeeds with 0001, 0003 and 0008 applied (no tests run). Needs #382 and #384 merged.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
none by another family; read by the session that ran the drafting, which had one fail-open repaired. Written by Gemini, then Kimi.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.
Replay of the old check on 90 merged PRs: 0 differences in 180 comparisons (reported, log not stored; run it again).

## Known faults
- The NEXT text of kind `owner-exceptions` in `scripts/gate/metadata.mjs` tells the owner to apply the labels `size-exception` and `integrity-exception`. Gate does not accept labels; it must ask for the exception in an owner review of the current head.

## What is left
1. Repair the NEXT text and its test: not recorded (minutes).
2. First review (Claude), with 0008, before all others: not recorded.
3. Claim, apply, run the suite and replay; check on its own PR: not recorded.

## Do not do again
- Keeping this inside #384: 553 lines together.
- `loadIssueFacts` gives ancestors no state; the Epic state is its own fact, and unread fails.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
