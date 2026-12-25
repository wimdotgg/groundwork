# Findings of the first reviews of the Gate drafts

Five of the nine patches had one review by another vendor than their writer. All five failed. The writers then repaired the points listed as repaired below, each with a test. **Nobody has checked those repairs since**, except that the full suite passed on all nine patches (2,488 tests on 8dbe721). Line numbers are those of the reviewed version, not of the published patch.

| Patch | Task | Reviewer | Verdict | Repaired, unchecked |
|---|---|---|---|---|
| 0003 | #383 | Claude | fail, no blocker | R1 to R5 and R7 to R9; R6 was a fix in #481's test |
| 0004 | #481 | Gemini | fail, 1 blocker | R1 to R4 |
| 0005 | #385 | Kimi | fail, 1 blocker | R1, R2 |
| 0006 | #485 | Kimi | fail, 1 blocker | R3, R4 |
| 0007 | #387 | Gemini | fail, wrong reasons only | R1 to R3 |
| 0001, 0002 | #382 | none | | |
| 0008 | #384 | none | | |
| 0009 | #484 | none | | one fail-open repaired by the drafting session itself |

## #383 (patch 0003): the full review

**Verdict: fail.** No blocker, and no input I tried turned a bad result from a named evaluator into a pass in `combineResults`. Six should-fix findings, three nits. Paths are under `scripts/gate/`.

- **R1 should-fix, `evaluate.test.mjs` (rule at `evaluate.mjs:34`):** the rule "`pending` needs a failure" has no test. With `|| result.conclusion === 'pending'` removed, all tests pass and a required `{conclusion:'pending', failures:[]}` gives `pass`. Fix: add that case, plus `skip` with failures, a garbage entry in `failures`, a non-string warning and non-string `details`. Mutants of those four also survive.
- **R2 should-fix, `evaluate.mjs:91-94`:** entries without a valid name lose their payload. `{conclusion:'fail', failures:[f], warnings:['keepme']}` yields only `malformed-result`; `f` and `keepme` vanish. AC3 and the contract keep every failure and warning. Fix: keep these entries and run `collectValidPayload` on them. Deleting that call for named malformed entries also survives the tests, so test both.
- **R3 should-fix, `evaluate.mjs:45-49`:** input order still matters for duplicates. The sort key reads only the first failure and first warning, so two `a` results that share the first failure and differ in the second swap output when the input is swapped. Fix: build the key from all failures (all five fields) and all warnings.
- **R4 should-fix, `guidance.mjs:45,55,60,65`:** four NEXT texts are not concrete (AC2). "Configure at least one evaluator name in Gate", "Fix the evaluator output shape" and "Run the PR through the required Gate evaluator" name no file or actor, and a PR author cannot do them. They also read "then Re-run". Fix: name `scripts/gate/main.mjs` or the evaluator's module and who changes it, and lowercase the joined clause.
- **R5 should-fix, `guidance.mjs:5`:** `quote` keeps U+061C, a bidi control, against the recorded decision. U+00AD, U+180E and the U+E0000 tag characters also pass. Fix: `/[\p{Cf}\p{Bidi_Control}]/gu`, with a test.
- **R6 should-fix, integration, `guidance.mjs:16`:** `quote` trims, the callers' stub did not. With the real modules, the #481 draft's `AC9: a fence that does not close inside its list item is refused` fails: it expects the opener `"  ```"` with its leading space. Removing only `.trim()` gives 17/17. Fix: keep the trim and trim the expected line in `scripts/gate/landing.test.mjs:135`.
- **R7 nit, `evaluate.mjs:12`:** `gateResult('a', {failures:''})` returns `pass`. Throw a TypeError unless `failures` is an array.
- **R8 nit, `evaluate.mjs:29,31`:** a sparse `failures` array on `fail` or `pending`, or a Symbol conclusion, throws instead of giving `malformed-result`. It does not pass, but it gives no guidance.
- **R9 nit, `evaluate.mjs:73-77`:** `required: ['a',' ']` reports "No required Gate evaluators were configured", which is false, and then "evaluator `required` returned a malformed result". Give a bad list its own kind.

**Gap for #388 (not this draft's fault):** `review`, `landing`, `size` and `metadata` can legitimately return `skip`. Listed in `required`, a child PR's `review` skip fails. Left out, a missing `review` result passes silently. The contract should say how `main.mjs` builds `required` per PR kind. Two rerun instructions also exist: "Gate job from the Checks tab" here and in the #387 draft, "signal workflow run" in the #385 draft. Pick one.

