// Branch try/final: the recommended install, then the project commit.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { HERE, INSTALLED, KIT, OUT, git } from './standin.mjs';
const DIR = INSTALLED;
git(DIR, 'checkout', '-q', '-f', '-B', 'try/final', 'origin/main'); git(DIR, 'clean', '-fdq');
for (const e of JSON.parse(readFileSync(path.join(OUT, 'plan-recommended.json'), 'utf8')).entries) {
  const file = path.join(DIR, e.path); mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, e.content ?? git(KIT, 'cat-file', 'blob', e.sha));
  git(DIR, 'add', '-f', '--', e.path); git(DIR, 'update-index', `--chmod=${e.mode === '100755' ? '+x' : '-x'}`, '--', e.path);
}
git(DIR, 'commit', '-qm', `chore(adopt): install groundwork ${git(KIT, 'describe', '--tags', '--exact-match').toString().trim()}`);
execFileSync(process.execPath, [path.join(HERE, 'tools/project-commit.mjs'), path.join(KIT, '.github/groundwork/templates/pull-request.md')], { cwd: DIR, stdio: 'inherit' });
git(DIR, 'commit', '-qam', "chore(adopt): let the project's rules and groundwork's live together");
