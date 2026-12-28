// Branch try/final: the recommended install, then the project commit.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { HERE, KIT, git } from './standin.mjs';
const DIR = path.join(HERE, 'scratch/installed');
git(DIR, 'checkout', '-q', '-f', '-B', 'try/final', 'origin/main'); git(DIR, 'clean', '-fdq');
for (const e of JSON.parse(readFileSync(path.join(HERE, 'out/plan-final.json'), 'utf8')).entries) {
  const file = path.join(DIR, e.path); mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, e.content ?? git(KIT, 'cat-file', 'blob', e.sha));
  git(DIR, 'add', '-f', '--', e.path); git(DIR, 'update-index', `--chmod=${e.mode === '100755' ? '+x' : '-x'}`, '--', e.path);
}
git(DIR, 'commit', '-qm', 'chore(adopt): install groundwork v0.12.0');
execFileSync(process.execPath, [path.join(HERE, 'tools/project-commit.mjs'), path.join(KIT, '.github/groundwork/templates/pull-request.md')], { cwd: DIR, stdio: 'inherit' });
