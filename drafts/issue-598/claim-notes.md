> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #598 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #404. #416 waits for this task because of `main.json`.

**Touches** (as in the issue): `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `.github/workflows/gate-sweep.yml`, `.github/groundwork/rulesets/main.json`, `scripts/groundwork/check.test.mjs`.

**Size:** 385 changed lines in 5 files; 15 are free. **Tree** before: `68006b450e3207a825740d72a3391bd8ef8d73a5`, after the tests: `72f1ca8d488a82765d74d72bb7b15f26ea324f3d`, after the change: `a494eb80046f889784dbfc041bca4e3f2636f0aa`.

**Full suite on that tree:** 3266 of 3266, 0 failed.

**Read again: results of #401**
| Result | If it differs |
|---|---|
| A8, the clean update of F1 (8.5, 8.6): the approval survives | If not, the code stays: Gate asks for a new approval, and the lane waits for it before the next PR (AC2) |
| 8.10, an update that brings a workflow change from `main` | Refused: every open PR is skipped after each merged workflow change, until the owner grants Workflows write. Say so in the PR |
| Status and words of a merge refused because `main` moved | "Base branch was modified" is taken to be 405 or 409 (`MOVED_STATUSES`) |
| 0.4, the import without a queue and with strict on | Compare the imported file with `main.json` of this patch, field by field |
| A8 failed | AC10: keep the queue. Leave `main.json` and its test out, and ask the overseer about the lane |

A10 changes nothing here.

**Read again: #396:** the live rules of the drill after its import, and whether replacing a ruleset of the same name worked (A19). `rulesets/main.json` may have changed since db512a5.

**Refusals:** a conflict and a failed update use the stop comment of #404, checked by the same helper.
