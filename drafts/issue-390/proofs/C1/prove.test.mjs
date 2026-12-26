import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { isRecordable } from '../../../scripts/gate/limits.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';
import { judge } from '../../../scripts/gate/main.mjs';
import { postVerdict, run as runPost, textHash } from '../../../scripts/gate/post.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const baseConfig = { ...await loadConfig({ root: ROOT }), legacyEpics: [], checks: { required: ['scripts'] } };
const [REPO, OWNER, AGENT] = ['wimdotgg/groundwork', 'wianvdm', 'wimdotgg-agent[bot]'];
const [HEAD, OTHER, BASE, GROUP_SHA] = ['a', 'b', 'c', 'd'].map((ch) => ch.repeat(40));
const [T1, T2, T3, T4] = ['2026-01-02T00:00:00Z', '2026-01-02T01:00:00Z', '2026-01-02T02:00:00Z', '2026-01-02T03:00:00Z'];

const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const headOf = (ref, sha = HEAD) => ({ sha, ref, repo: { full_name: REPO, owner: { login: 'wimdotgg' } } });
const STATE = ['Done', 'In progress', 'Next', 'Proven', 'Unproven', 'Rejected', 'Gotchas', 'Open'].map((f) => `${f}: ok`).join('\n');
const BODY = `Closes #5\n\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | node --test |\n\n## State  (checkpoint 1)\n${STATE}\n\n---\nAgent: model/harness · session s-1`;
const taskBody = (serves, touches = 'docs') => ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${{ Serves: serves, Touches: touches, 'Acceptance criteria': '- [ ] AC1 observable' }[name] ?? 'text'}`).join('\n\n');
const epicBodyText = ['Goal', 'Success criteria', 'Constraints', 'Plan', 'Decisions', 'Open questions']
  .map((name) => `## ${name}\n${name === 'Success criteria' ? '- [ ] E1 outcome' : 'text'}`).join('\n\n');

const livePull = (changes = {}) => ({
  number: 7, state: 'open', title: 'chore: tidy notes', body: BODY, draft: false, user: { login: AGENT },
  base: { ref: 'main', sha: BASE }, head: headOf('issue/5'), changed_files: 1, created_at: T1, ...changes,
});
const review = (login, state, body, extra = {}) => ({ user: { login }, state, commit_id: HEAD, submitted_at: T2, body, ...extra });
const agentReviewed = review(AGENT, 'COMMENTED', 'Reviewer: model/harness · session s-2');
const ownerApproved = (body = '') => review(OWNER, 'APPROVED', body);
const file = (changes = {}) => ({
  filename: 'docs/notes.md', status: 'modified', additions: 1, deletions: 0, patch: '@@ -1 +1,2 @@\n a\n+b', sha: BASE, ...changes,
});
const issue = (number, changes = {}) => ({
  number, title: 'Task', state: 'open', user: { login: AGENT }, type: { name: 'Chore' }, labels: [{ name: 'size:S' }],
  body: taskBody(''), sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/${number}`, ...changes,
});
const unlistedEpic = issue(3, {
  type: { name: 'Epic' }, labels: [], body: epicBodyText, sub_issues_summary: { total: 1 },
  repository_url: `https://api.github.com/repos/${REPO}`,
});
const findCleanUpdates = async () => ({ from: [], stop: { commit: HEAD, reason: 'it is an ordinary commit, not a merge of the base branch' } });

function mainRoutes(pull = livePull()) {
  return {
    [list('pulls', 'state=open&')]: ok([pull]),
    [one(`pulls/${pull.number}`)]: ok(pull),
    [list(`pulls/${pull.number}/reviews`)]: ok([agentReviewed]),
    [list(`pulls/${pull.number}/files`)]: ok([file()]),
    [list(`issues/${pull.number}/events`)]: ok([]),
    [list(`issues/${pull.number}/timeline`)]: ok([]),
    [list(`pulls/${pull.number}/commits`)]: ok([{ author: { login: AGENT }, commit: { message: 'chore: x' } }]),
    [list('actions/runs', `event=pull_request&head_sha=${pull.head.sha}&`)]: ok({
      workflow_runs: [{ id: 1, event: 'pull_request', head_sha: pull.head.sha, created_at: T2, head_branch: pull.head.ref, head_repository: { full_name: REPO } }],
    }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: 'https://github.com/wimdotgg/groundwork/actions/runs/1/job/1' }] }),
    [list('pulls', `head=wimdotgg:${pull.head.ref}&state=closed&`)]: ok([]),
    [one(`issues/${pull.number}`)]: ok({ labels: [], title: pull.title, body: pull.body }),
    [list(`issues/${pull.number}/comments`)]: ok([]),
    [one('issues/5')]: ok(issue(5)),
    [list('issues/5/timeline')]: ok([]),
    [one('issues/5/parent')]: { status: 404 },
    [list('issues/5/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/issue/5')]: ok({ object: { sha: pull.head.sha } }),
    [one(`git/commits/${pull.head.sha}`)]: ok({ message: 'x' }),
    [list('issues/5/comments')]: ok([]),
    [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([pull]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
  };
}

