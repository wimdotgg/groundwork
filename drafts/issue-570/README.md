# #570 bot PRs are known by proof, not by name

- State: written and reviewed, not claimed. Waits for #388. Handover: `../handover/s4a-c.md`.
- `570.diff`: 349 lines, 15 files. Written by Claude. Kimi: pass, no findings; 11 deliberately broken copies were all caught. `red.txt`: the tests that failed before the code.
- Findings behind it: A1 and A3 in `../issue-390/reports/`.

## Apply
- Base: af413ba + the draft of #569.
- On the live ff438840, plain `git apply` fails in `docs/spec.md`; `git apply --3way --index` solves it without a conflict, with or without #388 and #392 below it. #577 also changed `pr-metadata.test.mjs`: look at that file once.
- The full suite on the merged #569 is owed.

## Decisions
- Dependabot's commits need a verified signature **and** Dependabot as the account that pushed them. An unproven commit makes the update unclassified, so the owner decides.
- Until this is on `main` with #426, nobody touches a Dependabot PR, #333 included (D-98).
