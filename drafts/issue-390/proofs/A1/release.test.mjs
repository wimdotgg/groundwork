import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const config = { ...await loadConfig({ root: ROOT }), checks: { required: ['scripts'] } };
const REPO = 'wimdotgg/groundwork';
const AGENT = 'wimdotgg-agent[bot]';
const RELEASE = 'wimdotgg-release[bot]';
const [HEAD, BASE] = ['a', 'c'].map((digit) => digit.repeat(40));
const OPENED = '2026-01-02T00:00:00Z';
const LATER = '2026-01-03T00:00:00Z';
const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const [OPEN, PULL, FILES, REVIEWS, JOBS] = [list('pulls', 'state=open&'), one('pulls/7'), list('pulls/7/files'), list('pulls/7/reviews'), list('actions/runs/1/jobs')];
const head = { sha: HEAD, ref: 'release-please--branches--main', repo: { full_name: REPO, owner: { login: 'wimdotgg' } } };
const live = {
  number: 7, state: 'open', title: 'chore(main): release 1.1.0', body: '## Release notes\n- feature', draft: false,
  user: { login: RELEASE }, base: { ref: 'main', sha: BASE }, head, changed_files: 1, created_at: OPENED,
};
const file = { filename: 'version.txt', status: 'modified', additions: 1, deletions: 1,
  patch: '@@ -1 +1 @@\n-1.0.0\n+1.1.0', sha: BASE };

function routes() {
  return {
    [OPEN]: ok([live]), [PULL]: ok(live), [REVIEWS]: ok([]), [FILES]: ok([file]),
    [list('issues/7/events')]: ok([]), [list('issues/7/timeline')]: ok([{ event: 'labeled', label: { name: 'automated' },
      actor: { login: RELEASE }, created_at: OPENED }]),
    [list('pulls/7/commits')]: ok([{ author: { login: AGENT }, commit: { message: 'chore(main): release 1.1.0' } }]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD,
      created_at: LATER, head_branch: head.ref, head_repository: { full_name: REPO } }] }),
    [JOBS]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', `head=wimdotgg:${head.ref}&state=closed&`)]: ok([]),
    [one('issues/7')]: ok({ labels: [{ name: 'automated' }], title: live.title, body: live.body }),
    [one(`git/ref/heads/${head.ref}`)]: ok({ object: { sha: HEAD } }),
    [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }),
    [list('pulls', `head=wimdotgg:${head.ref}&state=all&`)]: ok([live]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
}

async function judge() {
  const client = createFixtureClient(routes());
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env: {} };
  const judgement = await judgePull(context, { live, openPulls: [live] }, {
    findCleanUpdates: async () => ({ from: [], stop: { commit: HEAD, reason: 'an ordinary commit' } }),
  });
  console.log(JSON.stringify({ result: judgement.result, failures: judgement.failures.map(({ kind, what }) => ({ kind, what })),
    approvals: judgement.details.match(/approvals: [^;]+/)?.[0] }, null, 2));
  return judgement;
}

test('withstood: an agent commit on a release PR still needs the owner, not a second-agent review', async () => {
  const judgement = await judge();
  assert.equal(judgement.result, 'fail');
  assert.ok(judgement.failures.some(({ kind }) => kind === 'approval-protected'));
  assert.ok(!judgement.failures.some(({ kind }) => kind.startsWith('review-')));
});
