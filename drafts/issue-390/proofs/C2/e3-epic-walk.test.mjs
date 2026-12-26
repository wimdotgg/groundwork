import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';
import { readVerdict } from '../../../scripts/gate/post.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const baseConfig = await loadConfig({ root: ROOT });
const config = { ...baseConfig, checks: { required: ['scripts'] }, legacyEpics: [334] };
const [REPO, AGENT, OWNER] = ['wimdotgg/groundwork', 'wimdotgg-agent[bot]', 'wianvdm'];
const [HEAD, OLD_HEAD, BASE, OTHER] = ['a', 'd', 'c', 'b'].map((ch) => ch.repeat(40));
const [OPENED, LATER, NEWER] = ['2026-01-02T00:00:00Z', '2026-01-03T00:00:00Z', '2026-01-04T00:00:00Z'];

const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const headOf = (ref, sha = HEAD) => ({ sha, ref, repo: { full_name: REPO, owner: { login: 'wimdotgg' } } });

const STATE = ['Done', 'In progress', 'Next', 'Proven', 'Unproven', 'Rejected', 'Gotchas', 'Open'].map((f) => `${f}: none`).join('\n');
const PR_BODY = (refLine, extra = '') => `${refLine}\n\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | test pass |\n\n${extra}## State  (checkpoint 1 · 2026-01-02 00:00 · model/harness · session s-1)\n${STATE}\n\n---\nAgent: model/harness · session s-1`;
const taskBody = (serves = 'E1', touches = 'src/app.mjs') => ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${{ Serves: serves, Touches: touches, 'Acceptance criteria': '- [ ] AC1 done' }[name] ?? 'text'}`).join('\n\n');
const epicBody = (decisions = '- none') => ['Goal', 'Success criteria', 'Constraints', 'Plan', 'Decisions', 'Open questions']
  .map((name) => `## ${name}\n${{ 'Success criteria': '- [ ] E1 done', Decisions: decisions }[name] ?? 'text'}`).join('\n\n');

const issueObj = (number, changes = {}) => ({
  number, title: `chore: task ${number}`, state: 'open', state_reason: null, user: { login: AGENT },
  type: { name: 'Chore' }, labels: [{ name: 'size:S' }], body: taskBody(),
  sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/${number}`,
  repository_url: `https://api.github.com/repos/${REPO}`, ...changes,
});

const epicObj = (number, { decisions = '- none', labels = [], subTotal = 1 } = {}) => issueObj(number, {
  title: `Epic ${number}`, type: { name: 'Epic' }, labels, body: epicBody(decisions), sub_issues_summary: { total: subTotal },
});

const pullObj = ({ number = 7, title = 'chore: work', body = PR_BODY('Closes #11'), draft = false, baseRef = 'epic/10', headRef = 'issue/11', headSha = HEAD, user = AGENT, changedFiles = 1 } = {}) => ({
  number, state: 'open', title, body, draft, user: { login: user },
  base: { ref: baseRef, sha: BASE }, head: headOf(headRef, headSha),
  changed_files: changedFiles, created_at: OPENED,
});

const reviewObj = (login, state, commitId = HEAD, submittedAt = LATER, body = '') => ({
  user: { login }, state, commit_id: commitId, submitted_at: submittedAt, body,
});

const fileObj = (filename = 'src/app.mjs', status = 'modified') => ({
  filename, previous_filename: null, status, additions: 1, deletions: 0, patch: '@@ -1 +1,2 @@\n a\n+b', sha: BASE,
});

