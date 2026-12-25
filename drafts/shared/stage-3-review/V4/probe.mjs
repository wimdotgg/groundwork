import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { evaluate as evaluateIntegrity, collect as collectIntegrity } from '../../../scripts/ci/test-integrity.mjs';
import { evaluate as evaluateMetadata, landingSquashMessage } from '../../../scripts/ci/pr-metadata.mjs';
import { evaluate as evaluateSettingsPlan } from '../../../scripts/ci/settings-plan.mjs';
import { findHeldHotspots, chooseNext, classify } from '../../../scripts/agent/next.mjs';
import { listThreads, resolveThread } from '../../../scripts/agent/resolve-thread.mjs';
import { release } from '../../../scripts/agent/release.mjs';
import { runCheckpoint } from '../../../scripts/agent/checkpoint.mjs';
import { firstHiddenLine, unclosedComment, parseSections } from '../../../scripts/lib/markdown.mjs';
import { loadIssueFacts, deriveStatus, validateIssueBody, validateTaskBody } from '../../../scripts/lib/issue-model.mjs';
import {
  PROTECTED_LABELS_EVENT_POLICY,
  SettingsError,
  loadDesiredState,
  readLiveState,
  compareStates,
} from '../../../scripts/lib/settings.mjs';
import { runCheck } from '../../../scripts/groundwork/check.mjs';
import { applySections } from '../../../scripts/groundwork/apply-settings.mjs';
import { STEPS, main as setupMain } from '../../../scripts/owner/setup.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const config = await loadConfig({ root: ROOT });
const stateTemplate = await readFile(path.join(ROOT, '.github/groundwork/templates/state-section.md'), 'utf8');
const handoverTemplate = await readFile(path.join(ROOT, '.github/groundwork/templates/handover-comment.md'), 'utf8');

const results = [];
function record(area, name, actual, note = '') {
  results.push({ area, name, actual, note });
}

// ============================================================================
// 1. PR #471 (#373): test-integrity
// ============================================================================
function evalPatch(patch, filename = 'scripts/a.test.mjs', validLabels = []) {
  return evaluateIntegrity({
    eventName: 'pull_request',
    validLabels,
    files: [{ filename, previousFilename: null, status: 'modified', additions: 1, deletions: 1, patch, patchSource: 'github' }],
  }, config);
}

// 1a. Honest & hostile declaration checks
record('471-decl', 'honest: 1-for-1 JS test replacement',
  evalPatch("-test('old', () => {});\n+test('new', () => {});").conclusion);
record('471-decl', 'honest: decoy string then real declaration on same line',
  evalPatch("-test('old', () => {});\n+const d = 'test('; test('new', () => {});").conclusion);
record('471-decl', 'hostile: string decoy replaces deleted test',
  evalPatch("-test('old', () => {});\n+const d = 'test(';"));
record('471-decl', 'hostile: block comment decoy replaces deleted test',
  evalPatch("-test('old', () => {});\n+/* test('decoy', () => {}); */"));
record('471-decl', 'hostile: added comment opener hides unchanged context test',
  evalPatch("+/*\n test('unchanged', () => {});"));

// Probe 1A: Block-comment opener above hunk + `// */` or `/* */` or URL before `*/`!
record('471-probe-block-closer-line-comment',
  'hostile: block comment opened above hunk, decoy + // */ closes comment in JS',
  evalPatch(" * inside block comment from above\n+test('decoy', () => {}); // */\n-test('critical', () => {});"));

record('471-probe-block-closer-nested-opener',
  'hostile: block comment opened above hunk, decoy + /* */ closes outer comment in JS',
  evalPatch(" * inside block comment from above\n+test('decoy', () => {}); /* */\n-test('critical', () => {});"));

record('471-probe-block-closer-url',
  'hostile: block comment opened above hunk ending with * see https://example.com */',
  evalPatch(" * inside block comment from above\n+test('decoy', () => {});\n * see https://example.com */\n-test('critical', () => {});"));