function epicRoutes(pull) {
  const planPr = { number: 8, state: 'closed', merged_at: T1, head: headOf('plan/3', BASE), base: { ref: 'epic/3' } };
  const planFile = ok({ type: 'file', sha: BASE, encoding: 'base64', content: '' });
  return {
    ...mainRoutes(pull),
    [one('issues/5')]: ok(issue(5, { body: taskBody('E1') })),
    [one('issues/5/parent')]: ok(unlistedEpic),
    [one('issues/3/parent')]: { status: 404 },
    [list('issues/3/timeline')]: ok([]),
    [one('git/ref/heads/epic/3')]: ok({ object: { sha: BASE } }),
    [one('issues/3')]: ok(unlistedEpic),
    [list('issues/3/dependencies/blocked_by')]: ok([]),
    [list('issues/3/comments')]: ok([]),
    [one('git/ref/heads/issue/3')]: { status: 404 },
    [list('pulls', 'head=wimdotgg:issue/3&state=all&')]: ok([]),
    [list('pulls', 'head=wimdotgg:plan/3&state=all&')]: ok([planPr]),
    [list('pulls/8/reviews')]: ok([review(OWNER, 'APPROVED', '', { commit_id: BASE, submitted_at: T1 })]),
    [one(`contents/docs%2Fplans%2F3.md?ref=${BASE}`)]: planFile,
    [one(`contents/docs%2Fplans%2F3.md?ref=${HEAD}`)]: planFile,
    [one('contents/docs%2Fplans%2F3.md?ref=epic%2F3')]: planFile,
    [list('pulls', 'base=epic/3&state=closed&')]: ok([]),
    [list('issues/3/sub_issues')]: ok([issue(5, { state: 'closed', state_reason: 'completed', body: taskBody('E1') })]),
  };
}

async function runWholeJudge(routes, { trigger, config = baseConfig, evaluators = {} } = {}) {
  const payload = {
    workflow_run: { head_sha: HEAD, event: 'pull_request', head_branch: 'issue/5', ...trigger },
  };
  const env = { GITHUB_REPOSITORY: REPO, GITHUB_RUN_ID: '101', GITHUB_SERVER_URL: 'https://github.com' };
  const client = createFixtureClient(routes);
  return judge({ payload, mode: 'active', env, client, config, root: ROOT }, { findCleanUpdates, ...evaluators });
}

