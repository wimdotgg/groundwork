import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { loadIssueFacts } from '../../../scripts/lib/issue-model.mjs';
import { planSequence } from '../../../scripts/lib/plan-text.mjs';
import { runClaim } from '../../../scripts/agent/claim.mjs';
import { runCheckpoint } from '../../../scripts/agent/checkpoint.mjs';
import { unmetReadiness } from '../../../scripts/agent/next.mjs';
import { closeLint } from '../../../scripts/agent/plan-lint.mjs';
import { reviewQueue } from '../../../scripts/agent/review-queue.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';
import { readVerdict } from '../../../scripts/gate/post.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const config = { ...await loadConfig({ root: ROOT }), checks: { required: ['scripts'] }, legacyEpics: [334] };
const [REPO, AGENT, OWNER] = ['wimdotgg/groundwork', 'wimdotgg-agent[bot]', 'wianvdm'];
const [HEAD, BASE] = ['a', 'c'].map((ch) => ch.repeat(40));
const [OPENED, LATER] = ['2026-01-02T00:00:00Z', '2026-01-03T00:00:00Z'];
const NOW = new Date('2026-01-03T00:00:00Z');

const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const headOf = (ref, sha = HEAD, fullName = REPO) => ({ sha, ref, repo: { full_name: fullName, owner: { login: fullName.split('/')[0] } } });

const PR_TEMPLATE = readFileSync(path.join(ROOT, '.github/pull_request_template.md'), 'utf8');
const CLAIM_TEMPLATE = readFileSync(path.join(ROOT, '.github/groundwork/templates/claim-comment.md'), 'utf8');

const taskBody = (serves = '') => ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${{ Serves: serves, 'Acceptance criteria': '- [ ] AC1 done' }[name] ?? 'text'}`).join('\n\n');
const epicBody = (decisions = '- none') => ['Goal', 'Success criteria', 'Constraints', 'Plan', 'Decisions', 'Open questions']
  .map((name) => `## ${name}\n${{ 'Success criteria': '- [ ] E1 done', Decisions: decisions }[name] ?? 'text'}`).join('\n\n');

const issueObj = (number, changes = {}) => ({
  number, title: `chore: task ${number}`, state: 'open', state_reason: null, user: { login: AGENT },
  type: { name: 'Chore' }, labels: [{ name: 'size:S' }], body: taskBody(),
  sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/${number}`,
  repository_url: `https://api.github.com/repos/${REPO}`, ...changes,
});

const fileObj = (filename = 'src/app.mjs', status = 'modified') => ({
  filename, previous_filename: null, status, additions: 1, deletions: 0, patch: '@@ -1 +1,2 @@\n a\n+b', sha: BASE,
});

const findCleanUpdates = async () => ({ from: [], stop: { commit: HEAD, reason: 'ordinary' } });

async function runJudge(routes, pr) {
  const client = createFixtureClient(routes);
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env: {} };
  const j = await judgePull(context, { live: pr, openPulls: routes[list('pulls', 'state=open&')].data }, { findCleanUpdates });
  assert.ok(readVerdict(JSON.stringify({ version: 1, mode: 'active', headSha: pr.head.sha, moreFailures: 0, ...j }), { mode: 'active' }));
  return j;
}

