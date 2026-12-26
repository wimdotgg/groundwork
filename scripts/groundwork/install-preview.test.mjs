import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { adoptionStateOf, parseAdoption } from '../lib/adoption.mjs';
import { createClient } from '../lib/github.mjs';
import { previewInstall } from './install-preview.mjs';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const TEMP = mkdtempSync(path.join(os.tmpdir(), 'gw-install-'));
after(() => rmSync(TEMP, { recursive: true, force: true }));
const DAY_1 = '2026-01-01T00:00:00Z';
const ADOPTED = '2026-02-01T00:00:00Z';
const NOW = new Date('2026-02-01T00:00:00.900Z');
const git = async (cwd, ...args) => (await promisify(execFile)('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'core.autocrlf=false', ...args], { cwd })).stdout.trim();
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
let sequence = 0;

// The real kit at a scratch tag, so a file that joins or leaves it meets these tests.
const KIT = path.join(TEMP, 'kit');
const SEED = path.join(TEMP, 'seed');
await Promise.all([git(TEMP, 'clone', '-q', '--no-tags', ROOT, KIT), git(TEMP, 'init', '-q', '-b', 'main', SEED)]);
await git(KIT, 'tag', 'v9.9.9');

async function commitFiles(shop, files) {
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(shop.dir, name)), { recursive: true });
    writeFileSync(path.join(shop.dir, name), text);
  }
  await git(shop.dir, 'add', '-A');
  await git(shop.dir, 'commit', '-qm', 'x', '--allow-empty');
  const [head, tree] = await Promise.all([git(shop.dir, 'rev-parse', 'HEAD'), git(shop.dir, 'ls-tree', '-r', '-t', 'HEAD')]);
  const row = /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/;
  return Object.assign(shop, { head, tree: tree.split('\n').map((line) => row.exec(line).groups) });
}

/** A project of its own per call, with its own decision file, so the tests can run at the same time. */
function scratchShop(files = { 'a.txt': 'a\n' }) {
  const name = `shop${sequence += 1}`;
  const dir = path.join(TEMP, name);
  cpSync(SEED, dir, { recursive: true });
  appendFileSync(path.join(dir, '.git/config'), `[remote "origin"]\n\turl = git@github.com:acme/${name}.git\n`);
  const decisions = path.join(KIT, `.artifacts/adoption/acme-${name}.json`);
  return commitFiles({ dir, target: `acme/${name}`, base: `/repos/acme/${name}`, decisions }, files);
}

const issue = (number, fields = {}) => ({ number, title: 't', state: 'open', body: `body ${number}`, created_at: DAY_1, labels: [],
  user: { login: 'x' }, parent_issue_url: 'https://api.github.com/repos/a/b/issues/1', sub_issues_summary: { total: 0 }, ...fields });
const SETUP = issue(9);
const ALL_ISSUES = '/issues?direction=asc&per_page=100&sort=created&state=all';
const TREE = '/git/trees/main?recursive=1';
const KIT_TREE = '/repos/wimdotgg/groundwork/git/trees/HEAD?recursive=1';

function world({ target, base, tree, head }, { issues = [SETUP], lists = {}, routes = {} } = {}) {
  const calls = [];
  const table = {
    '': { full_name: target, default_branch: 'main', visibility: 'public', owner: { type: 'Organization' }, description: null },
    '/branches/main': { commit: { sha: head } },
    [TREE]: { truncated: false, tree },
    [KIT_TREE]: { truncated: false, tree: [{ path: 'AGENTS.md', type: 'blob', mode: '100644', sha: 'x' }] },
    '/issues?per_page=100&state=open': issues.filter(({ state }) => state === 'open'),
    [ALL_ISSUES]: issues.slice(0, 2),
    '/issues?page=2': issues.slice(2),
    '/pulls?per_page=100&state=open': lists.pulls ?? [],
    '/labels?per_page=100': (lists.labels ?? []).map((name) => ({ name })),
    '/tags?per_page=100': (lists.tags ?? []).map((name) => ({ name })),
    ...routes,
  };
  const fetchImpl = async (url, { method }) => {
    const { pathname, search } = new URL(url);
    calls.push(method);
    const route = `${pathname}${search}`.replace(base, '');
    const headers = route === ALL_ISSUES && issues.length > 2 ? { link: `<https://api.github.com${base}/issues?page=2>; rel="next"` } : {};
    return table[route] ? Response.json(table[route], { headers }) : Response.json({ message: 'hidden' }, { status: 403 });
  };
  return { calls, client: createClient({ env: {}, token: 'unused', fetchImpl }) };
}

