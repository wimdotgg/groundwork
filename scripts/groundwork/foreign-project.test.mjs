import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { ADOPTION_FILE } from '../lib/adoption.mjs';
import { loadConfig } from '../lib/config.mjs';
import { buildBootstrapTree, contentPaths } from './bootstrap-tree.mjs';
import { planInstall } from './install-tree.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const PROJECT = mkdtempSync(path.join(os.tmpdir(), 'gw-foreign-'));
after(() => rmSync(PROJECT, { recursive: true, force: true }));

const OURS = await loadConfig({ root: ROOT });
// A personal account, and another value than ours for every key; the first test names a key that is not varied.
const FOREIGN_CONFIG = {
  schemaVersion: 1, org: 'mona', controlRepo: 'kit',
  accounts: { owner: 'mona', agent: 'mona-agent[bot]' },
  apps: { admin: 'mona-admin', agent: 'mona-agent', release: 'mona-release' },
  trustedAuthors: [{ actor: 'owner', scope: 'any' }, { actor: 'hubot', scope: 'any' }],
  labelActors: { shipit: 'owner' }, issueTypeLabels: { Defect: 'Bug' }, legacyEpics: [3, 9],
  checks: { required: ['mona / build'] }, dependency: { majorApproval: 'off' }, protected: ['src/'], deploy: 'scripts',
  limits: Object.fromEntries(Object.entries(OURS.limits).map(([key, limit]) => [key, limit + 37])),
  staleHours: 9, failureAttempts: 5, sizeExcludeGlobs: ['vendor/**'], generatedGlobs: ['gen/**'],
  testIntegrity: { testGlobs: ['spec/**'], testDeclarationPatterns: ['^spec '], suppressionPatterns: ['^ignore '], thresholdGlobs: ['limits.json'] },
};
const MOST_ISSUES = 999;
const FOREIGN_ADOPTION = { schemaVersion: 1, adoptedAt: '2099-01-01T00:00:00Z',
  issues: Array.from({ length: MOST_ISSUES }, (_, index) => ({ number: index + 1, bodySha256: 'a'.repeat(64) })) };
const OWN_WORKFLOW = 'name: own\non: push\njobs:\n  own:\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./release.sh\n';
// Its own release workflow is what keeps all our release files out.
const KEPT_FILES = { '.github/CODEOWNERS': '* @mona\n', '.github/pull_request_template.md': '## What changed\n', '.github/workflows/release-please.yml': OWN_WORKFLOW };
// We have an admin-run.yml that no project gets, so theirs collides with nothing.
const PROJECT_FILES = { ...KEPT_FILES, '.github/workflows/admin-run.yml': OWN_WORKFLOW, '.github/groundwork/config.json': JSON.stringify(FOREIGN_CONFIG), [ADOPTION_FILE]: JSON.stringify(FOREIGN_ADOPTION) };
// Its many Git processes take minutes on Windows, so only CI, where a merge is decided, runs it here.
const SLOW = 'scripts/kit-update.test.mjs';
const LEFT_OUT = process.env.CI ? [] : [SLOW];
// Their keys are names of labels, not settings.
const LABEL_MAPS = ['labelActors', 'issueTypeLabels'];

const git = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t.invalid', '-c', 'core.autocrlf=false', ...args], { cwd, encoding: 'utf8' });
const isSection = (key, value) => typeof value === 'object' && !Array.isArray(value) && !LABEL_MAPS.includes(key);

function unvaried(ours, theirs, parent = '') {
  return Object.entries(ours).flatMap(([key, value]) => {
    if (!Object.hasOwn(theirs, key)) return [`${parent}${key}`];
    if (isSection(key, value)) return unvaried(value, theirs[key], `${parent}${key}.`);
    return isDeepStrictEqual(value, theirs[key]) ? [`${parent}${key}`] : [];
  });
}

function writeInto(file, write) {
  const target = path.join(PROJECT, file);
  mkdirSync(path.dirname(target), { recursive: true });
  write(target);
}

/** The install of this checkout into a project with its own release workflow, CODEOWNERS and PR template. Returns its test files. */
function installProject() {
  const kit = git(ROOT, 'ls-files', '-s', '-z').split('\0').filter(Boolean)
    .map((line) => /^(?<mode>\d+) (?<sha>\w+) \d\t(?<path>.*)$/s.exec(line).groups);
  const kitTexts = Object.fromEntries(contentPaths(kit).map((file) => [file, readFileSync(path.join(ROOT, file), 'utf8').replaceAll('\r\n', '\n')]));
  const tree = buildBootstrapTree({ entries: kit, contents: kitTexts, org: OURS.org, controlRepo: OURS.controlRepo, repo: 'shop', description: 'shop',
    tag: 'v9.9.9', tagSha: 'a'.repeat(40) });
  const kept = Object.keys(KEPT_FILES);
  const { entries } = planInstall({ kit: tree, kitTexts,
    target: { entries: kept.map((file) => ({ path: file, type: 'blob', mode: '100644', sha: 'f'.repeat(40) })), texts: {}, tags: [], labels: [] },
    decisions: { files: Object.fromEntries(kept.map((file) => [file, 'keep'])), leaveOut: [], typeLabels: {} } });
  const sources = new Map(kit.map(({ sha, path: file }) => [sha, path.join(ROOT, file)]));
  for (const { path: file, sha, content } of entries) writeInto(file, (target) => (content === undefined ? copyFileSync(sources.get(sha), target) : writeFileSync(target, content)));
  for (const [file, text] of Object.entries(PROJECT_FILES)) writeInto(file, (target) => writeFileSync(target, text));
  git(PROJECT, 'init', '-q', '-b', 'main');
  git(PROJECT, 'add', '-A');
  git(PROJECT, 'commit', '-qm', 'install');
  return entries.map((entry) => entry.path).filter((file) => file.endsWith('.test.mjs'));
}

const SHIPPED_TESTS = installProject();

test('#638 the foreign config has another value than ours for every key', async () => {
  assert.deepEqual(unvaried(OURS, await loadConfig({ root: PROJECT })), ['schemaVersion']);
});

test('#638 every test that a project gets passes in a project with other settings, issues, code owners and releases', (t) => {
  const files = SHIPPED_TESTS.filter((file) => !LEFT_OUT.includes(file));
  // Inherited, it would turn the runner below into a part of this test run.
  const { NODE_TEST_CONTEXT: _context, ...env } = process.env;
  // Half the processors: the rest of the suite runs at the same time.
  const workers = Math.max(1, Math.floor(os.availableParallelism() / 2));
  const { status, stdout, stderr, error } = spawnSync(process.execPath, ['--test', '--test-reporter=tap', `--test-concurrency=${workers}`, ...files], { cwd: PROJECT, env, encoding: 'utf8', maxBuffer: Infinity });
  const output = stdout ?? '';
  const count = Number(/^# tests (\d+)$/m.exec(output)?.[1] ?? 0);
  // First, so that a failing run names what it left out as well.
  t.diagnostic(`ran ${count} tests of the project, left out ${LEFT_OUT.join(', ') || 'none'}`);
  assert.ifError(error);
  assert.equal(files.length, SHIPPED_TESTS.length - LEFT_OUT.length, 'a left-out file is not shipped any more');
  const failed = [...output.matchAll(/^not ok .*(?:\n .*)*/gm)].map(([block]) => block);
  assert.deepEqual([failed, status], [[], 0], stderr || undefined);
  assert.notEqual(count, 0, 'no test ran');
  assert.match(output, /^ *# not checked here: .*release-please\.yml/m, 'a check that asserts nothing says so');
});
