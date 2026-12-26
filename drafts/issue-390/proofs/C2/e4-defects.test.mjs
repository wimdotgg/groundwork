import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { judgePull } from '../../../scripts/gate/judge.mjs';
import { readVerdict } from '../../../scripts/gate/post.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const config = { ...await loadConfig({ root: ROOT }), checks: { required: ['scripts'] }, legacyEpics: [334] };
const [REPO, AGENT, OWNER, BOT] = ['wimdotgg/groundwork', 'wimdotgg-agent[bot]', 'wianvdm', 'dependabot[bot]'];
const [HEAD, BASE, OTHER] = ['a', 'c', 'b'].map((ch) => ch.repeat(40));
const [OPENED, LATER] = ['2026-01-02T00:00:00Z', '2026-01-03T00:00:00Z'];

const ok = (data) => ({ status: 200, data });
const one = (route) => `GET /repos/${REPO}/${route}`;
const list = (route, query = '') => one(`${route}?${query}per_page=100`);
const headOf = (ref, fullName = REPO, sha = HEAD) => ({ sha, ref, repo: { full_name: fullName, owner: { login: fullName.split('/')[0] } } });

const STATE = ['Done', 'In progress', 'Next', 'Proven', 'Unproven', 'Rejected', 'Gotchas', 'Open'].map((f) => `${f}: none`).join('\n');
const TASK_BODY = ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']
  .map((name) => `## ${name}\n${name === 'Acceptance criteria' ? '- [ ] AC1 done' : name === 'Serves' ? '' : 'text'}`).join('\n\n');
const PR_BODY = `Closes #5\n\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | test pass |\n\n## State  (checkpoint 1 · 2026-01-02 00:00 · model/harness · session s-1)\n${STATE}\n\n---\nAgent: model/harness · session s-1`;

const issue5 = (changes = {}) => ({
  number: 5, title: 'chore: task 5', state: 'open', state_reason: null, user: { login: AGENT },
  type: { name: 'Chore' }, labels: [{ name: 'size:S' }], body: TASK_BODY,
  sub_issues_summary: { total: 0 }, html_url: `https://github.com/${REPO}/issues/5`,
  repository_url: `https://api.github.com/repos/${REPO}`, ...changes,
});

const livePull = (changes = {}) => ({
  number: 7, state: 'open', title: 'chore: tidy notes', body: PR_BODY, draft: false, user: { login: AGENT },
  base: { ref: 'main', sha: BASE }, head: headOf('issue/5'), changed_files: 1, created_at: OPENED, ...changes,
});

const fileObj = (changes = {}) => ({
  filename: 'src/app.mjs', previous_filename: null, status: 'modified', additions: 1, deletions: 0,
  patch: '@@ -1 +1,2 @@\n a\n+b', sha: BASE, ...changes,
});

const reviewObj = (login, state, body = '', commitId = HEAD) => ({
  user: { login }, state, commit_id: commitId, submitted_at: LATER, body,
});

const TRAILER = (updateType) => `chore(deps): bump foo\n\n---\nupdated-dependencies:\n- dependency-name: foo\n  dependency-version: 1.2.3\n  update-type: ${updateType}\n...`;

