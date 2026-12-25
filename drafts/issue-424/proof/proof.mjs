#!/usr/bin/env node
// Proof for #424: runs scripts/kit-update.mjs `run()` on real scratch git projects against a release served from the
// local repository (old tag v0.11.1 = real git objects, new tag v0.12.0 = commit f0bdd61 plus in-memory edits).
// usage: node proof.mjs --script <abs path to kit-update.mjs> [--only id,id] [--keep]
import { execFile, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmod, cp, lstat, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '../../..');
const TMP_ROOT = path.join(HERE, 'tmp');
const OLD_TAG = 'v0.11.1';
const NEW_TAG = 'v0.12.0';
const NEW_BASE_REV = 'f0bdd61';
const NEW_COMMIT = 'e'.repeat(40);
const BRANCH = 'issue/424';
const MAX_BUFFER = 512 * 1024 * 1024;
const POOL_SIZE = 2;
const REGULAR = '100644';
const EXECUTABLE = '100755';
const SETUP_SKILL = '.claude/skills/groundwork-setup/SKILL.md';
const NEW_KIT_FILE = 'scripts/lib/new-kit-file.mjs';
const CHANGED_SKILL = '.claude/skills/groundwork-worker/SKILL.md';
const EDITED_KIT_FILES = ['scripts/agent/claim.mjs', '.github/pull_request_template.md', '.github/workflows/ci.yml'];
const PROJECT_IGNORES = ['.claude/skills/groundwork-setup/', 'scripts/lib/local-tool.mjs', 'scripts/agent/local-tool.mjs', '.claude/skills/my-skill/', '.claude/skills/groundwork-worker/local.md'];
const CONFIG_PATH = '.github/groundwork/config.json';
const KIT_VERSION_PATH = '.github/groundwork/kit-version.txt';
const GROUNDWORK_KEYS = ['legacyEpics', 'checks'];
const NEW_LEGACY_EPICS = [334];
const NEW_CHECKS = { lint: 'npm run lint' };

// ---------- small helpers ----------

const sha256 = (buffer) => createHash('sha256').update(buffer).digest('hex');
const blobSha = (buffer) => createHash('sha1').update(`blob ${buffer.length}\0`).update(buffer).digest('hex');
const toLf = (buffer) => Buffer.from(buffer.toString('latin1').replace(/\r\n/g, '\n'), 'latin1');
const toCrlf = (buffer) => (buffer.includes(0) ? buffer : Buffer.from(buffer.toString('latin1').replace(/\r?\n/g, '\r\n'), 'latin1'));
const asBuffer = (content) => (Buffer.isBuffer(content) ? content : Buffer.from(content));
const short = (hash) => (hash ?? '-').slice(0, 8);
const oneLine = (text) => String(text).replace(/\s*\r?\n\s*/g, ' | ');
const sameList = (left, right) => JSON.stringify(left) === JSON.stringify(right);

async function gitIn(cwd, args) {
  return (await execFileAsync('git', args, { cwd, maxBuffer: MAX_BUFFER })).stdout;
}

function parseArgs(argv) {
  const options = { script: null, only: null, keep: false };
  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--script') options.script = argv[(index += 1)];
    else if (argv[index] === '--only') options.only = argv[(index += 1)].split(',');
    else if (argv[index] === '--keep') options.keep = true;
    else throw new Error(`unknown argument ${argv[index]}`);
  }
  if (!options.script || !path.isAbsolute(options.script)) throw new Error('usage: node proof.mjs --script <abs path to kit-update.mjs> [--only id,id] [--keep]');
  return options;
}

// ---------- release fixture from real git objects ----------

async function listTree(rev) {
  const output = await gitIn(REPO, ['ls-tree', '-r', '-z', rev]);
  return output.split('\0').filter(Boolean).map((record) => {
    const tab = record.indexOf('\t');
    const [mode, type, sha] = record.slice(0, tab).split(' ');
    return { path: record.slice(tab + 1), mode, type, sha };
  });
}

async function readBlobs(shas) {
  const unique = [...new Set(shas)];
  const child = spawn('git', ['-C', REPO, 'cat-file', '--batch'], { stdio: ['pipe', 'pipe', 'inherit'] });
  const chunks = [];
  child.stdout.on('data', (chunk) => chunks.push(chunk));
  const closed = new Promise((resolve, reject) => {
    child.on('error', reject);
    child.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`git cat-file exited ${code}`))));
  });
  child.stdin.end(`${unique.join('\n')}\n`);
  await closed;
  const output = Buffer.concat(chunks);
  const blobs = new Map();
  let offset = 0;
  for (const requested of unique) {
    const newline = output.indexOf(0x0a, offset);
    const [sha, type, size] = output.subarray(offset, newline).toString().split(' ');
    if (type !== 'blob') throw new Error(`cat-file ${requested}: ${type}`);
    blobs.set(sha, Buffer.from(output.subarray(newline + 1, newline + 1 + Number(size))));
    offset = newline + 1 + Number(size) + 1;
  }
  return blobs;
}

const isRegular = (entry) => entry.type === 'blob' && [REGULAR, EXECUTABLE].includes(entry.mode);

