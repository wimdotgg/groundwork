import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';
import { readVerdict, textHash } from '../../../scripts/gate/post.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const config = { ...await loadConfig({ root: ROOT }), checks: { required: ['scripts'] }, legacyEpics: [] };
const [REPO, AGENT, OWNER] = ['wimdotgg/groundwork', 'wimdotgg-agent[bot]', 'wianvdm'];
const [HEAD, OTHER, BASE] = ['a', 'b', 'c'].map((digit) => digit.repeat(40));
const [OPENED, LATER] = ['2026-01-02T00:00:00Z', '2026-01-03T00:00:00Z'];
const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const [OPEN, PULL, FILES, REVIEWS, JOBS] = [list('pulls', 'state=open&'), one('pulls/7'), list('pulls/7/files'), list('pulls/7/reviews'), list('actions/runs/1/jobs')];
const PLANS = list('pulls', 'head=wimdotgg:plan/3&state=all&');
const headOf = (ref, sha = HEAD) => ({ sha, ref, repo: { full_name: REPO, owner: { login: 'wimdotgg' } } });
const STATE = ['Done', 'In progress', 'Next', 'Proven', 'Unproven', 'Rejected', 'Gotchas', 'Open'].map((field) => `${field}: none`).join('\n');
const BODY = `Closes #5\n\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | test run |\n\n## State  (checkpoint 1)\n${STATE}\n\n---\nAgent: model/harness · session s-1`;
const taskBody = (serves) => ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${{ Serves: serves, 'Acceptance criteria': '- [ ] AC1 done' }[name] ?? 'text'}`).join('\n\n');
const livePull = (changes) => ({ number: 7, state: 'open', title: 'chore: tidy notes', body: BODY, draft: false, user: { login: AGENT },
  base: { ref: 'main', sha: BASE }, head: headOf('issue/5'), changed_files: 1, created_at: OPENED, ...changes });
const review = (login, state, body) => ({ user: { login }, state, commit_id: HEAD, submitted_at: LATER, body });
const reviewed = review(AGENT, 'COMMENTED', 'Reviewer: model/harness · session s-2');
const file = (changes) => ({ filename: 'docs/notes.md', status: 'modified', additions: 1, deletions: 0, patch: '@@ -1 +1,2 @@\n a\n+b', sha: BASE, ...changes });
const jobs = (status, conclusion) => ok({ jobs: [{ name: 'scripts', status, conclusion, html_url: null }] });
const issue = (number, changes) => ({ number, title: 'Task', state: 'open', user: { login: AGENT }, type: { name: 'Chore' }, labels: [{ name: 'size:S' }],
  body: taskBody(''), sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/${number}`, ...changes });
const epicBody = ['Goal', 'Success criteria', 'Constraints', 'Plan', 'Decisions', 'Open questions']
  .map((name) => `## ${name}\n${name === 'Success criteria' ? '- [ ] E1 done' : 'text'}`).join('\n\n');
const epic = issue(3, { type: { name: 'Epic' }, labels: [], body: epicBody, sub_issues_summary: { total: 1 },
  repository_url: `https://api.github.com/repos/${REPO}` });

function mainRoutes(pull = livePull()) {
  return {
    [OPEN]: ok([pull]), [PULL]: ok(pull), [REVIEWS]: ok([reviewed]), [FILES]: ok([file()]), [list('issues/7/events')]: ok([]),
    [list('issues/7/timeline')]: ok([]), [list('pulls/7/commits')]: ok([{ author: { login: AGENT }, commit: { message: 'chore: x' } }]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD,
      created_at: LATER, head_branch: pull.head.ref, head_repository: { full_name: REPO } }] }),
    [JOBS]: jobs('completed', 'success'), [list('pulls', `head=wimdotgg:${pull.head.ref}&state=closed&`)]: ok([]),
    [one('issues/7')]: ok({ labels: [], title: pull.title, body: pull.body }), [list('issues/7/comments')]: ok([]), [one('issues/5')]: ok(issue(5)),
    [list('issues/5/timeline')]: ok([]), [one('issues/5/parent')]: { status: 404 }, [list('issues/5/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/issue/5')]: ok({ object: { sha: HEAD } }), [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }),
    [list('issues/5/comments')]: ok([]), [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([pull]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
}

const mergedPlan = { number: 8, state: 'closed', merged_at: OPENED, head: headOf('plan/3'), base: { ref: 'epic/3' } };
const planFile = ok({ type: 'file', sha: BASE, encoding: 'base64', content: '' });
function childRoutes(pull = livePull({ base: { ref: 'epic/3', sha: BASE } })) {
  return {
    ...mainRoutes(pull), [OPEN]: ok([pull, { number: 9, head: headOf('epic/3', OTHER), base: { ref: 'main' } }]),
    [one('issues/5')]: ok(issue(5, { body: taskBody('E1') })), [one('issues/5/parent')]: ok(epic), [one('issues/3/parent')]: { status: 404 },
    [list('issues/3/timeline')]: ok([]), [one('git/ref/heads/epic/3')]: ok({ object: { sha: BASE } }), [one('issues/3')]: ok(epic),
    [PLANS]: ok([mergedPlan]), [list('pulls/8/reviews')]: ok([review(OWNER, 'APPROVED', '')]),
    [one(`contents/docs%2Fplans%2F3.md?ref=${HEAD}`)]: planFile, [one('contents/docs%2Fplans%2F3.md?ref=epic%2F3')]: planFile,
  };
}

const findCleanUpdates = async () => ({ from: [], stop: { commit: HEAD, reason: 'an ordinary commit' } });
async function judged(routes, { queuedBase } = {}) {
  const client = createFixtureClient(routes);
  const live = routes[PULL].data;
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env: {} };
  const subject = queuedBase === undefined ? { live, openPulls: routes[OPEN].data } : { live, queuedBase };
  const judgement = await judgePull(context, subject, { findCleanUpdates });
  const verdict = { version: 1, mode: 'active', headSha: live.head.sha, moreFailures: 0, ...judgement };
  assert.ok(readVerdict(JSON.stringify(verdict), { mode: 'active' }), JSON.stringify(verdict));
  return judgement;
}
const kinds = ({ failures }) => failures.map((failure) => failure.kind);
const print = (name, judgement) => console.log(`${name}: ${judgement.result}; kinds=${JSON.stringify(kinds(judgement))}; details=${judgement.details}\n${judgement.failures.map((failure) => `${failure.kind}: ${failure.what}`).join('\n')}`);

