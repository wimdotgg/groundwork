> 2026-12-27: the patches in this branch are newer than this text: rebuilt on the repaired Gate of #396 (D-151). Trees, sizes and test counts below are the older ones; the new ones are in `trees.md`. An armed PR no longer waits (`row-differences.md`).

# Kimi k3.1-pro on the rebuilt draft of #409
- Round 1 (tree 6ad46a26): fail. The setup does not set `GATE_SWEEP_LANES`. Declined: lanes stay off until the drill has passed.
- Round 2 (6ad46a26): fail. A green shadow run without a `post` job proves no key. Accepted: `docs/setup.md:246`.
- Round 3 (438ff2ea): pass. No must-fix; no way found to pass a deploy off as Gate's job.
- Round 4 (91e94403, only `since-round3.diff`): pass. Note: an exact copy of `release-sweep.yml` under another file name is also taken for ours. Left so: the bytes are ours, and a name that says deploy still blocks.
- Round 5 (61e22e91, only `since-round4.diff`, the lines for #425; allowed by the coordinating session): pass, no findings. Look tests 19 of 19 in five states.