async function buildReleases(scriptPath) {
  const oldCommit = (await gitIn(REPO, ['rev-parse', `${OLD_TAG}^{commit}`])).trim();
  const oldEntries = await listTree(OLD_TAG);
  const newEntries = await listTree(NEW_BASE_REV);
  const blobs = await readBlobs([...oldEntries, ...newEntries].filter(isRegular).map((entry) => entry.sha));
  const oldFiles = new Map(oldEntries.filter(isRegular).map((entry) => [entry.path, entry]));
  const newFiles = new Map(newEntries.filter(isRegular).map((entry) => [entry.path, entry]));
  const notes = [];

  const setFile = (filePath, content, mode = REGULAR) => {
    const buffer = asBuffer(content);
    const entry = { path: filePath, mode: newFiles.get(filePath)?.mode ?? mode, type: 'blob', sha: blobSha(buffer) };
    blobs.set(entry.sha, buffer);
    newFiles.set(filePath, entry);
  };
  const editNew = (filePath, edit) => {
    if (!newFiles.has(filePath)) return notes.push(`new tree lacks ${filePath}: not edited`);
    setFile(filePath, edit(blobs.get(newFiles.get(filePath).sha).toString('utf8')));
  };
  const comment = (filePath) => (filePath.endsWith('.mjs') ? `// release ${NEW_TAG}\n` : filePath.endsWith('.md') ? `<!-- release ${NEW_TAG} -->\n` : `# release ${NEW_TAG}\n`);

  const scriptFolder = path.dirname(scriptPath);
  setFile('scripts/kit-update.mjs', await readFile(scriptPath));
  const testPath = path.join(scriptFolder, 'kit-update.test.mjs');
  await readFile(testPath).then((text) => setFile('scripts/kit-update.test.mjs', text), () => notes.push(`no ${testPath}: test file not in the new tree`));

  const removedLib = ['scripts/lib/markdown.mjs', 'scripts/lib/trust.mjs', 'scripts/lib/ci.mjs'].find((candidate) => oldFiles.has(candidate) && newFiles.has(candidate));
  if (!removedLib) throw new Error('no scripts/lib file present in both trees to remove');
  newFiles.delete(removedLib);
  setFile(NEW_KIT_FILE, 'export const addedByRelease = true;\n');
  for (const filePath of [CHANGED_SKILL, ...EDITED_KIT_FILES, 'CLAUDE.md', 'AGENTS.md']) editNew(filePath, (text) => `${text}${text.endsWith('\n') ? '' : '\n'}${comment(filePath)}`);
  editNew('.claude/settings.json', (text) => `${JSON.stringify({ ...JSON.parse(text), 'x-release': NEW_TAG }, null, 2)}\n`);
  editNew(CONFIG_PATH, (text) => `${JSON.stringify({ ...JSON.parse(text), legacyEpics: NEW_LEGACY_EPICS, checks: NEW_CHECKS }, null, 2)}\n`);

  const oldConfig = JSON.parse(blobs.get(oldFiles.get(CONFIG_PATH).sha).toString('utf8'));
  return {
    oldCommit,
    oldFiles,
    newFiles,
    blobs,
    notes,
    removedLib,
    oldConfig,
    commits: { [OLD_TAG]: oldCommit, [NEW_TAG]: NEW_COMMIT },
    treeFor: (commit) => (commit === oldCommit ? oldFiles : newFiles),
  };
}

