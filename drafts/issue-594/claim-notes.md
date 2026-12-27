> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #594 at the claim

Common steps: `claim-notes-common.md`. Claimed on 2026-12-27, PR #618. Does not wait for #401.

**Touches** (as in the issue): `scripts/gate/lanes.mjs` (new), `scripts/gate/lanes.test.mjs` (new), `scripts/gate/post.mjs`, `scripts/gate/sweep.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 394 changed lines in 6 files; 6 are free. **Tree** before: `161e90d5d760`, after the tests: `118469f90760`, after the change: `aae7add6b322`.

**Tests, before #396 and #399 merged:** touched tests 830 of 830, 0 failed. The claim runs the full suite.

**Read again**
- The merged #399 equals `issue-399/claim/399-final.diff` and one sentence of `docs/spec.md` 13.1. It changes `sweep.test.mjs` and `main.mjs` too, and `run()` of `main.mjs` takes an optional `config`.
- The merged #396 equals `0-repair-gate-3.diff` and two documents (compared on 2026-12-27). This task reads every check of Gate on a head, and a pass beside an unfinished one is no candidate. An armed auto-merge keeps no PR back any more; an `auto_merge` that GitHub leaves out still does.
- `lanes.mjs` ships to projects through `KIT_PATHS` (`scripts/gate/`) and `gate-sweep.yml` with it. `scripts/groundwork/` does not ship, so the test over the workflow file stays there.
- #396: whether its drill changed `gate-sweep.yml`, `post.mjs` or the check titles in `TITLES`. Its record is `docs/overhaul/cutover-gate.md`.
- #401 is not needed. Sentences marked **(Workflows)** in the spec text stay in.

**Refusals:** none. The job prints reasons for a skip in the log and posts nothing, so there is nothing for `assertVoice`.
