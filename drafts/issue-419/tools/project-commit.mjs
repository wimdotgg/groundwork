// The second commit of the install pull request: what the project's own files need so that both sets of rules can live together.
// Run in a checkout of the project that has the install commit. Stops when a text it replaces is not there exactly once.
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const edit = (file, from, to) => {
  const text = readFileSync(file, 'utf8');
  if (text.split(from).length !== 2) throw new Error(`${file}: expected exactly once: ${from}`);
  writeFileSync(file, text.replace(from, () => to));
};
const CONFIG = '.github/groundwork/config.json';
const config = JSON.parse(readFileSync(CONFIG, 'utf8'));
// Where the install commit put or changed something: whole folders, files at the top by name.
const installed = execFileSync('git', ['diff-tree', '-r', '--no-commit-id', '--name-only', '--no-renames', 'HEAD'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const folderOf = (file) => (file.includes('/') ? /^(?:\.github\/)?[^/]+(?:\/|$)/.exec(file)[0] : file);
const folders = [...new Set(installed.map(folderOf))].sort();

// F1: tests and format stay off groundwork's files.
edit('package.json', '"node --test"', JSON.stringify('node --test "test/**/*.test.mjs"'));
edit('test/format.test.mjs', 'const SKIPPED = [];', `const SKIPPED = [\n${folders.map((name) => `  '${name}',`).join('\n')}\n];`);
// F6: the required check also runs for pull requests into an Epic branch.
edit('.github/workflows/test.yml', 'branches: [main]', "branches: [main, 'epic/*']");
// F4: Gate judges the pull requests of groundwork's two Apps.
const bots = [config.accounts.agent, `${config.apps.release}[bot]`];
edit('tools/pr-text.mjs', 'const JUDGED_ELSEWHERE = [];', `const JUDGED_ELSEWHERE = [${bots.map((name) => `'${name}'`).join(', ')}];`);
// What Gate waits for.
config.checks = { required: ['test'] };
writeFileSync(CONFIG, `${JSON.stringify(config, null, 2)}\n`);
