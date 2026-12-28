// Commits each previewed install on its own branch of scratch/installed, and proves the revert restores the tree.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, git } from './standin.mjs';
const DIR = path.join(HERE, 'scratch/installed');
const text = (...args) => git(DIR, ...args).toString().trim();
for (const name of ['keep', 'merge', 'add-beside', 'recommended']) {
  const { entries } = JSON.parse(readFileSync(path.join(HERE, 'out', `plan-${name}.json`), 'utf8'));
  git(DIR, 'checkout', '-q', '-f', '-B', `try/${name}`, 'origin/main'); git(DIR, 'clean', '-fdq');
  for (const e of entries) {
    const file = path.join(DIR, e.path); mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, e.content ?? git(KIT, 'cat-file', 'blob', e.sha));
    git(DIR, 'add', '-f', '--', e.path);
    git(DIR, 'update-index', `--chmod=${e.mode === '100755' ? '+x' : '-x'}`, '--', e.path);
  }
  git(DIR, 'commit', '-qm', `chore(adopt): install groundwork v0.12.0 (${name})`);
  const changed = text('diff', '--name-status', 'origin/main', 'HEAD').split('\n');
  const modified = changed.filter((l) => !l.startsWith('A'));
  const before = text('rev-parse', 'origin/main^{tree}');
  git(DIR, 'branch', '-f', `back/${name}`); 
  const installed = text('rev-parse', 'HEAD');
  git(DIR, 'revert', '--no-edit', 'HEAD');
  const after = text('rev-parse', 'HEAD^{tree}');
  git(DIR, 'reset', '-q', '--hard', installed);
  console.log(`${name}: ${changed.length} paths, not added: ${modified.join(' ') || 'none'} | tree after revert equal: ${before === after} | ${text('diff', '--shortstat', 'origin/main', 'HEAD')}`);
}