**Caller fit:** export names and signatures match the contract, apart from `evaluateTrace` (moved to #384). Imports are pure (AC5).

**Ran:**

| Command | Result |
|---|---|
| Gate tests, the #383 draft | exit 0, 9 pass |
| Caller tests with the real modules: the #385 draft, the #387 draft | exit 0 each |
| Same, the #384 draft (uncommitted `metadata.mjs`) | all listed tests pass; exit code not captured |
| Same, the #481 draft | exit 1, 16 of 17 (17 of 17 with its stub) |
| `issue-model` and `markdown` tests, the #383 draft | 331 pass, 0 fail; exit code hidden by a pipe |
| 18 mutants | 8 survived; 6 are covered by R1 and R2, the other 2 are harmless |

I did not run the full suite.

Two points were not for this patch: #388 decides `required` per PR kind and takes one rerun sentence (the drafts now use "Re-run the Gate job from the Checks tab of this PR.").

## #385 (patch 0005) and #485 (patch 0006): the full review

R1 and R2 belong to #385, R3 and R4 to #485, which was split off afterwards.

verdict: **fail**

**Commit 8c921e5: checks, size, integrity**

R1. **blocker** — `scripts/gate/checks.mjs:22`: a successful current-head `pull_request` run with `startedAt: null`, `undefined`, or `"not-a-time"` returns `pass`. `Date.parse(...) || Infinity` treats unreadable timestamps as newest. A valid epoch-dated success likewise outranked a newer failure in my probe. Validate timestamps explicitly; missing time may describe a queued run, but completed evidence with an unreadable time must fail. Handle `0` separately from `NaN`.

R2. **should-fix** — `scripts/gate/checks.mjs:105`: for `src/b.js: suppression added`, NEXT says “Restore the guarded test, threshold or check named above,” although the input concerns none of those. Use guidance matching the violation, such as “Remove the added suppression and push”; retain restoration guidance for deleted or weakened guards.

**Commit f57dd2c: owner approvals**

R3. **blocker** — `scripts/gate/approvals.mjs:20`: owner `CHANGES_REQUESTED` and current-head `APPROVED` reviews with identical `submittedAt` values produce `pass` when approval is last and `fail` when reversed. Input order therefore decides an ambiguous newest decision. Reject ambiguous ties, or require every tied decision to be an approval of an acceptable head; test both orders.

R4. **should-fix** — `scripts/gate/approvals.mjs:49-50`: with A7 retention enabled, `cleanBaseUpdateFrom: "prefix-old222-suffix"` lets an approval of `old222` pass because string `.includes()` performs substring matching. Require an array before using membership and return an unread-evidence failure for malformed input.

**Ran**
- Focused five-file test command: exit 0, 236/236 passed.
- A probe script: exit 0; reproduced R1, R3, and R4.
- Legacy evaluator diff against `8dbe721`: exit 0; all three sources unchanged.
- `git diff --check 8dbe721..HEAD`: exit 0.

## #387 (patch 0007): only the repair list survives

The review text itself is lost. It found no way to pass wrongly, but wrong reasons for some inputs:

- R1 review.mjs, your `written` filter: it drops every agent review with an empty body. Drop only COMMENTED ones, so an empty PENDING, DISMISSED or APPROVED review keeps its own reason. When only empty comments of the agent remain, still report wrong-author if another account posted a reviewer line.
- R2 newestOf: compare parsed times, not text ('12:00+02:00' is older than '11:00Z').
- R3 blank strings for headSha or agent, a baseChangedAt that is not a string, and a reviews entry that is not an object must fail as review-unread, never pass or throw.

## #481 (patch 0004): only the repair list survives

The review text itself is lost.

- R1 blocker: RAW_HEADING misses closed comments or processing instructions before `## Release notes` on the same line, so the AC9 checks are skipped and the landing passes. `<!-- secret -->## Release notes`, `<!---->## Release notes`, `<?pi?>## Release notes`, and `[//]: # (hidden)` on the line above, all passed. Return early only when the raw heading is absent AND parseSections finds no such section either.
- R2: a link definition whose label continues over a line that ends in a backslash (`[foo\` then `bar]: https://example.com "secret"`) passes. Let the label pattern accept a backslash at the line end.
- R3: in ## Decisions, an unclosed `<!--` inside a list item hides the lines after it from the reader, but hasReason still counts them. Stop counting once such a comment is open and not closed.
- R4: landing undefined or without an integer epic must return an unreadable failure, not throw.
