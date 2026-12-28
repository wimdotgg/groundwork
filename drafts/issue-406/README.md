> **#406 merged as 3ea34f34, history.** Do not apply the patches here.

> 2026-12-28: `b1-tests` and `b2-change` are new. The lane now also starts when `gate` or `release-please` finishes, so it does not wait for its schedule.
>
> 2026-12-27: the patches are rebuilt on the repaired Gate of #396 (D-151). Order, trees and tests: `trees.md`; what changed: `row-differences.md`, both beside the task folders.

# #406: the release lane, and the scan of a first push

State 2026-12-27, 22:45 SAST: built again on the merged #594 and the new #404 (D-157), reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #405; probe A10 (#401) has passed, so the b patches ship and the fallback does not.

- **Applies on** `epic/334` 2e2e7e17 and then #404, #598, #601, #590, #405 on it: tree `fdf1a164c0a3`. In the order below the trees are `9a5efa41eb82`, `d03cc71a8e62`, `8d1ac5261222` and `bfb66baf8f09`. Use `git apply --index`, never `git am`.
- 400 changed lines in 6 files, none is free. Full suite on 2026-12-28: 3,341 of 3,341. Kimi read what changed: pass, no findings, on the difference to the draft it passed on 2026-12-27. The claim runs the full suite again.
- These patches replace the five in `patches/`, which are in commit 59ba574 of this branch.

| Patch, in this order | What | Needs |
|---|---|---|
| `a1-tests.diff`, `a2-change.diff` | the first push of a branch scans every commit reachable from the pushed one | nothing |
| `b1-tests.diff`, `b2-change.diff` | the release lane, off by default, in the new `release-sweep.yml` | A10 passed |
| `fallback-if-a10-fails.diff` | in the place of both b patches, on top of `a2`: the spec says that the owner publishes releases | A10 failed |

Since the rebuild (D-151): the lane waits while an unfinished `Gate` stands on the head, merges an armed release PR like any other, and ends green when GitHub merged the same head first.

Decided: one file of its own, started by each finished run of `gate` or `release-please`, hourly at minute 47 as the net, or by hand; it writes only when `release-please.yml` has finished for the head of `main`; a refused write shows as a red run without an alert (D-113, D-117). An update carries the file to existing projects (D-145). If A10 fails, the issue loses AC8 and three files and becomes a Bug (note in #406).

## Only the owner's login (none for the claim or the merge into `epic/334`)
1. Done in #401: the grants, environment, key and rulesets.
2. Lane on, in the drill for #408 and later in groundwork with #389, only after `main` has no merge queue and strict updates are on:
   a. Settings → Secrets and variables → Actions → Variables: repository variable GATE_MODE = active.
   b. Settings → Environments → main → Environment variables: GATE_SWEEP_LANES = release (or add `release` to the comma-separated list).
   c. In groundwork not before #427 has merged.
   d. Off again: remove `release` from that variable.
3. Approve each release PR. Your approval starts the run by itself. It merges the PR only when its state is CLEAN, Gate is green and release-please.yml has finished for the head of `main`. If the PR is BEHIND, that run updates it and does not merge.

Left out: logs, clones, tools and the difference to the older draft.
