> Older than RESUME.md, which wins (2026-12-26).

# #578 kit-update holds the Epic ruleset back, one setup order

- State: written and reviewed (Claude, Kimi: fail, then pass), not claimed. Waits for #564; the link to #399 is in question (`../RESUME.md`, decision 8). Handover: `../handover/s4b-6.md`.
- `578.diff`: 203 lines, 7 files. Three small fixes in #564 and #578 came after the last full suite; its two test files passed after them. Contract: part B of `../issue-564/contract.md`. `red.txt`: the tests that failed before the code.

## Apply
On the live ff438840, after the other drafts, plain `git apply` fails in `docs/setup.md`, because #392 changed item 3 next to it. `git apply --3way --index` solves it without a conflict; read the numbered list once afterwards. **Not tested on ff438840.** Rebuild after #572.

#399 replaces its sentence "the first run ends red on two rows": the two keeper values show as `deferred` there. If #399 merges first, correct that sentence here.