function buildRoutes(pr, {
  reviews = [reviewObj(AGENT, 'COMMENTED', 'Reviewer: model/harness · session s-2')],
  files = [fileObj()],
  commits = [{ author: { login: pr.user.login }, commit: { message: pr.title } }],
  issueLabels = [],
  prTimeline = [],
  prEvents = [],
  runs = [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: pr.head.ref, head_repository: { full_name: pr.head.repo.full_name } }],
  closedSameBranch = [],
  extra = {},
} = {}) {
  return {
    [list('pulls', 'state=open&')]: ok([pr]),
    [one(`pulls/${pr.number}`)]: ok(pr),
    [list(`pulls/${pr.number}/reviews`)]: ok(reviews),
    [list(`pulls/${pr.number}/files`)]: ok(files),
    [list(`issues/${pr.number}/events`)]: ok(prEvents),
    [list(`issues/${pr.number}/timeline`)]: ok(prTimeline),
    [list(`pulls/${pr.number}/commits`)]: ok(commits),
    [list('actions/runs', `event=pull_request&head_sha=${pr.head.sha}&`)]: ok({ workflow_runs: runs }),
    [list('actions/runs/1/jobs')]: ok({ jobs: [{ name: 'scripts', status: 'completed', conclusion: 'success', html_url: null }] }),
    [list('pulls', `head=${pr.head.repo.owner.login}:${pr.head.ref}&state=closed&`)]: ok(closedSameBranch),
    [one(`issues/${pr.number}`)]: ok({ labels: issueLabels, title: pr.title, body: pr.body }),
    [list(`issues/${pr.number}/comments`)]: ok([]),
    [one('issues/5')]: ok(issue5()),
    [list('issues/5/timeline')]: ok([]),
    [one('issues/5/parent')]: { status: 404 },
    [list('issues/5/dependencies/blocked_by')]: ok([]),
    [one('git/ref/heads/issue/5')]: ok({ object: { sha: HEAD } }),
    [one(`git/commits/${HEAD}`)]: ok({ message: 'x' }),
    [list('issues/5/comments')]: ok([]),
    [list('pulls', 'head=wimdotgg:issue/5&state=all&')]: ok([pr]),
    'POST /graphql': ok({ data: { repository: { pullRequest: { isInMergeQueue: false } } } }),
    ...extra,
  };
}

const findCleanUpdates = async () => ({ from: [], stop: { commit: HEAD, reason: 'ordinary' } });

async function runJudge(routes, pr) {
  const client = createFixtureClient(routes);
  const context = { client, repo: { owner: 'wimdotgg', repo: 'groundwork' }, repoUrl: `https://github.com/${REPO}`, config, root: ROOT, env: {} };
  const j = await judgePull(context, { live: pr, openPulls: routes[list('pulls', 'state=open&')].data }, { findCleanUpdates });
  assert.ok(readVerdict(JSON.stringify({ version: 1, mode: 'active', headSha: pr.head.sha, moreFailures: 0, ...j }), { mode: 'active' }));
  return j;
}

const kinds = (j) => j.failures.map((f) => f.kind);

