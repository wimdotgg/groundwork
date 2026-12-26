// node probe-clean-update.mjs <checkout of epic/334>
// Shows that findCleanUpdates stops at a sync/E merge and passes a direct merge of main. Works in a temporary folder, no network.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { findCleanUpdates } = await import(pathToFileURL(path.resolve(process.argv[2], 'scripts/gate/clean-update.mjs')).href);
const repository = mkdtempSync(path.join(os.tmpdir(), 'probe-sync-'));
const git = (...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t', '-c', 'core.autocrlf=false', ...args], { cwd: repository, encoding: 'utf8' }).trim();
const commit = (name) => { writeFileSync(path.join(repository, name), name); git('add', name); git('commit', '-qm', name); };
const show = async (label) => console.log(label, JSON.stringify(await findCleanUpdates({ remoteUrl: pathToFileURL(repository).href, headSha: git('rev-parse', 'HEAD'), baseRef: 'main' })));
try {
  git('init', '-q', '-b', 'main');
  commit('a');
  git('switch', '-qc', 'epic/1'); commit('e');
  git('switch', '-q', 'main'); commit('b');
  git('switch', '-qc', 'sync/1', 'epic/1'); git('merge', '-q', '--no-ff', '-m', 'sync', 'main');
  git('switch', '-q', 'epic/1'); git('merge', '-q', '--no-ff', '-m', 'merge sync', 'sync/1');
  await show('through sync/1');
  git('switch', '-qc', 'direct', 'epic/1~1'); git('merge', '-q', '--no-ff', '-m', 'direct', 'main');
  await show('direct merge');
} finally {
  rmSync(repository, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