test('Withstood: merge_group judges the ordinary pull_request checks of the PR head, not merge_group CI', async () => {
  const routes = {
    ...mainRoutes(),
    // Spec 7.2 requires an ordinary pull_request run; the queue itself handles merge_group CI.
    [list('actions/runs', `event=merge_group&head_sha=${GROUP_SHA}&`)]: ok({
      workflow_runs: [{ id: 2, event: 'merge_group', head_sha: GROUP_SHA, created_at: T3, head_branch: `gh-readonly-queue/main/pr-7-${BASE}`, head_repository: { full_name: REPO } }],
    }),
    [list('actions/runs/2/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'failure', html_url: 'https://github.com/wimdotgg/groundwork/actions/runs/2/job/2' }] }),
  };
  const outcome = await runWholeJudge(routes, {
    trigger: { head_sha: GROUP_SHA, event: 'merge_group', head_branch: `gh-readonly-queue/main/pr-7-${BASE}` },
  });
  // The Gate result is posted on GROUP_SHA after the PR head's ordinary checks pass.
  assert.equal(outcome.verdict.result, 'pass');
  assert.equal(outcome.verdict.headSha, GROUP_SHA);
});

test('R1 (HOLE): standalone issue/N PR to main modifying docs/plans/3.md passes Gate when owner approves protected path', async () => {
  const pull = livePull();
  const routes = {
    ...mainRoutes(pull),
    [list('pulls/7/files')]: ok([file({ filename: 'docs/plans/3.md', status: 'modified', additions: 5, deletions: 1 })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved()]),
  };
  const outcome = await runWholeJudge(routes);
  // Spec 7.1 item 5 & 7.2 say only plan/E edits a plan file and issue/N never edits one, yet Gate passes!
  assert.equal(outcome.verdict.result, 'pass');
});

test('R2 (HOLE): no-issue label on PR into epic/E (or main) bypasses traceability even though spec 7.2 omits no-issue and says traceability is never switchable', async () => {
  const pull = livePull({
    title: 'not conventional',
    body: 'no closing ref, no evidence, no state, no footer',
    head: headOf('random-branch'),
    base: { ref: 'epic/3', sha: BASE },
  });
  const routes = {
    ...epicRoutes(pull),
    // Epic #3 is even CLOSED and has NO open epic/3 or plan/3 PR!
    [one('issues/3')]: ok({ ...unlistedEpic, state: 'closed' }),
    [one('issues/7')]: ok({ labels: [{ name: 'no-issue' }], title: pull.title, body: pull.body }),
    [list('issues/7/timeline')]: ok([{ event: 'labeled', actor: { login: OWNER }, label: { name: 'no-issue' }, created_at: T3 }]),
    [list('issues/7/events')]: ok([]),
    [list('activity', `ref=refs%2Fheads%2F${pull.head.ref}&`)]: ok([{ activity_type: 'push', after: HEAD, timestamp: T2 }]),
    [list('pulls/7/reviews')]: ok([]),
  };
  const outcome = await runWholeJudge(routes);
  assert.equal(outcome.verdict.result, 'pass');
});

test('R3 (WRONG REFUSAL): unlisted epic/E -> main landing >400 lines is refused by size because pr-size.mjs checks LEGACY_POLICY (accepted label)', async () => {
  const pull = livePull({
    title: 'feat: land epic 3',
    body: 'Epic: #3\n\n## Release notes\n- Landed epic 3.\n\n---\nAgent: model/harness · session s-1',
    head: headOf('epic/3'),
    base: { ref: 'main', sha: BASE },
  });
  const routes = {
    ...epicRoutes(pull),
    [list('pulls/7/files')]: ok([file({ additions: 450, deletions: 0 })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved()]),
  };
  const outcome = await runWholeJudge(routes);
  assert.equal(outcome.verdict.result, 'fail');
  assert.deepEqual(outcome.verdict.failures.map((f) => f.kind), ['size']);
  assert.match(outcome.verdict.failures[0].what, /450 changed lines exceed the limit of 400/);
});

test.skip('Already reported elsewhere: legacy issue/L owner-exceptions text', async () => {
  const pull = livePull({
    title: 'feat: land 334',
    body: BODY,
    head: headOf('issue/5'),
    base: { ref: 'main', sha: BASE },
  });
  const legacyEpic = { ...unlistedEpic, number: 334, labels: [{ name: 'accepted' }], html_url: `https://github.com/${REPO}/issues/334` };
  const routes = {
    ...mainRoutes(pull),
    [one('issues/5')]: ok(issue(5, { type: { name: 'Feature' }, body: taskBody('E1', '- lands epic/334') })),
    [one('issues/5/parent')]: ok(legacyEpic),
    [list('issues/334/timeline')]: ok([{ event: 'labeled', actor: { login: OWNER }, label: { name: 'accepted' }, created_at: T1 }]),
    [one('issues/334/parent')]: { status: 404 },
    [one('git/ref/heads/epic/334')]: ok({ object: { sha: BASE } }),
    [one('issues/334')]: ok({ ...legacyEpic, sub_issues_summary: { total: 1 } }),
    [list('issues/334/sub_issues')]: ok([issue(5, { state: 'open' })]),
    // Over 400 lines (size exception needed & granted), NO test-integrity failure!
    [list('pulls/7/files')]: ok([file({ additions: 450, deletions: 0 })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved('size-exception: 450/1')]),
  };
  const outcome = await runWholeJudge(routes, { config: { ...baseConfig, legacyEpics: [334] } });
  assert.equal(outcome.verdict.result, 'fail');
  assert.deepEqual(outcome.verdict.failures.map((f) => f.kind), ['owner-exceptions']);
  assert.equal(outcome.verdict.failures[0].what, 'Landing PR #7 is missing recorded owner exceptions: integrity');
  assert.match(outcome.verdict.failures[0].next, /the size and integrity refusals of the same Gate result give the exact values/);
});

test('R4 (CONTRADICTORY NEXT): child PR targeting wrong non-epic/non-main base gets --base main from base-kind and --base epic/3 from base-branch', async () => {
  const pull = livePull({ base: { ref: 'dev', sha: BASE } });
  const routes = {
    ...epicRoutes(pull),
    [list('pulls', 'state=open&')]: ok([pull, { number: 9, head: headOf('epic/3', OTHER), base: { ref: 'main' } }]),
  };
  const outcome = await runWholeJudge(routes);
  const byKind = Object.fromEntries(outcome.verdict.failures.map((f) => [f.kind, f.next]));
  assert.match(byKind['base-kind'], /gh pr edit .* --base main$/);
  assert.match(byKind['base-branch'], /gh pr edit 7 --base epic\/3`\.$/);
});

test('R5 (DEAD END): following branch-name NEXT ("Open a replacement PR from branch issue/5 containing the same commits") without closing old PR hits pull-several, and following pull-several NEXT ("Close all but one") discards PR #8 runs in readRuns', async () => {
  // Step 1: PR #7 on wrong branch `fix/5` with HEAD -> Gate says Open a replacement PR from `issue/5` containing the same commits (omits closing #7).
  const wrongBranchPull = livePull({ number: 7, head: headOf('fix/5', HEAD) });
  const step1 = await runWholeJudge(mainRoutes(wrongBranchPull));
  const branchFailure = step1.verdict.failures.find((f) => f.kind === 'branch-name');
  assert.equal(branchFailure.next, 'Open a replacement PR from branch `issue/5` containing the same commits.');

  // Step 2: Agent opens replacement PR #8 from `issue/5` at HEAD without closing #7 -> Gate refuses BOTH with pull-several!
  const replacementPull = livePull({ number: 8, head: headOf('issue/5', HEAD), created_at: T2 });
  const step2 = await runWholeJudge({
    ...mainRoutes(replacementPull),
    [list('pulls', 'state=open&')]: ok([wrongBranchPull, replacementPull]),
  });
  assert.deepEqual(step2.verdict.failures.map((f) => f.kind), ['pull-several']);
  assert.equal(step2.verdict.failures[0].next, 'Close all but one of these PRs, or push a different commit to each.');

  // Step 3: Even more directly, two PRs on the SAME branch `issue/5` (PR #6 to epic/3 opened at T1, PR #7 to main opened at T2 with CI at T2):
  // Agent follows pull-several NEXT and closes PR #6 at T3 (> T2). Re-running Gate on PR #7 discards PR #7's T2 CI run because otherClosedAt = T3!
  const closedSameBranch = { number: 6, state: 'closed', closed_at: T3, head: headOf('issue/5', HEAD) };
  const pr7 = livePull({ number: 7, created_at: T2 });
  const step3 = await runWholeJudge({
    ...mainRoutes(pr7),
    [list('pulls', 'head=wimdotgg:issue/5&state=closed&')]: ok([closedSameBranch]),
  });
  assert.deepEqual(step3.verdict.failures.map((f) => f.kind), ['check-missing']);
});

test('Withstood: an unrecordable $ path still has the repair of removing its added suppression', async () => {
  assert.equal(isRecordable('integrity-exception', 'app/routes/$id.tsx'), false);
  const pull = livePull();
  const routes = {
    ...mainRoutes(pull),
    [list('pulls/7/files')]: ok([file({
      filename: 'app/routes/$id.tsx', status: 'added', additions: 2, deletions: 0,
      patch: `@@ -0,0 +1,2 @@\n+// ${['@ts', 'ignore'].join('-')}\n+export default function Route() {}`,
    })]),
  };
  const outcome = await runWholeJudge(routes);
  assert.deepEqual(outcome.verdict.failures.map((f) => f.kind), ['integrity']);
  assert.match(outcome.verdict.failures[0].next, /^Remove the added suppression named above and push\./);
  assert.match(outcome.verdict.failures[0].next, /No integrity-exception line can be printed for `app\/routes\/\$id\.tsx`/);
});