test('Join happy path: claim PR body + filled Evidence + checkpoint State + groundwork-reviewer review + docs/plans/README.md plan pass Gate', async (t) => {
  // 1. Run claim.mjs on standalone issue #5 to capture the exact PR body it creates
  let createdPrBody = null;
  let createdPrTitle = null;
  const claimRoutes = {
    [list('pulls', 'state=open&')]: ok([]),
    [one('issues/5')]: ok(issueObj(5)),
    [one('git/ref/heads/issue/5')]: { status: 404 },
    [one('issues/5/parent')]: { status: 404 },
    [one('git/ref/heads/main')]: ok({ object: { sha: BASE } }),
    [one(`git/commits/${BASE}`)]: ok({ tree: { sha: BASE } }),
    [`POST /repos/${REPO}/git/commits`]: { status: 201, data: { sha: HEAD } },
    [`POST /repos/${REPO}/git/refs`]: { status: 201, data: {} },
    [`POST /repos/${REPO}/issues/5/comments`]: { status: 201, data: {} },
    [`POST /repos/${REPO}/pulls`]: (opt) => {
      createdPrTitle = opt.body.title;
      createdPrBody = opt.body.body;
      return { status: 201, data: { number: 7 } };
    },
    [`POST /repos/${REPO}/issues/7/comments`]: { status: 201, data: {} },
  };
  const claimClient = createFixtureClient(claimRoutes);
  // Allow functional handler in fixture client by wrapping request
  const origReq = claimClient.request.bind(claimClient);
  claimClient.request = async (method, p, opts) => {
    if (method === 'POST' && p === `/repos/${REPO}/pulls`) {
      createdPrTitle = opts.body.title;
      createdPrBody = opts.body.body;
      return { status: 201, data: { number: 7 } };
    }
    return origReq(method, p, opts);
  };
  const claimOutcome = await runClaim({
    client: claimClient, repo: { owner: 'wimdotgg', repo: 'groundwork' }, config, number: 5,
    session: 's-1', agent: 'model/harness', templates: { claimComment: CLAIM_TEMPLATE, pullRequest: PR_TEMPLATE },
    now: NOW, findUnmetReadiness: async () => null,
  });
  assert.equal(claimOutcome.exitCode, 0);
  assert.ok(createdPrBody && createdPrTitle);

  // Fill Evidence as the worker does before marking ready, then run checkpoint.mjs
  const withEvidence = createdPrBody.replace('| AC1 | |', '| AC1 | node --test passes |');
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'join-ckpt-'));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const inputFile = path.join(tmp, 'ckpt.json');
  writeFileSync(inputFile, JSON.stringify({
    fields: {
      Done: 'AC1', 'In progress': 'none', Next: 'mark ready', Proven: 'AC1 (CI)', Unproven: 'none',
      Rejected: 'none', Gotchas: 'none', Open: 'none',
    },
    journal: 'Finished AC1 and verified tests.',
  }));
  let checkpointedBody = null;
  const ckptClient = createFixtureClient({
    [list('pulls', 'head=wimdotgg:issue/5&state=open&')]: ok([{ number: 7, body: withEvidence, base: { ref: 'main' }, head: headOf('issue/5'), draft: true }]),
    [`PATCH /repos/${REPO}/pulls/7`]: ok({}),
    [`POST /repos/${REPO}/issues/7/comments`]: { status: 201, data: {} },
  });
  const ckptOrig = ckptClient.request.bind(ckptClient);
  ckptClient.request = async (method, p, opts) => {
    if (method === 'PATCH' && p === `/repos/${REPO}/pulls/7`) {
      checkpointedBody = opts.body.body;
      return { status: 200, data: {} };
    }
    return ckptOrig(method, p, opts);
  };
  await runCheckpoint({
    options: { session: 's-1', input: inputFile, auto: false }, root: ROOT, client: ckptClient,
    repo: { owner: 'wimdotgg', repo: 'groundwork' },
    git: async (args) => ({ code: 0, stdout: args[0] === 'rev-parse' ? 'issue/5\n' : '', stderr: '' }),
    now: () => NOW,
  });
  assert.ok(checkpointedBody);

  // Review body following groundwork-reviewer SKILL.md
  const skillReview = 'Reviewer: gemini-4-hydrogen/antigravity · session rev-2\nHead: ' + HEAD + '\n\nNo findings.';
  const pr = {
    number: 7, state: 'open', title: createdPrTitle, body: checkpointedBody, draft: false, user: { login: AGENT },
    base: { ref: 'main', sha: BASE }, head: headOf('issue/5'), changed_files: 1, created_at: OPENED,
  };
  const j = await runJudge({
    [list('pulls', 'state=open&')]: ok([pr]),
    [one('pulls/7')]: ok(pr),
    [list('pulls/7/reviews')]: ok([{ user: { login: AGENT }, state: 'COMMENTED', commit_id: HEAD, submitted_at: LATER, body: skillReview }]),
    [list('pulls/7/files')]: ok([fileObj()]),
    [list('issues/7/events')]: ok([]),
    [list('issues/7/timeline')]: ok([]),
    [list('pulls/7/commits')]: ok([{ author: { login: AGENT }, commit: { message: createdPrTitle } }]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: 'issue/5', head_repository: { full_name: REPO } }] }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', 'head=wimdotgg:issue/5&state=closed&')]: ok([]),
    [one('issues/7')]: ok({ labels: [], title: createdPrTitle, body: checkpointedBody }),
    [list('issues/7/comments')]: ok([]),
    [one('issues/5')]: ok(issueObj(5)),
    [list('issues/5/timeline')]: ok([]),
    [one('issues/5/parent')]: { status: 404 },
    [list('issues/5/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/issue/5')]: ok({ object: { sha: HEAD } }),
    [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }),
    [list('issues/5/comments')]: ok([]),
    [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([pr]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  }, pr);
  assert.equal(j.result, 'pass');

  // Also check docs/plans/README.md plan format parses cleanly
  const readmePlan = '# Epic #10\n\n## Goal\nShip.\n\n## Children\n1. #11 first\n2. #12 second\n\n## Risks\nNone.\n';
  assert.deepEqual(planSequence(readmePlan), [11, 12]);
});

