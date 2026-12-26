// node scripts/agent/token.mjs exec -- node .artifacts/issue-390/RUN/run.mjs [PR numbers]
// Reads only. Variant "asIs": today's facts, target PR answered as open. Variant "reopened": also the closed issue it closes answered as open.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { judge } from '../../../scripts/gate/main.mjs';
import { readVerdict } from '../../../scripts/gate/post.mjs';
import { findCleanUpdates } from '../../../scripts/gate/clean-update.mjs';
import { pullKind } from '../../../scripts/gate/requirements.mjs';
import { createClient } from '../../../scripts/lib/github.mjs';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { findClosingRefs } from '../../../scripts/lib/markdown.mjs';

const SLUG = 'wimdotgg/groundwork';
const MAX_CALLS = 3000;
const out = path.resolve('.artifacts/issue-390/RUN');
const root = path.resolve('.');
const env = { ...process.env, GITHUB_ACTIONS: 'true', GITHUB_TOKEN: process.env.GH_TOKEN, GITHUB_REPOSITORY: SLUG,
  GITHUB_RUN_ID: '1', GITHUB_SERVER_URL: 'https://github.com' };
const cache = new Map();
const count = { calls: 0, writes: 0, refused: [] };

async function send(url, init) {
  const isQuery = init.method === 'POST' && new URL(url).pathname === '/graphql' && !/^\s*mutation\b/.test(JSON.parse(init.body).query);
  if (init.method !== 'GET' && !isQuery) {
    count.refused.push(`${init.method} ${url}`);
    throw new Error(`write refused: ${init.method} ${url}`);
  }
  const key = `${init.method} ${url} ${init.body ?? ''}`;
  if (!cache.has(key)) {
    if (count.calls >= MAX_CALLS) throw new Error('call budget reached');
    count.calls += 1;
    cache.set(key, fetch(url, init).then(async (r) => ({ status: r.status, headers: [...r.headers], text: await r.text() })));
  }
  return cache.get(key);
}

// open = { pull: listed PR object, issues: Set of issue numbers answered as open }
function reopen(value, open) {
  if (Array.isArray(value)) return value.map((item) => reopen(item, open));
  if (value === null || typeof value !== 'object') return value;
  const copy = Object.fromEntries(Object.entries(value).map(([name, item]) => [name, reopen(item, open)]));
  if (copy.number === open.pull?.number && typeof copy.state === 'string') {
    Object.assign(copy, { state: 'open' }, 'merged_at' in copy ? { merged_at: null } : {}, 'merged' in copy ? { merged: false } : {});
  }
  if (open.issues.has(copy.number) && !copy.head && copy.state === 'closed') Object.assign(copy, { state: 'open', state_reason: null });
  return copy;
}

const clientFor = (open) => createClient({ env, fetchImpl: async (url, init) => {
  const { status, headers, text } = await send(url, init);
  let body = text;
  if (status === 200 && text) {
    const data = reopen(JSON.parse(text), open);
    const { pathname, searchParams } = new URL(url);
    if (open.pull && pathname === `/repos/${SLUG}/pulls` && searchParams.get('state') === 'open' && !searchParams.get('head')
      && !searchParams.get('base') && !data.some((p) => p.number === open.pull.number)) data.push(open.pull);
    body = JSON.stringify(data);
  }
  return new Response(status === 204 ? null : body, { status, headers });
} });

const cleanCache = new Map();
const findClean = (input) => {
  const key = `${input.headSha} ${input.baseRef}`;
  if (!cleanCache.has(key)) cleanCache.set(key, findCleanUpdates(input));
  return cleanCache.get(key);
};

const config = await loadConfig({ root });
const plain = clientFor({ pull: null, issues: new Set() });
const closed = (await plain.request('GET', `/repos/${SLUG}/pulls`, { query: { state: 'closed', sort: 'updated', direction: 'desc', per_page: 100 } })).data;
const merged = closed.filter((p) => p.merged_at).sort((a, b) => Date.parse(b.merged_at) - Date.parse(a.merged_at)).slice(0, 40);
const openNow = await plain.paginate(`/repos/${SLUG}/pulls`, { query: { state: 'open' } });
const only = process.argv.slice(2).map(Number).filter(Boolean);
const toMain = (await plain.request('GET', `/repos/${SLUG}/pulls`, { query: { state: 'closed', base: 'main', sort: 'updated', direction: 'desc', per_page: 30 } })).data.filter((p) => p.merged_at).slice(0, 10);
const picked = process.argv[2] === 'main' ? (process.argv.splice(2), toMain.map((p) => [p, true])) : [...openNow.map((p) => [p, false]), ...merged.map((p) => [p, true])];
const targets = picked
  .filter(([p]) => only.length === 0 || only.includes(p.number));

async function runOne(listed, pull, issues) {
  const open = { pull: listed, issues };
  const payload = { workflow_run: { event: 'pull_request', head_sha: pull.head.sha, head_branch: pull.head.ref } };
  try {
    const result = await judge({ payload, mode: 'shadow', env, client: clientFor(open), config, root }, { findCleanUpdates: findClean });
    const accepted = result.verdict ? readVerdict(JSON.stringify(result.verdict), { mode: 'shadow' }) !== null : null;
    return { ...result, accepted };
  } catch (error) {
    return { error: error.message };
  }
}

async function judgeTarget([pull, isMerged]) {
  const listed = isMerged ? { ...pull, state: 'open', merged_at: null } : null;
  const kind = pullKind({ author: pull.user.login, headRef: pull.head.ref, headRepo: pull.head.repo?.full_name, baseRef: pull.base.ref, repo: SLUG }, config);
  const issues = findClosingRefs(pull.body ?? '').map((ref) => ref.number);
  const record = { number: pull.number, title: pull.title, head: pull.head.ref, base: pull.base.ref, kind, isMerged,
    mergedAt: pull.merged_at, draft: pull.draft, issues, asIs: await runOne(listed, pull, new Set()) };
  if (isMerged && issues.length > 0) record.reopened = await runOne(listed, pull, new Set(issues));
  const epics = (record.reopened?.verdict?.failures ?? []).filter((f) => f.kind === 'epic-closed').map((f) => Number(/#(\d+)/.exec(f.what)?.[1]));
  if (epics.length > 0) record.epicOpen = await runOne(listed, pull, new Set([...issues, ...epics]));
  await writeFile(path.join(out, `pr-${pull.number}.json`), JSON.stringify(record, null, 2));
  const line = (r) => (r.error ? `ERROR ${r.error.slice(0, 120)}` : r.verdict
    ? `${r.verdict.result} ${[...new Set(r.verdict.failures.map((f) => f.kind))].join(',')}` : `none: ${r.none}`);
  console.log(`#${pull.number} ${kind}${isMerged ? '' : ' OPEN'} ${pull.head.ref}>${pull.base.ref} | ${line(record.asIs)}${record.reopened ? ` || reopened: ${line(record.reopened)}` : ''}${record.epicOpen ? ` || epic open: ${line(record.epicOpen)}` : ''}`);
}

const queue = [...targets];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length > 0) await judgeTarget(queue.shift()); }));
count.writes = count.refused.length;
console.log(`targets ${targets.length} (open ${targets.filter(([, m]) => !m).length}) | API calls ${count.calls} | writes attempted ${count.writes} ${count.refused.join('; ')}`);
