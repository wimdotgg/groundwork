// usage: node tests.mjs <case> <1|2> ; runs one half of the test files that project-<case> ships
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

// Measured seconds of the slow files, run one by one; they set the split, so that the slowest land in different groups.
const SECONDS = {
  'scripts/kit-update.test.mjs': 178,
  'scripts/agent/edit-guard.test.mjs': 45,
  'scripts/gate/metadata.test.mjs': 34,
  'scripts/gate/clean-update.test.mjs': 30,
  'scripts/gate/judge.test.mjs': 26,
  'scripts/ci/pr-metadata.test.mjs': 26,
  'scripts/agent/token.test.mjs': 20,
  'scripts/gate/main.test.mjs': 14,
  'scripts/ci/pr-size.test.mjs': 7,
  'scripts/ci/test-integrity.test.mjs': 5,
  'scripts/lib/settings.test.mjs': 4,
  'scripts/gate/limits.test.mjs': 4,
  'scripts/ci/issue-format.test.mjs': 3,
};
const OTHER_SECONDS = 2;
const FILES_AT_ONCE = 4;

const [caseName, group] = process.argv.slice(2);
if (!caseName || !['1', '2'].includes(group)) throw new Error('usage: node tests.mjs <case> <1|2>');
const root = path.join(import.meta.dirname, `project-${caseName}`);

const shipped = fs.readdirSync(root, { recursive: true })
  .map((name) => name.replaceAll('\\', '/'))
  .filter((name) => name.endsWith('.test.mjs') && !/(^|\/)(\.git|node_modules)\//.test(name))
  .sort();

function split(files) {
  const seconds = (file) => SECONDS[file] ?? OTHER_SECONDS;
  const groups = [{ files: [], total: 0 }, { files: [], total: 0 }];
  for (const file of files.toSorted((a, b) => seconds(b) - seconds(a) || a.localeCompare(b))) {
    const lighter = groups[0].total <= groups[1].total ? groups[0] : groups[1];
    lighter.files.push(file);
    lighter.total += seconds(file);
  }
  return groups.map(({ files: members }) => members);
}

const groups = split(shipped);
const covered = groups.flat().toSorted();
if (shipped.length === 0 || JSON.stringify(covered) !== JSON.stringify(shipped)) throw new Error('the two groups do not cover every shipped test file');

const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^(GATE_|GITHUB_|GH_|GROUNDWORK_|NODE_TEST)/.test(key)));
const files = groups[Number(group) - 1];
const started = Date.now();
const run = spawnSync(process.execPath, ['--test', `--test-concurrency=${FILES_AT_ONCE}`, '--test-reporter=spec', ...files], { cwd: root, env, maxBuffer: 1e9 });
const output = run.stdout.toString() + run.stderr.toString();
const total = (name) => Number(new RegExp(`^ℹ ${name} (\\d+)`, 'm').exec(output)?.[1] ?? NaN);
const failing = output.split(/^✖ failing tests:$/m)[1] ?? '';

console.log(JSON.stringify({
  case: caseName, group: Number(group), files: files.length, shippedFiles: shipped.length, seconds: Math.round((Date.now() - started) / 1000),
  tests: total('tests'), pass: total('pass'), fail: total('fail'), skipped: total('skipped'), exit: run.status,
}));
if (failing) console.log(failing.slice(0, 6000));
process.exitCode = run.status === 0 ? 0 : 1;
