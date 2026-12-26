# #392 keeper setup and shadow sweep

- State: written and tested, not claimed. Waits for #388. **Two small changes have no outside review yet.** Handover: `../handover/s4b-6.md`.
- `392.diff`: 400 lines, 10 files. No line is free. It replaces the older copy on this branch.
- Written by Claude. Kimi passed the version before. `to-review.txt` shows what changed since (`<` old, `>` new): item 3 of the owner steps in `docs/setup.md` (a new `.pem`), and two answers for `contents/docs/plans/3.md` in `gate-sweep.json`.
- `drill-edit.diff`: the only edit of the drill repository for AC5, on top of `392.diff`. Never for this repository.
- `red.txt`: the tests that failed before the code. Owner's step: `../shared/owner-steps/392-drill-approval.md`.

## Apply
- Order: `../issue-388/388.diff`, `392.diff`. Both apply on the live ff438840, and `drill-edit.diff` after them.
- Full suite 3,096 of 3,096 on 30daca6 + the draft of #569 + #388. #569 merged after that; **no suite has run on ff438840.**

## Left
1. Kimi reads `to-review.txt`.
2. If #388 merges in another form: apply again, run the gate tests. The test compares judge and post of `gate-sweep-pr.yml` with `gate.yml`, so repeat any change of `gate.yml` there.
3. Claim, tests first, then the rest. After the merge: refresh the drill, get the owner's one approval, start the shadow sweep, post the run on the issue (AC5).

## At the claim
- Touches to add: `.github/workflows/gate-sweep-pr.yml`, `scripts/gate/main.mjs` (one word, `export`), `scripts/lib/settings.test.mjs`, `scripts/groundwork/apply-settings.test.mjs`.
- PR text: one new `# zizmor: ignore[self-repository]`, as in `ci.yml`, because the called workflow must come from the commit of its caller.

## Decisions
- Judge and post sit in a called workflow: separate jobs (only post gets the key), one concurrency group per head, `gate-SHA-judged` as in `gate.yml`.
- `KEEPER_APP_KEY` is passed by name. Without that an environment secret arrives empty, without an error.
- `GATE_MODE` unset: no job starts. Every run judges every open PR to `main` or `epic/N`, hourly at minute 17 (D-73).
- At most 256 heads (GitHub's matrix limit), branches of this repository first.
- Environment `main` is declared for the control repository only; #399 widens it.
- The drill copy has no schedule: its stand-in is not the keeper, so each run would add a comment to a refused PR.

## Not proven
- Until the drill: the matrix over a called workflow, and the posts of a real shadow run.
- Until #389: key and client ID reach `post`, the Checks permission, a run started by the schedule.

## Known limits
- `check` reports environment `main` as missing until the owner creates it.
- A waiting sweep judgement and a waiting event judgement of one head can replace each other. The replaced run shows as cancelled, which is not an outage.