test('R6 (WRONG REFUSAL / DEAD END): non-transient content errors (two issueTypeLabels, >=250 commits) report as *-unread with NEXT: Re-run Gate', async () => {
  // Case A: Issue #5 has two type:* labels under groundwork's issueTypeLabels config
  const configWithTypeLabels = await loadConfig({ root: ROOT });
  const routesTwoLabels = {
    ...mainRoutes(),
    [one('issues/5')]: ok(issue(5, { type: null, labels: [{ name: 'size:S' }, { name: 'type:bug' }, { name: 'type:chore' }] })),
  };
  const outA = await runWholeJudge(routesTwoLabels, { config: { ...configWithTypeLabels, checks: { required: ['scripts'] } } });
  const kindsA = outA.verdict.failures.map((f) => f.kind);
  assert.ok(kindsA.includes('metadata-unread') && kindsA.includes('approval-unread'));
  assert.match(outA.verdict.failures.find((f) => f.kind === 'metadata-unread').next, /^Re-run Gate/);
  const rerunA = await runWholeJudge(routesTwoLabels, { config: { ...configWithTypeLabels, checks: { required: ['scripts'] } } });
  assert.deepEqual(rerunA.verdict.failures, outA.verdict.failures);

  // Case B: PR to main has 250 commits (GitHub pagination cap)
  const routes250 = {
    ...mainRoutes(),
    [list('pulls/7/commits')]: ok(Array.from({ length: 250 }, () => ({ author: { login: AGENT }, commit: { message: 'chore: x' } }))),
  };
  const outB = await runWholeJudge(routes250);
  const kindsB = outB.verdict.failures.map((f) => f.kind);
  assert.ok(kindsB.includes('approval-unread'));
  assert.match(outB.verdict.failures.find((f) => f.kind === 'approval-unread').next, /^Re-run Gate/);
  const rerunB = await runWholeJudge(routes250);
  assert.deepEqual(rerunB.verdict.failures, outB.verdict.failures);
});

