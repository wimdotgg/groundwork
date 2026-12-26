> Saved 2026-12-26T23:09Z from the thread s5-3. Decided as D-148: `GATE_SWEEP_LANES` stays unset until `gw drill` says "passed".

# Point 7: can the sweep take the proof of the missing signal away (#615)?

Read from the rebuilt code of #594 to #590, `observe.mjs` and the contract of #609. Nothing was run live.

**Short: not while the head has no Gate result, or only the keeper's "has no Gate result". After a pass on that head: yes, when the lane is on.** The sweep then merges the add PR (lane `merge`), or updates it when it is behind (lane `update`).

## Why not before a pass
- `place()` in `lanes.mjs` asks `gateProblem()` before it picks a lane, for `merge`, `update` and `sync` alike. Only a posted `Gate` of the keeper with the title `passed` gets past it. Missing or refused is a skip.
- The sweep never makes that pass itself. For a head without a result, `judgeForSweep` in `observe.mjs` only refuses or waits; it does not call the judge. Its own refusal also counts as missing in the next sweep. Only an event (`gate.yml`) replaces it.
- The forged `Gate` of step 4 does not count: `readGateResult` takes only checks of the release App.

## When it does happen
All of these together, before step 5 is proven:
1. `GATE_MODE` is `active` and `GATE_SWEEP_LANES` of the project names `merge` or `update`.
2. A signal arrived for the head. `[skip actions]` holds back `push` and `pull_request` runs. `gate-signal` also starts on `pull_request_review`, and GitHub documents the skip only for the first two. So **a review of the add PR is enough**: it starts the signal and is the review that Gate asks for.
3. Everything else is green, so Gate passes. For the drill's text file no owner approval is needed.

Then the next hourly sweep merges the PR. `gw drill` finds it merged without its proof and says "not proven"; the owner has to remove the marker lines and start over. An update is milder: the head moves, the record no longer fits, and the worker needs a new `[skip actions]` commit.

## A second way the lane breaks the drill, after the proof
Step 6 of the drill wants the squash of the **remove** PR to carry its `## Release notes`. The lane `merge` gives every PR that is no landing an empty text (#404, #590 AC7). When the sweep merges the remove PR first, step 6 says FAILED for a wrong body. The add PR is fine: its expected text is empty.

## What prevents it
1. **Leave `GATE_SWEEP_LANES` unset until `gw drill` says "passed".** Unset is the default, and nothing in On sets it. This closes both ways, and is my recommendation. It belongs in the guide (`docs/adopt.md`, #615) and in the runbooks of #419, #428 and #431: the owner switches lanes on after the drill, one at a time.
2. The order the drill already prints: no review, no change and no push on the add PR until the missing signal is proven. This is a rule for sessions; a reviewer session that runs `review-queue` does not know it.
3. The drill cannot check point 1 itself: the agent App has no Variables permission. It can say it in the text that it prints while step 5 waits.

No change to the five sweep tasks is needed. A special case for drill PRs in the lanes would be code that ships to every project for one hour of use.