// Probe 1B: Ternary with "description" string literal replacing a deleted test!
record('471-probe-description-ternary',
  'hostile: ternary ? "description" : "name" in .test.mjs replaces deleted test()',
  evalPatch('-test(\'critical\', () => {});\n+const key = flag ? "description" : "name";'));

// Probe 1C: Honest test moved between two hunks when destination hunk context has closing `;` of a >3-line template!
const honestTwoHunkMove = [
  "@@ -10,1 +10,0 @@",
  "-test('moved helper', () => { assert.ok(1); });",
  "@@ -40,4 +39,8 @@",
  "     line 4 of existing fixture",
  "   `;",
  "   assert.equal(parse(fixture), true);",
  " });",
  "+",
  "+test('moved helper', () => { assert.ok(1); });",
].join('\n');
record('471-probe-two-hunk-move-below-template',
  'honest: move test between hunks to below an existing >3-line template literal closer',
  evalPatch(honestTwoHunkMove));

const honestPythonTwoHunkMove = [
  "@@ -10,2 +10,0 @@",
  "-def test_moved():",
  "-    assert True",
  "@@ -40,3 +38,6 @@",
  "     line 4 of docstring",
  '     """',
  "     assert parse()",
  "+def test_moved():",
  "+    assert True",
].join('\n');
record('471-probe-python-two-hunk-move-below-docstring',
  'honest: move Python test between hunks to below an existing >3-line docstring closer',
  evalPatch(honestPythonTwoHunkMove, 'tests/test_app.py'));

// 1b. Honest & hostile skip/todo key checks
const sk = '\u0073kip';
const td = '\u0074odo';
record('471-key', 'honest: non-test path adds non-first skip key',
  evalPatch(`+const cfg = { timeout: 100, ${sk}: true };`, 'src/runner.mjs').conclusion);
record('471-key', 'honest: ternary with skip identifier on test path',
  evalPatch(`+const mode = fast ? ${sk} : full;`).conclusion);
record('471-key', 'honest: integrity-exception converts skip key error to warning',
  evalPatch(`+test('a', { timeout: 1, ${sk}: true }, () => {});`, 'scripts/a.test.mjs', ['integrity-exception']));
record('471-key', 'hostile: non-first skip:false on test path',
  evalPatch(`+test('a', { timeout: 1, ${sk}: false }, () => {});`));
record('471-key', 'hostile: multiline computed ["todo"] key on test path',
  evalPatch(`+test('a', {\n+  timeout: 1,\n+  ["${td}"]: 'soon'\n+}, () => {});`));

// Probe 1D: Uncommenting an existing commented-out `skip: true` line
record('471-probe-uncomment-skip',
  'hostile: uncomment existing skip: true by removing /* and */ around context line',
  evalPatch(` test('a', {\n   timeout: 1,\n-  /*\n   ${sk}: true,\n-  */\n }, () => {});`));

// Probe 1E: Large added test file where GitHub omits patch (synthesized content patch)
const bigTestContent = Buffer.from(`test('a', { timeout: 1, ${sk}: true }, () => {});\n`).toString('base64');
const collectedBig = await collectIntegrity({
  eventName: 'pull_request',
  repo: { owner: 'wimdotgg', repo: 'groundwork' },
  config,
  payload: { pull_request: { number: 7, head: { sha: 'abc123' } } },
  client: createFixtureClient({
    'GET /repos/wimdotgg/groundwork/issues/7': { status: 200, data: { labels: [] } },
    'GET /repos/wimdotgg/groundwork/issues/7/timeline?per_page=100': { status: 200, data: [] },
    'GET /repos/wimdotgg/groundwork/pulls/7/files?per_page=100': {
      status: 200,
      data: [{ filename: 'scripts/big.test.mjs', status: 'added', additions: 900, deletions: 0 }],
    },
    'GET /repos/wimdotgg/groundwork/contents/scripts/big.test.mjs?ref=abc123': {
      status: 200,
      data: { encoding: 'base64', content: bigTestContent },
    },
  }),
});
record('471-synthesized-patch', 'hostile: omitted-patch added test file with non-first skip key',
  evaluateIntegrity(collectedBig, config));