function releaseClient(releases, { org, controlRepo }) {
  const base = `/repos/${org}/${controlRepo}/git/`;
  const reply = (data) => ({ status: 200, data, headers: {} });
  return {
    async request(method, requestPath, { okStatuses = [] } = {}) {
      const notFound = () => {
        if (okStatuses.includes(404)) return { status: 404, data: {}, headers: {} };
        throw new Error(`fixture client has no route ${method} ${requestPath}`);
      };
      if (method !== 'GET' || !requestPath.startsWith(base)) return notFound();
      const [kind, ...rest] = requestPath.slice(base.length).split('/');
      const name = decodeURIComponent(rest.join('/'));
      if (kind === 'ref') {
        const tag = name.replace(/^tags\//, '');
        const sha = releases.commits[tag];
        return sha ? reply({ object: { type: 'commit', sha } }) : notFound();
      }
      if (kind === 'trees') {
        const files = releases.treeFor(name);
        return reply({ truncated: false, tree: [...files.values()].map(({ path: entryPath, mode, type, sha }) => ({ path: entryPath, mode, type, sha })) });
      }
      if (kind === 'blobs' && releases.blobs.has(name)) return reply({ content: releases.blobs.get(name).toString('base64') });
      return notFound();
    },
  };
}

// The shipped config loader rejects GROUNDWORK_KEYS (scripts/lib is not part of #424; #382 adds them), so the merge of
// a project's own values is only reachable with a scratch copy of the script whose loader accepts them.
async function loadWithOwnKeysAccepted(scriptPath, runDir) {
  const folder = path.join(runDir, 'loader-accepts-own-keys');
  await cp(path.join(path.dirname(scriptPath), 'lib'), path.join(folder, 'lib'), { recursive: true });
  await cp(scriptPath, path.join(folder, 'kit-update.mjs'));
  const configPath = path.join(folder, 'lib/config.mjs');
  const source = await readFile(configPath, 'utf8');
  const filter = '!TOP_LEVEL_KEYS.includes(key)';
  if (!source.includes(filter)) throw new Error('config.mjs has no unknown-key filter to widen');
  await writeFile(configPath, source.replace(filter, `![...TOP_LEVEL_KEYS, ${GROUNDWORK_KEYS.map((key) => `'${key}'`).join(', ')}].includes(key)`));
  return import(pathToFileURL(path.join(folder, 'kit-update.mjs')).href);
}

// ---------- bootstrap of a v0.11.1 project ----------

async function projectFilesFromBootstrap(releases, config) {
  const worktreeModule = path.join(REPO, 'scripts/groundwork/bootstrap-tree.mjs');
  const { buildBootstrapTree, contentPaths } = await import(pathToFileURL(worktreeModule).href);
  const entries = [...releases.oldFiles.values()].map(({ path: entryPath, mode, sha }) => ({ path: entryPath, mode, sha }));
  const contents = {};
  for (const entryPath of contentPaths(entries)) contents[entryPath] = releases.blobs.get(releases.oldFiles.get(entryPath).sha).toString('utf8');
  const tree = buildBootstrapTree({ entries, contents, org: config.org, controlRepo: config.controlRepo, repo: 'scratch', description: 'scratch project', tag: OLD_TAG, tagSha: releases.oldCommit });
  return tree.map((entry) => ({ path: entry.path, mode: entry.mode, content: entry.content === undefined ? releases.blobs.get(entry.sha) : Buffer.from(entry.content) }));
}

async function projectFilesFromRules(releases, kitModule) {
  const keep = (filePath) => kitModule.isKitPath(filePath) || kitModule.UNMODIFIED_ONLY_PATHS.includes(filePath) || kitModule.CREATE_ONLY_PATHS.includes(filePath)
    || filePath.startsWith('.github/groundwork/') || filePath === '.github/workflows/ci.yml' || filePath === '.gitignore';
  const files = [...releases.oldFiles.values()].filter((entry) => keep(entry.path)).map((entry) => ({ path: entry.path, mode: entry.mode, content: releases.blobs.get(entry.sha) }));
  return [...files.filter((file) => file.path !== KIT_VERSION_PATH), { path: KIT_VERSION_PATH, mode: REGULAR, content: Buffer.from(`${OLD_TAG}\n`) }];
}

// ---------- scenario context ----------

class Scenario {
  constructor(id, title) {
    this.id = id;
    this.title = title;
    this.lines = [];
    this.results = [];
  }

  log(text) {
    this.lines.push(text);
  }

  check(name, condition, detail = '') {
    const ok = Boolean(condition);
    this.results.push(ok);
    this.log(`  ${ok ? 'PASS' : 'FAIL'}: ${name}${ok || detail === '' ? '' : ` -- ${detail}`}`);
    return ok;
  }

  get failed() {
    return this.results.includes(false);
  }
}

async function listing(root) {
  const lines = async (args) => (await gitIn(root, args)).split('\0').filter(Boolean);
  const tracked = await lines(['ls-files', '-z']);
  const untracked = await lines(['ls-files', '-z', '--others', '--exclude-standard']);
  const ignored = await lines(['ls-files', '-z', '--others', '--ignored', '--exclude-standard']);
  const classes = new Map();
  for (const [klass, paths] of [['ignored', ignored], ['untracked', untracked], ['tracked', tracked]]) for (const entry of paths) classes.set(entry, klass);
  const entries = [...classes.entries()].sort(([left], [right]) => (left < right ? -1 : 1));
  const map = new Map();
  for (let start = 0; start < entries.length; start += 32) {
    await Promise.all(entries.slice(start, start + 32).map(async ([filePath, klass]) => {
      const record = { klass, sha: 'MISSING', buffer: null };
      try {
        const stats = await lstat(path.join(root, filePath));
        if (stats.isFile()) {
          const buffer = await readFile(path.join(root, filePath));
          record.sha = sha256(buffer);
          if (klass !== 'tracked') record.buffer = buffer;
        } else record.sha = stats.isSymbolicLink() ? 'SYMLINK' : 'NOT-A-FILE';
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
      }
      map.set(filePath, record);
    }));
  }
  return map;
}

function diffListings(before, after) {
  const diffs = [];
  for (const filePath of new Set([...before.keys(), ...after.keys()])) {
    const [was, is] = [before.get(filePath), after.get(filePath)];
    if (!was) diffs.push({ path: filePath, kind: 'added', was, is });
    else if (!is) diffs.push({ path: filePath, kind: 'removed', was, is });
    else if (was.sha !== is.sha) diffs.push({ path: filePath, kind: 'modified', was, is });
    else if (was.klass !== is.klass) diffs.push({ path: filePath, kind: 'class', was, is });
  }
  return diffs.sort((left, right) => (left.path < right.path ? -1 : 1));
}

function describeDiff({ path: filePath, kind, was, is }) {
  const mark = { added: '+', removed: '-', modified: '~', class: '=' }[kind];
  return `    ${mark} ${filePath}  ${was ? `${was.klass} ${short(was.sha)}` : 'absent'} -> ${is ? `${is.klass} ${short(is.sha)}` : 'absent'}`;
}

// ---------- projects ----------

async function makeProject(scenario, context, { crlf = false } = {}) {
  const root = path.join(context.runDir, scenario.id);
  const remote = `${root}-remote`;
  await mkdir(root, { recursive: true });
  const git = (args) => gitIn(root, args);
  await git(['init', '-q', '-b', BRANCH]);
  await writeFile(path.join(root, '.git/config'), [
    '[user]\n\tname = Kit Proof\n\temail = kit-proof@example.com',
    '[commit]\n\tgpgsign = false',
    `[core]\n\tautocrlf = ${crlf}\n\texcludesFile = ${path.join(context.runDir, 'empty-ignore').replaceAll('\\', '/')}\n\tlongpaths = true`,
    '',
  ].join('\n'), { flag: 'a' });

  const project = {
    root,
    remote,
    crlf,
    failCommit: false,
    git,
    abs: (filePath) => path.join(root, filePath),
    async write(filePath, content, mode = REGULAR) {
      const buffer = asBuffer(content);
      const target = path.join(root, filePath);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, crlf && filePath !== '.gitignore' ? toCrlf(buffer) : buffer);
      if (mode === EXECUTABLE) await chmod(target, 0o755);
    },
    read: (filePath) => readFile(path.join(root, filePath)),
    async append(filePath, text) {
      await project.write(filePath, Buffer.concat([await project.read(filePath), Buffer.from(text)]));
    },
    async exists(filePath) {
      return lstat(path.join(root, filePath)).then(() => true, () => false);
    },
    async commitAll(message) {
      await git(['add', '-A']);
      await git(['commit', '-q', '-m', message]);
      await git(['push', '-q', 'origin', BRANCH]);
    },
    head: async () => (await git(['rev-parse', 'HEAD'])).trim(),
    async publish(args) {
      if (args[1] === 'commit' && project.failCommit) throw new Error('git commit failed: simulated hook rejection');
      return git(args.slice(1));
    },
  };

  for (const file of context.projectFiles) await project.write(file.path, file.path === '.gitignore' ? Buffer.concat([file.content, Buffer.from(`\n# project\n${PROJECT_IGNORES.join('\n')}\n`)]) : file.content, file.mode);
  await git(['add', '-A']);
  for (const file of context.projectFiles.filter((entry) => entry.mode === EXECUTABLE)) await git(['update-index', '--chmod=+x', '--', file.path]);
  await git(['commit', '-q', '-m', 'project']);
  await execFileAsync('git', ['init', '-q', '--bare', remote]);
  await git(['remote', 'add', 'origin', remote]);
  await git(['push', '-q', '-u', 'origin', BRANCH]);
  const status = (await git(['status', '--porcelain', '--untracked-files=all'])).trim();
  if (status !== '') throw new Error(`fixture project ${scenario.id} is not clean after setup:\n${status}`);
  return project;
}

