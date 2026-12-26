# #404 feat(gate): enable sweep updates, merges and retire merge queue (S5-3)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

The keeper sweep can update ready work, open the correct sync PR for an Epic or stage landing, merge approved green work that no session armed, and report conflicts. The `main` ruleset file drops its merge queue in favor of strict freshness, but live activation remains with `#408`.

## Touches

- `scripts/gate/sweep.mjs`
- `scripts/gate/sweep.test.mjs`
- `scripts/gate/main.mjs`
- `scripts/gate/main.test.mjs`
- `.github/workflows/gate-sweep.yml`
- `.github/groundwork/rulesets/main.json`

## Acceptance criteria

- [ ] AC1 When A8 passed and the relevant lane is activated, the keeper updates an approved ready PR whose own diff is unchanged, waits for fresh Gate on the new head, and merges an approved green unarmed PR. An unapproved, red, draft, or stale-evidence PR is never merged.
- [ ] AC2 `gh pr merge N --auto --squash` remains the documented agent command and arms auto-merge when no queue exists; the sweep also merges eligible work that was never armed. This is bridge B12. The workflow uses keeper App credentials for writes that must trigger follow-on events, never the built-in `GITHUB_TOKEN`.
- [ ] AC3 A clean base-only update preserves owner approval only under the A7 behavior encoded by `#387`; an own-diff change always requires fresh approval and current-head second-agent review. If A7 failed, the documented fallback requests approval again after a base update and runs one ready PR at a time: the sweep updates and merges the oldest approved green PR, and touches the next one only after that merge. This is bridge B13.
- [ ] AC4 For an approved waiting Epic the sweep opens and merges `sync/E` as a merge-commit PR instead of updating `epic/E` directly. For every PR targeting `main` with head `epic/N`, whatever the issue type of `#N`, it opens `sync/N` and never pushes or merges an update directly into that head. A fixture shows a stage landing behind `main` taking this path. This is the stage-branch rule in bridge B33.
- [ ] AC5 Update or sync conflicts stop that lane and post a comment naming the cause and `say: continue #N` for a PR or `say: continue #E` for an Epic; no force-push, rebase, direct `main` push, or merge with red checks occurs.
- [ ] AC6 The desired `main` ruleset has no `merge_queue` rule, has strict required-status-check freshness enabled, retains squash-only merges and keeper Gate, and does not add a wildcard queue to `epic/*`. If A8 failed, the implementation and record retain the queue and read-only sweep fallback instead.
- [ ] AC7 Scheduled and manually dispatched sweep runs have least-privilege permissions, non-cancelling serialization per repository, bounded runtime, and output naming every updated, opened, merged, skipped, or conflicted PR with its reason.
- [ ] AC8 Every write lane is off until the owner names it in the variable `GATE_SWEEP_LANES` of the `main` environment (comma-separated: `update`, `sync`, `merge`, `dependency`, `release`). Unset, empty or unknown values enable nothing: a fixture with `GATE_MODE=active` and no lanes records zero update, sync, merge, dependency or release writes. `#405` and `#406` read the same variable. The name is this task's default because no source names one.