test('Join Mismatch 1: next/claim accept child of unlisted Epic without open epic/plan PR, Gate refuses open-epic-prs', async () => {
  const epic10 = issueObj(10, { type: { name: 'Epic' }, labels: [], body: epicBody(), sub_issues_summary: { total: 1 } });
  const child11 = issueObj(11, { body: taskBody('E1') });
  const mergedPlan = { number: 20, state: 'closed', merged_at: OPENED, head: headOf('plan/10', BASE), base: { ref: 'epic/10' } };
  const planFile = ok({ type: 'file', sha: BASE, encoding: 'base64', content: Buffer.from('- #11 task\n').toString('base64') });
  const pr11 = {
    number: 21, state: 'open', title: 'chore: task 11',
    body: PR_TEMPLATE.replace('<issue>', '11').replace('| AC1 | |', '| AC1 | ok |')
      .replace('<checkpoint>', '0').replace('<time>', '2026-01-03 00:00')
      .replaceAll('<agent>', 'model/harness').replaceAll('<session>', 's-1')
      .replace('<done>', 'none').replace('<in progress>', 'none').replace('<next>', 'none')
      .replace('<proven>', 'none').replace('<unproven>', 'none').replace('<rejected>', 'none')
      .replace('<gotchas>', 'none').replace('<open>', 'none'),
    draft: false, user: { login: AGENT }, base: { ref: 'epic/10', sha: BASE }, head: headOf('issue/11'), changed_files: 1, created_at: OPENED,
  };
  const routes = {
    [list('pulls', 'state=open&')]: ok([pr11]),
    [one('pulls/21')]: ok(pr11),
    [list('pulls/21/reviews')]: ok([]),
    [list('pulls/21/files')]: ok([fileObj()]),
    [list('issues/21/events')]: ok([]),
    [list('issues/21/timeline')]: ok([]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: 'issue/11', head_repository: { full_name: REPO } }] }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', 'head=wimdotgg:issue/11&state=closed&')]: ok([]),
    [one('issues/21')]: ok({ labels: [], title: pr11.title, body: pr11.body }),
    [list('issues/21/comments')]: ok([]),
    [one('issues/11')]: ok(child11),
    [list('issues/11/timeline')]: ok([]),
    [one('issues/11/parent')]: ok(epic10),
    [list('issues/11/dependencies/blocked_by')]: ok([]),
    [list('issues/11/comments')]: ok([]),
    [one('git/ref/heads/issue/11')]: { status: 404 },
    [list('pulls', 'head=wimdotgg:issue/11&state=all&')]: ok([]),
    [one('issues/10')]: ok(epic10),
    [one('issues/10/parent')]: { status: 404 },
    [list('issues/10/timeline')]: ok([]),
    [list('issues/10/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/issue/10')]: { status: 404 },
    [list('pulls', 'head=wimdotgg:issue/10&state=all&')]: ok([]),
    [one('git/ref/heads/epic/10')]: ok({ object: { sha: BASE } }),
    [list('pulls', 'head=wimdotgg:plan/10&state=all&')]: ok([mergedPlan]),
    [list('pulls/20/reviews')]: ok([{ user: { login: OWNER }, state: 'APPROVED', commit_id: BASE, submitted_at: OPENED, body: '' }]),
    [one(`contents/docs%2Fplans%2F10.md?ref=${BASE}`)]: planFile,
    [one('contents/docs%2Fplans%2F10.md?ref=epic%2F10')]: planFile,
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
  const client = createFixtureClient(routes);
  const facts = await loadIssueFacts(client, { owner: 'wimdotgg', repo: 'groundwork', number: 11 }, { config });
  // next.mjs / claim.mjs readiness check passes!
  assert.equal(unmetReadiness(facts, { config, now: NOW }), null);
  // Gate refuses the resulting PR with open-epic-prs!
  const j = await runJudge(routes, pr11);
  assert.equal(j.result, 'fail');
  assert.deepEqual(j.failures.map((f) => f.kind), ['open-epic-prs']);
});

