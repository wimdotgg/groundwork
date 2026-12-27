// Judges the refresh PR as the drill's own old checks would: base = drill main, files = git's diff against it.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
const [repo, base, head] = process.argv.slice(2);
const git = (...a) => execFileSync('git', ['-C', repo, ...a], { maxBuffer: 1 << 28 }).toString();
const load = (f) => import(pathToFileURL(path.resolve(repo, f)));
const { evaluate: size } = await load('scripts/ci/pr-size.mjs');
const { evaluate: integrity } = await load('scripts/ci/test-integrity.mjs');
const config = JSON.parse(git('show', `${base}:.github/groundwork/config.json`));
const names = { A: 'added', M: 'modified', D: 'removed', R: 'renamed' };
const status = git('diff', '--name-status', '-M', base, head).trim().split('\n').map((l) => l.split('\t'));
const files = status.map(([s, a, b]) => {
  const filename = b ?? a; const raw = git('diff', '-M', base, head, '--', ...(b ? [a, b] : [a]));
  const at = raw.indexOf('\n@@'); const patch = at < 0 ? null : raw.slice(at + 1);
  const n = (c) => (patch ?? '').split('\n').filter((l) => l.startsWith(c)).length;
  return { filename, previousFilename: b ? a : null, status: names[s[0]], additions: n('+'), deletions: n('-'), patch };
});
const facts = { eventName: 'pull_request', author: 'wimdotgg-agent[bot]', validLabels: [], files };
const s = size(facts, config); const i = integrity(facts, config);
console.log('SIZE', s.conclusion, s.errors.join('; ')); console.log('INTEGRITY', i.conclusion); i.errors.forEach((e) => console.log(' -', e.slice(0, 220)));
console.log('biggest', files.sort((x, y) => y.additions + y.deletions - x.additions - x.deletions).slice(0, 4).map((f) => `${f.filename} ${f.additions}+${f.deletions}`).join(', '));
