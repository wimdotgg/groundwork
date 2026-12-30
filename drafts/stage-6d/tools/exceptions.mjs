// node exceptions.mjs CHECKOUT FROM TO: the size and the files that the rules of Gate refuse for this diff, as the lines the owner writes.
// Takes the rules and the config of the main checkout version FROM... so the judge is the version before the change.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [root, from, to, judgeRoot = root] = process.argv.slice(2);
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
const load = (file) => import(pathToFileURL(path.resolve(judgeRoot, file)).href);
const integrity = await load('scripts/ci/test-integrity.mjs');
const { loadConfig } = await load('scripts/lib/config.mjs');
const config = await loadConfig({ root: path.resolve(judgeRoot) });
const status = { A: 'added', D: 'removed', M: 'modified' };
const files = git('diff', '--no-renames', '--numstat', from, to).trim().split('\n').map((row) => {
  const [additions, deletions, filename] = row.split('\t');
  const letter = git('diff', '--no-renames', '--name-status', from, to, '--', filename).trim()[0];
  const patch = git('diff', '--no-renames', from, to, '--', filename).replace(/^[^]*?(?=^@@)/m, '');
  return { filename, previousFilename: null, status: status[letter], additions: Number(additions), deletions: Number(deletions), patch };
});
const judge = (some) => integrity.evaluate({ eventName: 'pull_request', files: some, validLabels: [], labels: [] }, config);
const refused = files.map((file) => [file, judge([file])]).filter(([, result]) => result.errors.length > 0);
const lines = files.reduce((sum, file) => sum + file.additions + file.deletions, 0);
// Only bare lines on stdout: Gate reads everything after the colon as the path. The reasons go to stderr.
if (lines > config.limits.prChangedLines || files.length > config.limits.prFiles) console.log(`size-exception: ${lines}/${files.length}`);
for (const [file] of refused) console.log(`integrity-exception: ${file.filename}`);
for (const [file, result] of refused) console.error(`  ${file.filename}: ${[...new Set(result.errors.map((text) => text.replaceAll(file.filename, '').slice(0, 110)))].join(' | ')}`);
