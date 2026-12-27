> 2026-12-27: #399 got one corrected line. Its patches are in `issue-399/claim/` now; the `399-rebuilt.diff` named below is `issue-609/patches/1-399.diff`. The patches here are unchanged. The trees below are the older ones, on which the suites ran; the new ones are in `trees.md`.

# #406: the release lane, and the scan of a first push

State 2026-12-26T23:48Z: rebuilt, reviewed and tested, no claim. **Start with `claim-notes.md`.** Waits for #405; the lane also needs probe A10 (#401).

- **Applies on** `epic/334` db512a5 with `issue-399/399-rebuilt.diff`, the five sweep drafts and #405 on it: tree `cdb18f15`. In the order below the trees are `30e2c7bd`, `df11244a`, `25533463` and `5893f233`. Applied again when saved here, with the same trees. It also applies without #405, on `cf69077d`; `claim-notes.md` has those trees. Use `git apply --index`, never `git am`.
- 399 changed lines in 6 files, one free. Full suite without #405 under it: 3,321 of 3,321. With #405 only the tests of the touched and shared files ran: 217 of 217. Kimi, round 1: pass, no findings.
- These patches replace the five in `patches/`, which are in commit 59ba574 of this branch.

| Patch, in this order | What | Needs |
|---|---|---|
| `a1-tests.diff`, `a2-change.diff` | the first push of a branch scans every commit reachable from the pushed one | nothing |
| `b1-tests.diff`, `b2-change.diff` | the release lane, off by default, in the new `release-sweep.yml` | A10 passed |
| `fallback-if-a10-fails.diff` | in the place of both b patches, on top of `a2`: the spec says that the owner publishes releases | A10 failed |

Decided: one file of its own, hourly at minute 47; it writes only when `release-please.yml` has finished for the head of `main`; a refused write shows as a red run without an alert (D-113, D-117). An update carries the file to existing projects (D-145). If A10 fails, the issue loses AC8 and three files and becomes a Bug (note in #406).

## Only the owner's login (none for the claim or the merge into `epic/334`)
1. Before A10: the grants, environment, key and rulesets of the owner's page of #401.
2. Lane on, in the drill for #408 and later in groundwork with #389, only after `main` has no merge queue and strict updates are on:
   a. Settings → Secrets and variables → Actions → Variables: repository variable GATE_MODE = active.
   b. Settings → Environments → main → Environment variables: GATE_SWEEP_LANES = release (or add `release` to the comma-separated list).
   c. In groundwork not before #427 has merged.
   d. Off again: remove `release` from that variable.
3. Approve each release PR. A run, at minute 47 or dispatched by an agent, merges it only when its state is CLEAN, Gate is green and release-please.yml has finished for the head of `main`. If the PR is BEHIND, that run updates it and does not merge.

Left out: logs, clones, tools and the difference to the older draft.
