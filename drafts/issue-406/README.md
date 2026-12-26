# #406: the release lane, and the scan of a first push

State: written by Claude, passed by Kimi in the second round, waits for its claim (after #405). Base 854c73a, 377 changed lines in 4 files. Full suite 3,156 of 3,156 before the last patch, which changes one spec sentence.

- `contract.md`: what was built and why.
- `claim-notes.md`: the issue text to change, the PR text, the owner's steps, what is not proven.
- `patches/`: in number order.

| Patches | What | Needs |
|---|---|---|
| 0001, 0002 | the first push of a branch scans every commit reachable from the pushed one | nothing |
| 0003 to 0005 | the release lane, off by default, in the new `release-sweep.yml` | probe A10 (#401). If it fails, leave these out and add the sentence in `claim-notes.md` |

## Apply
`git apply --index patches/NNNN-....diff`, one commit each through `scripts/agent/token.mjs exec`. The mail headers of the patches are taken out on purpose, so `git am` does not work: the wrapper has to set the author.

Decided (D-113, D-117): one file of its own, hourly at minute 47; it writes only when `release-please.yml` has finished for the head of `main`; a refused write shows as a red run without an alert; the kit does not list the file.
Do not name `release` in `GATE_SWEEP_LANES` before `main` has no merge queue and strict updates are on (#598, #389), and in groundwork not before #427 has merged. The texts here name #404 for the ruleset; it moved to #598.
Left out: logs, scratch clones and tools.
