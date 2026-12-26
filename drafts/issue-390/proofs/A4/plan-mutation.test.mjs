import assert from 'node:assert/strict';
import test from 'node:test';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { loadEpicPlan } from '../../../scripts/lib/epic-plan.mjs';

const REPO = '/repos/acme/app';
const PLAN = '- #12 a\n- #11 b\n';
const OTHER = '- #11 b\n';
const ok = (data) => ({ status: 200, data });
const pull = (head = 'h70', state = 'closed') => ({ number: 70, state, draft: false, merged_at: state === 'closed' ? '2026-01-02T00:00:00Z' : null,
  base: { ref: 'epic/1' }, head: { ref: 'plan/1', sha: head, repo: { full_name: 'acme/app' } } });
const approval = (head) => ({ state: 'APPROVED', commit_id: head, submitted_at: '2026-01-02T00:00:00Z', user: { login: 'owner' } });
const contentsKey = (ref) => `GET ${REPO}/contents/docs%2Fplans%2F1.md?ref=${ref}`;
const content = (text) => ok({ sha: `blob:${text}`, encoding: 'base64', content: Buffer.from(text).toString('base64') });
async function plan({ mergedHead = 'h70', approvedHead = 'h70', mergedText = PLAN, currentText = PLAN, state = 'closed' }) {
  const routes = {
    [`GET ${REPO}/pulls?head=acme:plan/1&per_page=100&state=all`]: ok([pull(mergedHead, state)]),
    [`GET ${REPO}/pulls/70/reviews?per_page=100`]: ok([approval(approvedHead)]),
    [contentsKey(mergedHead)]: content(mergedText), [contentsKey('epic/1')]: content(currentText),
  };
  return loadEpicPlan(createFixtureClient(routes), { owner: 'acme', repo: 'app' }, 1, { config: { accounts: { owner: 'owner' } } });
}

test('a moved plan head cannot approve different content, and deletion or restoration leaves the immutable read unchanged', async () => {
  assert.equal((await plan({})).approved, true);
  assert.equal((await plan({ mergedHead: 'h71', approvedHead: 'h70' })).approved, false);
  assert.equal((await plan({ mergedHead: 'h71', approvedHead: 'h71', mergedText: OTHER })).approved, false);
  assert.equal((await plan({ mergedHead: 'h71', approvedHead: 'h71' })).approved, true);
  const open = await plan({ mergedHead: 'h71', approvedHead: 'h71', mergedText: OTHER, state: 'open' });
  assert.equal(open.openPlanPr, 70);
  console.log('plan: immutable approved content passes; moved head with old approval or different content refuses; changed open plan blocks');
});
