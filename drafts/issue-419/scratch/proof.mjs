// usage: node proof.mjs <checkout> ; every answer comes from local git trees, nothing reaches GitHub
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, appendFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const KIT = path.resolve(process.argv[2]);
const OUT = path.resolve(process.argv[3]);
mkdirSync(OUT, { recursive: true });
const load = (name) => import(pathToFileURL(path.join(KIT, 'scripts', name)).href);
const [{ look }, { createClient }, { loadConfig }, { loadDesiredState }, { previewInstall, refusalText }] = await Promise.all(
  ['look.mjs', 'lib/github.mjs', 'lib/config.mjs', 'lib/settings.mjs', 'groundwork/install-preview.mjs'].map(load));
const on = existsSync(path.join(KIT, 'scripts/groundwork/on.mjs')) ? await load('groundwork/on.mjs') : null;
const git = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args], { cwd, maxBuffer: 1 << 28 });
const blobs = new Map();
const blob = (dir, sha) => blobs.get(sha) ?? blobs.set(sha, git(dir, 'cat-file', 'blob', sha)).get(sha);
const TYPES = { 'type:epic': 'Epic', 'type:feature': 'Feature', 'type:bug': 'Bug', 'type:chore': 'Chore', 'type:spike': 'Spike' };
const [config, desired] = await Promise.all([loadConfig({ root: KIT }), loadDesiredState({ root: KIT })]);

function repoAt(dir, target, { labels = Object.keys(TYPES), gatePassed = false } = {}) {
  const base = `/repos/${target}`;
  const head = git(dir, 'rev-parse', 'HEAD').toString().trim();
  const rows = git(dir, 'ls-tree', '-r', '-t', '-z', 'HEAD').toString().split('\0').filter(Boolean).map((l) => /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/s.exec(l).groups);
  const issue = (number, extra) => ({ number, title: `i${number}`, state: 'open', body: `text ${number}`, created_at: '2026-12-01T00:00:00Z', labels: [], user: { login: 'wianvdm' }, sub_issues_summary: { total: 0 }, ...extra });
  const issues = [issue(1), issue(2, { state: 'closed' }), issue(3)];
  const table = {
    '': { full_name: target, default_branch: 'main', visibility: 'public', archived: false, has_pages: false, allow_squash_merge: true, allow_auto_merge: true, owner: { login: target.split('/')[0], type: 'User' }, description: 'seed', ...desired.settings.repository },
    '/branches/main': { commit: { sha: head } }, '/git/trees/main': { truncated: false, tree: rows },
    '/issues': issues, '/pulls': [{ number: 9, head: { sha: 'aa', ref: 'x' }, base: { ref: 'main' }, user: { login: 'wimdotgg-agent[bot]' }, title: 't' }], '/labels': labels.map((name) => ({ name })), '/tags': [], '/releases': [], '/rulesets': [],
    '/dependency-graph/compare/main...main': [], '/issue-types': undefined,
    '/commits/aa/check-runs': { total_count: 1, check_runs: gatePassed ? [{ id: 1, name: 'Gate', app: { slug: 'wimdotgg-release' }, output: { title: 'passed', summary: 'Gate' } }] : [] },
  };
  const kitTree = git(KIT, 'ls-tree', '-r', '-z', 'HEAD').toString().split('\0').filter(Boolean).map((l) => /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/s.exec(l).groups);
  const methods = new Set();
  const fetchImpl = async (url, { method }) => {
    methods.add(method);
    const u = new URL(url); const p = decodeURIComponent(u.pathname);
    if (p === '/apps/wimdotgg-release') return Response.json({ id: 5796650 });
    if (p === '/installation/repositories') return Response.json({ total_count: 1, repositories: [{ full_name: target, owner: { login: target.split('/')[0] } }] });
    if (p.startsWith('/repos/wimdotgg/groundwork/git/trees/')) return Response.json({ truncated: false, tree: kitTree });
    if (p === '/graphql') return Response.json({ data: { viewer: { login: 'wimdotgg-agent[bot]' } } });
    if (p.startsWith('/users/')) return Response.json({ id: 359293167, login: 'wimdotgg-agent[bot]', type: 'Bot' });
    const r = p.replace(base, '');
    if (r.startsWith('/contents/')) {
      const row = rows.find((x) => x.path === r.slice(10) && x.type === 'blob');
      if (!row) return Response.json({ message: 'Not Found' }, { status: 404 });
      return Response.json({ encoding: 'base64', content: blob(dir, row.sha).toString('base64') });
    }
    if (r === '/issue-types') return Response.json([]);
    let data = table[r];
    if (r === '/issues' && u.searchParams.get('state') === 'open') data = issues.filter((i) => i.state === 'open');
    return data === undefined ? Response.json({ message: 'hidden' }, { status: 403 }) : Response.json(data);
  };
  return { target, dir, methods, client: createClient({ env: {}, token: 'unused', fetchImpl }) };
}
const attempt = async (f, text = refusalText) => { try { return await f(); } catch (e) { return `REFUSED\n${text(e)}`; } };
const save = (name, text) => { writeFileSync(path.join(OUT, name), text); console.log(`\n=== ${name}\n${text.split('\n').filter((l) => /^(verdict|BLOCKED|NOT PROVEN|READY|REFUSED)|blocks: yes|refused|^on |needs|already|preview|decision|ruleset files|head:/.test(l.trim())).slice(0, 14).join('\n')}`); };
const lookTwice = async (repo, name) => {
  const run = () => look({ client: repo.client, target: repo.target, config, desired, typeLabels: TYPES });
  const [a, b] = [await run(), await run()];
  save(name, a); console.log(`two reports byte for byte equal: ${a === b}; methods: ${[...repo.methods]}`);
};
const clone = (name, files) => {
  const dir = path.join(OUT, name); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  git(dir, 'init', '-q', '-b', 'main');
  for (const [f, t] of Object.entries(files)) { mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); writeFileSync(path.join(dir, f), t); }
  git(dir, 'add', '-A'); git(dir, 'commit', '-qm', 'seed');
  appendFileSync(path.join(dir, '.git/config'), `[remote "origin"]\n\turl = https://github.com/wianvdm/${name}.git\n`);
  return dir;
};

