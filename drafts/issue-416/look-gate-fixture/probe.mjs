import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [root] = process.argv.slice(2);
const load = (file) => import(pathToFileURL(path.join(root, file)).href);
const { buildBootstrapTree, contentPaths } = await load('scripts/groundwork/bootstrap-tree.mjs');
const { createClient } = await load('scripts/lib/github.mjs');
const { loadConfig } = await load('scripts/lib/config.mjs');
const { loadDesiredState } = await load('scripts/lib/settings.mjs');
const { look } = await load('scripts/look.mjs');
const entries = execFileSync('git', ['ls-tree', '-r', 'HEAD'], { cwd: root }).toString().trim().split('\n').map((l) => /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/.exec(l).groups);
const contents = Object.fromEntries(contentPaths(entries).map((p) => [p, readFileSync(path.join(root, p), 'utf8').replaceAll('\r\n', '\n')]));
const tree = buildBootstrapTree({ entries, contents, org: 'wimdotgg', controlRepo: 'groundwork', repo: 'shop', description: 'd', tag: 'v9.9.9', tagSha: 'a'.repeat(40) });
const text = (p) => { const e = tree.find((x) => x.path === p); return e && (e.content ?? contents[p] ?? readFileSync(path.join(root, p), 'utf8')); };
const config = await loadConfig({ root }); const desired = await loadDesiredState({ root });
const calls = [];
function client({ files = {}, routes = {} } = {}) {
  const base = '/repos/Acme/shop';
  const table = { '': { full_name: 'Acme/shop', default_branch: 'main', visibility: 'public', archived: false, has_pages: false, owner: { type: 'Organization' }, ...desired.settings.repository },
    '/git/trees/main': { truncated: false, tree: tree.map((e) => ({ path: e.path, mode: e.mode, type: 'blob', sha: e.sha ?? 'x' })) },
    '/repos/wimdotgg/groundwork/git/trees/HEAD': { truncated: false, tree: entries },
    '/issues': [], '/pulls': [{ number: 1, head: { sha: 'b1', ref: 'issue/1' }, base: { ref: 'main' }, user: { login: 'x' } }], '/labels': [{ name: 'ACCEPTED' }], '/rulesets': [], '/tags': [],
    '/commits/b1/check-runs': { check_runs: [{ id: 1, name: 'Gate', app: { slug: config.apps.release }, output: { title: 'passed', summary: '' } }] },
    [`/apps/${config.apps.release}`]: { id: 4242 }, [`/users/${config.apps.agent}[bot]`]: { id: 1 }, '/issue-types': ['Epic', 'Feature', 'Bug', 'Chore', 'Spike'].map((name) => ({ name, is_enabled: true })), ...routes };
  return createClient({ env: {}, token: 'x', fetchImpl: async (url, { method, body }) => {
    const { pathname } = new URL(url); const route = decodeURIComponent(pathname).replace(base, ''); calls.push(`${method} ${route}`);
    if (route === '/graphql') return Response.json({ data: { viewer: { login: `${config.apps.agent}[bot]` } } });
    if (method === 'POST') return Response.json({});
    if (route.startsWith('/contents/')) { const p = route.slice(10); const t = files[p] ?? text(p); return t === undefined ? Response.json({ message: 'Not Found' }, { status: 404 }) : Response.json({ encoding: 'base64', content: Buffer.from(t).toString('base64') }); }
    return table[route] ? Response.json(table[route]) : Response.json({ message: 'hidden' }, { status: 403 });
  } });
}
const report = await look({ client: client(), target: 'Acme/shop', config, desired });
// Usage: node probe.mjs <groundwork checkout>. Look on a project tree built from the checkout's own kit; no request leaves the machine.
console.log(report.split('\n').filter((l) => /^Look|^ {2}\[blocks|^ {2}WHAT/.test(l)).join('\n').slice(0, 6000));