test('Join Mismatch 2: checkpoint accepts punctuation-only field or < spaced > text, Gate refuses state-section', async (t) => {
  const tmp = mkdtempSync(path.join(os.tmpdir(), 'join-ckpt2-'));
  t.after(() => rmSync(tmp, { recursive: true, force: true }));
  const baseBody = PR_TEMPLATE.replace('<issue>', '5').replace('| AC1 | |', '| AC1 | ok |')
    .replace('<checkpoint>', '0').replace('<time>', '2026-01-03 00:00')
    .replaceAll('<agent>', 'model/harness').replaceAll('<session>', 's-1')
    .replace('<done>', 'none').replace('<in progress>', 'none').replace('<next>', 'none')
    .replace('<proven>', 'none').replace('<unproven>', 'none').replace('<rejected>', 'none')
    .replace('<gotchas>', 'none').replace('<open>', 'none');

  for (const [label, fields] of [
    ['punctuation-only Open', { Done: 'AC1', 'In progress': 'none', Next: 'ready', Proven: 'AC1', Unproven: 'none', Rejected: 'none', Gotchas: 'none', Open: '-' }],
    ['spaced < threshold >', { Done: 'AC1', 'In progress': 'none', Next: 'ready', Proven: 'AC1', Unproven: 'none', Rejected: 'none', Gotchas: 'checked a < b > c', Open: 'none' }],
    ['closing tag </div>', { Done: 'fixed </div>', 'In progress': 'none', Next: 'ready', Proven: 'AC1', Unproven: 'none', Rejected: 'none', Gotchas: 'none', Open: 'none' }],
  ]) {
    const inputFile = path.join(tmp, 'ckpt.json');
    writeFileSync(inputFile, JSON.stringify({ fields, journal: 'done' }));
    let updatedBody = null;
    const ckptClient = createFixtureClient({
      [list('pulls', 'head=wimdotgg:issue/5&state=open&')]: ok([{ number: 7, body: baseBody, base: { ref: 'main' }, head: headOf('issue/5'), draft: true }]),
      [`POST /repos/${REPO}/issues/7/comments`]: { status: 201, data: {} },
    });
    const orig = ckptClient.request.bind(ckptClient);
    ckptClient.request = async (method, p, opts) => {
      if (method === 'PATCH' && p === `/repos/${REPO}/pulls/7`) {
        updatedBody = opts.body.body;
        return { status: 200, data: {} };
      }
      return orig(method, p, opts);
    };
    const res = await runCheckpoint({
      options: { session: 's-1', input: inputFile, auto: false }, root: ROOT, client: ckptClient,
      repo: { owner: 'wimdotgg', repo: 'groundwork' },
      git: async (args) => ({ code: 0, stdout: args[0] === 'rev-parse' ? 'issue/5\n' : '', stderr: '' }),
      now: () => NOW,
    });
    assert.equal(res.ok, true, `checkpoint accepted ${label}`);

    const pr = {
      number: 7, state: 'open', title: 'chore: task 5', body: updatedBody, draft: false, user: { login: AGENT },
      base: { ref: 'main', sha: BASE }, head: headOf('issue/5'), changed_files: 1, created_at: OPENED,
    };
    const j = await runJudge({
      [list('pulls', 'state=open&')]: ok([pr]),
      [one('pulls/7')]: ok(pr),
      [list('pulls/7/reviews')]: ok([{ user: { login: AGENT }, state: 'COMMENTED', commit_id: HEAD, submitted_at: LATER, body: 'Reviewer: m/h · session rev-2' }]),
      [list('pulls/7/files')]: ok([fileObj()]),
      [list('issues/7/events')]: ok([]),
      [list('issues/7/timeline')]: ok([]),
      [list('pulls/7/commits')]: ok([{ author: { login: AGENT }, commit: { message: 'chore: task 5' } }]),
      [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: 'issue/5', head_repository: { full_name: REPO } }] }),
      [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
      [list('pulls', 'head=wimdotgg:issue/5&state=closed&')]: ok([]),
      [one('issues/7')]: ok({ labels: [], title: pr.title, body: updatedBody }),
      [list('issues/7/comments')]: ok([]),
      [one('issues/5')]: ok(issueObj(5)),
      [list('issues/5/timeline')]: ok([]),
      [one('issues/5/parent')]: { status: 404 },
      [list('issues/5/dependencies/blocked_by')]: ok([]),
      [one('git/ref/heads/issue/5')]: ok({ object: { sha: HEAD } }),
      [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }),
      [list('issues/5/comments')]: ok([]),
      [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([pr]),
      'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
    }, pr);
    assert.equal(j.result, 'fail', `Gate refused ${label}`);
    assert.deepEqual(j.failures.map((f) => f.kind), ['state-section'], label);
  }
});

