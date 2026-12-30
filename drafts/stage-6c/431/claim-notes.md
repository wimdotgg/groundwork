> 2026-12-28: `gw on` and `gw drill` are merged (#615 as 0eb997bf). What they print, their commands with both `--name`, and what only a live run can show: `../../issue-609/after-merge.md`, `drill-outputs.md` and `on-outputs.md` beside it. The `gw on` texts are copied from the source, not from a run.

# Claim notes for #431 (S6C-4: On, drill, first issue, closing record)

**Before the claim:** #430 closed, `GATE_MODE` active, `GATE_SWEEP_LANES` unset.
**Needs from before:** a drill that can say "passed" in this project (#615 with F2); the rehearsed three import files.
**Gives:** On, one picked-up issue, `on.md`, the changed guide, the log, stage 6C closed. #434 is next (D-171).

## Order
1. Runbook 4.1 to 4.4. Visit 9. Read back all six rulesets and compare the project's three with the export: only the bypass list may differ, which the agent cannot see.
2. Only if the owner chose groundwork's release App: the release PR merges before the drill. Its first proof is the next real release, which nobody starts here: write "not proven yet" and hand it to #434.
3. Runbook 5, with the same two `--name` for `gw drill` as `gw on` got. Then the issue export.
4. Runbook 6 with the first old issue (row Q7 in `decisions.md`). Visit 10.
5. #154 and #155: left alone (row Q6). #155 is red on the project's own tests and needs a code change there.
6. Record: AC8 to AC13. Copy the `Log entry` texts of #428 to #430. `docs/adopt.md`: what really happened, and its limits. AC14 after the merge.

## Watch
- **Sessions:** one session cannot do both PRs of the drill while it holds the draft of this task, so plan a second session for the second PR, and the review by another one (seen in #419).
- `gw on` lists `allow_rebase_merge` too, if rebase merging is allowed: compare with the row of #429.
- A failed step may name the project's own rulesets. Disabled are only names that begin with `groundwork-`.
- The project's people may go on working: name every change that is not ours, and claim no equality for it.
- The gate in #434 wants one Epic, one release and one dependency update there. All three need rows 1d and 1e and the answer on the releases.

## Gaps
- `[GAP 431-1: numbers of the drill issues and pull requests, SHAs, times]`
- `[GAP 431-2: first PR that Gate passed there]`
- `[GAP 431-3: the picked-up issue, before and after]`
- `[GAP 431-4: how long Gate needs after Verify]`
- `[GAP 431-5: seven invariant answers]`
- `[GAP 431-6: urgent releases of groundwork since #428, if any]`
