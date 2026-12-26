# #388 the two Gate workflows

- State: written, reviewed, not claimed. First task after the pause. #569, #380 and #381 are closed, so nothing blocks it. Handover: `../handover/s4a-5.md`.
- `388.diff`: 281 lines, 4 files (`gate-signal.yml`, `gate.yml`, their test, spec 7.2). `contract.md`: rev 3, written for all of old #388; sections 2 and later describe code that has merged. `pr-text.md`: PR body; `x`, `g`, `s` and `abc1234` are placeholders, and State and footer are written new after the claim.
- Written by Claude, reviewed by Kimi: fail, then pass. `actionlint` and `zizmor` (without its online checks) were clean.

## Apply
`git apply --index 388.diff` applies on the live `epic/334` ff438840, which holds #569. **No test has run on ff438840 with this patch.**

## Left
1. Check that the draft still fits #569 (approvals count only for commits the owner had in view).
2. Claim, two commits: `scripts/gate/workflows.test.mjs` first (it must fail, because the workflow files are missing), then the rest.
3. Full suite, `actionlint`, `zizmor`, PR, merge.

## Facts from the probes
- A6 needs no fallback and A12 holds. The signal listens to `pull_request_review` without a filter, `dismissed` included.
- A PR opened before the signal reached `main` gets no judgement on a review until it is updated.

Not proven: a run on GitHub. The workflows start only from the default branch; the first live run is the drill of #392. Other limits stand in `pr-text.md`.