// ============================================================================
// 2. PR #474 (#467): epic-branch scripts
// ============================================================================

// 2a. Hotspots (next.mjs)
const hotspot = { name: 'lib', paths: ['scripts/lib'] };
const repoRef = { owner: 'wimdotgg', repo: 'groundwork' };
const heldClient = createFixtureClient({
  'GET /repos/wimdotgg/groundwork/pulls?per_page=100&state=open': {
    status: 200,
    data: [
      { number: 55, head: { ref: 'epic/50', repo: { full_name: 'wimdotgg/groundwork' } }, base: { ref: 'main' } },
    ],
  },
  'GET /repos/wimdotgg/groundwork/pulls/55/files?per_page=100': {
    status: 200,
    data: [{ filename: 'scripts/lib/a.mjs' }],
  },
});
const held = await findHeldHotspots({ client: heldClient, repoRef }, [hotspot]);
const validChildBody = [
  '## Outcome\no', '## Serves\nE1', '## Scope\ns', '## Touches\nscripts/lib/b.mjs',
  '## Acceptance criteria\n- [ ] AC1 x', '## Verification plan\nv', '## Risk\nlow', '## Context\nc',
].join('\n\n');
const baseFacts = {
  number: 51, title: 'child task', type: 'Feature', state: 'open', stateReason: null,
  author: 'wimdotgg-agent[bot]', body: validChildBody,
  labels: ['size:S'], validLabels: ['size:S'], subIssueCount: 0,
  ancestors: [{ number: 50, type: 'Epic', validLabels: ['accepted'], criterionIds: ['E1'] }],
  blockedBy: [], branch: { exists: false, sha: null }, claimCommentAt: null, claimCommitAt: null, pr: null,
};
const classifiedChild = classify({ facts: baseFacts, epic: 50, position: 1, epicRank: 4, base: 'epic/50' }, { config, now: new Date() });
const classifiedOther = classify({
  facts: { ...baseFacts, number: 61, ancestors: [{ number: 60, type: 'Epic', validLabels: ['accepted'], criterionIds: ['E1'] }] },
  epic: 60, position: 1, epicRank: 4, base: 'epic/60',
}, { config, now: new Date() });
record('474-hotspot', 'honest: child on epic/50 offered despite open epic/50->main landing',
  chooseNext([classifiedChild.ranked], [], held));
record('474-hotspot', 'hostile: child on epic/60 blocked by open epic/50->main landing',
  chooseNext([classifiedOther.ranked], [], held));

// 2b. resolve-thread.mjs
function gqlClient(pull) {
  const calls = [];
  return {
    calls,
    async graphql(query, variables) {
      calls.push({ query, variables });
      if (query.includes('resolveReviewThread')) {
        return { resolveReviewThread: { thread: { id: variables.threadId, isResolved: true } } };
      }
      return { repository: { pullRequest: pull } };
    },
  };
}
const baseThreadPull = {
  state: 'OPEN',
  headRefName: 'sync/50',
  baseRefName: 'epic/50',
  isCrossRepository: false,
  headRepository: { nameWithOwner: 'wimdotgg/groundwork' },
  body: 'Sync main into epic/50\n\n---\nAgent: claude/claude-code · session s-1\n',
  reviewThreads: {
    pageInfo: { hasNextPage: false },
    nodes: [{ id: 'PRT_1', isResolved: false, path: 'scripts/a.mjs', line: 10, originalLine: 10, comments: { nodes: [{ author: { __typename: 'User', login: 'wianvdm' }, body: 'check this' }] } }],
  },
};
record('474-threads', 'honest: listThreads on sync/50 -> epic/50',
  await listThreads(gqlClient(baseThreadPull), { owner: 'wimdotgg', repo: 'groundwork', number: 54, session: 's-1' }, { config }));
record('474-threads', 'hostile: resolveThread on plan/50 -> main refused with retarget next step',
  await resolveThread(gqlClient({ ...baseThreadPull, headRefName: 'plan/50', baseRefName: 'main' }), { owner: 'wimdotgg', repo: 'groundwork', number: 53, session: 's-1', threadId: 'PRT_1' }));
