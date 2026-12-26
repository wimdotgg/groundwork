import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const config = { ...await loadConfig({ root: ROOT }), checks: { required: ['scripts'] } };
const [REPO, AGENT] = ['wimdotgg/groundwork', 'wimdotgg-agent[bot]'];
const [HEAD, OTHER, BASE] = ['a', 'b', 'c'].map((digit) => digit.repeat(40));
const [OPENED, LATER] = ['2026-01-02T00:00:00Z', '2026-01-03T00:00:00Z'];

const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const [OPEN, PULL, FILES, REVIEWS, JOBS] = [list('pulls', 'state=open&'), one('pulls/7'), list('pulls/7/files'), list('pulls/7/reviews'), list('actions/runs/1/jobs')];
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
const epic = issue(3, { type: { name: 'Epic' }, labels: [], body: '## Success criteria\n- [ ] E1 done', sub_issues_summary: { total: 1 },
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

function childRoutes(pull = livePull({ base: { ref: 'epic/3', sha: BASE } })) {
  const plan = { number: 8, merged_at: OPENED, head: headOf('plan/3'), base: { ref: 'epic/3' } };
  const planFile = ok({ type: 'file', sha: BASE, encoding: 'base64', content: '' });
  return {
    ...mainRoutes(pull), [OPEN]: ok([pull, { number: 9, head: headOf('epic/3', OTHER), base: { ref: 'main' } }]),
    [one('issues/5')]: ok(issue(5, { body: taskBody('E1') })), [one('issues/5/parent')]: ok(epic), [one('issues/3/parent')]: { status: 404 },
    [list('issues/3/timeline')]: ok([]), [one('git/ref/heads/epic/3')]: ok({ object: { sha: BASE } }), [one('issues/3')]: ok(epic),
    [list('pulls', 'head=wimdotgg:plan/3&state=all&')]: ok([plan]), [list('pulls/8/reviews')]: ok([review('wianvdm', 'APPROVED', '')]),
    [one(`contents/docs%2Fplans%2F3.md?ref=${HEAD}`)]: planFile, [one('contents/docs%2Fplans%2F3.md?ref=epic%2F3')]: planFile,
  };
}

const landingRoutes = () => ({
  ...childRoutes(livePull({ head: headOf('epic/3') })), [list('issues/3/dependencies/blocked_by')]: ok([]), [list('issues/3/comments')]: ok([]),
  [one('git/ref/heads/issue/3')]: { status: 404 }, [list('pulls', 'head=wimdotgg:issue/3&state=all&')]: ok([]),
  [list('pulls', 'base=epic/3&state=closed&')]: ok([]),
  [list('issues/3/sub_issues')]: ok([issue(5, { state: 'closed', state_reason: 'completed' })]),
});

const findCleanUpdates = async () => ({ from: [], stop: { commit: HEAD, reason: 'an ordinary commit' } });
export async function judged(routes, { queuedBase, cfg = config } = {}) {
  const client = createFixtureClient(routes);
  const live = routes[PULL].data;
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config: cfg, root: ROOT, env: {} };
  return judgePull(context, queuedBase ? { live, queuedBase } : { live, openPulls: routes[OPEN].data }, { findCleanUpdates });
}
export const show = (name, j) => console.log(`${j.result.toUpperCase().padEnd(7)} ${name}\n        ${j.failures.map((f) => `[${f.kind}] ${f.what} | NEXT ${f.next}`).join('\n        ') || j.details}`);
export { ROOT, REPO, AGENT, HEAD, OTHER, BASE, OPENED, LATER, config, ok, one, list, OPEN, PULL, FILES, REVIEWS, JOBS, headOf, STATE, BODY, taskBody, livePull, review, reviewed, file, jobs, issue, epic, mainRoutes, childRoutes, landingRoutes };