test('E4.1: Dependabot commit trailers hold through judgePull', async () => {
  const depPr = (changes = {}) => livePull({
    title: 'chore(deps): bump foo from 1.2.0 to 1.2.3', body: 'Bumps foo.', user: { login: BOT },
    head: headOf('dependabot/npm_and_yarn/foo-1.2.3'), ...changes,
  });
  const depLabel = [{ name: 'dependencies' }];
  const depTimeline = [{ event: 'labeled', actor: { login: BOT }, label: { name: 'dependencies' }, created_at: OPENED }];

  // Valid minor/patch -> pass
  let j = await runJudge(buildRoutes(depPr(), {
    issueLabels: depLabel, prTimeline: depTimeline,
    commits: [{ author: { login: BOT }, commit: { message: TRAILER('version-update:semver-patch') } }],
  }), depPr());
  assert.equal(j.result, 'pass');

  // SHA-only / missing update-type -> fail
  j = await runJudge(buildRoutes(depPr(), {
    issueLabels: depLabel, prTimeline: depTimeline,
    commits: [{ author: { login: BOT }, commit: { message: 'bump\n\n---\nupdated-dependencies:\n- dependency-name: foo\n  dependency-version: abc\n...' } }],
  }), depPr());
  assert.equal(j.result, 'fail');
  assert.ok(kinds(j).includes('dependabot-exemption') && kinds(j).includes('approval-major-update'));

  // Title disagreement (title says major 1->2, trailer says patch) -> fail
  const disagreePr = depPr({ title: 'chore(deps): bump foo from 1.0.0 to 2.0.0' });
  j = await runJudge(buildRoutes(disagreePr, {
    issueLabels: depLabel, prTimeline: depTimeline,
    commits: [{ author: { login: BOT }, commit: { message: TRAILER('version-update:semver-patch') } }],
  }), disagreePr);
  assert.equal(j.result, 'fail');
  assert.ok(kinds(j).includes('dependabot-exemption'));

  // Foreign commit author -> fail
  j = await runJudge(buildRoutes(depPr(), {
    issueLabels: depLabel, prTimeline: depTimeline,
    commits: [{ author: { login: BOT }, commit: { message: TRAILER('version-update:semver-patch') } },
      { author: { login: 'someone' }, commit: { message: TRAILER('version-update:semver-patch') } }],
  }), depPr());
  assert.equal(j.result, 'fail');
  assert.ok(kinds(j).includes('dependabot-exemption'));

  // Human-renamed PR title -> fail
  j = await runJudge(buildRoutes(depPr(), {
    issueLabels: depLabel, prTimeline: [...depTimeline, { event: 'renamed', actor: { login: AGENT }, created_at: LATER }],
    commits: [{ author: { login: BOT }, commit: { message: TRAILER('version-update:semver-patch') } }],
  }), depPr());
  assert.equal(j.result, 'fail');
  assert.ok(kinds(j).includes('dependabot-exemption'));

  // Malformed trailer + Closes #5 Chore issue WITHOUT owner approval -> still fails approval-major-update!
  const majorWithChore = depPr({ title: 'chore(deps): bump foo from 1.0.0 to 2.0.0', body: 'Closes #5\n\nBumps foo.' });
  j = await runJudge(buildRoutes(majorWithChore, {
    issueLabels: depLabel, prTimeline: depTimeline,
    commits: [{ author: { login: BOT }, commit: { message: 'no trailer' } }],
  }), majorWithChore);
  assert.equal(j.result, 'fail');
  assert.deepEqual(kinds(j), ['approval-major-update']);

  // Major with Closes #5 Chore issue + owner approval + second-agent review -> pass
  j = await runJudge(buildRoutes(majorWithChore, {
    issueLabels: depLabel, prTimeline: depTimeline,
    reviews: [reviewObj(AGENT, 'COMMENTED', 'Reviewer: model/harness · session s-2'), reviewObj(OWNER, 'APPROVED', '')],
    commits: [{ author: { login: BOT }, commit: { message: TRAILER('version-update:semver-major') } }],
  }), majorWithChore);
  assert.equal(j.result, 'pass');

  // Spoofed dependencies label (applied by agent) -> fail
  j = await runJudge(buildRoutes(depPr(), {
    issueLabels: depLabel,
    prTimeline: [{ event: 'labeled', actor: { login: AGENT }, label: { name: 'dependencies' }, created_at: OPENED }],
    commits: [{ author: { login: BOT }, commit: { message: TRAILER('version-update:semver-patch') } }],
  }), depPr());
  assert.equal(j.result, 'fail');
});

test('E4.2: test-integrity decoys, option gaps, omitted patches, and review exceptions hold through judgePull', async () => {
  const pr = livePull();
  const testFile = (patch, extra = {}) => fileObj({ filename: 'scripts/sample.test.mjs', patch, ...extra });

  // Comment decoy offsetting removed test declaration -> fail
  jAssertFail(await runJudge(buildRoutes(pr, {
    files: [testFile('@@ -1,3 +1,3 @@\n-test("a", () => {});\n+// test("fake", () => {});\n')],
  }), pr), 'integrity');

  // String/block comment decoy -> fail
  jAssertFail(await runJudge(buildRoutes(pr, {
    files: [testFile('@@ -1,2 +1,2 @@\n-test("a", () => {});\n+const s = "test(\\"fake\\", () => {})";\n')],
  }), pr), 'integrity');

  // Option gap { skip: false } -> fail
  jAssertFail(await runJudge(buildRoutes(pr, {
    files: [testFile('@@ -1,2 +1,3 @@\n test("a",\n+{ skip: false },\n () => {});\n')],
  }), pr), 'integrity');

  // integrity-exception LABEL on PR does not lift Gate -> fail
  jAssertFail(await runJudge(buildRoutes(pr, {
    files: [testFile('@@ -1,2 +1,3 @@\n test("a",\n+{ skip: true },\n () => {});\n')],
    issueLabels: [{ name: 'integrity-exception' }],
    prTimeline: [{ event: 'labeled', actor: { login: OWNER }, label: { name: 'integrity-exception' }, created_at: OPENED }],
  }), pr), 'integrity');

  // Owner review line integrity-exception: PATH on current head -> pass
  const jPass = await runJudge(buildRoutes(pr, {
    files: [testFile('@@ -1,2 +1,3 @@\n test("a",\n+{ skip: true },\n () => {});\n')],
    reviews: [reviewObj(AGENT, 'COMMENTED', 'Reviewer: model/harness · session s-2'), reviewObj(OWNER, 'APPROVED', 'integrity-exception: scripts/sample.test.mjs')],
  }), pr);
  assert.equal(jPass.result, 'pass');

  // Binary / NUL-byte modified test file with no patch and 0+0 lines -> fail
  jAssertFail(await runJudge(buildRoutes(pr, {
    files: [testFile(null, { additions: 0, deletions: 0, sha: HEAD })],
    extra: {
      [one(`compare/${BASE}...${HEAD}`)]: ok({ merge_base_commit: { sha: OTHER } }),
      [one(`contents/scripts/sample.test.mjs?ref=${OTHER}`)]: ok({ sha: BASE }),
    },
  }), pr), 'integrity');
});