record('474-threads', 'hostile: listThreads on sync/50 -> epic/50 with hidden second footer (PR #476 interaction)',
  await listThreads(gqlClient({
    ...baseThreadPull,
    body: 'Sync\n<!--\n---\nAgent: claude/claude-code · session s-old\n---\nAgent: claude/claude-code · session s-1\n',
  }), { owner: 'wimdotgg', repo: 'groundwork', number: 54, session: 's-1' }, { config }));

// 2c. Landing Release notes (pr-metadata.mjs + markdown.mjs)
function makeLandingFacts(body, title = 'feat: land epic', children = [{ number: 52, title: 'feat: child' }]) {
  return {
    eventName: 'pull_request',
    action: 'opened',
    repo: 'wimdotgg/groundwork',
    pr: {
      number: 55, title, body, draft: false, author: 'wimdotgg-agent[bot]',
      headRef: 'epic/50', headRepo: 'wimdotgg/groundwork', headSha: 'sha55', baseRef: 'main',
      labels: [], validLabels: [],
    },
    closingRefs: [],
    issue: null,
    pair: {
      kind: 'landing', epic: 50, planExists: true, sync: null, children,
      issue: {
        number: 50, title: 'Epic 50', type: 'Epic', state: 'open', author: 'wimdotgg-agent[bot]',
        body: '## Goal\ng\n## Success criteria\n- [ ] E1 x\n## Constraints\nc\n## Plan\np\n## Decisions\nd\n## Open questions\no',
        labels: ['accepted'], validLabels: ['accepted'], ancestors: [], blockedBy: [],
      },
    },
    expectedBase: null, noIssueLabeledAt: null, headArrivedAt: null, files: [], stateTemplate,
    commitAuthors: [], commitMessages: [], renamedBy: [],
  };
}

record('474-notes', 'honest: clean landing release notes',
  evaluateMetadata(makeLandingFacts('Epic: #50\n\n## Release notes\n- Added the lane board.\n'), config));
record('474-notes', 'hostile: closed HTML comment with Release-As in landing release notes',
  evaluateMetadata(makeLandingFacts('Epic: #50\n\n## Release notes\n- Added the lane board.\n<!-- Release-As: 2.0.0 -->\n'), config));

// Probe 2A: Mid-line unclosed HTML comment in landing Release notes!
const midLineUnclosedBody = 'Epic: #50\n\n## Release notes\n- Added the lane board. <!-- hidden unclosed comment\n- Smuggled invisible bullet in changelog\n';
record('474-probe-midline-unclosed-comment',
  'hostile: mid-line unclosed <!-- in landing Release notes hides trailing bullets on GitHub',
  {
    firstHiddenLine: firstHiddenLine(midLineUnclosedBody, 'Release notes'),
    verdict: evaluateMetadata(makeLandingFacts(midLineUnclosedBody), config),
    squashMessage: landingSquashMessage({ number: 55, title: 'feat: land epic', body: midLineUnclosedBody }),
  });

// Probe 2B: Mid-line CommonMark short HTML comment `<!-->` or `<!--->` in landing Release notes!
const shortCommentBody = 'Epic: #50\n\n## Release notes\n- Added the lane board. <!-->\n';
record('474-probe-short-html-comment',
  'hostile: mid-line short HTML comment <!--> in landing Release notes',
  {
    firstHiddenLine: firstHiddenLine(shortCommentBody, 'Release notes'),
    verdict: evaluateMetadata(makeLandingFacts(shortCommentBody), config),
  });

// Probe 2C: Honest landing Release note with `<!-- ... -->` inside inline backticks!
const inlineCodeCommentBody = 'Epic: #50\n\n## Release notes\n- Strip `<!-- groundwork:released -->` markers on takeover.\n';
record('474-probe-honest-inline-code-comment',
  'honest: landing Release note mentioning `<!-- groundwork:released -->` in inline code',
  {
    firstHiddenLine: firstHiddenLine(inlineCodeCommentBody, 'Release notes'),
    verdict: evaluateMetadata(makeLandingFacts(inlineCodeCommentBody), config),
  });

