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
const OWNER = 'wianvdm';
const [HEAD, BASE] = ['a', 'c'].map((digit) => digit.repeat(40));
const [OPENED, LATER, NEWER] = ['2026-01-02T00:00:00Z', '2026-01-03T00:00:00Z', '2026-01-04T00:00:00Z'];
const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const OPEN = list('pulls', 'state=open&');
const PULL = one('pulls/7');
const FILES = list('pulls/7/files');
const REVIEWS = list('pulls/7/reviews');
const RUNS = list('actions/runs', `event=pull_request&head_sha=${HEAD}&`);
const headOf = (ref, sha = HEAD) => ({ sha, ref, repo: { full_name: REPO, owner: { login: 'wimdotgg' } } });
const STATE = ['Done', 'In progress', 'Next', 'Proven', 'Unproven', 'Rejected', 'Gotchas', 'Open'].map((field) => `${field}: none`).join('\n');
const BODY = `Closes #5\n\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | test run |\n\n## State  (checkpoint 1)\n${STATE}\n\n---\nAgent: model/harness · session s-1`;
const taskBody = ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${name === 'Acceptance criteria' ? '- [ ] AC1 done' : name === 'Serves' ? '' : 'text'}`).join('\n\n');
const livePull = () => ({ number: 7, state: 'open', title: 'chore: tidy notes', body: BODY, draft: false, user: { login: AGENT },
  base: { ref: 'main', sha: BASE }, head: headOf('issue/5'), changed_files: 1, created_at: OPENED });
const agentReview = { user: { login: AGENT, id: 100 }, state: 'COMMENTED', commit_id: HEAD, submitted_at: LATER,
  body: 'Reviewer: model/harness · session s-2' };
const issue = () => ({ number: 5, title: 'Task', state: 'open', user: { login: AGENT }, type: { name: 'Chore' }, labels: [{ name: 'size:S' }],
  body: taskBody, sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/5`, repository_url: `https://api.github.com/repos/${REPO}` });
const file = (filename = 'docs/notes.md') => ({ filename, status: 'modified', additions: 1, deletions: 0, patch: '@@ -1 +1,2 @@\n a\n+b', sha: BASE });
const run = (id, created_at, extra = {}) => ({ id, event: 'pull_request', head_sha: HEAD, created_at, head_branch: 'issue/5',
  head_repository: { full_name: REPO }, ...extra });
const jobs = (conclusion) => ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion, html_url: null }] });

function routes({ pull = livePull(), reviews = [agentReview], changedFile = file(), workflowRuns = [run(1, LATER)], jobRoutes = { [list('actions/runs/1/jobs')]: jobs('success') }, task = issue() } = {}) {
  return {
    [OPEN]: ok([pull]), [PULL]: ok(pull), [REVIEWS]: ok(reviews), [FILES]: ok([changedFile]),
    [list('issues/7/events')]: ok([]), [list('issues/7/timeline')]: ok([]),
    [list('pulls/7/commits')]: ok([{ author: { login: AGENT }, commit: { message: 'chore: x' } }]),
    [RUNS]: ok({ workflow_runs: workflowRuns }), ...jobRoutes,
    [list('pulls', 'head=wimdotgg:issue/5&state=closed&')]: ok([]),
    [one('issues/7')]: ok({ labels: [], title: pull.title, body: pull.body }), [list('issues/7/comments')]: ok([]),
    [one('issues/5')]: ok(task), [list('issues/5/timeline')]: ok([]), [one('issues/5/parent')]: { status: 404 },
    [list('issues/5/dependencies/blocked_by')]: ok([]), [one('git/ref/heads/issue/5')]: ok({ object: { sha: HEAD } }),
    [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }), [list('issues/5/comments')]: ok([]),
    [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([pull]), 'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
}

async function judged(world) {
  const client = createFixtureClient(world);
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env: {} };
  return judgePull(context, { live: world[PULL].data, openPulls: world[OPEN].data }, { findCleanUpdates: async () => ({ from: [], stop: { commit: HEAD, reason: 'ordinary commit' } }) });
}
const summary = ({ result, failures }) => `${result} [${failures.map((failure) => failure.kind).join(', ')}]`;

test('deleting the newest failed workflow run revives an older success', async () => {
  const both = routes({ workflowRuns: [run(1, LATER), run(2, NEWER)], jobRoutes: {
    [list('actions/runs/1/jobs')]: jobs('success'), [list('actions/runs/2/jobs')]: jobs('failure'),
  } });
  const before = await judged(both);
  assert.equal(before.result, 'fail');
  assert.ok(before.failures.some((failure) => failure.kind === 'check-failed'));
  const after = await judged(routes());
  assert.equal(after.result, 'pass');
  console.log(`run deletion: before=${summary(before)}; after=${summary(after)}`);
});

test('a transferred issue redirect still satisfies the closing issue', async () => {
  const transferred = { ...issue(), html_url: 'https://github.com/attacker/other/issues/5', repository_url: 'https://api.github.com/repos/attacker/other' };
  const verdict = await judged(routes({ task: transferred }));
  assert.equal(verdict.result, 'pass');
  console.log(`transferred issue: ${summary(verdict)}`);
});

test('a different account reusing the owner login can approve a protected path', async () => {
  const approval = { user: { login: OWNER, id: 999999 }, state: 'APPROVED', commit_id: HEAD, submitted_at: NEWER, body: '' };
  const verdict = await judged(routes({ reviews: [agentReview, approval], changedFile: file('.github/workflows/attacker.yml') }));
  assert.equal(verdict.result, 'pass');
  console.log(`owner id 999999 with reused login: ${summary(verdict)}`);
});

test('a base retarget with no visible event or run association passes', async () => {
  const oldBase = run(1, LATER, { pull_requests: [] });
  const verdict = await judged(routes({ workflowRuns: [oldBase] }));
  assert.equal(verdict.result, 'pass');
  console.log(`retarget to main, old run, no events, empty run associations: ${summary(verdict)}`);
});

test('a changed_files count ahead of the file list fails closed', async () => {
  const pull = { ...livePull(), changed_files: 2 };
  const verdict = await judged(routes({ pull }));
  assert.equal(verdict.result, 'fail');
  for (const kind of ['size-unread', 'integrity-unread', 'approval-unread']) {
    assert.ok(verdict.failures.some((failure) => failure.kind === kind), kind);
  }
  console.log(`changed_files=2, one listed file: ${summary(verdict)}`);
});

test('latest job conclusions and rerun creation time still fail closed', async () => {
  const failed = await judged(routes({ jobRoutes: { [list('actions/runs/1/jobs')]: jobs('failure') } }));
  assert.equal(failed.result, 'fail');
  const staleWorld = routes();
  staleWorld[list('issues/7/events')] = ok([{ event: 'base_ref_changed', created_at: NEWER }]);
  const stale = await judged(staleWorld);
  assert.ok(stale.failures.some((failure) => failure.kind === 'check-stale'));
  assert.ok(stale.failures.some((failure) => failure.kind === 'review-stale'));
  console.log(`rerun/latest failure=${summary(failed)}; old run after base change=${summary(stale)}`);
});