// ---------- one update with the general checks ----------

function matchesTag(context, filePath, buffer) {
  const candidates = [buffer, toLf(buffer)].map(blobSha);
  return [context.releases.oldFiles, context.releases.newFiles].some((files) => candidates.includes(files.get(filePath)?.sha));
}

async function isAncestor(project, ancestor, descendant) {
  return project.git(['merge-base', '--is-ancestor', ancestor, descendant]).then(() => true, () => false);
}

async function update(scenario, context, project, { tag = NEW_TAG, failCommit = false } = {}) {
  const number = scenario.updates = (scenario.updates ?? 0) + 1;
  const before = await listing(project.root);
  const headBefore = await project.head();
  project.failCommit = failCommit;
  let result;
  let error;
  try {
    result = await context.kitUpdate.run({
      root: project.root,
      tag,
      client: context.client,
      git: (args) => project.git(args),
      publish: (args) => project.publish(args),
    });
  } catch (caught) {
    error = caught;
  }
  project.failCommit = false;
  const after = await listing(project.root);
  const headAfter = await project.head();
  const diffs = diffListings(before, after);
  const rec = { number, tag, result, error, before, after, diffs, headBefore, headAfter };

  scenario.log(`  update ${number} (${tag}${failCommit ? ', commit fails' : ''}):`);
  if (error) {
    const detail = error instanceof AggregateError ? ` [AggregateError of ${error.errors.length}]` : '';
    scenario.log(`    error: ${error.constructor.name}${detail}: ${oneLine(error.message)}`);
    if (error.cause) scenario.log(`    cause: ${oneLine(error.cause.message ?? error.cause)}`);
  } else {
    scenario.log(`    outcome: ok tag=${result.tag}`);
    scenario.log(`    changed (${result.changed.length}): ${result.changed.join(', ') || '(none)'}`);
    scenario.log(`    skipped (${result.skipped.length}): ${result.skipped.join(', ') || '(none)'}`);
    scenario.log(`    notices: ${result.notices === undefined ? '(key missing)' : result.notices.length === 0 ? '(none)' : ''}`);
    for (const notice of result.notices ?? []) scenario.log(`      - ${oneLine(notice)}`);
  }
  scenario.log(`    HEAD ${short(headBefore)} -> ${short(headAfter)}; listing differences (${diffs.length}):`);
  for (const diff of diffs) scenario.log(describeDiff(diff));
  await generalChecks(scenario, context, project, rec);
  return rec;
}