// 2d. Hotfix / standalone / Dependabot base checks
const hotfixIssue = {
  ...baseFacts,
  number: 5, type: 'Bug',
  body: validChildBody + '\n\n## Reproduction\nr\n\n## Expected vs actual\ne',
  labels: ['priority:p0'], validLabels: ['priority:p0'], ancestors: [],
};
function makeTaskPrFacts(issue, prOverrides = {}, extra = {}) {
  return {
    eventName: 'pull_request', action: 'opened', repo: 'wimdotgg/groundwork',
    pr: {
      number: 7, title: 'fix: urgent bug',
      body: 'Closes #5\n\n## Summary\n- Problem: p\n- Change: c\n\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | unit test |\n\n## State  (checkpoint 1 · 2026-12-25 10:00 · claude/claude-code · session s1)\nDone: AC1\nIn progress: none\nNext: merge\nProven: AC1\nUnproven: none\nRejected: none\nGotchas: none\nOpen: none\n',
      draft: false, author: 'wimdotgg-agent[bot]', headRef: 'issue/5', headRepo: 'wimdotgg/groundwork',
      headSha: 'sha7', baseRef: 'main', labels: [], validLabels: [],
      ...prOverrides,
    },
    closingRefs: [{ keyword: 'closes', owner: null, repo: null, number: issue.number }],
    issue, pair: null, expectedBase: null, noIssueLabeledAt: null, headArrivedAt: null,
    files: [], stateTemplate, commitAuthors: [], commitMessages: [], renamedBy: [],
    ...extra,
  };
}
record('474-base', 'honest: parentless p0 hotfix targeting main',
  evaluateMetadata(makeTaskPrFacts(hotfixIssue, { baseRef: 'main' }), config).conclusion);
record('474-base', 'hostile: parentless p0 hotfix targeting dev',
  evaluateMetadata(makeTaskPrFacts(hotfixIssue, { baseRef: 'dev' }), config));

// Probe 2D: Dependabot major PR closing an Epic child Chore while targeting `dev` or `epic/999`!
const dependabotMajorMsg = 'build(deps): bump foo from 1.0.0 to 2.0.0\n\n---\nupdated-dependencies:\n- dependency-name: foo\n  update-type: version-update:semver-major\n...\n';
const childChore = {
  ...baseFacts,
  number: 5, type: 'Chore',
  ancestors: [{ number: 50, type: 'Epic', validLabels: ['accepted'], criterionIds: ['E1'] }],
};
record('474-probe-dependabot-child-wrong-base',
  'hostile: Dependabot major PR closing Epic #50 child Chore #5 while targeting base "dev" (expectedBase "epic/50")',
  evaluateMetadata(makeTaskPrFacts(childChore, {
    title: 'build(deps): bump foo from 1.0.0 to 2.0.0',
    body: 'Bumps foo from 1.0.0 to 2.0.0.\n\nCloses #5',
    author: 'dependabot[bot]',
    headRef: 'dependabot/npm_and_yarn/foo-2.0.0',
    baseRef: 'dev',
    labels: ['dependencies'],
    validLabels: ['dependencies'],
  }, {
    expectedBase: 'epic/50',
    commitAuthors: ['dependabot[bot]'],
    commitMessages: [dependabotMajorMsg],
  }), config));

// 2e. Combined landing title rank + breaking `!`
record('474-title', 'hostile: landing chore(api): x with child feat: a and fix!: b',
  evaluateMetadata(makeLandingFacts('Epic: #50\n', 'chore(api): x', [
    { number: 51, title: 'feat: a' },
    { number: 52, title: 'fix!: b' },
  ]), config));

// 2f. Unclosed comment hiding required sections (including web-form `###`)
record('474-hidden-sec', 'hostile: unclosed comment hiding web-form ### Outcome in issue',
  validateIssueBody({
    type: 'Spike',
    body: '### Question\nq\n### Serves\nE1\n<!-- forgotten\n### Timebox\n1h\n### Output\ndocs/decisions/1-x.md',
  }));