test('withstood: a new, owner-approved plan PR passes before its plan is merged', async () => {
  const pull = livePull({ title: 'docs: add Epic 3 plan', body: 'Epic: #3\n', head: headOf('plan/3'), base: { ref: 'epic/3', sha: BASE } });
  const openPlan = { ...pull, merged_at: null };
  const routes = {
    ...childRoutes(pull),
    [OPEN]: ok([pull]),
    [REVIEWS]: ok([review(OWNER, 'APPROVED', '')]),
    [FILES]: ok([file({ filename: 'docs/plans/3.md', status: 'added', patch: '@@ -0,0 +1 @@\n+- #5 task' })]),
    [PLANS]: ok([openPlan]),
    [list('issues/3/dependencies/blocked_by')]: ok([]), [list('issues/3/comments')]: ok([]),
    [one('git/ref/heads/issue/3')]: { status: 404 }, [list('pulls', 'head=wimdotgg:issue/3&state=all&')]: ok([]),
    [one(`contents/docs%2Fplans%2F3.md?ref=${HEAD}`)]: planFile,
  };
  const judgement = await judged(routes);
  print('new plan PR', judgement);
  assert.equal(judgement.result, 'pass');
  assert.deepEqual(judgement.failures, []);
});

test('withstood: a task child cannot edit its Epic plan file', async () => {
  const routes = childRoutes();
  routes[FILES] = ok([file({ filename: 'docs/plans/3.md', patch: '@@ -1 +1 @@\n-old\n+new' })]);
  const judgement = await judged(routes);
  print('child edits plan', judgement);
  assert.equal(judgement.result, 'fail');
  assert.ok(kinds(judgement).includes('base-plan'));
});

test('withstood: a merge group base must equal the PR base', async () => {
  const judgement = await judged(mainRoutes(), { queuedBase: 'epic/3' });
  print('merge group wrong base', judgement);
  assert.deepEqual(kinds(judgement), ['merge-group-base']);
});

test('R1: an epic/E PR to an unrelated base satisfies the child open-landing rule', async () => {
  const routes = childRoutes();
  routes[OPEN] = ok([routes[PULL].data, { number: 9, head: headOf('epic/3', OTHER), base: { ref: 'unrelated' } }]);
  const judgement = await judged(routes);
  print('fake landing base', judgement);
  assert.equal(judgement.result, 'pass');
  assert.deepEqual(judgement.failures, []);
});

test('R2: re-parenting a merged but still open task hides it from the landing', async () => {
  const pull = livePull({ title: 'chore: land Epic 3', body: 'Epic: #3\n\n---\nAgent: model/harness · session s-1', head: headOf('epic/3'), base: { ref: 'main', sha: BASE } });
  const routes = {
    ...childRoutes(pull),
    [OPEN]: ok([pull]),
    [REVIEWS]: ok([reviewed, review(OWNER, 'APPROVED', '')]),
    [list('pulls', 'base=epic/3&state=closed&')]: ok([{ number: 10, title: 'chore: task 5', merged_at: OPENED, head: headOf('issue/5', OTHER) }]),
    [list('issues/3/dependencies/blocked_by')]: ok([]), [list('issues/3/comments')]: ok([]),
    [one('git/ref/heads/issue/3')]: { status: 404 }, [list('pulls', 'head=wimdotgg:issue/3&state=all&')]: ok([]),
    [list('issues/3/sub_issues')]: ok([issue(6, { state: 'closed', state_reason: 'completed' })]),
    [one('issues/5/parent')]: { status: 404 },
  };
  // The approved plan still names #5 and #6; #5 is merged (child PR #10) and open, but no longer below Epic #3.
  const approvedText = Buffer.from('- #5 task\n- #6 task\n').toString('base64');
  routes[one(`contents/docs%2Fplans%2F3.md?ref=${HEAD}`)] = ok({ type: 'file', sha: BASE, encoding: 'base64', content: approvedText });
  routes[one('contents/docs%2Fplans%2F3.md?ref=epic%2F3')] = routes[one(`contents/docs%2Fplans%2F3.md?ref=${HEAD}`)];
  const judgement = await judged(routes);
  print('re-parented open merged task', judgement);
  assert.equal(judgement.result, 'pass');
  assert.deepEqual(judgement.failures, []);
});