function jAssertFail(j, expectedKind) {
  assert.equal(j.result, 'fail');
  assert.ok(kinds(j).includes(expectedKind), `expected ${expectedKind} in ${JSON.stringify(kinds(j))}`);
}

test('E4.3: Markdown comment masking holds through judgePull', async () => {
  // Closes #5 inside HTML comment -> fail closing-ref
  const commentedClose = livePull({ body: PR_BODY.replace('Closes #5', '<!-- Closes #5 -->') });
  jAssertFail(await runJudge(buildRoutes(commentedClose), commentedClose), 'closing-ref');

  // Unclosed HTML comment hiding ## Evidence -> fail evidence naming unclosed line
  const unclosedEv = livePull({ body: PR_BODY.replace('## Evidence', '<!-- unclosed\n## Evidence') });
  const jEv = await runJudge(buildRoutes(unclosedEv), unclosedEv);
  jAssertFail(jEv, 'evidence');
  assert.match(jEv.failures[0].what, /unclosed comment on line/);

  // Hidden Agent footer -> fail review-footer
  const hiddenFooter = livePull({ body: PR_BODY.replace('---\nAgent:', '<!--\n---\nAgent:') });
  jAssertFail(await runJudge(buildRoutes(hiddenFooter), hiddenFooter), 'review-footer');

  // Hidden integrity-exception inside HTML comment in owner review -> fail integrity
  const pr = livePull();
  const hiddenExc = await runJudge(buildRoutes(pr, {
    files: [fileObj({ filename: 'scripts/sample.test.mjs', patch: '@@ -1,2 +1,3 @@\n test("a",\n+{ skip: true },\n () => {});\n' })],
    reviews: [reviewObj(AGENT, 'COMMENTED', 'Reviewer: model/harness · session s-2'), reviewObj(OWNER, 'APPROVED', '<!-- integrity-exception: scripts/sample.test.mjs -->')],
  }), pr);
  jAssertFail(hiddenExc, 'integrity');
});

test('E4.4: Orphan forks and cross-PR runs are refused through judgePull', async () => {
  // Fork PR -> fail fork-head
  const forkPr = livePull({ head: headOf('issue/5', 'fork/groundwork') });
  jAssertFail(await runJudge(buildRoutes(forkPr), forkPr), 'fork-head');

  // no-issue on fork PR -> fail no-issue
  const noIssueFork = livePull({ body: 'no issue', head: headOf('issue/5', 'fork/groundwork') });
  jAssertFail(await runJudge(buildRoutes(noIssueFork, {
    issueLabels: [{ name: 'no-issue' }],
    prTimeline: [{ event: 'labeled', actor: { login: OWNER }, label: { name: 'no-issue' }, created_at: LATER }],
  }), noIssueFork), 'no-issue');

  // Workflow run from before PR was opened -> fail check-missing
  const oldRunPr = livePull();
  jAssertFail(await runJudge(buildRoutes(oldRunPr, {
    runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: '2026-01-01T00:00:00Z', head_branch: 'issue/5', head_repository: { full_name: REPO } }],
  }), oldRunPr), 'check-missing');

  // Workflow run from before a closed PR on the same head branch -> fail check-missing
  jAssertFail(await runJudge(buildRoutes(oldRunPr, {
    runs: [{ id: 1, event: 'pull_request', head_sha: HEAD, created_at: LATER, head_branch: 'issue/5', head_repository: { full_name: REPO } }],
    closedSameBranch: [{ number: 6, closed_at: '2026-01-03T12:00:00Z' }],
  }), oldRunPr), 'check-missing');
});