record('474-hidden-sec', 'hostile: unclosed comment hiding ## Evidence in PR',
  evaluateMetadata(makeTaskPrFacts(hotfixIssue, {
    body: 'Closes #5\n\n<!-- unclosed\n## Evidence\n| Criterion | Evidence |\n|---|---|\n| AC1 | ok |\n\n## State  (checkpoint 1 · 2026-12-25 10:00 · a/b · session s1)\nDone: x\nIn progress: x\nNext: x\nProven: none\nUnproven: x\nRejected: x\nGotchas: x\nOpen: x\n',
  }), config).errors);

// 2g. Fork PRs in loadIssueFacts vs release.mjs and checkpoint.mjs!
const forkPullsRoutes = {
  'GET /repos/wimdotgg/groundwork/issues/60': {
    status: 200,
    data: { number: 60, title: 'Task 60', type: { name: 'Chore' }, state: 'open', user: { login: 'wimdotgg-agent[bot]' }, body: validChildBody, labels: [{ name: 'size:S' }], sub_issues_summary: { total: 0 } },
  },
  'GET /repos/wimdotgg/groundwork/issues/60/timeline?per_page=100': { status: 200, data: [] },
  'GET /repos/wimdotgg/groundwork/issues/60/parent': { status: 404, data: {} },
  'GET /repos/wimdotgg/groundwork/issues/60/dependencies/blocked_by?per_page=100': { status: 200, data: [] },
  'GET /repos/wimdotgg/groundwork/git/ref/heads/issue/60': { status: 200, data: { object: { sha: 'claimsha' } } },
  'GET /repos/wimdotgg/groundwork/git/commits/claimsha': { status: 200, data: { message: 'chore(claim): #60 [session s1]', committer: { date: '2026-12-25T00:00:00Z' } } },
  'GET /repos/wimdotgg/groundwork/issues/60/comments?per_page=100': { status: 200, data: [] },
  'GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg%3Aissue%2F60&per_page=100&state=all': {
    status: 200,
    data: [
      { number: 101, state: 'open', draft: false, merged_at: null, created_at: '2026-12-25T09:00:00Z', head: { ref: 'issue/60', repo: { full_name: 'evil-fork/groundwork' } }, base: { ref: 'epic/50' }, body: 'fork body' },
      { number: 100, state: 'closed', draft: false, merged_at: '2026-12-25T08:00:00Z', merge_commit_sha: 'msha', created_at: '2026-12-25T07:00:00Z', head: { ref: 'issue/60', repo: { full_name: 'wimdotgg/groundwork' } }, base: { ref: 'epic/50' }, body: 'Closes #60\n\n## State  (checkpoint 1 · 2026-12-25 07:30 · a/b · session s1)\nDone: AC1\nIn progress: none\nNext: merge\nProven: AC1\nUnproven: none\nRejected: none\nGotchas: none\nOpen: none\n\n---\nAgent: a/b · session s1\n' },
    ],
  },
  'GET /repos/wimdotgg/groundwork/issues/100/comments?per_page=100': { status: 200, data: [] },
};
const facts60 = await loadIssueFacts(createFixtureClient(forkPullsRoutes), { owner: 'wimdotgg', repo: 'groundwork', number: 60 }, { config });
record('474-fork-loadIssueFacts', 'loadIssueFacts ignores open fork PR #101 and picks merged repo PR #100',
  { prNumber: facts60.pr?.number, headRepo: facts60.pr?.headRepo, merged: facts60.pr?.merged });

// Probe 2E: What does `release.mjs 60 --merged` do on the EXACT same repository state (open fork PR #101 + merged repo PR #100)?!
let releaseForkOutcome;
try {
  releaseForkOutcome = await release({
    client: createFixtureClient(forkPullsRoutes),
    repo: { owner: 'wimdotgg', repo: 'groundwork' },
    config,
    handoverTemplate,
  }, { number: 60, mode: 'merged', session: 's1' });
} catch (error) {
  releaseForkOutcome = { threw: error.name, message: error.message, exitCode: error.exitCode };
}
record('474-probe-release-fork-shadow',
  'hostile: open fork PR evil-fork:issue/60 shadows merged repo PR #100 in release.mjs --merged',
  releaseForkOutcome);