test('Join Mismatch 3: review-queue vs Gate on release PR without autorelease label and Dependabot PR touching CODEOWNERS path', async () => {
  const releaseBot = 'wimdotgg-release[bot]';
  const relPr = {
    number: 30, state: 'open', title: 'chore(main): release 1.0.0', body: 'Release PR', draft: false,
    user: { login: releaseBot }, labels: [], auto_merge: null, html_url: `https://github.com/${REPO}/pull/30`,
    base: { ref: 'main', sha: BASE, repo: { default_branch: 'main', clone_url: `https://github.com/${REPO}.git` } },
    head: headOf('release-please--branches--main'), changed_files: 1, created_at: OPENED,
  };
  const relRoutes = {
    [list('pulls', 'state=open&')]: ok([relPr]),
    [one('pulls/30')]: ok(relPr),
    [list('pulls/30/reviews')]: ok([{ user: { login: OWNER }, state: 'APPROVED', commit_id: HEAD, submitted_at: LATER, body: '' }]),
    [list('pulls/30/files')]: ok([fileObj('version.txt')]),
    [list('issues/30/events')]: ok([]),
    [list('issues/30/timeline')]: ok([]),
    [list('pulls/30/commits')]: ok([{ author: { login: releaseBot }, commit: { message: relPr.title } }]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: relPr.head.ref, head_repository: { full_name: REPO } }] }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', `head=wimdotgg:${relPr.head.ref}&state=closed&`)]: ok([]),
    [one('issues/30')]: ok({ labels: [], title: relPr.title, body: relPr.body }),
    [list('issues/30/comments')]: ok([]),
  };
  // review-queue puts unlabeled release PR in queue, while Gate exempts it (needs no second-agent review; wait: metadata needs automated label, so review evaluator skips!)
  const queue = await reviewQueue(createFixtureClient(relRoutes), { owner: 'wimdotgg', repo: 'groundwork' }, { config, findCleanUpdates });
  assert.deepEqual(queue.review.map((e) => e.number), [30]);
  const jRel = await runJudge(relRoutes, relPr);
  // Gate's review evaluator skips 'release' PRs (only closing-ref fails if no automated label; review-missing is NOT in failures)
  assert.equal(jRel.failures.some((f) => f.kind.startsWith('review-')), false);

  // Dependabot minor PR touching CODEOWNERS path outside .github/ (e.g. osv-scanner.toml)
  const BOT = 'dependabot[bot]';
  const depPr = {
    number: 31, state: 'open', title: 'chore(deps): bump foo from 1.0.0 to 1.0.1', body: 'Bumps foo', draft: false,
    user: { login: BOT }, labels: [{ name: 'dependencies' }], auto_merge: null, html_url: `https://github.com/${REPO}/pull/31`,
    base: { ref: 'main', sha: BASE, repo: { default_branch: 'main', clone_url: `https://github.com/${REPO}.git` } },
    head: headOf('dependabot/npm_and_yarn/foo-1.0.1'), changed_files: 1, created_at: OPENED,
  };
  const depRoutes = {
    [list('pulls', 'state=open&')]: ok([depPr]),
    [one('pulls/31')]: ok(depPr),
    [list('pulls/31/reviews')]: ok([{ user: { login: AGENT }, state: 'COMMENTED', commit_id: HEAD, submitted_at: LATER, body: 'Reviewer: model/harness · session s-2' }]),
    [list('pulls/31/files')]: ok([fileObj('osv-scanner.toml')]),
    [list('issues/31/events')]: ok([]),
    [list('issues/31/timeline')]: ok([{ event: 'labeled', actor: { login: BOT }, label: { name: 'dependencies' }, created_at: OPENED }]),
    [list('pulls/31/commits')]: ok([{ author: { login: BOT }, commit: { message: 'bump\n\n---\nupdated-dependencies:\n- dependency-name: foo\n  dependency-version: 1.0.1\n  update-type: version-update:semver-patch\n...' } }]),
    [list('commits/' + HEAD + '/check-runs')]: ok({ check_runs: [{ id: 1, name: 'scripts', status: 'completed', conclusion: 'success' }] }),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: depPr.head.ref, head_repository: { full_name: REPO } }] }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', `head=wimdotgg:${depPr.head.ref}&state=closed&`)]: ok([]),
    [one('issues/31')]: ok({ labels: [{ name: 'dependencies' }], title: depPr.title, body: depPr.body }),
    [list('issues/31/comments')]: ok([]),
  };
  const depQueue = await reviewQueue(createFixtureClient(depRoutes), { owner: 'wimdotgg', repo: 'groundwork' }, { config, findCleanUpdates });
  assert.deepEqual(depQueue.dependabot, [{ number: 31, title: depPr.title }]); // no owner-approval warning!
  const jDep = await runJudge(depRoutes, depPr);
  assert.equal(jDep.result, 'fail');
  assert.deepEqual(jDep.failures.map((f) => f.kind), ['approval-protected']);
});

