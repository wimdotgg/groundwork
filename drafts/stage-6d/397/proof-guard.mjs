// node proof-guard.mjs CHECKOUT: what kit-update does with an update that drops the old workflows in a project without
// .github/groundwork/gate-cutover.json. Throwaway projects in the temp folder, a fixture client, no network.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [checkout] = process.argv.slice(2);
if (!checkout) throw new Error('usage: node proof-guard.mjs CHECKOUT');
const load = (file) => import(pathToFileURL(path.resolve(checkout, file)).href);
const [{ run }, { createFixtureClient }, { withoutGroundworkOnlyKeys }] = await Promise.all(['scripts/kit-update.mjs', 'scripts/lib/github.mjs', 'scripts/lib/config.mjs'].map(load));
const config = withoutGroundworkOnlyKeys(JSON.parse(await readFile(path.join(checkout, '.github/groundwork/config.json'), 'utf8')));

const [OLD_TAG, NEW_TAG] = ['v1.0.0', 'v1.1.0'];
const WORKFLOWS = ['.github/workflows/pr-metadata.yml', '.github/workflows/protected-labels.yml'];
const CHECK_RESULTS = 'scripts/ci/check-results.mjs';
const KEPT = { 'scripts/lib/a.mjs': 'a\n' };
const CONTROL = `/repos/${config.org}/${config.controlRepo}`;
const reply = (status, data = {}) => ({ status, data, headers: {} });
const blobSha = (text) => createHash('sha1').update(`blob ${Buffer.byteLength(text)}\0${text}`).digest('hex');

function tagRoutes(tag, commit, files) {
  const tree = Object.entries(files).map(([file, text]) => ({ path: file, mode: '100644', type: 'blob', sha: blobSha(text) }));
  const blobs = Object.values(files).map((text) => [`GET ${CONTROL}/git/blobs/${blobSha(text)}`, reply(200, { content: Buffer.from(text).toString('base64') })]);
  return {
    [`GET ${CONTROL}/git/ref/tags/${tag}`]: reply(200, { object: { type: 'commit', sha: commit } }),
    [`GET ${CONTROL}/git/trees/${commit}?recursive=1`]: reply(200, { truncated: false, tree }),
    ...Object.fromEntries(blobs),
  };
}

const oldKit = { ...KEPT, ...Object.fromEntries([...WORKFLOWS, CHECK_RESULTS].map((file) => [file, `old ${file}\n`])) };
// No route for an issue: without the record nothing past it may be asked.
const client = () => createFixtureClient({
  'GET /repos/acme/shop': reply(200, { full_name: 'acme/shop' }),
  'GET /repos/acme/shop/contents/.github/groundwork/kept-files.json': reply(404),
  'GET /repos/acme/shop/contents/.github/groundwork/gate-cutover.json': reply(404),
  ...tagRoutes(OLD_TAG, 'c'.repeat(40), oldKit),
  ...tagRoutes(NEW_TAG, 'd'.repeat(40), KEPT),
});

async function attempt(label, { held, allowDeletions }) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'proof-guard-'));
  const git = (args) => execFileSync('git', ['-C', root, '-c', 'user.name=t', '-c', 'user.email=t@example.com', ...args], { encoding: 'utf8' });
  const files = { '.github/groundwork/config.json': JSON.stringify(config), '.github/groundwork/kit-version.txt': `${OLD_TAG}\n`, ...KEPT, ...Object.fromEntries(held.map((file) => [file, oldKit[file]])) };
  try {
    for (const [file, text] of Object.entries(files)) {
      await mkdir(path.dirname(path.join(root, file)), { recursive: true });
      await writeFile(path.join(root, file), text);
    }
    git(['init', '-q', '-b', 'issue/5']);
    git(['add', '-A']);
    git(['commit', '-q', '-m', 'project']);
    const publish = async (args) => (args[1] === 'commit' ? git(args.slice(1)) : '');
    const outcome = await run({ root, tag: NEW_TAG, client: client(), git: async (args) => git(args), publish, repository: async () => ({ owner: 'acme', repo: 'shop' }), allowDeletions })
      .then((result) => `updated, deleted: ${(result.deleted ?? []).join(', ') || 'nothing'}`, (error) => error.message);
    console.log(`\n${label}\n  ${outcome.replaceAll('\n', '\n  ')}\n  still there: ${held.filter((file) => existsSync(path.join(root, file))).join(', ') || 'none of the old files'}`);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}

await attempt('1. both workflows, no record, no flag', { held: WORKFLOWS, allowDeletions: false });
await attempt('2. both workflows, no record, --allow-deletions', { held: WORKFLOWS, allowDeletions: true });
await attempt('3. neither file nor check-results, no record, no flag', { held: [], allowDeletions: false });
await attempt('4. no workflows but check-results, as an install leaves a project, no record, no flag', { held: [CHECK_RESULTS], allowDeletions: false });