// ============================================================================
// 3. PR #475 (#464): projects without eventPolicies and with partial ones
// ============================================================================
const tempDir = await mkdtemp(path.join(os.tmpdir(), 'v4-475-'));
try {
  const realSettings = JSON.parse(await readFile(path.join(ROOT, '.github/groundwork/settings.json'), 'utf8'));
  const realLabels = JSON.parse(await readFile(path.join(ROOT, '.github/groundwork/labels.json'), 'utf8'));
  const mainRuleset = JSON.parse(await readFile(path.join(ROOT, '.github/groundwork/rulesets/main.json'), 'utf8'));

  async function writeProjectSettings(mutator) {
    const dir = await mkdtemp(path.join(tempDir, 'case-'));
    const gw = path.join(dir, '.github', 'groundwork');
    await mkdir(path.join(gw, 'rulesets'), { recursive: true });
    const s = structuredClone(realSettings);
    delete s.controlRepository;
    s.repository.allow_merge_commit = false;
    mutator(s);
    await writeFile(path.join(gw, 'settings.json'), JSON.stringify(s));
    await writeFile(path.join(gw, 'labels.json'), JSON.stringify(realLabels));
    await writeFile(path.join(gw, 'rulesets', 'main.json'), JSON.stringify(mainRuleset));
    return { dir, settings: s };
  }

  // Case A: absent actions.eventPolicies
  const absent = await writeProjectSettings((s) => { delete s.actions.eventPolicies; });
  const desiredAbsent = await loadDesiredState({ root: absent.dir });
  record('475-absent', 'loadDesiredState accepts project without actions.eventPolicies',
    { eventPolicies: desiredAbsent.settings.actions.eventPolicies });

  // Case B: empty actions.eventPolicies: []
  const emptyArr = await writeProjectSettings((s) => { s.actions.eventPolicies = []; });
  const desiredEmpty = await loadDesiredState({ root: emptyArr.dir });
  record('475-empty-array', 'loadDesiredState accepts project with actions.eventPolicies: []',
    { eventPolicies: desiredEmpty.settings.actions.eventPolicies });

  // Case C: completely absent `actions` key
  const noActions = await writeProjectSettings((s) => { delete s.actions; });
  const desiredNoActions = await loadDesiredState({ root: noActions.dir });
  record('475-no-actions', 'loadDesiredState accepts project without actions section',
    { actions: desiredNoActions.settings.actions });

  // Case D: partial actions.eventPolicies variants
  const partialCases = [
    ['missing pull_request_target', (s) => { s.actions.eventPolicies[0].rules[0].parameters.allowed_events = ['issues']; }],
    ['missing exclude array', (s) => { delete s.actions.eventPolicies[0].conditions.workflow_path.exclude; }],
    ['only name field', (s) => { s.actions.eventPolicies = [{ name: 'protected-labels-events' }]; }],
    ['evaluate enforcement', (s) => { s.actions.eventPolicies[0].enforcement = 'evaluate'; }],
    ['null element', (s) => { s.actions.eventPolicies = [null]; }],
    ['non-array object', (s) => { s.actions.eventPolicies = { name: 'protected-labels-events' }; }],
  ];
  for (const [label, mutator] of partialCases) {
    const partial = await writeProjectSettings(mutator);
    let outcome;
    try {
      await loadDesiredState({ root: partial.dir });
      outcome = 'UNEXPECTED_PASS';
    } catch (error) {
      outcome = { threw: error instanceof SettingsError ? 'SettingsError' : error.name, message: error.message };
    }
    record('475-partial', `partial eventPolicies (${label})`, outcome);
  }
} finally {
  await rm(tempDir, { recursive: true, force: true });
}

console.log(JSON.stringify(results, null, 2));
