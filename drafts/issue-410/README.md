# #410 Look, read-only adoption preflight (S6A-2)

## What this is
Start of `scripts/look.mjs`: a contract and a test draft. The script itself was never written.

## State in one line
Contract and 318 lines of tests that never ran; no script, no claim.

## Base and how to apply
On hold until the owner lifts it; see "Where things stand" in #334.

`partial-tests-only.patch` adds one new test file; applies on `epic/334` badcc58 (`git apply --check` OK, 1 file +318).

    git fetch origin drafts/334
    mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-410 | tar -x -C .artifacts
    node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 410 --session <id> --agent <model>/<harness>
    git fetch origin issue/410 && git switch -c issue/410 origin/issue/410
    git apply .artifacts/drafts/issue-410/partial-tests-only.patch

## Files here
- `contract.md`: command shape, transport, report format, findings and collisions, with live API facts read on 2026-12-25. Its `.artifacts/410.json` and `409.json` mean the bodies of issues #410 and #409.
- `partial-tests-only.patch`: `scripts/look.test.mjs`, never run.

## Reviewed
none recorded. No review ran.

## Tests run
none recorded. The tests never ran.

## Known faults
- `scripts/look.mjs` does not exist, so the test file cannot pass; its correctness against the contract is unproven.
- Tests take 318 of the 400 lines the task allows for script and test together, so a split is likely.
- The writer stopped on a provider usage limit.

## What is left
About 60 to 80 active minutes.
1. Claim, apply, check the tests against `contract.md`, show them failing.
2. Write `scripts/look.mjs`. If script and test exceed 400 lines, propose a split: report collectors apart from the renderer, with an explicit blocker.
3. Live read-only runs on `groundwork-drill` and `gw-probe-personal`.
4. Review by another model family, full suite in 2 groups.
5. PR into `epic/334`, naming each choice the sources leave open; green checks, squash merge, `release 410 --merged`.

## Do not do again
- Base and target are `epic/334`; skip every `epic/343` step.
- Do not add `issueTypeLabels` to `scripts/lib/config.mjs` (#412 does); take `--type-label LABEL=Type`, none by default.
- Do not broaden an App grant to make a field readable. GET only, no GraphQL.
- Live facts to reuse: `dependency-graph/compare` answers 200 when on and 403 when off; secret names answer 403 to the agent App; the App is installed on `groundwork`, the probe and `groundwork-drill`; the personal account has Task, Bug and Feature types only.