async function generalChecks(scenario, context, project, rec) {
  const label = `update ${rec.number}`;
  const changed = new Set(rec.result?.changed ?? []);
  const outside = rec.diffs.filter((diff) => !changed.has(diff.path));
  scenario.check(`${label} G1: no file outside \`changed\` differs`, outside.length === 0, outside.map((diff) => `${diff.kind} ${diff.path}`).join(', '));

  const ancestor = await isAncestor(project, rec.headBefore, rec.headAfter);
  const lost = rec.diffs.filter((diff) => ['removed', 'modified'].includes(diff.kind) && diff.was.klass !== 'tracked');
  const unrecoverable = lost.filter((diff) => diff.was.buffer === null || !matchesTag(context, diff.path, diff.was.buffer));
  scenario.check(`${label} G2: every lost or changed file was in Git or had content of a tag`, ancestor && unrecoverable.length === 0,
    `${ancestor ? '' : 'HEAD before is no ancestor of HEAD after; '}${unrecoverable.map((diff) => `${diff.kind} ${diff.was.klass} ${diff.path}`).join(', ')}`);

  const status = (await project.git(['status', '--porcelain', '--untracked-files=all'])).trim();
  scenario.check(`${label} G3: working tree clean afterwards`, status === '', oneLine(status));

  if (rec.error) {
    scenario.check(`${label} G4: failed update left HEAD and every file as before`, rec.headBefore === rec.headAfter && rec.diffs.length === 0, `${rec.diffs.length} differences`);
    return;
  }
  const phantom = [...changed].filter((filePath) => !rec.diffs.some((diff) => diff.path === filePath));
  scenario.check(`${label} G4: every \`changed\` file differs`, phantom.length === 0, phantom.join(', '));
  if (rec.result.changed.length === 0) {
    scenario.check(`${label} G5: equal-tag result is exactly { ok, tag, changed: [], skipped: [] }`, sameList(Object.keys(rec.result), ['ok', 'tag', 'changed', 'skipped']) && rec.result.ok === true, JSON.stringify(rec.result));
    return;
  }
  const notices = rec.result.notices;
  const wellFormed = Array.isArray(notices) && sameList(notices, [...notices].sort()) && notices.every((notice) => /^\S[^\n]*?: [^\n]+; [^\n]+$/.test(notice));
  scenario.check(`${label} G5: \`notices\` is a sorted array of "<path>: <what>; <what to do>" lines`, wellFormed, JSON.stringify(notices));
}

const hasNotice = (rec, filePath) => (rec.result?.notices ?? []).some((notice) => notice.startsWith(`${filePath}: `));
const onlyConfigNotices = (notices = []) => notices.length > 0 && notices.every((notice) => notice.startsWith(`${CONFIG_PATH}: `)) && GROUNDWORK_KEYS.every((key) => notices.join(' ').includes(key));
const noopUpdate = async (scenario, context, project) => {
  const rec = await update(scenario, context, project);
  scenario.check('update 2: rerun on the new tag succeeds', rec.result?.ok === true && rec.result.changed.length === 0 && rec.diffs.length === 0, rec.error?.message ?? JSON.stringify(rec.result));
  return rec;
};

// ---------- scenarios ----------

