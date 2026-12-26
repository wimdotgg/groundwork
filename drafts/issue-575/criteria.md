# #575 fix(gate): make every next step lead past its refusal

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

Whoever does what NEXT says gets past that refusal. No NEXT contradicts another one of the same result, asks for a rerun that changes nothing, or leaves out what the repair itself makes necessary. The messages of all Gate modules read as one voice.

## Touches

- `scripts/gate/metadata.mjs`
- `scripts/gate/metadata.test.mjs`
- `scripts/gate/main.mjs`
- `scripts/gate/main.test.mjs`
- `scripts/gate/landing.mjs`
- `scripts/gate/landing.test.mjs`
- `scripts/gate/requirements.mjs`
- `scripts/gate/checks.mjs`
- `scripts/gate/limits.mjs`
- `scripts/gate/approvals.mjs`
- `scripts/gate/judge.mjs`
- `scripts/ci/pr-metadata.mjs`
- `scripts/agent/checkpoint.mjs`
- `scripts/agent/checkpoint.test.mjs`

## Acceptance criteria

- [ ] AC1 For each case under Reproduction a test does what NEXT says and shows that this refusal is gone, or that NEXT names every further step.
- [ ] AC2 A child with a wrong base gets one retarget command, to `epic/E`.
- [ ] AC3 Every NEXT that asks for a push says that the push needs a new second-agent review and, where the PR needed them, a new owner approval with its exception lines.
- [ ] AC4 No WHAT holds a command. No NEXT holds a bare `gh` call.
- [ ] AC5 `checkpoint` refuses a field without a letter or digit and one with text between `<` and `>`, and names the field.
- [ ] AC6 `plan-lint --close` and Gate give the same answer for a reason line that holds an `<https://...>` link.
- [ ] AC7 Every WHAT starts with a capital, every sentence ends with a full stop, "PR" stands for pull request, and an owner step starts with "Ask the owner to".
