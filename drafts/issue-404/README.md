> Older than RESUME.md, which wins (2026-12-26).

# #404 the sweep finishes approved work

- State: contract only. **No code.** It waits for four decisions, which stand on top of `contract.md` and in `../RESUME.md`. Handover: `../handover/s5-3.md`.
- `contract.md`: lanes, what is read again before a write, what is never done, limits. Not reviewed.
- `probe-clean-update.mjs`: run `node probe-clean-update.mjs <checkout>`. Shows that `findCleanUpdates` stops at a merge of `sync/E` ("its second parent is not on the base branch") and accepts a direct merge of `main`. Run on ff438840 on 2026-12-26: the fault is there. It has no task yet.
- Base for the code: the live `epic/334` after #393, #559 and #395; `sweep.mjs` stays as #393 leaves it.
