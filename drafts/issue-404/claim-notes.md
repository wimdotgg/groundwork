> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #404 at the claim

Common steps: `../issue-594/claim-notes-common.md`. Waits for #594, #399 and #401.

**Touches** (as in the issue): `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/post.mjs`, `scripts/gate/sweep.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`.

**Size:** 391 changed lines in 6 files; 9 are free. **Tree** before: `794615e29b628426e8986d0e4e5bcc2a727c08b8`, after the tests: `138e277c2317dab44d79d7e13442943974de15b6`, after the change: `68006b450e3207a825740d72a3391bd8ef8d73a5`.

**Full suite on that tree:** 3258 of 3258, 0 failed.

**Read again: results of #401** (`docs/overhaul/probes/stage-5.md`)
| Result | If it differs |
|---|---|
| A8 passed | Failed: stop, ask the overseer. The keeper writes nothing then; the queue and a sweep that only reports stay |
| 8.7, the whole message of a merge with `commit_message=""` | `isMessage()` allows the title, blank lines and `Co-authored-by` lines. Anything else on `main` would end every merge red |
| 8.8 to 8.10, Workflows write | Proven without the grant: the skip in `workflowProblem()` can go, with AC9 and its tests. Refused: the skip stays, the grant is the owner's choice in #389 |
| The status of a refused merge | `MOVED_STATUSES` (from #598) takes 405 and 409. Here every refusal stops |
| 0.1, the grants | `act` asks for Contents and Pull requests write only |
| `mergeable_state` and `auto_merge` as the built-in token sees them | `choose` and `act` read with `github.token`. If `auto_merge` is hidden, every PR is skipped as "GitHub did not say whether its auto-merge is armed" |

A10 changes nothing here; it is for #406.

**Read again: #396** (`docs/overhaul/cutover-gate.md`): whether a session's `--auto` in the drill merged by itself without a queue, and any change to the environment `main` or to `gate-sweep.yml`.

**Refusals:** the stop comment now speaks WHAT, WHY and NEXT and is built with `createFailure`. The shared test helper runs `assertVoice` on every comment of every test in `lanes.test.mjs`, so #598 is covered too.
