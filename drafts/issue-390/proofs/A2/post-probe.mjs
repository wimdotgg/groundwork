import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { judge, parseMode, run } from '../../../scripts/gate/main.mjs';
import { postVerdict, readVerdict, textHash } from '../../../scripts/gate/post.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const [HEAD, OTHER, BASE] = ['a', 'b', 'c'].map((letter) => letter.repeat(40));
const repo = { owner: 'o', repo: 'r' };
const config = { apps: { release: 'keeper' } };
const env = { GITHUB_REPOSITORY: 'o/r', GITHUB_RUN_ID: '99', GITHUB_SERVER_URL: 'https://github.com' };
const URL_PR = 'https://github.com/o/r/pull/7';
const live = { number: 7, state: 'open', head: { sha: HEAD, ref: 'issue/5' }, base: { ref: 'main', sha: BASE }, draft: false, title: 'T', body: 'B' };
const pull = { number: 7, url: URL_PR, headSha: HEAD, baseRef: 'main', draft: false, textHash: textHash(live) };
const failure = { kind: 'x', what: 'WHAT ::error::owned', why: 'WHY', next: 'NEXT', item: URL_PR };
const verdict = (changes = {}) => ({ version: 1, mode: 'active', headSha: HEAD, result: 'fail', pull, commentOn: [7], failures: [failure], moreFailures: 0, warnings: [], details: '', ...changes });
const passing = (changes = {}) => verdict({ result: 'pass', failures: [], ...changes });
const ok = (data) => ({ status: 200, data });
const OPEN = 'GET /repos/o/r/pulls?state=open&per_page=100';
const PULL = 'GET /repos/o/r/pulls/7';
const routes = (changes = {}) => ({ [OPEN]: ok([live]), [PULL]: ok(live), 'POST /repos/o/r/check-runs': { status: 201 }, ...changes });
const trigger = { headSha: HEAD, event: 'pull_request', judgeRunId: '99', runUrl: 'https://github.com/o/r/actions/runs/99' };

async function post(value, changes = {}) {
  const writes = [];
  const client = createFixtureClient(routes(changes));
  const request = client.request;
  client.request = (method, path, options) => {
    if (method !== 'GET') writes.push({ method, path, body: options.body });
    return request(method, path, options);
  };
  const outcome = await postVerdict({ client, repo, config, verdict: value, trigger });
  return { outcome, checks: writes.filter(({ path }) => path.endsWith('/check-runs')).map(({ body }) => body) };
}

const signal = { workflow_run: { head_sha: HEAD, event: 'pull_request', head_branch: 'issue/5' } };
const judgeInput = (routeMap) => ({ payload: signal, mode: 'active', env, client: createFixtureClient(routeMap), config: {}, root: ROOT });

test('withstood: two PRs at one head refuse instead of sharing a verdict', async () => {
  const two = { [OPEN]: ok([live, { ...live, number: 8 }]) };
  const { verdict: result } = await judge(judgeInput(two), { judgePull: async () => { throw new Error('must not judge'); } });
  assert.equal(result.result, 'fail');
  assert.deepEqual(result.failures.map(({ kind }) => kind), ['pull-several']);
});

test('withstood: base, title, body and draft changes are refused at posting; a close posts nothing', async () => {
  for (const change of [{ base: { ref: 'epic/3' } }, { title: 'new' }, { body: 'new' }, { draft: true }]) {
    const { checks } = await post(passing(), { [PULL]: ok({ ...live, ...change }) });
    assert.ok(checks.length === 2 && checks.every(({ conclusion }) => conclusion === 'failure'), JSON.stringify(change));
    assert.match(checks[0].output.summary, /PR changed while Gate judged it/);
  }
  const { outcome, checks } = await post(passing(), { [PULL]: ok({ ...live, state: 'closed' }) });
  assert.deepEqual([outcome.reason, checks], ['pull-moved', []]);
});

test('withstood: malformed pass verdicts and foreign heads or modes cannot post green', async () => {
  for (const value of [passing({ failures: [failure] }), passing({ moreFailures: 1 }), passing({ mode: 'shadow' }), passing({ pull: null })])
    assert.equal(readVerdict(JSON.stringify(value), { mode: 'active' }), null);
  const { checks } = await post(passing({ headSha: OTHER }));
  assert.ok(checks.length === 2 && checks.every(({ conclusion }) => conclusion === 'failure'));
  assert.match(checks[0].output.summary, /no usable verdict/);
  const missing = await post(null);
  assert.ok(missing.checks.length === 2 && missing.checks.every(({ conclusion }) => conclusion === 'failure'));
});

test('withstood: shadow never authors Gate or Gate (epic), and other modes fail', async () => {
  assert.deepEqual([undefined, '', 'shadow', 'active'].map(parseMode), ['off', 'off', 'shadow', 'active']);
  for (const mode of ['Active', 'on', 'shadow ', '*']) assert.throws(() => parseMode(mode));
  const shadow = await post({ ...passing(), mode: 'shadow' }, { [PULL]: ok(live) });
  assert.equal(shadow.checks.length, 1);
  assert.deepEqual([shadow.checks[0].name, shadow.checks[0].conclusion], ['Gate (shadow)', 'neutral']);
});

test('withstood: hostile refusal text cannot start a workflow command, and long verdicts stay valid', async () => {
  let [log, output] = ['', ''];
  const code = await run({ env: { ...env, GATE_MODE: 'active', GITHUB_EVENT_PATH: 'event', GITHUB_OUTPUT: 'output' },
    readFile: async () => JSON.stringify(signal), appendFile: async (_path, text) => { output += text; },
    createClient: () => createFixtureClient(routes()), stdout: (text) => { log += text; },
    evaluators: { judgePull: async () => ({ pull, commentOn: [7], result: 'fail', failures: [failure], warnings: ['::add-mask::x'], details: '' }) } });
  assert.equal(code, 0);
  assert.match(log, /^::stop-commands::[0-9a-f-]+\n/);
  assert.match(log, /::error title=Gate x::WHAT: WHAT ::error::owned/);
  assert.ok(readVerdict(output.slice('verdict='.length, -1), { mode: 'active' }));

  const many = Array.from({ length: 200 }, () => ({ ...failure, what: 'é'.repeat(5000) }));
  const { verdict: clipped } = await judge(judgeInput(routes()), { judgePull: async () => ({ pull, commentOn: [7], result: 'fail', failures: many, warnings: [], details: '' }) });
  assert.ok(Buffer.byteLength(JSON.stringify(clipped)) <= 60 * 1024);
  assert.equal(clipped.failures.length + clipped.moreFailures, 200);
  assert.ok(readVerdict(JSON.stringify(clipped), { mode: 'active' }));
});
