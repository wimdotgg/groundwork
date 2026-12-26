# #552 `gw install`: the command and the preview

- State: written and reviewed, not claimed. #563 (its base) has merged. Nothing blocks it but one conflict. Handover: `../handover/s6a-5.md`.
- `552.diff`: 294 lines, 4 files. Written by Claude. Kimi: pass in round 2; after it only `gw.mjs` changed, to use `runWithToken` of #573.
- `pr-text.md`: PR body; fill `@@SHA@@`, `@@FILES@@`, `@@PASS@@`, write State and footer new.

## Apply
- Base where it applies: 60c90b0 + the draft of #563.
- On the live ff438840 it **conflicts with #581 (`gw pick-up`) in `scripts/gw.mjs` and `scripts/gw.test.mjs`**. Keep both commands: both usage texts (one `USAGE` line that names `start`, `status`, `pick-up` and `install`), `pickUpMain` beside `installRequest` and `install`, both dispatch lines in `main`, both tests. Git joins the two function bodies into one conflict, so check the closing brackets.
- Not tested after that.

## Left
Solve the conflict, let Kimi read the solution, claim, full suite, PR. Then a dated note in #408 with the spec sentences this task made outdated.