const scenarios = [
  {
    id: 'clean',
    title: 'clean project',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      const first = await update(scenario, context, project);
      const { releases } = context;
      const result = first.result ?? { changed: [], skipped: [], notices: [] };
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      for (const filePath of [NEW_KIT_FILE, releases.removedLib, 'scripts/agent/claim.mjs', KIT_VERSION_PATH, CHANGED_SKILL, 'CLAUDE.md', '.claude/settings.json', 'scripts/kit-update.mjs']) {
        scenario.check(`changed lists ${filePath}`, result.changed.includes(filePath));
      }
      const testEntry = releases.newFiles.get('scripts/kit-update.test.mjs');
      if (testEntry && testEntry.sha !== releases.oldFiles.get('scripts/kit-update.test.mjs')?.sha) scenario.check('changed lists scripts/kit-update.test.mjs (C10)', result.changed.includes('scripts/kit-update.test.mjs'));
      scenario.check('skipped is empty', result.skipped.length === 0, result.skipped.join(', '));
      scenario.check('removed lib file is gone, new kit file exists', !(await project.exists(releases.removedLib)) && (await project.exists(NEW_KIT_FILE)));
      scenario.check('kit-version.txt holds the new tag', (await project.read(KIT_VERSION_PATH)).toString() === `${NEW_TAG}\n`);
      const config = JSON.parse(await project.read(CONFIG_PATH));
      scenario.check('config.json got neither legacyEpics nor checks (C8)', GROUNDWORK_KEYS.every((key) => !(key in config)), Object.keys(config).join(','));
      scenario.check('notices: only config.json, naming both left-out keys, nothing else (no ci.yml notice for an unchanged pinned ci.yml)',
        onlyConfigNotices(result.notices), JSON.stringify(result.notices));
      const ci = (await project.read('.github/workflows/ci.yml')).toString();
      scenario.check('ci.yml is pinned to the new tag', ci.includes(`@${NEW_COMMIT} # ${NEW_TAG}`) && !ci.includes(releases.oldCommit), 'pin not rewritten');
      scenario.check('commit chore(kit) on top of the old head, pushed', first.headAfter !== first.headBefore && (await project.git(['log', '-1', '--format=%s'])).trim() === `chore(kit): update to ${NEW_TAG}`
        && (await project.git(['rev-parse', `refs/remotes/origin/${BRANCH}`])).trim() === first.headAfter);
      await noopUpdate(scenario, context, project);
    },
  },
  {
    id: 'crlf',
    title: 'CRLF working tree (autocrlf=true, unchanged files)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context, { crlf: true });
      scenario.check('fixture: CLAUDE.md is CRLF on disk', (await project.read('CLAUDE.md')).includes('\r\n'));
      const first = await update(scenario, context, project);
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      scenario.check('skipped is empty: unchanged CRLF files are not "modified" (C2)', first.result?.skipped.length === 0, first.result?.skipped.join(', '));
      scenario.check('notices: only config.json, an unchanged CRLF file is not a project change (C2, C7)', onlyConfigNotices(first.result?.notices), JSON.stringify(first.result?.notices));
      for (const filePath of ['CLAUDE.md', '.claude/settings.json']) scenario.check(`${filePath} copied from the new tag`, first.result?.changed.includes(filePath));
      await noopUpdate(scenario, context, project);
    },
  },
  {
    id: 'edited-tracked',
    title: 'edited tracked kit files (replaced, notice)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      const edited = [...EDITED_KIT_FILES, context.releases.removedLib];
      for (const filePath of edited) await project.append(filePath, '\n# project edit\n');
      await project.commitAll('project edits');
      const first = await update(scenario, context, project);
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      for (const filePath of edited) {
        scenario.check(`${filePath} replaced or removed`, first.result?.changed.includes(filePath));
        scenario.check(`notice for ${filePath} (project's version is in the parent commit)`, hasNotice(first, filePath));
        const parent = first.headAfter === first.headBefore ? '' : (await project.git(['show', `${first.headBefore}:${filePath}`])).toString();
        scenario.check(`${filePath}: project edit is in the parent commit`, parent.includes('project edit'));
      }
      scenario.check('removed lib file is gone', !(await project.exists(context.releases.removedLib)));
      await noopUpdate(scenario, context, project);
    },
  },
  {
    id: 'edited-unmodified-only',
    title: 'edited .claude/settings.json and CLAUDE.md (kept, skipped)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      await project.write('.claude/settings.json', '{ "project": "own settings" }\n');
      await project.write('CLAUDE.md', 'project own claude text\n');
      await project.commitAll('own settings');
      const first = await update(scenario, context, project);
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      scenario.check('skipped is exactly [.claude/settings.json, CLAUDE.md]', sameList(first.result?.skipped, ['.claude/settings.json', 'CLAUDE.md']), JSON.stringify(first.result?.skipped));
      scenario.check('neither file is in changed', !first.result?.changed.some((filePath) => ['.claude/settings.json', 'CLAUDE.md'].includes(filePath)));
      scenario.check('both files keep the project content', (await project.read('CLAUDE.md')).toString() === 'project own claude text\n' && (await project.read('.claude/settings.json')).toString() === '{ "project": "own settings" }\n');
      await noopUpdate(scenario, context, project);
    },
  },
  {
    id: 'setup-copy-equal',
    title: 'ignored groundwork-setup copy equal to the tag (deleted, not staged)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      await project.write(SETUP_SKILL, context.releases.blobs.get(context.releases.oldFiles.get(SETUP_SKILL).sha));
      await project.write('.claude/skills/groundwork-setup/notes.md', 'project notes\n');
      const first = await update(scenario, context, project);
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      scenario.check('setup copy is deleted from disk', !(await project.exists(SETUP_SKILL)));
      scenario.check('setup copy is in changed', first.result?.changed.includes(SETUP_SKILL));
      scenario.check('setup copy was never staged: not in HEAD tree nor in the update commit', !(await project.git(['ls-tree', '-r', '--name-only', 'HEAD'])).includes('groundwork-setup')
        && !(await project.git(['show', '--name-only', '--format=', 'HEAD'])).includes('groundwork-setup'));
      scenario.check('project notes.md in the same folder untouched', (await project.read('.claude/skills/groundwork-setup/notes.md')).toString() === 'project notes\n');
      await noopUpdate(scenario, context, project);
    },
  },
  {
    id: 'setup-copy-own',
    title: 'ignored groundwork-setup copy with own content (kept, notice)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      await project.write(SETUP_SKILL, 'my own setup notes\n');
      const first = await update(scenario, context, project);
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      scenario.check('file kept byte-identical', (await project.exists(SETUP_SKILL)) && (await project.read(SETUP_SKILL)).toString() === 'my own setup notes\n');
      scenario.check('file is not in changed', !first.result?.changed.includes(SETUP_SKILL));
      scenario.check('notice names the file', hasNotice(first, SETUP_SKILL), JSON.stringify(first.result?.notices));
      await noopUpdate(scenario, context, project);
    },
  },
  {
    id: 'project-only',
    title: 'project-only ignored and tracked files inside kit folders (byte-identical)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      const own = {
        'scripts/lib/local-tool.mjs': 'ignored lib tool\n',
        'scripts/agent/local-tool.mjs': 'ignored agent tool\n',
        '.claude/skills/my-skill/SKILL.md': 'ignored own skill\n',
        '.claude/skills/groundwork-worker/local.md': 'ignored file in a kit skill\n',
      };
      for (const [filePath, text] of Object.entries(own)) await project.write(filePath, text);
      await project.write('scripts/lib/project-own.mjs', 'tracked own lib\n');
      await project.commitAll('own tracked lib file');
      for (const filePath of Object.keys(own)) scenario.check(`fixture: ${filePath} is ignored`, (await project.git(['check-ignore', filePath])).trim() === filePath);
      const first = await update(scenario, context, project);
      scenario.check('update 1 succeeds', first.result?.ok === true, first.error?.message);
      for (const [filePath, text] of [...Object.entries(own), ['scripts/lib/project-own.mjs', 'tracked own lib\n']]) {
        scenario.check(`${filePath} byte-identical`, (await project.exists(filePath)) && (await project.read(filePath)).toString() === text);
        scenario.check(`${filePath} not in changed`, !first.result?.changed.includes(filePath));
      }
      await noopUpdate(scenario, context, project);
    },
  },
  ...[
    { id: 'collision-tracked', title: "project's own tracked file at scripts/lib/new-kit-file.mjs (refused)", prepare: async (project) => { await project.write(NEW_KIT_FILE, 'export const own = 1;\n'); await project.commitAll('own file'); } },
    { id: 'collision-ignored', title: "project's own ignored file at scripts/lib/new-kit-file.mjs (refused)", prepare: async (project) => { await project.append('.gitignore', `${NEW_KIT_FILE}\n`); await project.commitAll('ignore'); await project.write(NEW_KIT_FILE, 'export const own = 1;\n'); } },
  ].map(({ id, title, prepare }) => ({
    id,
    title,
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      await prepare(project);
      for (const number of [1, 2]) {
        const rec = await update(scenario, context, project);
        scenario.check(`update ${number} is refused with KitUpdateRefusal naming the file`, rec.error instanceof context.kitUpdate.KitUpdateRefusal && rec.error.message.includes(NEW_KIT_FILE), rec.error ? `${rec.error.constructor.name}: ${oneLine(rec.error.message)}` : `no error, result ${JSON.stringify(rec.result)}`);
        scenario.check(`update ${number}: message says nothing was changed`, /nothing (was|has been) changed/i.test(rec.error?.message ?? ''), oneLine(rec.error?.message ?? 'no error'));
        scenario.check(`update ${number}: project file keeps its content`, (await project.read(NEW_KIT_FILE)).toString() === 'export const own = 1;\n');
      }
    },
  })),
  {
    id: 'collision-all',
    title: 'three conflicts of different kinds in one run (all listed, nothing changed)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      const untracked = 'scripts/agent/claim.mjs';
      await project.git(['rm', '-q', '--cached', untracked]);
      await project.git(['rm', '-q', CHANGED_SKILL]);
      await project.write(`${CHANGED_SKILL}/inner.txt`, 'a folder where the kit has a file\n');
      await project.write(NEW_KIT_FILE, 'export const own = 1;\n');
      await project.append('.gitignore', `/${untracked}\n`);
      await project.write(untracked, 'own untracked content\n');
      await project.commitAll('three conflicts');
      const rec = await update(scenario, context, project);
      scenario.check('update 1 is refused with KitUpdateRefusal', rec.error instanceof context.kitUpdate.KitUpdateRefusal, rec.error ? `${rec.error.constructor.name}: ${oneLine(rec.error.message)}` : 'no error');
      for (const filePath of [NEW_KIT_FILE, untracked, CHANGED_SKILL]) scenario.check(`refusal names ${filePath}`, rec.error?.message.includes(filePath));
      scenario.check('message says nothing was changed', /nothing (was|has been) changed/i.test(rec.error?.message ?? ''));
    },
  },
  {
    id: 'commit-failure',
    title: 'commit failure with ignored kit copies present (tree identical, rerun succeeds)',
    async run(scenario, context) {
      const { releases } = context;
      const project = await makeProject(scenario, context);
      const template = '.github/pull_request_template.md';
      await project.git(['rm', '-q', '--cached', template]);
      await project.append('.gitignore', `/${template}\n`);
      await project.commitAll('stop tracking the PR template');
      await project.write(SETUP_SKILL, releases.blobs.get(releases.oldFiles.get(SETUP_SKILL).sha));
      const templateBefore = (await project.read(template)).toString();
      scenario.check('fixture: PR template is untracked, ignored and equals the old tag', (await project.git(['check-ignore', template])).trim() === template && blobSha(Buffer.from(templateBefore)) === releases.oldFiles.get(template).sha);

      const failed = await update(scenario, context, project, { failCommit: true });
      scenario.check('update 1 fails with the original message, "restored" and "rerun"', failed.error instanceof Error && /simulated hook rejection/.test(failed.error.message) && /restored/i.test(failed.error.message) && /rerun/i.test(failed.error.message), failed.error ? oneLine(failed.error.message) : 'no error');
      scenario.check('update 1 error has the original as `cause`', /simulated hook rejection/.test(failed.error?.cause?.message ?? ''));
      scenario.check('ignored PR template and setup copy are back, byte-identical', (await project.read(template)).toString() === templateBefore && (await project.exists(SETUP_SKILL)));

      const rerun = await update(scenario, context, project);
      scenario.check('update 2 (rerun) succeeds', rerun.result?.ok === true, rerun.error?.message);
      scenario.check('update 2 wrote the new PR template and deleted the setup copy', rerun.result?.changed.includes(template) && rerun.result?.changed.includes(SETUP_SKILL)
        && blobSha(await project.read(template)) === releases.newFiles.get(template).sha && !(await project.exists(SETUP_SKILL)));
    },
  },
  {
    id: 'own-config-keys',
    title: 'project with its own checks and legacyEpics values (kept)',
    async run(scenario, context) {
      const project = await makeProject(scenario, context);
      const own = { legacyEpics: [999], checks: { custom: 'make test' } };
      await project.write(CONFIG_PATH, `${JSON.stringify({ ...context.releases.oldConfig, ...own }, null, 2)}\n`);
      await project.commitAll('own config values');
      const shipped = await update(scenario, context, project);
      scenario.check('update 1, shipped loader: refused naming an own key, nothing changed (limit of scripts/lib, not of kit-update)', /unknown top-level key "(legacyEpics|checks)"/.test(shipped.error?.message ?? '') && shipped.diffs.length === 0, shipped.error?.message ?? 'no error');
      scenario.log('  from here: scratch copy of the script whose loader accepts both keys (stands in for #382)');
      const accepting = { ...context, kitUpdate: await loadWithOwnKeysAccepted(context.scriptPath, context.runDir) };
      const first = await update(scenario, accepting, project);
      scenario.check('update 2 succeeds', first.result?.ok === true, first.error?.message);
      const config = JSON.parse(await project.read(CONFIG_PATH));
      scenario.check('legacyEpics keeps the project value', sameList(config.legacyEpics, own.legacyEpics), JSON.stringify(config.legacyEpics));
      scenario.check('checks keeps the project value exactly (no key of the new tag merged in)', sameList(config.checks, own.checks), JSON.stringify(config.checks));
      scenario.check('no left-out notice for keys the project has (C8)', !hasNotice(first, CONFIG_PATH), JSON.stringify(first.result?.notices));
      const rerun = await update(scenario, accepting, project);
      scenario.check('update 3: rerun on the new tag succeeds', rerun.result?.ok === true && rerun.result.changed.length === 0 && rerun.diffs.length === 0, rerun.error?.message ?? JSON.stringify(rerun.result));
    },
  },
];