test.skip('Not reported: this helper check does not prove the inherited R10 config-crash claim', async () => {
  const env = {
    VERDICT: '', GATE_MODE: 'active', KEEPER_TOKEN: 'k', GITHUB_REPOSITORY: REPO,
    GITHUB_EVENT_PATH: 'event.json', GITHUB_RUN_ID: '99', GITHUB_SERVER_URL: 'https://github.com',
  };
  // post.mjs calls loadConfig({ root: repoRoot(import.meta.url) }); if config.json is unreadable/invalid, loadConfig throws before postVerdict.
  // Verify postVerdict only needs config for keeper login when commenting, whereas missingVerdict has commentOn: [].
  const client = createFixtureClient({ 'POST /repos/wimdotgg/groundwork/check-runs': { status: 201 } });
  const outcome = await postVerdict({
    client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, config: { apps: { release: 'wimdotgg-release' } },
    verdict: null, trigger: { headSha: HEAD, event: 'pull_request', judgeRunId: '99', runUrl: `https://github.com/${REPO}/actions/runs/99`, mode: 'active' },
  });
  assert.deepEqual(outcome.posted, ['Gate', 'Gate (epic)']);
  assert.equal(typeof runPost, 'function');
});

test('R7 (NOTE): Probe A6 pull_request_target fallback is rejected by both gate.yml and main.mjs JUDGED_EVENTS', async () => {
  const diff = readFileSync(new URL('../07-issue-388.diff', import.meta.url), 'utf8');
  assert.doesNotMatch(diff, /"pull_request_target"/);
  const outcome = await runWholeJudge(mainRoutes(), { trigger: { event: 'pull_request_target' } });
  assert.deepEqual(outcome, { none: 'Gate does not judge the event `pull_request_target`' });
});