// 1. AC3 as written: a copy of epic/334.
const copyDir = path.join(OUT, 'copy'); rmSync(copyDir, { recursive: true, force: true });
git(OUT, 'clone', '-q', '--no-tags', KIT, copyDir); git(copyDir, 'checkout', '-q', '-B', 'main');
git(copyDir, 'remote', 'set-url', 'origin', 'https://github.com/wianvdm/copy.git');
const copy = repoAt(copyDir, 'wianvdm/copy', { gatePassed: true });
await lookTwice(copy, '1-copy-look.txt');
save('1-copy-install.txt', await attempt(async () => (await previewInstall({ target: copy.target, clone: copyDir, issue: 3, labels: ['type:chore'] }, { client: copy.client, root: KIT })).text));
if (on) save('1-copy-on.txt', await attempt(async () => (await on.planOn({ target: copy.target, names: [] }, { client: copy.client, root: KIT })).text, on.refusalText));

// 2. A small project without groundwork, with files of its own that collide.
const seedDir = clone('seed', { 'README.md': '# Seed\n', '.gitignore': 'node_modules/\n', 'AGENTS.md': 'Use tabs.\n', 'LICENSE': 'MIT\n', 'test/a.test.mjs': "import test from 'node:test';\ntest('a', () => {});\n",
  'package.json': '{"private":true,"scripts":{"test":"node --test"}}\n',
  'SECURITY.md': 'Mail us.\n', 'docs/README.md': '# Docs\n', '.github/workflows/test.yml': 'name: test\non:\n  pull_request:\npermissions:\n  contents: read\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - run: node --test\n' });
