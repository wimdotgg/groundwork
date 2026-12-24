import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { createFixtureClient } from '../lib/github.mjs';
import { loadConfig, repoRoot } from '../lib/config.mjs';
import { collect, dependabotUpdateType, evaluate, measureSyncMerge } from './pr-metadata.mjs';

const root = repoRoot(import.meta.url);
const configRoot = fileURLToPath(new URL('../lib/fixtures/config-root/', import.meta.url));
const cases = JSON.parse(await readFile(new URL('./fixtures/pr-metadata.json', import.meta.url), 'utf8'));
const config = await loadConfig({ root: configRoot });
const REPO = { owner: 'wimdotgg', repo: 'groundwork' };
const PASS = { conclusion: 'pass', errorsInclude: [], actions: [] }, epicBody = '## Goal\ng\n## Success criteria\n- [ ] E1 x\n## Constraints\nc\n## Plan\np\n## Decisions\nd\n## Open questions\nq';
const epic = { number: 3, type: 'Epic', state: 'open', author: 'wimdotgg-agent[bot]', body: epicBody, labels: [], validLabels: [], ancestors: [] };

function pair(kind) {
  const landing = kind === 'landing';
  return { facts: { eventName: 'pull_request', repo: 'wimdotgg/groundwork', pr: {
    number: 7, title: 'docs: update Epic', body: landing || kind === 'plan' ? 'Epic: #3' : '', draft: false,
    author: 'wimdotgg-agent[bot]', headRef: `${landing ? 'epic' : kind}/3`, headRepo: 'wimdotgg/groundwork', headSha: 'abc', baseRef: landing ? 'main' : 'epic/3', labels: [], validLabels: [],
  }, closingRefs: [], issue: null, pair: { kind, epic: 3, issue: { ...epic, validLabels: kind === 'plan' ? [] : ['accepted'] }, planExists: landing, sync: kind === 'sync' ? { conflicted: [], changed: [], gitVersion: 'git test' } : null },
    files: kind === 'plan' ? [{ filename: 'docs/plans/3.md', status: 'added' }] : [], stateTemplate: null, noIssueLabeledAt: null, headArrivedAt: null, commitAuthors: [], renamedBy: [] }, expected: structuredClone(PASS) };
}