test('R8 (CHAINED REFUSALS): pushing a commit to repair check-failed or integrity makes second-agent review stale and voids owner approval and exceptions without warning in NEXT', async () => {
  const NEW_HEAD = 'e'.repeat(40);
  // Before repair: PR touching AGENTS.md has valid review + owner approval + size-exception on HEAD, only check-failed.
  const pull1 = livePull({ head: headOf('issue/5', HEAD) });
  const before = await runWholeJudge({
    ...mainRoutes(pull1),
    [list('pulls/7/files')]: ok([file({ filename: 'AGENTS.md', additions: 450 })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved('size-exception: 450/1')]),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'failure', html_url: 'https://github.com/wimdotgg/groundwork/actions/runs/1/job/1' }] }),
  });
  assert.deepEqual(before.verdict.failures.map((f) => f.kind), ['check-failed']);
  assert.doesNotMatch(before.verdict.failures[0].next, /review|approv|exception/i);

  // Agent follows NEXT ("Open ..., fix the failing step and push"): HEAD moves to NEW_HEAD, scripts check passes!
  const pull2 = livePull({ head: headOf('issue/5', NEW_HEAD) });
  const after = await runWholeJudge({
    ...mainRoutes(pull2),
    [list('pulls/7/files')]: ok([file({ filename: 'AGENTS.md', additions: 450 })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved('size-exception: 450/1')]),
  }, { trigger: { head_sha: NEW_HEAD } });
  // Now check passes, and THREE new refusals appear: approval-protected, size, review-stale!
  assert.deepEqual(after.verdict.failures.map((f) => f.kind), ['approval-protected', 'size', 'review-stale']);
});

test('R9 (DEAD END): the checks-unconfigured NEXT cannot repair the trusted base while Gate is active', async () => {
  // The repair PR is judged with config from its trusted base, not with the config it changes.
  const config = { ...baseConfig, checks: { required: [] } };
  const repairPr = livePull({ title: 'chore: configure Gate checks' });
  const outcome = await runWholeJudge({
    ...mainRoutes(repairPr),
    [list('pulls/7/files')]: ok([file({ filename: '.github/groundwork/config.json' })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved()]),
  }, { config });
  const failure = outcome.verdict.failures.find((f) => f.kind === 'checks-unconfigured');
  assert.deepEqual(outcome.verdict.failures.map((f) => f.kind), ['checks-unconfigured']);
  assert.equal(failure.next, 'Name the project checks in checks.required of .github/groundwork/config.json through a PR.');
});

test('R10 (HOLE): a Markdown link in an integrity-exception hides part of the path but still lifts integrity', async () => {
  const filename = 'scripts/[id](1).test.mjs';
  assert.equal(isRecordable('integrity-exception', filename), true);
  const outcome = await runWholeJudge({
    ...mainRoutes(),
    [list('pulls/7/files')]: ok([file({
      filename, status: 'added', additions: 2, deletions: 0,
      patch: `@@ -0,0 +1,2 @@\n+// ${['@ts', 'ignore'].join('-')}\n+export default function Route() {}`,
    })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, ownerApproved(`integrity-exception: ${filename}`)]),
  });
  // GitHub renders the review line as "integrity-exception: scripts/id.test.mjs", hiding "[id](1)"'s destination.
  assert.equal(outcome.verdict.result, 'pass');
});

test('Withstood ideas: sync/E modifying docs/plans/E.md blocks subsequent children; spoofed HTML owner exception ignored', async () => {
  // 1. If sync/3 alters docs/plans/3.md on epic/3 (blob differs from approved plan/3), next child on epic/3 fails epic-plan!
  const child = livePull({ base: { ref: 'epic/3', sha: BASE } });
  const tamperedPlanRoutes = {
    ...epicRoutes(child),
    [list('pulls', 'state=open&')]: ok([child, { number: 9, head: headOf('epic/3', OTHER), base: { ref: 'main' } }]),
    [one('contents/docs%2Fplans%2F3.md?ref=epic%2F3')]: ok({ type: 'file', sha: OTHER, encoding: 'base64', content: '' }),
  };
  const tampered = await runWholeJudge(tamperedPlanRoutes);
  assert.equal(tampered.verdict.result, 'fail');
  assert.ok(tampered.verdict.failures.some((f) => f.kind === 'epic-plan'));

  // 2. HTML tag before owner exception line in review body stops ownLines so spoofed/quoted exception below it does not count!
  const spoofedReview = ownerApproved('<b>Note</b>\n\nsize-exception: 450/1');
  const oversized = await runWholeJudge({
    ...mainRoutes(),
    [list('pulls/7/files')]: ok([file({ additions: 450 })]),
    [list('pulls/7/reviews')]: ok([agentReviewed, spoofedReview]),
  });
  assert.ok(oversized.verdict.failures.some((f) => f.kind === 'size'));

});
