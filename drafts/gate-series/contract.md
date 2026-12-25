# Gate shape contract (order gate-draft). Fixed. Report a gap instead of changing it.

Plain ESM on Node 24+, no dependencies. All evaluators are pure: no network, file reads, env, process or clock.

## Shapes

```js
/** @typedef {{ kind: string, what: string, why: string, next: string, item: string }} Failure   item is the URL of the PR or issue to repair */
/** @typedef {{ name: string, conclusion: 'pass'|'fail'|'skip'|'pending', failures: Failure[], warnings: string[], details: string }} GateResult */
```
`pass` and `skip` carry no failures; `fail` and `pending` carry at least one (`pending` says what is awaited).

## scripts/gate/guidance.mjs (G383)

```js
export function quote(text)            // inert one-line code span: whitespace flattened, backticks become ', capped at 200 characters
export function createFailure({ kind, what, why, next, item })   // frozen Failure; throws TypeError unless every field is a non-empty single-line string
export function failureFor(kind, values)   // Failure from FAILURE_KINDS; throws on an unknown kind; values always holds item; untrusted values go through quote()
export const FAILURE_KINDS                 // kind -> { what(values), why, next(values) } for the trace and aggregation kinds
export function renderFailure(failure)     // 'WHAT: ...\nWHY: ...\nNEXT: ...\nITEM: <url>', the same text for log, PR comment and status
export function renderAnnotation(failure)  // '::error title=Gate <kind>::' + the same text, with %, \r and \n escaped as Actions workflow commands need
```

## scripts/gate/evaluate.mjs (G383)

```js
export function gateResult(name, { failures = [], warnings = [], details = '' } = {})  // pass or fail from failures.length
export function evaluateTrace(facts, config)                  // GateResult named 'trace'
export function combineResults({ required, results, item })   // required: evaluator names; returns { conclusion: 'pass'|'fail', failures, warnings, details }
```
`combineResults` fails closed. Each of these gives a failure: a required name without a result, a duplicate name, a malformed result (wrong shape, unknown conclusion, `pass` with failures, `fail` without), `pending`, `skip` for a required name, an empty `required` list. Results outside `required` still count. Output order is the `required` order, then the rest by name, so input order never matters. Every failure and warning is kept.

## Facts (collected later by scripts/gate/main.mjs, #388)

What `collect` in `scripts/ci/pr-metadata.mjs` returns today (`PrMetadataFacts`), plus:
```js
facts.gate = {
  prUrl: string, issueUrl: string|null,
  epicPlan: { epic: number, approved: boolean|null, openPlanPr: number|null }|null,  // nearest Epic of the closed issue; approved: plan/E merged with owner approval; null = not read
  openEpicPrs: number[]|null,     // open PRs with head epic/E or plan/E, for a PR whose base is epic/E; null = not read
  epicBranchExists: boolean|null, // whether epic/E of the nearest Epic exists; null = not read
  ownerExceptions: string[],      // valid current-head owner exceptions: 'size', 'integrity'
}
```
A missing or null fact that a rule needs is a failure ("could not be read", NEXT: rerun), never a pass.

## Config keys (G382): optional in the file, always present after loadConfig

```js
legacyEpics: number[]                      // default []; positive integers, no duplicates
checks: { required: string[] }             // default { required: [] }; when the key is present the list is non-empty, names non-blank and unique
protected: string[]                        // default []; extra project paths, non-blank strings
dependency: { majorApproval: 'on'|'off' }  // default { majorApproval: 'on' }
```
Unknown keys are refused, nested ones too.

## scripts/gate/metadata.mjs (G384)

```js
export function evaluateMetadata(facts, config)   // GateResult named 'metadata', plus `actions` and `landing: { epic: number, task: number|null }|null`
```

## scripts/gate/landing.mjs (G384B)

```js
// landing comes from evaluateMetadata; task is null for an epic/E head; landing null gives 'skip'
// descendants: every issue below E at any depth; readError: message of the first failed read, else null
// template: text of .github/pull_request_template.md
export function evaluateLanding({ landing, pr, prUrl, epicBody, descendants, readError, template })  // GateResult named 'landing'
// descendants: Array<{ number, title, url, state: 'open'|'closed', stateReason: string|null, subIssueCount: number|null }>
```

## scripts/gate/approvals.mjs and checks.mjs (G385)

```js
export function evaluateApprovals({ pr, prUrl, headSha, reviews, needed, owner, agent, cleanBaseUpdateFrom })  // 'approvals'
// reviews: Array<{ author, state, commitId, submittedAt }>
// needed: Array<{ kind: 'protected'|'adoption'|'major-update'|'size'|'integrity', item: string }>
// cleanBaseUpdateFrom: commit SHAs from which the head differs only by a clean base update
export function evaluateChecks({ headSha, prUrl, runs, config })   // 'checks'
// runs: Array<{ name, headSha, event, status, conclusion: string|null, url, startedAt, failingCommand: string|null }>
export function evaluateSize(facts, config, { exception, prUrl })       // 'size', wraps evaluate of scripts/ci/pr-size.mjs
export function evaluateIntegrity(facts, config, { exception, prUrl })  // 'integrity', wraps evaluate of scripts/ci/test-integrity.mjs
// exception: null | { grantedBy, commitId, headSha, prNumber, items: string[] }
```

## scripts/gate/review.mjs (G387)

```js
export function evaluateReview({ pr, prUrl, headSha, reviews, session, agent, prKind, cleanBaseUpdateFrom })  // 'review'
// reviews: Array<{ author, state, commitId, submittedAt, body }>; session: PR footer session or null
// prKind: 'main'|'dependabot'|'release'|'child'
```

## Amendment 1 (A9, base change)

`evaluateReview`, `evaluateApprovals` and `evaluateChecks` take one more input, `baseChangedAt: string|null`: the time of the newest base change of the PR, null when the base never changed. `undefined` or an unreadable time means "not read" and fails. With the constant `BASE_CHANGE_KEEPS_EVIDENCE = false` (safe fallback for A9, in the probe-dependent block), a review submitted, or a run started, at or before `baseChangedAt` is stale; its NEXT asks for a fresh review or run. `evaluateReview` drops its unused `pr` input.

## Amendment 2 (state of the Epic)

`facts.gate.epicState: 'open'|'closed'|null`: state of the nearest Epic of the closed issue. `loadIssueFacts` gives ancestors no state, so null or missing means "not read" and fails.
There is no `evaluateTrace`: its rules live in `evaluateMetadata`. The sentence for a re-run is the same in every module: "Re-run the Gate job from the Checks tab of this PR."

## Probe-dependent lines

A line whose value depends on a live probe (A6, A7, A9, A12, A19) stands in ONE block per file: a constant near the top under `// Probe-dependent (A7): ...`, holding the safe fallback. A7 is not observed yet, so `CLEAN_BASE_UPDATE_KEEPS_EVIDENCE = false` (every base update needs fresh evidence). The rule takes the value as an extra last parameter that defaults to the constant, so tests cover both outcomes.