const child = { ...structuredClone(cases[0].facts), expectedBase: 'epic/3' };
Object.assign(child.pr, { baseRef: 'epic/3' });
const branchless = { ...structuredClone(child), expectedBase: 'main' };
Object.assign(branchless.pr, { baseRef: 'main' });
const sync20 = pair('sync');
sync20.facts.pair.sync = { conflicted: Array.from({ length: 20 }, (_, i) => `f${i}`), changed: Array.from({ length: 20 }, (_, i) => ({ path: `f${i}`, lines: 20 })), gitVersion: 'git test' };
sync20.facts.pr.body = `## Conflicts\n${sync20.facts.pair.sync.conflicted.map((file) => `- \`${file}\``).join('\n')}`;
const sync21 = structuredClone(sync20);
sync21.facts.pair.sync.conflicted.push('f20');
sync21.facts.pair.sync.changed.push({ path: 'f20', lines: 0 });
sync21.facts.pr.body += '\n- `f20`';
const BASES = { child: { facts: child, expected: structuredClone(PASS) }, branchless: { facts: branchless, expected: structuredClone(PASS) },
  hotfix: { facts: cases.find((entry) => entry.description === 'standalone: p0 hotfix with size:S and base dev -> pass').facts, expected: structuredClone(PASS) },
  standalone: { facts: cases.find((entry) => entry.description === 'standalone: valid size:S task targeting main -> pass').facts, expected: structuredClone(PASS) },
  plan: pair('plan'), sync: pair('sync'), landing: pair('landing'), sync20, sync21 };

function merge(base, overrides) {
  for (const [key, value] of Object.entries(overrides ?? {})) {
    base[key] = value && typeof value === 'object' && !Array.isArray(value) ? merge(base[key] ?? {}, value) : value;
  }
  return base;
}
function withDefaults(facts) {
  if (facts.pr && facts.pr.baseRef === undefined) facts.pr.baseRef = 'main';
  if (!facts.issue) return facts;
  const ancestors = facts.issue.ancestors.map((ancestor) => (
    ancestor.type === 'Epic' && !Object.hasOwn(ancestor, 'criterionIds') ? { ...ancestor, criterionIds: ['E1'] } : ancestor
  ));
  const expectedBase = facts.expectedBase ?? (ancestors.some((ancestor) => ancestor.type === 'Epic') ? 'main' : null);
  return { ...facts, expectedBase, issue: { ...facts.issue, ancestors } };
}

async function factsFor(testCase) {
  if (testCase.facts) return withDefaults(testCase.facts);
  const routes = structuredClone(testCase.routes);
  for (const response of Object.values(routes ?? {})) {
    if (response.data?.type?.name === 'Epic' && !response.data.body) response.data.body = '## Success criteria\n- [ ] E1 done\n';
  }
  if (routes) {
    const pull = routes['GET /repos/wimdotgg/groundwork/pulls/7'];
    if (pull?.data && !pull.data.base) pull.data.base = { ref: 'main' };
    routes['GET /repos/wimdotgg/groundwork/git/ref/heads/main'] ??= { status: 200, data: { object: { sha: 'main' } }, headers: {} };
    for (const response of Object.values(routes)) {
      const number = response.data?.number;
      if (response.data?.type?.name !== 'Epic') continue;
      routes[`GET /repos/wimdotgg/groundwork/git/ref/heads/epic/${number}`] ??= { status: 404, data: {}, headers: {} };
    }
  }
  const client = routes ? createFixtureClient(routes) : undefined;
  const { eventName, payload, env } = testCase;
  return collect({ eventName, payload, env, repo: REPO, client, config, root });
}

for (const entry of cases) {
  const testCase = entry.base ? merge(structuredClone(BASES[entry.base]), { ...entry.overrides, description: entry.description }) : entry;
  test(testCase.description, async () => {
    if (testCase.expected.throws) {
      await assert.rejects(factsFor(testCase), (error) => error.message.includes(testCase.expected.throws));
      return;
    }
    const result = evaluate(await factsFor(testCase), config);
    assert.equal(result.conclusion, testCase.expected.conclusion);
    for (const text of testCase.expected.errorsInclude) {
      assert.ok(result.errors.some((error) => error.includes(text)), `no error includes ${text}: ${result.errors.join(' | ')}`);
    }
    for (const text of testCase.expected.warningsInclude ?? []) {
      assert.ok(result.warnings.some((warning) => warning.includes(text)), `no warning includes ${text}: ${result.warnings.join(' | ')}`);
    }
    if (!testCase.expected.warningsInclude) assert.deepEqual(result.warnings, []);
    if (testCase.expected.conclusion !== 'fail') assert.deepEqual(result.errors, []);
    assert.deepEqual(result.actions, testCase.expected.actions);
  });
}
async function pairCollect(kind, mode = 'same') {
  const calls = [], rightBase = kind === 'landing' ? 'main' : 'epic/3';
  const baseRef = mode === 'wrong' ? (rightBase === 'main' ? 'epic/3' : 'main') : rightBase;
  const headRef = `${kind === 'landing' ? 'epic' : kind}/3`, ok = (data) => ({ status: 200, data, headers: {} });
  const routes = {
    'GET /repos/wimdotgg/groundwork/pulls/7': ok({ head: { sha: 'abc' }, base: mode === 'no-base' ? undefined : { ref: baseRef } }),
    'GET /repos/wimdotgg/groundwork/issues/7': ok({ title: 'docs: pair', body: 'Epic: #3', labels: [] }),
    'GET /repos/wimdotgg/groundwork/issues/3': ok({ number: 3, type: { name: 'Epic' }, state: 'open', user: { login: 'wimdotgg-agent[bot]' }, body: epicBody, labels: [{ name: 'accepted' }] }),
    'GET /repos/wimdotgg/groundwork/issues/3/timeline?per_page=100': ok([{ event: 'labeled', label: { name: 'accepted' }, actor: { login: 'wianvdm' }, created_at: '2026-01-01' }]), 'GET /repos/wimdotgg/groundwork/pulls/7/files?per_page=100': ok([{ filename: 'docs/plans/3.md', status: 'added' }]),
    'GET /repos/wimdotgg/groundwork/contents/docs%2Fplans%2F3.md?ref=abc': { status: mode === 'missing' ? 404 : 200, data: { type: 'file' }, headers: {} },
    'GET /repos/wimdotgg/groundwork/issues/7/timeline?per_page=100': ok([]), 'GET /repos/wimdotgg/groundwork/issues/3/parent': { status: 404, data: {}, headers: {} }, 'GET /repos/wimdotgg/groundwork/issues/3/dependencies/blocked_by?per_page=100': ok([]),
    'GET /repos/wimdotgg/groundwork/git/ref/heads/issue/3': { status: 404, data: {}, headers: {} }, 'GET /repos/wimdotgg/groundwork/issues/3/comments?per_page=100': ok([]), 'GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg:issue/3&per_page=100&state=all': ok([]),
  };
  const client = createFixtureClient(routes, { onCall: (call) => calls.push(call.path) });
  const pull_request = { number: 7, user: { login: 'wimdotgg-agent[bot]' }, head: { ref: headRef, sha: 'abc', repo: { full_name: mode === 'fork' ? 'fork/groundwork' : 'wimdotgg/groundwork' } } };
  return { facts: await collect({ eventName: 'pull_request', payload: { pull_request }, env: {}, repo: REPO, client, config, root }), calls };
}
test('collect wiring: plan, sync, landing, branchless child and unrelated branch', async () => {
  for (const kind of ['plan', 'sync', 'landing']) for (const mode of ['same', 'fork', 'wrong']) {
    if (kind === 'sync' && mode === 'same') continue;
    const { facts, calls } = await pairCollect(kind, mode);
    assert.equal(facts.pair?.kind, kind);
    if (mode !== 'same') assert.ok(!calls.some((call) => call.includes('/contents/') || call.includes('/files')));
    if (kind === 'plan' && mode === 'same') assert.equal(facts.files[0].filename, 'docs/plans/3.md');
    if (kind === 'landing' && mode === 'same') assert.equal(facts.pair.planExists, true);
  }
  const missing = await pairCollect('landing', 'missing');
  assert.equal(missing.facts.pair.planExists, false); assert.equal(evaluate(missing.facts, config).conclusion, 'fail');
  assert.ok(missing.calls.includes('/repos/wimdotgg/groundwork/contents/docs%2Fplans%2F3.md?ref=abc'));
  await assert.rejects(pairCollect('plan', 'no-base'), /no string base.ref/);
  for (const [branch, expectedBase] of [['3', 'epic/3'], ['9', 'main']]) {
    const testCase = structuredClone(cases.find((entry) => entry.description.startsWith('end-to-end: ready PR')));
    testCase.routes[`GET /repos/wimdotgg/groundwork/git/ref/heads/epic/${branch}`] = { status: 200, data: { object: { sha: branch } }, headers: {} };
    assert.equal((await factsFor(testCase)).expectedBase, expectedBase);
  }
});

const UPDATE_TYPE_CASES = [
  ['single patch pair', 'Bump a from 1.2.3 to 1.2.4', '', 'patch'],
  ['single minor pair', 'Bump a from 1.2.3 to 1.3.0', '', 'minor'],
  ['single major pair', 'Bump a from 1.2.3 to 2.0.0', '', 'major'],
  ['largest pair wins across title and body', 'Bump a from 1.0.0 to 1.0.1', 'Updates `b` from 3.1.0 to 4.0.0.', 'major'],
  ['v prefix, code spans and a trailing period', 'Bump a', 'Bumps a from `v1.2.3` to `v1.4.0`.', 'minor'],
  ['two-part versions', 'Bump a from 2.1 to 3.0', '', 'major'],
  ['prerelease suffix', 'Bump a from 1.2.3-beta.1 to 1.2.3', '', 'patch'],
  ['pairs that are not versions are ignored', 'Bump a from 1.0.0 to 1.1.0', 'migrate from express to fastify', 'minor'],
  ['no version pair is unknown and fails closed', 'Bump a', 'no pairs here', 'major'],
  ['link syntax around versions', 'Bump a', 'Updates [a](https://x.test) from [1.0.0](https://y.test) to [1.2.0](https://z.test)', 'minor'],
  ['From/To table rows', 'Bump the group', '| Package | From | To |\n| --- | --- | --- |\n| [a](https://x.test) | `1.0.0` | `1.0.1` |\n| b | `2.0.0` | `3.0.0` |', 'major'],
  ['table rows without a From/To header are not read', 'Bump a from 1.0.0 to 1.0.1', '| a | 1.0.0 | 9.0.0 |', 'patch'],
  ['a digit-led pair that does not parse is major', 'Bump a from 1.0.0 to 1.0.1', 'from 2fa to 3ds', 'major'],
  ['HTML tags around versions', 'Bump a', 'from <code>1.0.0</code> to <code>1.1.0</code>', 'minor'],
];

for (const [description, title, body, expected] of UPDATE_TYPE_CASES) {
  test(`dependabotUpdateType: ${description}`, () => {
    assert.equal(dependabotUpdateType(title, body), expected);
  });
}
const execute = promisify(execFile);
async function syncRepository(t, kind) {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'sync-test-')); t.after(() => rm(dir, { recursive: true, force: true }));
  const git = async (...args) => (await execute('git', args, { cwd: dir })).stdout.trim();
  const commit = async (file, text, message) => {
    await writeFile(path.join(dir, file), text);
    await git('add', '.'); await git('commit', '-m', message);
  };
  await git('init', '-b', 'main'); await git('config', 'user.name', 'Test'); await git('config', 'user.email', 'test@example.com');
  const clash = kind === 'conflict' || kind === 'nul', content = (side) => kind === 'nul' ? Buffer.from(`${side}\0\n`) : `${side}\n`;
  await commit('file.txt', content('base'), 'base');
  await git('checkout', '-b', 'epic/3');
  if (kind !== 'clean') await commit(clash ? 'file.txt' : `${kind}.txt`, content('epic'), 'epic');
  await git('checkout', 'main');
  if (kind !== 'clean') await commit(clash ? 'file.txt' : `${kind}-main.txt`, content('main'), 'main');
  await git('checkout', 'epic/3'); await git('checkout', '-b', 'sync/3');
  if (clash) await assert.rejects(git('merge', 'main'), (error) => error.code === 1);
  else if (kind !== 'clean') await git('merge', 'main');
  if (clash) await commit('file.txt', content('resolved'), 'resolve');
  if (kind === 'extra') await commit('manual.txt', 'extra\n', 'extra');
  if (kind === 'multiple') {
    const tree = await git('rev-parse', 'HEAD^{tree}'), first = await git('rev-parse', 'epic/3'), main = await git('rev-parse', 'main');
    const other = await git('commit-tree', tree, '-p', first, '-p', main, '-m', 'other'); await git('update-ref', 'refs/heads/epic/3', other);
  }
  return { dir, git, headSha: await git('rev-parse', 'HEAD') };
}
for (const kind of ['clean', 'both']) {
  test(`sync real Git: ${kind} merge`, async (t) => {
    const { dir, headSha } = await syncRepository(t, kind), result = await measureSyncMerge({ remoteUrl: dir, epic: 3, headSha });
    assert.deepEqual([result.changed, result.conflicted], [[], []]);
    assert.match(result.gitVersion, /^git version/);
  });
}
test('sync real Git: conflicted merge and extra file', async (t) => {
  const conflict = await syncRepository(t, 'conflict'), result = await measureSyncMerge({ remoteUrl: conflict.dir, epic: 3, headSha: conflict.headSha });
  assert.deepEqual(result.conflicted, ['file.txt']); assert.deepEqual(result.changed, [{ path: 'file.txt', lines: 6 }]);
  const nul = await syncRepository(t, 'nul'), counted = await measureSyncMerge({ remoteUrl: nul.dir, epic: 3, headSha: nul.headSha });
  assert.ok(counted.changed[0].lines > 0);
  const extra = await syncRepository(t, 'extra'), measured = await measureSyncMerge({ remoteUrl: extra.dir, epic: 3, headSha: extra.headSha });
  assert.deepEqual(measured.changed, [{ path: 'manual.txt', lines: 1 }]);
});
test('sync real Git: missing ref throws', async (t) => {
  const { dir, git, headSha } = await syncRepository(t, 'clean'); await git('branch', '-D', 'epic/3');
  await assert.rejects(measureSyncMerge({ remoteUrl: dir, epic: 3, headSha }), /fetch refs failed/);
  const token = 'secret-token', encoded = Buffer.from(`x-access-token:${token}`).toString('base64');
  const error = await measureSyncMerge({ remoteUrl: `${dir}/${token}/${encoded}`, epic: 3, headSha, token }).catch((failure) => failure);
  assert.ok(!error.message.includes(token) && !error.message.includes(encoded));
});
test('sync real Git: multiple merge-bases throw', async (t) => {
  const { dir, headSha } = await syncRepository(t, 'multiple'); await assert.rejects(measureSyncMerge({ remoteUrl: dir, epic: 3, headSha }), /merge-base epic returned 2/);
});
