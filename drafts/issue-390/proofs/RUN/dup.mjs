// Reads only: how often do two ci pull_request runs of one head share the newest creation time?
import { createClient } from '../../../scripts/lib/github.mjs';
const env = { ...process.env, GITHUB_ACTIONS: 'true', GITHUB_TOKEN: process.env.GH_TOKEN };
let calls = 0, writes = 0;
const client = createClient({ env, onCall: ({ method }) => { calls += 1; if (method !== 'GET') writes += 1; } });
const runs = [];
for (let page = 1; page <= 4; page += 1) {
  runs.push(...(await client.request('GET', '/repos/wimdotgg/groundwork/actions/workflows/ci.yml/runs', { query: { event: 'pull_request', per_page: 100, page } })).data.workflow_runs);
}
const heads = Map.groupBy(runs, (r) => `${r.head_sha} ${r.head_branch}`);
const tied = [...heads].map(([head, list]) => [head, list, list.filter((r) => r.created_at === list.map((x) => x.created_at).sort().at(-1))])
  .filter(([, , newest]) => newest.length > 1);
const bad = tied.filter(([, , newest]) => newest.some((r) => r.conclusion !== 'success') && newest.some((r) => r.conclusion === 'success'));
console.log(`runs ${runs.length} (${runs.at(-1).created_at} .. ${runs[0].created_at}), heads ${heads.size}, newest tied ${tied.length}, tied with a cancelled twin and a success ${bad.length}`);
for (const [head, , newest] of bad) console.log(head.slice(0, 10), head.split(' ')[1], newest[0].created_at, newest.map((r) => `${r.id}:${r.conclusion}:attempt${r.run_attempt}`).join(' '), 'PR', newest[0].pull_requests?.[0]?.number ?? '-');
console.log(`calls ${calls} writes ${writes}`);
