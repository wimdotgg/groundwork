# #415 `gw install --write`: push, PR and labels

- State: written, not claimed. **Review round 2 failed on two points that are not repaired** (R2, R3 in `../issue-576/review-round-2.md`). Waits for #552 and #576. Handover: `../handover/s6a-5.md`.
- `415.diff`: 373 lines, 5 files. Written by Claude, reviewed by Kimi.
- `contract.md`: input, output, decisions per file, what a rerun does. It also covers #550, #551, #558, #563, #552 and #576. `split.md`: the first cut; later cuts are D-87 and D-89. The live issues win over both.

## Apply
After `../issue-552/552.diff` and `../issue-576/576.diff`. Applies on 60c90b0 + #563. On the live ff438840 it conflicts in `scripts/gw.mjs`, only because of #552's conflict there: solve that one first, then add `--write` in the same places.

## Not repaired, with the recommendation
- R2: an open install PR whose text or plan changed still gets missing labels. Recommended: never write to an open PR; print its URL and the command that adds the labels. **This changes AC3**, so it needs the coordinating session's yes.
- R3: somebody creates `issue/N` at the pinned head between our read and our push; the push then moves it forward. No work can be lost. Forcing with a lease is forbidden here (AGENTS.md, 6.4). Recommended: a known limit in the PR.
- Declined in round 1: a fresh preview before adding labels to an open PR. A moved default branch would block it for good.

## Afterwards
One real run against `wimdotgg/groundwork-drill` as the agent App: branch and PR, closed without a merge. Look first whether other drill work runs there. Real token and real push are not proven until then.
