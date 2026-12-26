// usage: node run.mjs <a|b> ; builds a v0.11.1 project on disk and updates it to the draft commit as v0.12.0
// Copy from the first computer: "../co" is a clone with tag v0.11.1 whose HEAD holds the draft of #399 on its base.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const here = import.meta.dirname, src = path.join(here, '../co'), mode = process.argv[2], root = path.join(here, 'project-' + mode);
const git = (cwd, ...a) => execFileSync('git', a, { cwd, maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] });
const commit = (msg) => { git(root, 'add', '-A', '--force'); git(root, '-c', 'user.name=t', '-c', 'user.email=t@e.x', 'commit', '-qm', msg); };
const TAGS = { 'v0.11.1': git(src, 'rev-parse', 'v0.11.1^{commit}').toString().trim(), 'v0.12.0': git(src, 'rev-parse', 'HEAD').toString().trim() };
fs.rmSync(root, { recursive: true, force: true }); fs.mkdirSync(root);
execFileSync('tar', ['-x', '-C', '.'], { cwd: root, input: git(src, 'archive', 'v0.11.1') });
for (const p of ['admin-ops', 'scripts/groundwork', 'scripts/owner', '.claude/skills/groundwork-setup', '.github/workflows/reusable-verify.yml', '.github/workflows/reusable-security.yml', '.github/workflows/admin-run.yml', 'docs']) fs.rmSync(path.join(root, p), { recursive: true, force: true });
fs.writeFileSync(path.join(root, '.github/groundwork/kit-version.txt'), 'v0.11.1\n');
git(root, 'init', '-q', '-b', 'issue/5'); git(root, 'config', 'core.autocrlf', 'false'); commit('v0.11.1 project');
const ok = (data) => ({ status: 200, data, headers: {} });
const client = { async request(method, url, options = {}) {
  if (method !== 'GET') throw new Error('write ' + url);
  let m;
  if ((m = /git\/ref\/tags\/(.+)$/.exec(url))) return ok({ object: { type: 'commit', sha: TAGS[m[1]] } });
  if ((m = /git\/trees\/(\w+)/.exec(url))) return ok({ truncated: false, tree: git(src, 'ls-tree', '-r', m[1]).toString().trim().split('\n').map((l) => { const [meta, p] = l.split('\t'); const [md, type, sha] = meta.split(' '); return { path: p, mode: md, type, sha }; }) });
  if ((m = /git\/blobs\/(\w+)/.exec(url))) return ok({ content: git(src, 'cat-file', 'blob', m[1]).toString('base64') });
  if (/contents\//.test(url)) return { status: 404, data: {}, headers: {} };
  if (/^\/repos\/acme\/shop$/.test(url)) return ok({ full_name: 'acme/shop' });
  throw new Error('no route ' + url);
} };
const update = async () => {
  const { run } = await import(pathToFileURL(path.join(root, 'scripts/kit-update.mjs')).href + '?' + Date.now());
  const publish = async (a) => { if (a[1] === 'commit') git(root, '-c', 'user.name=t', '-c', 'user.email=t@e.x', ...a.slice(1)); return ''; };
  return run({ root, tag: 'v0.12.0', client, git: async (a) => git(root, ...a).toString(), publish, repository: async () => ({ owner: 'acme', repo: 'shop' }) });
};
const copyNew = () => { fs.copyFileSync(path.join(src, 'scripts/kit-update.mjs'), path.join(root, 'scripts/kit-update.mjs')); commit('new updater'); };
if (mode !== 'b') copyNew();
const result = await update();
const report = () => console.log({ changed: result.changed.length, skipped: result.skipped, notices: result.notices, gate: fs.existsSync(path.join(root, 'scripts/gate')) });
report();
if (mode === 'a') { const lines = result.notices.find((n) => n.startsWith('.github/CODEOWNERS')); console.log(lines); fs.appendFileSync(path.join(root, '.github/CODEOWNERS'), lines.match(/for (.*) in this/)[1].split(', ').map((x) => x + ' @wianvdm\n').join('')); commit('owner lines'); }
if (mode === 'b') {
  for (const f of ['scripts/agent/review-queue.mjs']) { try { execFileSync(process.execPath, [f], { cwd: root, stdio: 'pipe' }); } catch (e) { console.log(f, 'exit', e.status, JSON.stringify(e.stderr.toString())); } }
  git(root, 'branch', 'state-b');
  git(root, '-c', 'user.name=t', '-c', 'user.email=t@e.x', 'revert', '--no-edit', 'HEAD'); copyNew(); await update();
  console.log('recovered: gate', fs.existsSync(path.join(root, 'scripts/gate')), 'version', fs.readFileSync(path.join(root, '.github/groundwork/kit-version.txt'), 'utf8').trim());
}
