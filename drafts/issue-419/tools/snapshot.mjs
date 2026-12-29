// usage, under the wrapper: node snapshot.mjs OWNER/REPO OUTPUT.json. GET only. A refused read is recorded as its status, never as empty.
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const [repo, out] = process.argv.slice(2);
const { createClient } = await import(pathToFileURL(path.resolve('scripts/lib/github.mjs')).href);
const client = createClient({ env: process.env });
const get = async (read) => { try { return await read(); } catch (error) { if (!error.status) throw error; return { refused: error.status }; } };
const list = (p, query, itemsKey) => get(() => client.paginate(`/repos/${repo}${p}`, { query, itemsKey }));
const one = (p) => get(async () => { const r = await client.request('GET', `/repos/${repo}${p}`); return r.data ?? r; });
const pick = (rows, f) => (Array.isArray(rows) ? rows.map(f) : rows);
const [branches, issues, pulls, labels, rulesets, workflows, tags, releases, deployments, environments] = await Promise.all([
  list('/branches'), list('/issues', { state: 'all' }), list('/pulls', { state: 'all' }), list('/labels'), list('/rulesets'),
  list('/actions/workflows', {}, 'workflows'), list('/tags'), list('/releases'), list('/deployments'), list('/environments', {}, 'environments')]);
const rules = Array.isArray(rulesets) ? await Promise.all(rulesets.map((r) => one(`/rulesets/${r.id}`))) : rulesets;
const snapshot = {
  repo, branches: pick(branches, (b) => [b.name, b.commit.sha]),
  issues: pick(issues, (i) => [i.number, i.state, i.title, i.updated_at, i.user.login, i.labels.map((l) => l.name), i.parent_issue_url ?? null, i.body]),
  pulls: pick(pulls, (p) => [p.number, p.state, p.head.ref, p.head.sha, p.user.login, p.updated_at]),
  labels: pick(labels, (l) => [l.name, l.color, l.description]), rulesets: rules,
  workflows: pick(workflows, (w) => [w.path, w.state]), tags: pick(tags, (t) => [t.name, t.commit.sha]),
  releases: pick(releases, (r) => [r.tag_name, r.published_at]), latestDeployment: Array.isArray(deployments) ? (deployments[0]?.id ?? null) : deployments,
  environments: pick(environments, (e) => [e.name, e.protection_rules, e.deployment_branch_policy]) };
writeFileSync(out, `${JSON.stringify(snapshot, null, 1)}\n`);
for (const [k, v] of Object.entries(snapshot)) console.log(k, Array.isArray(v) ? v.length : JSON.stringify(v));