const seed = repoAt(seedDir, 'wianvdm/seed');
await lookTwice(seed, '2-seed-look.txt');
const decisionFile = path.join(KIT, '.artifacts/adoption/wianvdm-seed.json'); rmSync(decisionFile, { force: true });
const install = () => previewInstall({ target: seed.target, clone: seedDir, issue: 3, labels: ['type:chore'] }, { client: seed.client, root: KIT });
save('2-seed-install-1.txt', await attempt(async () => (await install()).text));
if (existsSync(decisionFile)) {
  const d = JSON.parse(readFileSync(decisionFile, 'utf8'));
  Object.assign(d.files, { '.gitignore': 'merge', 'AGENTS.md': 'merge', 'SECURITY.md': 'add-beside' }); d.typeLabels = TYPES;
  writeFileSync(decisionFile, JSON.stringify(d, null, 2));
  let result; save('2-seed-install-2.txt', await attempt(async () => (result = await install()).text));
  if (result?.plan) {
    // The merge of the install PR, as files.
    const after = path.join(OUT, 'seed-installed'); rmSync(after, { recursive: true, force: true }); cpSync(seedDir, after, { recursive: true });
    for (const e of result.plan.entries) { const f = path.join(after, e.path); mkdirSync(path.dirname(f), { recursive: true }); writeFileSync(f, e.content ?? blob(KIT, e.sha)); }
    git(after, 'add', '-A'); git(after, 'commit', '-qm', 'install');
    console.log(`install adds or changes ${result.plan.entries.length} files; decided: ${result.plan.table.map((r) => `${r.path}=${r.decision}`)}`);
    const gate = ['gate.yml', 'gate-signal.yml', 'gate-sweep.yml', 'gate-sweep-pr.yml'].map((f) => `${f}:${existsSync(path.join(after, '.github/workflows', f))}`);
    console.log(gate.join(' '), 'scripts/gate:', existsSync(path.join(after, 'scripts/gate')));
    for (const f of ['ci.yml', 'pr-metadata.yml', 'protected-labels.yml', 'admin-run.yml', 'issue-format.yml', 'plan-lint.yml', 'release-please.yml']) console.log(f, existsSync(path.join(after, '.github/workflows', f)));
    console.log('reusable refs:', [...new Set(result.plan.entries.filter((e) => /workflows\/ci/.test(e.path)).flatMap((e) => (e.content ?? '').match(/reusable-[^\n]*/g) ?? []))]);
    console.log('config has checks:', 'checks' in JSON.parse(readFileSync(path.join(after, '.github/groundwork/config.json'))));
    const installed = repoAt(after, 'wianvdm/seed', { gatePassed: true });
    await lookTwice(installed, '2-seed-look-after-install.txt');
    const onRun = (r) => attempt(async () => (await on.planOn({ target: r.target, names: [] }, { client: r.client, root: KIT })).text, on.refusalText);
    if (on) save('2-seed-on-before-checks.txt', await onRun(installed));
    const cf = path.join(after, '.github/groundwork/config.json'); const c = JSON.parse(readFileSync(cf)); c.checks = { required: ['test'] }; writeFileSync(cf, `${JSON.stringify(c, null, 2)}\n`);
    git(after, 'commit', '-qam', 'checks');
    if (on) save('2-seed-on.txt', await onRun(repoAt(after, 'wianvdm/seed', { gatePassed: true })));
  }
}
// 3. Look and admin-run.yml: only a workflow that starts others without naming them reaches it.
mkdirSync(path.join(copyDir, '.github/workflows'), { recursive: true });
writeFileSync(path.join(copyDir, '.github/workflows/starter.yml'), 'name: starter\non: push\npermissions:\n  contents: read\njobs:\n  a:\n    runs-on: ubuntu-latest\n    steps:\n      - run: gh workflow run "$NAME"\n');
git(copyDir, 'add', '-A'); git(copyDir, 'commit', '-qm', 'starter');
await lookTwice(repoAt(copyDir, 'wianvdm/copy'), '3-copy-with-unnamed-dispatch.txt');