function baseRoutes(pr, { openPulls = [pr], reviews = [], files = [fileObj()], commits = [{ author: { login: AGENT }, commit: { message: pr.title } }], runsSha = pr.head.sha } = {}) {
  const headSha = pr.head.sha;
  return {
    [list('pulls', 'state=open&')]: ok(openPulls),
    [one(`pulls/${pr.number}`)]: ok(pr),
    [list(`pulls/${pr.number}/reviews`)]: ok(reviews),
    [list(`pulls/${pr.number}/files`)]: ok(files),
    [list(`issues/${pr.number}/events`)]: ok([]),
    [list(`issues/${pr.number}/timeline`)]: ok([]),
    [list(`pulls/${pr.number}/commits`)]: ok(commits),
    [list('actions/runs', `event=pull_request&head_sha=${runsSha}&`)]: ok({
      workflow_runs: [{ id: 1, event: 'pull_request', head_sha: runsSha, created_at: LATER, head_branch: pr.head.ref, head_repository: { full_name: REPO } }],
    }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', `head=wimdotgg:${pr.head.ref}&state=closed&`)]: ok([]),
    [one(`issues/${pr.number}`)]: ok({ labels: [], title: pr.title, body: pr.body }),
    [list(`issues/${pr.number}/comments`)]: ok([]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
}

function epicRoutes(epicNum, epicIssue, { planPulls = [], planReviews = [], planSha = BASE, epicPlanSha = BASE, planText = '- #11 task\n', openPlanText = '- #11 task\n', openPlanSha = OTHER, closedChildren = [], subIssues = [] } = {}) {
  return {
    [one(`issues/${epicNum}`)]: ok(epicIssue),
    [one(`issues/${epicNum}/parent`)]: { status: 404 },
    [list(`issues/${epicNum}/timeline`)]: ok(epicIssue.labels.map((l) => ({ event: 'labeled', actor: { login: OWNER }, label: { name: l.name }, created_at: OPENED }))),
    [list(`issues/${epicNum}/dependencies/blocked_by`)]: ok([]),
    [list(`issues/${epicNum}/comments`)]: ok([]),
    [one(`git/ref/heads/epic/${epicNum}`)]: ok({ object: { sha: BASE } }),
    [one(`git/ref/heads/issue/${epicNum}`)]: { status: 404 },
    [list('pulls', `head=wimdotgg:issue/${epicNum}&state=all&`)]: ok([]),
    [list('pulls', `head=wimdotgg:plan/${epicNum}&state=all&`)]: ok(planPulls),
    ...Object.fromEntries(planPulls.map((p) => [list(`pulls/${p.number}/reviews`), ok(planReviews)])),
    [one(`contents/docs%2Fplans%2F${epicNum}.md?ref=${planSha}`)]: ok({ type: 'file', sha: planSha, encoding: 'base64', content: Buffer.from(planText).toString('base64') }),
    [one(`contents/docs%2Fplans%2F${epicNum}.md?ref=epic%2F${epicNum}`)]: ok({ type: 'file', sha: epicPlanSha, encoding: 'base64', content: Buffer.from(planText).toString('base64') }),
    [one(`contents/docs%2Fplans%2F${epicNum}.md?ref=${openPlanSha}`)]: ok({ type: 'file', sha: openPlanSha, encoding: 'base64', content: Buffer.from(openPlanText).toString('base64') }),
    [one(`contents/docs%2Fplans%2F${epicNum}.md?ref=${HEAD}`)]: ok({ type: 'file', sha: HEAD, encoding: 'base64', content: Buffer.from(planText).toString('base64') }),
    [list('pulls', `base=epic/${epicNum}&state=closed&`)]: ok(closedChildren),
    [list(`issues/${epicNum}/sub_issues`)]: ok(subIssues),
  };
}

function taskRoutes(taskNum, taskIssue, epicNum, epicIssue = epicObj(epicNum)) {
  return {
    [one(`issues/${taskNum}`)]: ok(taskIssue),
    [one(`issues/${taskNum}/parent`)]: ok(epicIssue),
    [list(`issues/${taskNum}/timeline`)]: ok([]),
    [list(`issues/${taskNum}/dependencies/blocked_by`)]: ok([]),
    [list(`issues/${taskNum}/comments`)]: ok([]),
    [one(`git/ref/heads/issue/${taskNum}`)]: ok({ object: { sha: HEAD } }),
    [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }),
    [list('pulls', `head=wimdotgg:issue/${taskNum}&state=all&`)]: ok([]),
  };
}

const findCleanUpdates = async () => ({ from: [], stop: { commit: HEAD, reason: 'ordinary commit' } });

async function runJudge(routes, pr, { evaluators, env = {} } = {}) {
  const client = createFixtureClient(routes);
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env };
  const judgement = await judgePull(context, { live: pr, openPulls: routes[list('pulls', 'state=open&')].data }, { findCleanUpdates, ...evaluators });
  const verdict = { version: 1, mode: 'active', headSha: pr.head.sha, moreFailures: 0, ...judgement };
  assert.ok(readVerdict(JSON.stringify(verdict), { mode: 'active' }), 'invalid verdict shape');
  return judgement;
}

const logStep = (label, expected, j) => {
  const kinds = j.failures.map((f) => f.kind);
  console.log(`${label}: expected=${expected} actual=${j.result} failures=${JSON.stringify(kinds)}`);
};

test('E3 Part A: unlisted Epic #10 lifecycle through judgePull', async (t) => {
  const epic10 = epicObj(10, { subTotal: 2 });
  const task11 = issueObj(11, { state: 'closed', state_reason: 'completed' });
  const task12 = issueObj(12, { state: 'open' });
  const landingStub = { number: 99, head: headOf('epic/10', OTHER), base: { ref: 'main' } };

  // 1. plan/10 without owner approval -> fail
  const planPr = pullObj({ number: 20, title: 'chore(plan): epic 10', body: 'Epic: #10', baseRef: 'epic/10', headRef: 'plan/10' });
  let j = await runJudge({
    ...baseRoutes(planPr, { files: [fileObj('docs/plans/10.md', 'added')] }),
    ...epicRoutes(10, epic10),
  }, planPr);
  logStep('1. plan/10 without owner approval', 'fail(approval-protected)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['approval-protected']);

  // 2. plan/10 with owner approval -> pass
  j = await runJudge({
    ...baseRoutes(planPr, { files: [fileObj('docs/plans/10.md', 'added')], reviews: [reviewObj(OWNER, 'APPROVED')] }),
    ...epicRoutes(10, epic10),
  }, planPr);
  logStep('2. plan/10 with owner approval', 'pass', j);
  assert.equal(j.result, 'pass');

  // 3. child before plan approved -> fail
  const childPr = pullObj({ number: 21, title: 'chore: task 11', body: PR_BODY('Closes #11'), baseRef: 'epic/10', headRef: 'issue/11' });
  j = await runJudge({
    ...baseRoutes(childPr, { openPulls: [childPr, landingStub] }),
    ...epicRoutes(10, epic10),
    ...taskRoutes(11, issueObj(11), 10),
  }, childPr);
  logStep('3. child before plan approved', 'fail(epic-plan)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['epic-plan']);

  // 4. child after plan approved (with open landing PR) -> pass
  const mergedPlan = { number: 20, state: 'closed', merged_at: OPENED, head: headOf('plan/10', BASE), base: { ref: 'epic/10' } };
  const approvedPlanReviews = [reviewObj(OWNER, 'APPROVED', BASE, OPENED)];
  j = await runJudge({
    ...baseRoutes(childPr, { openPulls: [childPr, landingStub] }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews }),
    ...taskRoutes(11, issueObj(11), 10),
  }, childPr);
  logStep('4. child after plan approved', 'pass', j);
  assert.equal(j.result, 'pass');

  // 5. child while open plan change alters more than order -> fail
  const openPlanChange = { number: 22, state: 'open', merged_at: null, head: headOf('plan/10', OTHER), base: { ref: 'epic/10' } };
  j = await runJudge({
    ...baseRoutes(childPr, { openPulls: [childPr, landingStub] }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan, openPlanChange], planReviews: approvedPlanReviews, openPlanText: '- #11 task\n- #12 new\n' }),
    ...taskRoutes(11, issueObj(11), 10),
  }, childPr);
  logStep('5a. child with substantive open plan PR', 'fail(epic-plan)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['epic-plan']);

  // 5b. child while open plan change is order-only -> pass
  j = await runJudge({
    ...baseRoutes(childPr, { openPulls: [childPr, landingStub] }),
    ...epicRoutes(10, epic10, {
      planPulls: [mergedPlan, openPlanChange], planReviews: approvedPlanReviews,
      planText: '- #11 task\n- #12 task\n', openPlanText: '- #12 task\n- #11 task\n',
    }),
    ...taskRoutes(11, issueObj(11), 10),
  }, childPr);
  logStep('5b. child with order-only open plan PR', 'pass', j);
  assert.equal(j.result, 'pass');

  // 6. sync/10 clean & with conflict using a real temp bare git repo via file://
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'e3-sync-'));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const remoteDir = path.join(tmp, 'wimdotgg', 'groundwork.git');
  const workDir = path.join(tmp, 'work');
  const git = (cwd, args) => execFileSync('git', args, { cwd, encoding: 'utf8', env: { ...process.env, GIT_AUTHOR_NAME: 'A', GIT_AUTHOR_EMAIL: 'a@b', GIT_COMMITTER_NAME: 'A', GIT_COMMITTER_EMAIL: 'a@b' } }).trim();
  execFileSync('git', ['init', '--bare', remoteDir], { encoding: 'utf8' });
  execFileSync('git', ['clone', remoteDir, workDir], { encoding: 'utf8' });
  git(workDir, ['checkout', '-b', 'main']);
  execFileSync('node', ['-e', 'require("fs").writeFileSync("f.txt","base\\n")'], { cwd: workDir });
  git(workDir, ['add', 'f.txt']);
  git(workDir, ['commit', '-m', 'base']);
  git(workDir, ['push', 'origin', 'main']);
  git(workDir, ['checkout', '-b', 'epic/10']);
  execFileSync('node', ['-e', 'require("fs").writeFileSync("f.txt","epic\\n")'], { cwd: workDir });
  git(workDir, ['commit', '-am', 'epic change']);
  git(workDir, ['push', 'origin', 'epic/10']);
  git(workDir, ['checkout', 'main']);
  execFileSync('node', ['-e', 'require("fs").writeFileSync("g.txt","main\\n")'], { cwd: workDir });
  git(workDir, ['add', 'g.txt']);
  git(workDir, ['commit', '-am', 'main clean']);
  git(workDir, ['push', 'origin', 'main']);

  // Clean sync
  git(workDir, ['checkout', '-b', 'sync/10', 'epic/10']);
  git(workDir, ['merge', '--no-edit', 'main']);
  git(workDir, ['push', 'origin', 'sync/10']);
  const cleanSyncSha = git(workDir, ['rev-parse', 'HEAD']);
  const syncPr = pullObj({ number: 23, title: 'chore(sync): merge main', body: 'sync', baseRef: 'epic/10', headRef: 'sync/10', headSha: cleanSyncSha });
  const envUrl = { GITHUB_SERVER_URL: `file:///${tmp.replaceAll('\\', '/').replace(/^\//, '')}` };
  j = await runJudge({
    ...baseRoutes(syncPr, { openPulls: [syncPr, landingStub], runsSha: cleanSyncSha }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews }),
  }, syncPr, { env: envUrl });
  logStep('6a. sync/10 clean', 'pass', j);
  assert.equal(j.result, 'pass');

  // Conflicted sync
  git(workDir, ['checkout', 'main']);
  execFileSync('node', ['-e', 'require("fs").writeFileSync("f.txt","main conflict\\n")'], { cwd: workDir });
  git(workDir, ['commit', '-am', 'main conflict']);
  git(workDir, ['push', 'origin', 'main']);
  git(workDir, ['checkout', 'sync/10']);
  try { git(workDir, ['merge', 'main']); } catch { /* expected conflict */ }
  execFileSync('node', ['-e', 'require("fs").writeFileSync("f.txt","resolved\\n")'], { cwd: workDir });
  git(workDir, ['add', 'f.txt']);
  git(workDir, ['commit', '-m', 'resolve f.txt']);
  git(workDir, ['push', 'origin', 'sync/10']);
  const conflictSyncSha = git(workDir, ['rev-parse', 'HEAD']);
  const undeclaredSyncPr = pullObj({ number: 24, title: 'chore(sync): merge main', body: 'sync', baseRef: 'epic/10', headRef: 'sync/10', headSha: conflictSyncSha });
  j = await runJudge({
    ...baseRoutes(undeclaredSyncPr, { openPulls: [undeclaredSyncPr, landingStub], runsSha: conflictSyncSha }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews }),
  }, undeclaredSyncPr, { env: envUrl });
  logStep('6b. sync/10 undeclared conflict', 'fail(sync-conflict)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['sync-conflict']);

  const declaredSyncPr = pullObj({ number: 24, title: 'chore(sync): merge main', body: '## Conflicts\n- `f.txt`', baseRef: 'epic/10', headRef: 'sync/10', headSha: conflictSyncSha });
  j = await runJudge({
    ...baseRoutes(declaredSyncPr, { openPulls: [declaredSyncPr, landingStub], runsSha: conflictSyncSha }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews }),
  }, declaredSyncPr, { env: envUrl });
  logStep('6c. sync/10 declared conflict', 'pass', j);
  assert.equal(j.result, 'pass');

  // 7. Landing epic/10 -> main
  const landingBody = 'Epic: #10\n\n## Release notes\n- Added epic 10.\n\n---\nAgent: model/harness · session s-1';
  const landingPr = pullObj({ number: 99, title: 'chore: land epic 10', body: landingBody, baseRef: 'main', headRef: 'epic/10' });
  const landingReviews = [reviewObj(AGENT, 'COMMENTED', HEAD, LATER, 'Reviewer: model/harness · session s-2'), reviewObj(OWNER, 'APPROVED', HEAD, LATER)];

  // 7a. One open task -> fail
  j = await runJudge({
    ...baseRoutes(landingPr, { reviews: landingReviews }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews, subIssues: [task11, task12] }),
  }, landingPr);
  logStep('7a. landing with one open task', 'fail(landing-open-task)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['landing-open-task']);

  // 7b. All tasks closed completed -> pass
  const task12Closed = issueObj(12, { state: 'closed', state_reason: 'completed' });
  j = await runJudge({
    ...baseRoutes(landingPr, { reviews: landingReviews }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews, subIssues: [task11, task12Closed] }),
  }, landingPr);
  logStep('7b. landing with all tasks completed', 'pass', j);
  assert.equal(j.result, 'pass');

  // 7c. Task closed not_planned without reason -> fail
  const task12NotPlanned = issueObj(12, { state: 'closed', state_reason: 'not_planned' });
  j = await runJudge({
    ...baseRoutes(landingPr, { reviews: landingReviews }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews, subIssues: [task11, task12NotPlanned] }),
  }, landingPr);
  logStep('7c. landing with not_planned without reason', 'fail(landing-open-task)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['landing-open-task']);

  // 7d. Task closed not_planned with visible reason -> pass
  const epic10WithReason = epicObj(10, { decisions: '- 2026-12-26: #12 not planned, superseded by #11.', subTotal: 2 });
  j = await runJudge({
    ...baseRoutes(landingPr, { reviews: landingReviews }),
    ...epicRoutes(10, epic10WithReason, { planPulls: [mergedPlan], planReviews: approvedPlanReviews, subIssues: [task11, task12NotPlanned] }),
  }, landingPr);
  logStep('7d. landing with not_planned with visible reason', 'pass', j);
  assert.equal(j.result, 'pass');

  // 7e. Landing after a new push (reviews on OLD_HEAD, current head is HEAD)
  const oldReviews = [reviewObj(AGENT, 'COMMENTED', OLD_HEAD, LATER, 'Reviewer: model/harness · session s-2'), reviewObj(OWNER, 'APPROVED', OLD_HEAD, LATER)];
  j = await runJudge({
    ...baseRoutes(landingPr, { reviews: oldReviews }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews, subIssues: [task11, task12Closed] }),
  }, landingPr);
  logStep('7e-1. landing after ordinary push', 'fail(approval-protected, review-stale)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['approval-protected', 'review-stale']);

  j = await runJudge({
    ...baseRoutes(landingPr, { reviews: oldReviews }),
    ...epicRoutes(10, epic10, { planPulls: [mergedPlan], planReviews: approvedPlanReviews, subIssues: [task11, task12Closed] }),
  }, landingPr, { evaluators: { findCleanUpdates: async () => ({ from: [OLD_HEAD], stop: { commit: OLD_HEAD, reason: 'ordinary' } }) } });
  logStep('7e-2. landing after clean base update (A7 off)', 'fail(approval-protected)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['approval-protected']);
});

