// Read-only: collect pr-metadata facts for merged PRs. Run from the repo root through token.mjs exec.
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createClient, currentRepo } from '../../../scripts/lib/github.mjs';
import { collect } from '../../../scripts/ci/pr-metadata.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../../..');
const env = { ...process.env, GITHUB_TOKEN: process.env.GH_TOKEN };
const PARALLEL = 4;
let calls = 0;
const base = createClient({ env, token: env.GH_TOKEN, onCall: () => { calls += 1; } });
const assertRead = (method) => { if (method !== 'GET') throw new Error(`write refused: ${method}`); };
const client = {
  ...base,
  request: async (method, ...rest) => { assertRead(method); return base.request(method, ...rest); },
  graphql: async (query, variables) => {
    if (/^\s*mutation\b/.test(query)) throw new Error('mutation refused');
    return base.graphql(query, variables);
  },
};
const isRateLimit = (error) => [403, 429].includes(error.status) && /rate limit/i.test(error.message);

const repo = await currentRepo(env);
const rate = (await client.request('GET', '/rate_limit')).data.resources.core;
const newestCount = rate.remaining < 1500 ? 40 : 80;
const total = rate.remaining < 1500 ? 40 : 100;
console.log(`rate remaining at start: ${rate.remaining}`);

const listed = [];
for (const branch of ['main', 'epic/334']) {
  listed.push(...await client.paginate(`/repos/${repo.owner}/${repo.repo}/pulls`, { query: { state: 'closed', base: branch } }));
}
const kindOf = (pull) => {
  if (pull.user?.login === 'dependabot[bot]') return 'dependabot';
  if (pull.user?.login === 'wimdotgg-release[bot]' || pull.head.ref.startsWith('release-please--')) return 'release';
  const prefix = pull.head.ref.split('/')[0];
  return ['issue', 'plan', 'sync', 'epic'].includes(prefix) ? prefix : 'other';
};
const merged = listed.filter((pull) => pull.merged_at).sort((a, b) => b.merged_at.localeCompare(a.merged_at));
const older = merged.slice(newestCount).filter((pull) => !['issue', 'other'].includes(kindOf(pull)));
const chosen = [...merged.slice(0, newestCount), ...older].slice(0, total);
console.log(`merged listed: ${merged.length}; chosen: ${chosen.length} (older special: ${chosen.length - Math.min(newestCount, merged.length)})`);

const config = await loadConfig({ root });
const facts = [];
const skipped = [];
let next = 0;
let stopped = false;
async function worker() {
  while (!stopped && next < chosen.length) {
    const pull = chosen[next++];
    const entry = { number: pull.number, headRef: pull.head.ref, baseRef: pull.base.ref, author: pull.user?.login ?? '', kind: kindOf(pull) };
    const ctx = { eventName: 'pull_request', payload: { action: 'synchronize', pull_request: pull }, env, repo, client, config, root };
    try {
      facts.push({ ...entry, facts: await collect(ctx) });
      console.log(`ok #${pull.number} (${facts.length}/${chosen.length}, calls ${calls})`);
    } catch (error) {
      skipped.push({ ...entry, reason: error.message.slice(0, 500) });
      if (isRateLimit(error)) stopped = true;
    }
  }
}
await Promise.all(Array.from({ length: PARALLEL }, worker));
for (const pull of chosen.slice(next)) skipped.push({ number: pull.number, headRef: pull.head.ref, kind: kindOf(pull), reason: 'not started: rate limit' });
const byNumber = (a, b) => a.number - b.number;
await writeFile(path.join(here, 'facts.json'), JSON.stringify(facts.sort(byNumber), null, 1));
await writeFile(path.join(here, 'skipped.json'), JSON.stringify(skipped.sort(byNumber), null, 1));
const count = (list) => list.reduce((all, item) => ({ ...all, [item.kind]: (all[item.kind] ?? 0) + 1 }), {});
console.log(`collected ${facts.length} ${JSON.stringify(count(facts))}; skipped ${skipped.length}; client calls ${calls}; rate limit hit: ${stopped}`);
for (const item of skipped) console.log(`skipped #${item.number} ${item.headRef}: ${item.reason.slice(0, 160)}`);
