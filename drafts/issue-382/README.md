# #382 Gate contract, compatible config, legacyEpics (S4A-1)

## What this is
Patches 0001 (contract in the documents, config keys, CODEOWNERS) and 0002 (AC7: groundwork's own keys stay out of new and updated projects).

## State in one line
Drafted (238 and 69 lines), never reviewed.

## Base and how to apply
Base 8dbe721; see [../gate-series/README.md](../gate-series/README.md) for the fetch step.

```sh
git apply --index --exclude=.github/CODEOWNERS --exclude=docs/overhaul/log.md .artifacts/drafts/gate-series/patches/ordered/0001-*.patch
git apply --index .artifacts/drafts/gate-series/patches/ordered/0002-*.patch
```

Commit through the wrapper after each patch, with its subject line; no `git am` (see the series README).

On badcc58: applies with those exclusions. Then add by hand the CODEOWNERS line `/scripts/gate/                  @wianvdm` and the log entry from 0001.

## Files here
- `README.md`: this file. Patches, contract and lists are in `../gate-series/`.

## Reviewed
none. Written by Claude.

## Tests run
Full suite with all nine patches on 8dbe721: 2,488 tests, 0 failed, 0 skipped. Not rerun on badcc58. Totals for this patch alone: not recorded.

## Known faults
- Log entry has `<fill in at claim>` fields.
- `docs/spec.md` 13.1 does not name the AC7 rule yet.

## What is left
1. First review by another vendor: not recorded (minutes).
2. At claim: fill the log fields; check `legacyEpics` against the open accepted Epics and `checks.required` against a recent PR; read AC1 and AC5 against the live design: not recorded.
3. Claim waits for its predecessors, #381 included (AC6).

## Do not do again
- Keys leaking: `bootstrap-tree.mjs` and the owner steps are fixed here; `kit-update.mjs` belongs to #424, so the two tasks share no file.

Shared order, suite and review rules: [../gate-series/README.md](../gate-series/README.md).
