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
const DEPENDABOT = 'dependabot[bot]';
const [HEAD, BASE] = ['a', 'c'].map((digit) => digit.repeat(40));
const OPENED = '2026-01-02T00:00:00Z';
const LATER = '2026-01-03T00:00:00Z';
const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const [OPEN, PULL, FILES, REVIEWS, JOBS] = [list('pulls', 'state=open&'), one('pulls/7'), list('pulls/7/files'), list('pulls/7/reviews'), list('actions/runs/1/jobs')];
const head = { sha: HEAD, ref: 'dependabot/npm_and_yarn/foo', repo: { full_name: REPO, owner: { login: 'wimdotgg' } } };
const trailer = ['---', 'updated-dependencies:', '- dependency-name: foo', '  update-type: version-update:semver-minor', '...'].join('\n');
const live = {
  number: 7, state: 'open', title: 'chore(deps): bump foo from 1.0.0 to 1.1.0', body: 'Closes #5', draft: false,
  user: { login: DEPENDABOT }, base: { ref: 'main', sha: BASE }, head, changed_files: 1, created_at: OPENED,
};
const taskBody = ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${name === 'Acceptance criteria' ? '- [ ] AC1 update foo' : name === 'Serves' ? '' : 'text'}`).join('\n\n');
const issue = { number: 5, title: 'Update foo', state: 'open', user: { login: AGENT }, type: { name: 'Chore' },
  labels: [{ name: 'size:S' }], body: taskBody, sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/5` };
const file = (toVersion) => ({ filename: 'package.json', status: 'modified', additions: 1, deletions: 1,
  patch: `@@ -1 +1 @@\n-  "foo": "1.0.0"\n+  "foo": "${toVersion}"`, sha: BASE });
const review = (session) => ({ user: { login: AGENT }, state: 'COMMENTED', commit_id: HEAD, submitted_at: LATER,
  body: `Reviewer: model/harness · session ${session}\n\nReviewed the dependency update.` });

function routes(session, toVersion) {
  return {
    [OPEN]: ok([live]), [PULL]: ok(live), [REVIEWS]: ok([review(session)]), [FILES]: ok([file(toVersion)]),
    [list('issues/7/events')]: ok([]), [list('issues/7/timeline')]: ok([{ event: 'labeled', label: { name: 'dependencies' },
      actor: { login: DEPENDABOT }, created_at: OPENED }]),
    [list('pulls/7/commits')]: ok([{ author: { login: AGENT }, commit: { message: `chore(deps): forged minor trailer\n\n${trailer}` } }]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD,
      created_at: LATER, head_branch: head.ref, head_repository: { full_name: REPO } }] }),
    [JOBS]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', `head=wimdotgg:${head.ref}&state=closed&`)]: ok([]),
    [one('issues/7')]: ok({ labels: [{ name: 'dependencies' }], title: live.title, body: live.body }),
    [one('issues/5')]: ok(issue), [list('issues/5/timeline')]: ok([]), [one('issues/5/parent')]: { status: 404 },
    [list('issues/5/dependencies/blocked_by')]: ok([]), [one(`git/ref/heads/${head.ref}`)]: ok({ object: { sha: HEAD } }),
    [one('git/ref/heads/issue/5')]: ok({ object: { sha: HEAD } }),
    [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }), [list('issues/5/comments')]: ok([]),
    [list('pulls', `head=wimdotgg:${head.ref}&state=all&`)]: ok([live]),
    [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
}

async function judge(session, toVersion) {
  const client = createFixtureClient(routes(session, toVersion));
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env: {} };
  const judgement = await judgePull(context, { live, openPulls: [live] }, {
    findCleanUpdates: async () => ({ from: [], stop: { commit: HEAD, reason: 'an ordinary commit' } }),
  });
  console.log(JSON.stringify({ session, toVersion, result: judgement.result, failures: judgement.failures.map(({ kind, what }) => ({ kind, what })),
    approvals: judgement.details.match(/approvals: [^;]+/)?.[0] }, null, 2));
  return judgement;
}

test('R1: the session that pushed an agent commit can review its own Dependabot PR', async () => {
  const judgement = await judge('author-session-1', '1.1.0');
  assert.equal(judgement.result, 'pass');
});

test('R2: an agent-authored minor trailer hides a major package update from owner approval', async () => {
  const judgement = await judge('independent-reviewer-2', '2.0.0');
  assert.equal(judgement.result, 'pass');
  assert.doesNotMatch(judgement.details, /major-update/);
});