test('E3 Part B: legacyEpics #334 and issue/L landing through judgePull', async () => {
  const epic334 = epicObj(334, { labels: [{ name: 'accepted' }], subTotal: 2 });
  const task350 = issueObj(350, { state: 'closed', state_reason: 'completed' });
  const task426 = issueObj(426, { touches: '- lands epic/334' });
  const task426Body = taskBody('E1', '- lands epic/334');
  const task426Full = issueObj(426, { body: task426Body });

  // 1. Child issue/350 -> epic/334 without plan/334 or open epic/334 PR -> pass
  const child350 = pullObj({ number: 50, title: 'chore: child 350', body: PR_BODY('Closes #350'), baseRef: 'epic/334', headRef: 'issue/350' });
  let j = await runJudge({
    ...baseRoutes(child350, { openPulls: [child350] }),
    ...epicRoutes(334, epic334),
    ...taskRoutes(350, issueObj(350), 334, epic334),
  }, child350);
  logStep('L1. legacy child into epic/334 (no plan PR, no open landing PR)', 'pass', j);
  assert.equal(j.result, 'pass');

  // 2. issue/426 landing PR -> main without exceptions -> fail
  const land426 = pullObj({ number: 51, title: 'chore: land 334', body: PR_BODY('Closes #426'), baseRef: 'main', headRef: 'issue/426' });
  const ownerApproveOnly = [reviewObj(AGENT, 'COMMENTED', HEAD, LATER, 'Reviewer: model/harness · session s-2'), reviewObj(OWNER, 'APPROVED', HEAD, LATER, '')];
  j = await runJudge({
    ...baseRoutes(land426, { reviews: ownerApproveOnly }),
    ...epicRoutes(334, epic334, { subIssues: [task350, task426Full] }),
    ...taskRoutes(426, task426Full, 334, epic334),
  }, land426);
  logStep('L2. issue/426 without owner exceptions', 'fail(owner-exceptions)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['owner-exceptions']);

  // 3. issue/426 with both exceptions and open task #350 -> fail
  const ownerApproveWithExc = [
    reviewObj(AGENT, 'COMMENTED', HEAD, LATER, 'Reviewer: model/harness · session s-2'),
    reviewObj(OWNER, 'APPROVED', HEAD, LATER, 'size-exception: 1/1\nintegrity-exception: none'),
  ];
  j = await runJudge({
    ...baseRoutes(land426, { reviews: ownerApproveWithExc }),
    ...epicRoutes(334, epic334, { subIssues: [issueObj(350), task426Full] }),
    ...taskRoutes(426, task426Full, 334, epic334),
  }, land426);
  logStep('L3. issue/426 with open task #350', 'fail(landing-open-task)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['landing-open-task']);

  // 4. issue/426 with #350 closed not_planned without reason -> fail
  j = await runJudge({
    ...baseRoutes(land426, { reviews: ownerApproveWithExc }),
    ...epicRoutes(334, epic334, { subIssues: [issueObj(350, { state: 'closed', state_reason: 'not_planned' }), task426Full] }),
    ...taskRoutes(426, task426Full, 334, epic334),
  }, land426);
  logStep('L4. issue/426 with not_planned #350 without reason', 'fail(landing-open-task)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['landing-open-task']);

  // 5. issue/426 with #350 closed not_planned with visible reason -> pass
  const epic334Reason = epicObj(334, { labels: [{ name: 'accepted' }], decisions: '- 2026-12-26: #350 dropped as obsolete.', subTotal: 2 });
  j = await runJudge({
    ...baseRoutes(land426, { reviews: ownerApproveWithExc }),
    ...epicRoutes(334, epic334Reason, { subIssues: [issueObj(350, { state: 'closed', state_reason: 'not_planned' }), task426Full] }),
    ...taskRoutes(426, task426Full, 334, epic334Reason),
  }, land426);
  logStep('L5. issue/426 with not_planned #350 with visible reason', 'pass', j);
  assert.equal(j.result, 'pass');

  // 6. issue/426 with #350 completed and valid exceptions -> pass
  j = await runJudge({
    ...baseRoutes(land426, { reviews: ownerApproveWithExc }),
    ...epicRoutes(334, epic334, { subIssues: [task350, task426Full] }),
    ...taskRoutes(426, task426Full, 334, epic334),
  }, land426);
  logStep('L6. issue/426 with completed #350 and exceptions', 'pass', j);
  assert.equal(j.result, 'pass');

  // 7. issue/426 after new push -> fail
  const oldApproveWithExc = [
    reviewObj(AGENT, 'COMMENTED', OLD_HEAD, LATER, 'Reviewer: model/harness · session s-2'),
    reviewObj(OWNER, 'APPROVED', OLD_HEAD, LATER, 'size-exception: 1/1\nintegrity-exception: none'),
  ];
  j = await runJudge({
    ...baseRoutes(land426, { reviews: oldApproveWithExc }),
    ...epicRoutes(334, epic334, { subIssues: [task350, task426Full] }),
    ...taskRoutes(426, task426Full, 334, epic334),
  }, land426);
  logStep('L7. issue/426 after new push', 'fail(owner-exceptions, approval-protected, review-stale)', j);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['owner-exceptions', 'approval-protected', 'review-stale']);
});
