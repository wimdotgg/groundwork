> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #598 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #404. #416 waits for this task because of `main.json`.

**Touches** (as in the issue): `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `.github/workflows/gate-sweep.yml`, `.github/groundwork/rulesets/main.json`, `scripts/groundwork/check.test.mjs`, `scripts/human/inbox.mjs`, `scripts/human/inbox.test.mjs`.

**Size:** 392 changed lines in 7 files; 8 are free. **Tree** before: `b22e0e8883e2`, after the tests: `c57f096369cf`, after the change: `2001ee301695`.

**Tests, before #396 and #399 merged:** touched tests 847 of 847, 0 failed. The claim runs the full suite.

**Read again: results of #401**
| Result | If it differs |
|---|---|
| A8, the clean update of F1 (8.5, 8.6): the approval survives | If not, the code stays: Gate asks for a new approval, and the lane waits for it before the next PR (AC2) |
| 8.10, an update that brings a workflow change from `main` | Refused: every open PR is skipped after each merged workflow change, until the owner grants Workflows write. Say so in the PR |
| Status and words of a merge refused because `main` moved | "Base branch was modified" is taken to be 405 or 409 (`MOVED_STATUSES`) |
| 0.4, the import without a queue and with strict on | Compare the imported file with `main.json` of this patch, field by field |
| A8 failed | AC10: keep the queue. Leave `main.json` and its test out, and ask the overseer about the lane |

A10 changes nothing here.

**Read again: #396:** the live rules of the drill after its import. A19 is answered: GitHub refuses to import a name that exists, so a live ruleset is renamed first (D-153). `rulesets/main.json` may have changed since db512a5.

**One sentence to repair (AC12, D-151):** `UNFINISHED` in `inbox.mjs` says "blocks the PR until the next hourly gate-sweep run". The drill of #396 does not bear that out: after a sweep had closed the check, GitHub still called the PR blocked 2 minutes and 20 seconds later, and only a new commit was free. New words: "; an older Gate check is unfinished and blocks the PR; a new commit frees it". The test in `inbox.test.mjs` quotes the old ones: change it too. No line more. Kimi reads both with the difference at the claim.

**Refusals:** a conflict and a failed update use the stop comment of #404, checked by the same helper.
