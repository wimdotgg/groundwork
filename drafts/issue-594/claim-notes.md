# #594 at the claim

Common steps: `claim-notes-common.md`. Waits for #399. Does not wait for #401.

**Touches** (as in the issue): `scripts/gate/lanes.mjs` (new), `scripts/gate/lanes.test.mjs` (new), `scripts/gate/post.mjs`, `scripts/gate/sweep.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 392 changed lines in 6 files; 8 are free. **Tree** before: `6d37bd311d7e76312e18dae4a20e66753a791ba6`, after the tests: `4def0e0c65b1a3687948ebba00be855148a8fa0f`, after the change: `794615e29b628426e8986d0e4e5bcc2a727c08b8`.

**Full suite on that tree:** 3249 of 3249, 0 failed.

**Read again**
- The merged #399 against `399-rebuilt.diff`: it changes `sweep.test.mjs` and `main.mjs` too, and `run()` of `main.mjs` takes an optional `config`.
- `lanes.mjs` ships to projects through `KIT_PATHS` (`scripts/gate/`) and `gate-sweep.yml` with it. `scripts/groundwork/` does not ship, so the test over the workflow file stays there.
- #396: whether its drill changed `gate-sweep.yml`, `post.mjs` or the check titles in `TITLES`. Its record is `docs/overhaul/cutover-gate.md`.
- #401 is not needed. Sentences marked **(Workflows)** in the spec text stay in.

**Refusals:** none. The job prints reasons for a skip in the log and posts nothing, so there is nothing for `assertVoice`.
