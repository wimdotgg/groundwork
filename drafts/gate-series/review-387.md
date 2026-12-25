# Review of the #387 draft, round 1

Full text of the review by Gemini, 2026-12-25, recovered from the drafting session's record. Links to local files were reduced to their names. It judges the version before the repairs; line numbers belong to that version. Nobody has reviewed the repairs.

Verdict: fail

R1 (should-fix) `review.mjs:124-131`: `written` drops every empty-body agent review regardless of `state`, and `byAgent.length === 0` skips the `wrong-author` fallback once only an agent thread reply exists.
- Input: `{ author: agent, state: 'APPROVED', body: '' }` (or `PENDING` / `DISMISSED` with `body: ''`) returns `review-missing` (or `review-stale` behind an older stale review) instead of `review-verdict`, `review-pending`, or `review-dismissed`; `[review({ author: 'someone' }), review({ state: 'COMMENTED', body: '' })]` returns `review-missing` instead of `review-wrong-author`.
- Fix: drop only empty-body `COMMENTED` thread replies (`!(review.state === 'COMMENTED' && String(review.body ?? '').trim() === '')`), and when `written.length === 0`, return `reviews.some((r) => reviewerSession(r.body) !== null) ? 'wrong-author' : 'missing'`.

R2 (nit) `review.mjs:119-122`: `newestOf` compares `submittedAt` lexicographically instead of as parsed instants.
- Input: older `'2026-12-25T12:00:00+02:00'` (`OLD_HEAD`) alongside newer `'2026-12-25T11:00:00Z'` (malformed body) reports `review-stale` instead of `review-malformed`.
- Fix: compare `Date.parse(review.submittedAt)` (falling back to `-Infinity` on `NaN`), matching `baseProblem`.

R3 (nit) `review.mjs:138-142`: `problemWith` and `isReadTime` accept blank strings and non-string timestamps that `Date.parse` coerces.
- Input: `headSha: ' '` with `commitId: ' '`, or `baseChangedAt: 2026` / `['2026-12-25']`, passes instead of failing `review-unread`; `agent: '   '` reports `review-wrong-author` instead of `review-unread`; `reviews: [null]` throws `TypeError`.
- Fix: require non-blank strings for `headSha` and `agent`, `typeof time === 'string'` in `isReadTime`, and fail `review-unread` if any `reviews` entry is not an object.

Checks:
- `git -C .../co-387 diff --numstat 039ca8f..69bff72`: exit 0 (160 added in `review.mjs`, 193 added in `review.test.mjs`; stub commit `039ca8f` holds `evaluate.mjs` and `guidance.mjs`).
- `node --test scripts/gate/review.test.mjs scripts/agent/review-queue.test.mjs`: exit 0 (41/41 passed).
- `node .../scratch-G387/probe.mjs` (`probe.mjs`): exit 0 (reproduced R1, R2, R3).
- `node .../scratch-G387/mutate.mjs` (`mutate.mjs`): exit 0 (7/7 mutations killed).
- `git -C .../co-387 status --short`: exit 0 (clean).