test('Join Mismatch 4: plan-lint --close accepts autolink <https://...> in ## Decisions, Gate refuses landing-open-task', async () => {
  const epicBodyAutolink = epicBody('- 2026-12-26: #12 not planned, see <https://example.com/12>');
  const epic10 = issueObj(10, { type: { name: 'Epic' }, labels: [], body: epicBodyAutolink, sub_issues_summary: { total: 2 } });
  const task11 = issueObj(11, { state: 'closed', state_reason: 'completed' });
  const task12 = issueObj(12, { state: 'closed', state_reason: 'not_planned' });
  const mergedPlan = { number: 20, state: 'closed', merged_at: OPENED, head: headOf('plan/10', BASE), base: { ref: 'epic/10' } };
  const planFile = ok({ type: 'file', sha: BASE, encoding: 'base64', content: Buffer.from('- #11\n- #12\n').toString('base64') });
  const landingPr = {
    number: 99, state: 'open', title: 'chore: land epic 10', body: 'Epic: #10\n\n## Release notes\n- Landed.\n\n---\nAgent: model/harness · session s-1', draft: false,
    user: { login: AGENT }, base: { ref: 'main', sha: BASE }, head: headOf('epic/10'), changed_files: 1, created_at: OPENED,
  };
  const accComment = { user: { login: AGENT }, body: '| Criterion | Evidence |\n|---|---|\n| E1 | ok |\n<!-- groundwork:acceptance -->' };
  const routes = {
    [list('pulls', 'state=open&')]: ok([landingPr]),
    [one('pulls/99')]: ok(landingPr),
    [list('pulls/99/reviews')]: ok([
      { user: { login: AGENT }, state: 'COMMENTED', commit_id: HEAD, submitted_at: LATER, body: 'Reviewer: model/harness · session s-2' },
      { user: { login: OWNER }, state: 'APPROVED', commit_id: HEAD, submitted_at: LATER, body: '' },
    ]),
    [list('pulls/99/files')]: ok([fileObj()]),
    [list('issues/99/events')]: ok([]),
    [list('issues/99/timeline')]: ok([]),
    [list('pulls/99/commits')]: ok([{ author: { login: AGENT }, commit: { message: landingPr.title } }]),
    [list('actions/runs', `event=pull_request&head_sha=${HEAD}&`)]: ok({ workflow_runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: 'epic/10', head_repository: { full_name: REPO } }] }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', 'head=wimdotgg:epic/10&state=closed&')]: ok([]),
    [one('issues/99')]: ok({ labels: [], title: landingPr.title, body: landingPr.body }),
    [list('issues/99/comments')]: ok([]),
    [one('issues/10')]: ok(epic10),
    [one('issues/10/parent')]: { status: 404 },
    [list('issues/10/timeline')]: ok([]),
    [list('issues/10/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/issue/10')]: { status: 404 },
    [list('pulls', 'head=wimdotgg:issue/10&state=all&')]: ok([]),
    [list('issues/10/comments')]: ok([accComment]),
    [list('issues/10/sub_issues')]: ok([task11, task12]),
    [list('issues/11/dependencies/blocked_by')]: ok([]),
    [list('issues/12/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/epic/10')]: ok({ object: { sha: BASE } }),
    [list('pulls', 'head=wimdotgg:plan/10&state=all&')]: ok([mergedPlan]),
    [list('pulls/20/reviews')]: ok([{ user: { login: OWNER }, state: 'APPROVED', commit_id: BASE, submitted_at: OPENED, body: '' }]),
    [one(`contents/docs%2Fplans%2F10.md?ref=${BASE}`)]: planFile,
    [one('contents/docs%2Fplans%2F10.md?ref=epic%2F10')]: planFile,
    [one(`contents/docs%2Fplans%2F10.md?ref=${HEAD}`)]: ok({ type: 'file', sha: HEAD, encoding: 'base64', content: Buffer.from('- #11\n- #12\n').toString('base64') }),
    [list('pulls', 'base=epic/10&state=closed&')]: ok([]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
  const client = createFixtureClient(routes);
  const closed = await closeLint({ client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, config, hotspots: [], template: '' }, { epic: 10 });
  assert.deepEqual(closed.failures, []); // plan-lint --close PASSES!
  const j = await runJudge(routes, landingPr);
  assert.equal(j.result, 'fail'); // Gate REFUSES!
  assert.deepEqual(j.failures.map((f) => f.kind), ['landing-open-task']);
});