const install = (shop, options = {}, root = KIT) =>
  previewInstall({ target: shop.target, clone: shop.dir, issue: 9 }, { client: world(shop, options).client, root, now: NOW });
const refuses = (promise, pattern) => assert.rejects(promise, (error) => {
  assert.match(error.message, pattern);
  return true;
});

async function decided(shop, options) {
  await install(shop, options);
  return install(shop, options);
}

const bytesOf = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile())
  .map((entry) => path.join(entry.parentPath, entry.name)).sort().map((file) => [file, sha256(readFileSync(file))]);

describe('install preview', { concurrency: true }, () => {
  test('#563 AC1 refuses an unreadable list, a moved head, a changed or foreign clone and an installed project, and writes no decision file', async () => {
    const [shop, installed] = await Promise.all([scratchShop(), scratchShop({ '.github/groundwork/kit-version.txt': 'v1.0.0\n' })]);
    const answers = (routes) => install(shop, { routes });
    await Promise.all([
      refuses(answers({ [KIT_TREE]: undefined }), /Look could not read collisions/),
      refuses(answers({ [TREE]: { truncated: true, tree: [] } }), /Look could not read .*workflow files/),
      refuses(answers({ '/labels?per_page=100': undefined }), /could not read .*labels/),
      refuses(answers({ [ALL_ISSUES]: undefined }), /could not read the issues/),
      refuses(answers({ '/branches/main': { commit: { sha: 'a'.repeat(40) } } }), /does not hold a{40}.*git fetch/),
      refuses(install(installed), /already installed/),
      refuses(install({ ...shop, dir: path.join(TEMP, 'absent') }), /the clone .* is no readable git checkout/),
    ]);
    writeFileSync(path.join(shop.dir, 'new.txt'), '');
    await refuses(install(shop), /clone .*has uncommitted changes/);
    rmSync(path.join(shop.dir, 'new.txt'));
    await git(shop.dir, 'remote', 'set-url', '--push', 'origin', 'https://user:secret@github.com/evil/shop');
    await refuses(install(shop), /^(?![^]*secret)[^]*origin is not acme\/shop/);
    assert.ok(![shop, installed].some(({ decisions }) => existsSync(decisions)));
  });

  test('#563 AC1 refuses a groundwork checkout that is changed or not exactly at one release tag', async () => {
    const root = path.join(TEMP, 'other-kit');
    const [shop] = await Promise.all([scratchShop(), git(TEMP, 'clone', '-q', '--no-tags', KIT, root)]);
    await refuses(install(shop, {}, root), /not at one release tag/);
    writeFileSync(path.join(root, 'extra.txt'), '');
    await refuses(install(shop, {}, root), /groundwork checkout .* has uncommitted changes/);
  });

  test('#563 AC2 the first run writes keep for every collision with head, tag and time, once; a moved head or a broken file refuses', async () => {
    const shop = await scratchShop({ 'AGENTS.md': 'mine\n', 'scripts/verify.sh': 'x\n' });
    const first = await install(shop);
    assert.deepEqual([Object.keys(first), first.text.includes(shop.decisions)], [['text'], true]);
    assert.match(first.text, /\n {2}"scripts\/verify" \| .*"scripts\/verify\.sh".* \| keep, add-beside\n/);
    const text = readFileSync(shop.decisions, 'utf8');
    assert.deepEqual(JSON.parse(text), { schemaVersion: 1, target: shop.target, head: shop.head, kitTag: 'v9.9.9', adoptedAt: ADOPTED, issues: [],
      files: { 'AGENTS.md': 'keep', 'scripts/verify': 'keep', 'scripts/verify.cmd': 'keep' }, leaveOut: [], typeLabels: {} });
    await install(shop);
    assert.equal(readFileSync(shop.decisions, 'utf8'), text);
    for (const [from, to, pattern] of [['"AGENTS.md": "keep"', '"AGENTS.md": "keep", "AGENTS\\u002emd": "merge"', /has the key "AGENTS\.md" twice/],
      ['"leaveOut"', '"leaveout"', /needs exactly the keys/], [ADOPTED, 'today', /adoptedAt/]]) {
      writeFileSync(shop.decisions, text.replace(from, to));
      await refuses(install(shop), pattern);
    }
    writeFileSync(shop.decisions, text);
    await commitFiles(shop, {});
    await refuses(install(shop), /head .* not .*rename/);
  });

  test('#563 AC3 the baseline has every issue once, without pull requests and the setup issue', async () => {
    const shop = await scratchShop();
    const issues = [issue(12, { state: 'closed', body: null }), SETUP, issue(3, { type: { name: 'Bug' } }), issue(4, { pull_request: {} }),
      issue(5, { labels: [{ name: 'type:bug' }] })];
    const { baseline, plan } = await decided(shop, { issues });
    const rows = [[3, 'body 3'], [5, 'body 5'], [12, '']].map(([number, body]) => `    {"number":${number},"bodySha256":"${sha256(body)}"}`);
    assert.equal(baseline, `{\n  "schemaVersion": 1,\n  "adoptedAt": "${ADOPTED}",\n  "issues": [\n${rows.join(',\n')}\n  ]\n}\n`);
    assert.equal(plan.entries.find((entry) => entry.path === '.github/groundwork/adoption.json').content, baseline);
    assert.deepEqual([...parseAdoption(baseline).baselined], [3, 5, 12]);
    const newest = issue(30, { created_at: '2026-03-01T00:00:00Z' });
    const skewed = await decided(await scratchShop(), { issues: [SETUP, newest] });
    assert.equal(adoptionStateOf(parseAdoption(skewed.baseline), newest), 'baselined');
  });

  test('#563 AC3 a baseline above 1 MB refuses', async () => {
    const shop = await scratchShop();
    const issues = [SETUP, ...Array.from({ length: 12000 }, (_, index) => issue(index + 10, { state: 'closed' }))];
    await refuses(install(shop, { issues }), /baseline .*1 MB/);
    assert.ok(!existsSync(shop.decisions));
  });

  test('#563 AC4 sends only GET, leaves the clone byte for byte alone and runs no hook, filter or monitor of it', async () => {
    const shop = await scratchShop({ '.gitattributes': '*.txt filter=spy\n', 'a.txt': 'a\n' });
    const mark = path.join(TEMP, 'ran').replaceAll('\\', '/');
    writeFileSync(path.join(TEMP, 'post-index-change'), `#!/bin/sh\ntouch '${mark}'\n`, { mode: 0o755 });
    const spies = { 'filter.spy.clean': `touch '${mark}'; cat`, 'core.fsmonitor': `touch '${mark}'; false`, 'core.hooksPath': TEMP };
    for (const [key, value] of Object.entries(spies)) await git(shop.dir, 'config', key, value);
    // Same bytes at a new time, so git has to read the file again.
    utimesSync(path.join(shop.dir, 'a.txt'), NOW, NOW);
    const before = bytesOf(shop.dir);
    const { client, calls } = world(shop);
    for (let turn = 0; turn < 2; turn += 1) await previewInstall({ target: shop.target, clone: shop.dir, issue: 9 }, { client, root: KIT, now: NOW });
    assert.deepEqual(bytesOf(shop.dir), before);
    assert.deepEqual([existsSync(mark), ...new Set(calls)], [false, 'GET']);
  });
});
