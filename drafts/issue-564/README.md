> Older than RESUME.md, which wins (2026-12-26).

# #564 Gate rules only where Gate has passed a PR

- State: written, not claimed. Waits for #395; the link to #399 is in question (`../RESUME.md`, decision 8). Handover: `../handover/s4b-6.md`. The second half is #578.
- `564-decision.diff`: 400 lines, 10 files: no line is free. Written by Claude. Kimi: fail, then pass. **The last change is not reviewed**: the notice of `gate-rules.mjs` now says how many PRs were read ("N read"), with its tests.
- `contract.md`: part A is this task, part B is #578. `red.txt`: the tests that failed before the code.

## Apply
On the live ff438840 it applies after #388, #392, #393 and #395, with #559 or without. Last suite: 3,064 of 3,064 on f214795, before small fixes; after them only its own test files ran. **Nothing has run on ff438840.** Rebuild after #572.

## Accepted, for the PR text
- The way back still reads the kit version, the code-scanning state and the live rulesets. If one cannot be read, it stops before any write.
- A new organization's first `apply-settings` ends red on `main.secrets.KEEPER_APP_KEY` and `main.variables.KEEPER_APP_CLIENT_ID` until the owner has set them. #399 changes this to `deferred`.
- When a keeper App is replaced, a repository gets the old checks again until the new App has passed a PR.
- #397 must give new projects a start without the old jobs.