// ---------- main ----------

async function runPool(items, size, worker) {
  const queue = [...items.entries()];
  const outputs = [];
  await Promise.all(Array.from({ length: size }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) outputs[next[0]] = await worker(next[1]);
  }));
  return outputs;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  await mkdir(TMP_ROOT, { recursive: true });
  const runDir = await mkdtemp(path.join(TMP_ROOT, 'run-'));
  await writeFile(path.join(runDir, 'empty-ignore'), '');
  Object.assign(process.env, { GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: path.join(runDir, 'empty-ignore'), GIT_TERMINAL_PROMPT: '0' });
  let failures = 0;
  try {
    const kitUpdate = await import(pathToFileURL(options.script).href);
    const releases = await buildReleases(options.script);
    const config = JSON.parse(releases.blobs.get(releases.oldFiles.get(CONFIG_PATH).sha).toString('utf8'));
    let projectFiles;
    let fixtureSource = 'buildBootstrapTree from scripts/groundwork/bootstrap-tree.mjs (current worktree), fed with the v0.11.1 tree';
    try {
      projectFiles = await projectFilesFromBootstrap(releases, config);
    } catch (error) {
      fixtureSource = `fallback rule set (bootstrap-tree.mjs unusable: ${oneLine(error.message)})`;
      projectFiles = await projectFilesFromRules(releases, kitUpdate);
    }
    console.log(`kit-update proof for ${options.script}`);
    console.log(`old ${OLD_TAG} = ${releases.oldCommit}; new ${NEW_TAG} = ${NEW_BASE_REV} + in-memory edits; project fixture: ${fixtureSource} (${projectFiles.length} files)`);
    console.log(`new tree: removes ${releases.removedLib}, adds ${NEW_KIT_FILE}, edits ${[CHANGED_SKILL, ...EDITED_KIT_FILES].join(', ')}, config gets legacyEpics+checks${releases.notes.length ? `; notes: ${releases.notes.join('; ')}` : ''}`);
    const context = { runDir, scriptPath: options.script, kitUpdate, releases, projectFiles, client: releaseClient(releases, config) };
    const selected = scenarios.filter((entry) => options.only === null || options.only.includes(entry.id));
    const scenarioResults = await runPool(selected, POOL_SIZE, async (entry) => {
      const scenario = new Scenario(entry.id, entry.title);
      try {
        await entry.run(scenario, context);
      } catch (error) {
        scenario.check('scenario ran without a script crash', false, oneLine(error.stack ?? error));
      }
      return scenario;
    });
    for (const scenario of scenarioResults) {
      console.log(`\n== ${scenario.id}: ${scenario.title}`);
      for (const line of scenario.lines) console.log(line);
      console.log(`  => ${scenario.failed ? 'FAIL' : 'PASS'} ${scenario.id}`);
    }
    failures = scenarioResults.filter((scenario) => scenario.failed).length;
    console.log(`\nSUMMARY: ${scenarioResults.length - failures} passed, ${failures} failed of ${scenarioResults.length} scenarios; checks ${scenarioResults.flatMap((scenario) => scenario.results).filter(Boolean).length}/${scenarioResults.flatMap((scenario) => scenario.results).length} passed`);
  } finally {
    if (!options.keep) await rm(runDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
  process.exitCode = failures > 0 ? 1 : 0;
}

await main();
