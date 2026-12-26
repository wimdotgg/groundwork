# #559 inbox and `gw status` show Gate and the sweep

- State: written, not claimed. Waits for #393 and #566 (merged). **It must be rebuilt for the live epic.** Handover: `../handover/s4b-6.md`.
- `559-inbox.diff`: 319 lines, 7 files. Written by Claude, Kimi: pass. The sentence in `AGENTS.md` 6.9 came after that review and is **not read** by an outside reviewer.
- `red.txt`: the tests that failed before the code. Contract: `../issue-393/contract.md`.

## Apply
- Base where it applies: f214795 + #388, #392 (the older copy), #393.
- On the live ff438840 it **conflicts in `scripts/human/inbox.mjs` (2 places) and `scripts/human/inbox.test.mjs` (2 places)**, because #573 taught the inbox the adoption baseline. Keep both sides:
  - imports: `adoptionStateOf`, `loadAdoption` and the two Gate imports;
  - `collectInbox`: the new shared `createSource`, plus the memoized `adoption` reader of #573;
  - test client: the answer for `adoption.json` stays in the default routes; keep the three #573 tests and the new ones.

## Left
1. Rebuild after #393. Not tested on the live epic.
2. #399 needs this too: the inbox now imports Gate, and an old updater ships that file without the folder. Give it `requireGateFolder()` and dynamic imports (`dead-work.mjs` included), as in `review-queue.mjs`. Whichever of #559 and #399 merges second does it; the AC8 test of #399 finds it.
3. Kimi reads all that changed, the `AGENTS.md` sentence included.

Limit: the inbox reads one page of 100 scheduled runs.
