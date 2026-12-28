// Proof: a sync by the keeper's lane keeps the owner's approval of the landing, and a sync that would lose it is never merged by the lane.
// Usage: node proof.mjs <clone with the lane>. Real Git repositories stand behind a fake GitHub HTTP layer; clean-update.mjs is the one of the epic.
import { spawn } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

if (!process.argv[2]) {
  process.stderr.write('Usage: node proof.mjs <clone>\n');
  process.exit(2);
}
const clone = path.resolve(process.argv[2]);
const fromClone = (file) => import(pathToFileURL(path.join(clone, file)));
const [{ run }, { createClient }, { loadConfig }, { measureSyncMerge }] = await Promise.all(
  ['scripts/gate/lanes.mjs', 'scripts/lib/github.mjs', 'scripts/lib/config.mjs', 'scripts/ci/pr-metadata.mjs'].map(fromClone));
const { findCleanUpdates } = await import(new URL('./epic/scripts/gate/clean-update.mjs', import.meta.url));
const config = await loadConfig({ root: clone });

const [OWN, OWNER, APP] = ['wimdotgg/groundwork', 'wimdotgg', 77];
const [KEEPER, AGENT] = [`${config.apps.release}[bot]`, config.accounts.agent];
const MAILS = { [KEEPER]: 'keeper@example.invalid', [AGENT]: 'agent@example.invalid' };
const [LANDING, FIRST_SYNC, AT_ONCE] = [3, 17, 4];
const env = { GITHUB_ACTIONS: 'true', GITHUB_REPOSITORY: OWN, GITHUB_TOKEN: 'read', GITHUB_OUTPUT: 'output', GATE_MODE: 'active', GATE_SWEEP_LANES: 'sync' };
const [ORDINARY, NOT_ON_BASE, DIFFERENT, CONFLICT] = [/ordinary commit/, /second parent is not on the base branch, nor a merge/, /files differ from the merge/, /has a conflict/];
// Why a run wrote nothing, so that a lane that stumbled over the fake does not pass for one that held back.
const [ALONE, STOPPED] = [/left alone as somebody's work/, /the keeper stopped at this head/];
const [MAKE, REMAKE, MERGE] = [['branch', 'merge main', 'open'], ['close', 'delete', 'branch', 'merge main', 'open'], ['MERGE']];

const shared = (first, last) => ({ 'shared.txt': [first, 2, 3, 4, 5, 6, 7, 8, last, ''].join('\n') });
const EXTRA = { 'extra.txt': 'by hand\n' };

const folder = mkdtempSync(path.join(os.tmpdir(), 'proof588-'));
const temporary = path.join(folder, 'temporary');
const home = path.join(folder, 'home');
[temporary, home].forEach((each) => mkdirSync(each));
// clean-update and the measurement of Gate make their own folders here, so that leftovers show.
Object.assign(process.env, { TMPDIR: temporary, TEMP: temporary, TMP: temporary });
const gitEnv = { ...Object.fromEntries(Object.entries(process.env).filter(([name]) => !/^GIT_/i.test(name))), HOME: home, XDG_CONFIG_HOME: home, GIT_CONFIG_NOSYSTEM: '1' };

const refused = (status, message) => Object.assign(new Error(message), { status });

function git(cwd, args, { input = '', answers = [0] } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn('git', args, { cwd, env: gitEnv, stdio: ['pipe', 'pipe', 'pipe'], windowsHide: true });
    const output = { stdout: '', stderr: '' };
    for (const name of ['stdout', 'stderr']) child[name].setEncoding('utf8').on('data', (text) => { output[name] += text; });
    child.on('error', reject);
    child.on('close', (code) => (answers.includes(code) ? resolve({ code, text: output.stdout.trim() }) : reject(new Error(`git ${args[0]} failed: ${output.stderr}`))));
    child.stdin.on('error', () => {});
    child.stdin.end(input);
  });
}

// Starting Git is slow on Windows. All cases share one object store, so a commit or a merge that two cases have in common is made once;
// each case has its own repository with its own branches on top of it.
const store = path.join(folder, 'store');
const empty = path.join(folder, 'empty');
const known = new Map();
await git(folder, ['init', '--quiet', '--bare', '--template=', store]);
cpSync(store, empty, { recursive: true });
mkdirSync(path.join(empty, 'objects', 'info'), { recursive: true });
writeFileSync(path.join(empty, 'objects', 'info', 'alternates'), `${path.join(store, 'objects').replaceAll('\\', '/')}\n`);

function once(args, options) {
  const key = JSON.stringify([args, options]);
  if (!known.has(key)) known.set(key, git(store, args, options));
  return known.get(key);
}

const commits = new Map();
const ancestors = (sha, seen = new Set()) => {
  if (!seen.has(sha)) commits.get(seen.add(sha) && sha).parents.forEach((parent) => ancestors(parent, seen));
  return seen;
};

/** A real bare repository with `main`, `epic/9` and the landing, and GitHub's answers about it. */
class World {
  constructor(name, gate) {
    this.remoteUrl = path.join(folder, name);
    cpSync(empty, this.remoteUrl, { recursive: true });
    Object.assign(this, { refs: {}, written: {}, clock: 1, pulls: [], comments: [], calls: [], problems: [], merges: [], story: [], gate, before: async () => {} });
  }

  static async create(name, { epicFiles = shared(1, 'epic'), mainFiles = shared('main', 9), gate = 'green' } = {}) {
    const world = new World(name, gate);
    const root = await world.commit({ files: { ...shared(1, 9), 'docs/guide.md': 'one\n', 'src/a.txt': 'a\n' } });
    world.move('main', await world.commit({ parents: [root], files: { ...mainFiles, 'docs/guide.md': 'two\n' } }));
    world.move('epic/9', await world.commit({ parents: [root], files: { ...epicFiles, 'src/epic.txt': 'epic\n' } }));
    // Names that only start like the real ones.
    ['sync/90', 'epic/90'].forEach((ref) => world.move(ref, root));
    world.pulls.push({ number: LANDING, state: 'open', title: 'feat: land the epic', body: null, user: AGENT, headRef: 'epic/9', baseRef: 'main' });
    return world;
  }

  /** Files start from `tree`, or from the first parent, with `files` written over them. */
  async commit({ parents = [], tree, files = {}, by = AGENT, message = 'work' }) {
    this.clock += 1;
    const data = (text) => `data ${Buffer.byteLength(text)}\n${text}\n`;
    const lines = [`committer ${by} <${MAILS[by]}> ${this.clock} +0000\n`, data(message),
      ...parents.map((parent, index) => `${index === 0 ? 'from' : 'merge'} ${parent}\n`), tree ? `M 040000 ${tree} \n` : '',
      ...Object.entries(files).map(([name, text]) => `M 100644 inline ${name}\n${data(text)}`)].join('');
    const ref = `refs/proof/${createHash('sha256').update(lines).digest('hex')}`;
    const { text } = await once(['fast-import', '--quiet'], { input: `commit ${ref}\nmark :1\n${lines}\nget-mark :1\nls :1 ""\n` });
    const [sha, listed] = text.split('\n');
    commits.set(sha, { sha, parents, login: by, message, tree: listed.split(/\s/)[2] });
    return sha;
  }

  move(name, sha) {
    if (!commits.has(sha)) throw new Error(`${name} cannot move to ${sha}`);
    this.refs[name] = sha;
  }

  /** Brings the branches to the real repository, before anything reads them there. */
  async publish() {
    const names = [...new Set([...Object.keys(this.refs), ...Object.keys(this.written)])].filter((name) => this.refs[name] !== this.written[name]);
    const input = names.map((name) => (this.refs[name] ? `update refs/heads/${name} ${this.refs[name]}\n` : `delete refs/heads/${name}\n`)).join('');
    if (names.length > 0) await git(this.remoteUrl, ['update-ref', '--stdin'], { input });
    this.written = { ...this.refs };
  }

  drop(name) {
    for (const pull of this.pulls.filter((each) => each.state === 'open' && each.headRef === name)) this.close(pull);
    delete this.refs[name];
  }

  close(pull) {
    Object.assign(pull, { state: 'closed', closedSha: this.refs[pull.headRef] });
  }

  async mergeTree(ours, theirs) {
    const { code, text } = await once(['merge-tree', '--write-tree', '--no-messages', ours, theirs], { answers: [0, 1] });
    return { isClean: code === 0, tree: text.split('\n')[0] };
  }

  /** How many commits of `base` are missing in `head`. */
  behind(base, head) { return ancestors(base).difference(ancestors(head)).size; }

  async files(base, head) {
    const { text } = await once(['diff', '--numstat', '--no-renames', `${base}...${head}`]);
    return text.split('\n').filter(Boolean).map((line) => line.split('\t')).map(([additions, deletions, filename]) => (
      { filename, status: 'modified', additions: Number(additions), deletions: Number(deletions), patch: '@@' }));
  }

  resolve(name) { return this.refs[name] ?? name; }

  headOf(pull) {
    return pull.state === 'open' ? this.refs[pull.headRef] : pull.closedSha;
  }

  /** A PR as GitHub returns it, worked out from the branches as they are now. */
  async show(pull) {
    const [head, base] = [this.headOf(pull), this.refs[pull.baseRef]];
    const mergeable = pull.state === 'open' ? (await this.mergeTree(base, head)).isClean : null;
    return { number: pull.number, state: pull.state, title: pull.title, body: pull.body, draft: false, user: { login: pull.user }, auto_merge: null,
      base: { ref: pull.baseRef, sha: base }, head: { ref: pull.headRef, sha: head, repo: { full_name: OWN, owner: { login: OWNER } } },
      created_at: `2026-01-02T00:00:${String(pull.number).padStart(2, '0')}Z`, closed_at: pull.state === 'open' ? null : '2026-01-03T00:00:00Z',
      changed_files: (await this.files(base, head)).length, mergeable, mergeable_state: this.behind(base, head) > 0 ? 'behind' : 'clean',
      merged: pull.merged ?? false, merge_commit_sha: pull.mergedAs ?? null };
  }

  find(number) { return this.pulls.find((each) => each.number === Number(number)) ?? (() => { throw refused(404, 'Not Found'); })(); }

  openPull({ title, head, base, body }, user = KEEPER) {
    if (!this.refs[head] || !this.refs[base] || this.behind(this.refs[head], this.refs[base]) === 0) throw refused(422, 'No commits between');
    if (this.pulls.some((each) => each.state === 'open' && each.headRef === head && each.baseRef === base)) throw refused(422, 'A pull request already exists');
    this.pulls.push({ number: FIRST_SYNC + this.pulls.length - 1, state: 'open', title, body, user, headRef: head, baseRef: base });
    return this.show(this.pulls.at(-1));
  }

  /** GitHub's merge of a PR: `sha` must be the head, but the base may have moved, and the method decides the shape of the result. */
  async mergePull(number, { sha, merge_method: method = 'merge' }) {
    const pull = this.find(number);
    const [head, base] = [this.headOf(pull), this.refs[pull.baseRef]];
    if (pull.state !== 'open') throw refused(405, 'Pull Request is not mergeable');
    if (sha !== undefined && sha !== head) throw refused(409, 'Head branch was modified. Review and try the merge again.');
    if (!['merge', 'squash'].includes(method)) throw refused(501, `the fake has no merge method ${method}`);
    const { isClean, tree } = await this.mergeTree(base, head);
    if (!isClean) throw refused(405, 'Pull Request is not mergeable');
    const mergedAs = await this.commit({ parents: method === 'squash' ? [base] : [base, head], tree, by: KEEPER, message: `merge #${number}` });
    Object.assign(pull, { merged: true, mergedAs });
    this.close(pull);
    this.move(pull.baseRef, mergedAs);
    this.merges.push({ number: pull.number, head, before: base, after: mergedAs });
    return { merged: true, sha: mergedAs };
  }

  async mergeBranch({ base, head, commit_message: message }) {
    const [ours, theirs] = [base, head].map((name) => this.resolve(name));
    const { isClean, tree } = await this.mergeTree(ours, theirs);
    if (!isClean) throw refused(409, 'Merge conflict');
    this.move(base, await this.commit({ parents: [ours, theirs], tree, by: KEEPER, message }));
    return { sha: this.refs[base] };
  }

  /** `green` lets every head pass, so that only the lane itself stands in the way; `measured` asks the sync measurement of Gate, conflicts declared. */
  async judge() {
    if (this.gate === 'measured') await this.publish();
    for (const pull of this.pulls.filter((each) => each.state === 'open')) {
      const headSha = this.headOf(pull);
      if (pull.gate?.headSha === headSha) continue;
      const measured = this.gate === 'measured' && pull.number !== LANDING ? await measureSyncMerge({ remoteUrl: this.remoteUrl, epic: 9, headSha }) : null;
      const isRefused = measured?.changed.some((file) => !measured.conflicted.includes(file.path)) ?? false;
      pull.gate = { headSha, title: isRefused ? 'refused' : 'passed', name: pull.baseRef === 'main' ? 'Gate' : 'Gate (epic)' };
    }
  }

  checks(sha, wanted) {
    return this.pulls.filter(({ gate }) => gate?.headSha === sha && (!wanted || gate.name === wanted)).map(({ number, gate }) => (
      { id: number, status: 'completed', name: gate.name, app: { id: APP, slug: config.apps.release }, output: { title: gate.title, summary: null } }));
  }

  routes() {
    const strict = { strict_required_status_checks_policy: true, required_status_checks: [{ context: 'Gate', integration_id: APP }] };
    return [
      [/^GET rules\/branches\/main$/, () => [{ type: 'required_status_checks', parameters: strict }]],
      [/^GET pulls$/, ({ query }) => Promise.all(this.pulls.filter((pull) => pull.state === query.get('state') && [null, `${OWNER}:${pull.headRef}`].includes(query.get('head'))).map((pull) => this.show(pull)))],
      [/^GET pulls\/(\d+)$/, (_, number) => this.show(this.find(number))],
      [/^GET pulls\/(\d+)\/files$/, async (_, number) => { const { base, head } = await this.show(this.find(number)); return this.files(base.sha, head.sha); }],
      [/^GET compare\/(.+)\.\.\.(.+)$/, async (_, ...names) => { const [base, head] = names.map((name) => this.resolve(name)); return { behind_by: this.behind(base, head), files: await this.files(base, head) }; }],
      [/^GET commits\/(\w+)\/check-runs$/, ({ query }, sha) => ({ check_runs: this.checks(sha, query.get('check_name')) })],
      [/^GET commits\/(\w+)$/, (_, name) => { const { sha: id, parents, login, message } = commits.get(this.resolve(name)); return { sha: id, author: { login }, parents: parents.map((sha) => ({ sha })), commit: { message } }; }],
      [/^GET git\/matching-refs\/heads\/(.+)$/, (_, name) => Object.entries(this.refs).filter(([ref]) => ref.startsWith(name)).map(([ref, sha]) => ({ ref: `refs/heads/${ref}`, object: { sha } }))],
      [/^GET issues\/(\d+)\/comments$/, (_, number) => this.comments.filter((each) => each.number === Number(number))],
      [/^GET (?:issues\/\d+\/(?:timeline|events)|pulls\/\d+\/reviews)$/, () => []],
      [/^GET actions\/runs$/, () => ({ workflow_runs: [] })],
      [/^POST git\/refs$/, ({ body }) => { const name = body.ref.replace('refs/heads/', ''); if (this.refs[name]) throw refused(422, 'Reference already exists'); this.move(name, body.sha); }, 'branch'],
      [/^POST merges$/, ({ body }) => this.mergeBranch(body), 'merge main'],
      [/^POST pulls$/, ({ body }) => this.openPull(body), 'open'],
      [/^PATCH pulls\/(\d+)$/, ({ body }, number) => { if (body.state === 'closed') this.close(this.find(number)); return this.show(this.find(number)); }, 'close'],
      [/^DELETE git\/refs\/heads\/(.+)$/, (_, name) => { if (!this.refs[name]) throw refused(422, 'Reference does not exist'); this.drop(name); }, 'delete'],
      [/^PUT pulls\/(\d+)\/merge$/, ({ body }, number) => this.mergePull(number, body), 'MERGE'],
      [/^POST issues\/(\d+)\/comments$/, ({ body }, number) => { this.comments.push({ id: this.comments.length + 1, number: Number(number), user: { login: KEEPER }, ...body }); }, 'comment'],
    ];
  }

  /** The lane may write only as the keeper, and to a branch only when it is `sync/9`. */
  guard({ key, body, token }) {
    const target = { 'POST git/refs': body?.ref?.replace('refs/heads/', ''), 'POST merges': body?.base }[key] ?? /^DELETE git\/refs\/heads\/(.+)$/.exec(key)?.[1] ?? 'sync/9';
    if (target !== 'sync/9' || token !== 'keeper') this.problems.push(`forbidden write ${key} to ${target}`);
  }

  fetchImpl = async (url, { method, headers, body: text }) => {
    const { pathname, searchParams: query } = new URL(url);
    const key = `${method} ${decodeURIComponent(pathname.replace(`/repos/${OWN}/`, ''))}`;
    const call = { key, body: text && JSON.parse(text), query, token: headers.Authorization.slice('Bearer '.length) };
    const [pattern, answer, write] = this.routes().find(([each]) => each.test(key)) ?? [];
    if (!pattern) {
      this.problems.push(`the fake has no route for ${key}`);
      return Response.json({ message: 'no route' }, { status: 501 });
    }
    if (write) {
      this.guard(call);
      await this.before(write);
      this.calls.push(write);
    }
    try {
      return Response.json(await answer(call, ...pattern.exec(key).slice(1)) ?? {}, { status: method === 'POST' ? 201 : 200 });
    } catch (error) {
      if (!error.status) this.problems.push(`${key}: ${error.message}`);
      return Response.json({ message: error.message }, { status: error.status >= 400 ? error.status : 500 });
    }
  };

  async job(name, extra = {}) {
    let [log, output] = ['', ''];
    const verdict = (number) => (this.find(number).gate?.title === 'passed' ? { result: 'pass' } : { result: 'fail', failures: [{ what: 'refused' }] });
    const code = await run(name, { env: { ...env, ...extra }, stdout: (text) => { log += text; }, appendFile: async (_file, text) => { output += text; }, wait: async () => {},
      createClient: (options) => createClient({ ...options, fetchImpl: this.fetchImpl }), evaluators: { judgePull: async (_context, { live }) => verdict(live.number) } });
    return { code, log, steps: /^steps=(.*)\n$/.exec(output)?.[1] };
  }
}

async function rate(world, merge) {
  merge.answer = await judged(world, merge);
  merge.isKept = isIn(merge.answer.from, merge.before);
}

/** Gate, then both jobs. What the lane merged is judged by the real clean-update at once. */
async function sweep(world, { between = () => {}, after = 0 } = {}) {
  await world.judge();
  const [firstWrite, firstMerge] = [world.calls.length, world.merges.length];
  const chosen = await world.job('choose');
  if (world.calls.length !== firstWrite) world.problems.push('choose wrote');
  await between();
  const acted = chosen.steps ? await world.job('act', { STEPS: chosen.steps, KEEPER_TOKEN: 'keeper' }) : { code: 0, log: chosen.log };
  if (acted.code !== after) world.problems.push(`act ended with ${acted.code}: ${acted.log.trim()}`);
  for (const merge of world.merges.slice(firstMerge)) await rate(world, merge);
  const writes = world.calls.slice(firstWrite);
  const line = acted.log.split('\n').find((each) => each.startsWith(`#${LANDING}: `)) ?? '';
  world.story.push(writes.length > 0 ? writes.join(', ') : line.slice(`#${LANDING}: `.length));
  return { log: acted.log, writes };
}

async function judged(world, { after }) {
  await world.publish();
  // clean-update fetches the head by its SHA; a head that is not on a branch gets a ref, as a pull request has one.
  await git(world.remoteUrl, ['update-ref', 'refs/pull/judged', after]);
  return findCleanUpdates({ remoteUrl: world.remoteUrl, headSha: after, baseRef: 'main' });
}

/** Pushes and merges by people. */
const childInto = async (world) => world.move('epic/9', await world.commit({ parents: [world.refs['epic/9']], files: { 'src/child.txt': 'child\n' } }));
const mainMoves = async (world) => world.move('main', await world.commit({ parents: [world.refs.main], files: { 'docs/more.md': 'more\n' } }));
async function mergeByHand(world, { first, second, files, by }) {
  const { tree } = await world.mergeTree(first, second);
  return world.commit({ parents: [first, second], tree, files, by });
}

/** The lane has made and opened the sync PR; the approval stands on the head of `epic/9`. */
async function opened(name, options) {
  const world = await World.create(name, options);
  await sweep(world);
  return world;
}

const isIn = (list, sha) => Array.isArray(list) && list.includes(sha);
const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

/** Expectations: `kept` is about `approved`, `reason` and `stop` about the end of the chain, `writes` about everything the lane wrote, `says` about its last run. */
const CASES = [
  ['1 a sync from make to merge', { kept: true, writes: [...MAKE, ...MERGE] }, async (name) => {
    const world = await opened(name, { gate: 'measured' });
    const approved = world.refs['epic/9'];
    await sweep(world);
    if (world.behind(world.refs.main, world.refs['epic/9']) !== 0) world.problems.push('the landing is still behind main');
    return { world, approved, stop: approved };
  }],
  ['2 main moves between opening and merging', { kept: true, writes: [...MAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const approved = world.refs['epic/9'];
    await mainMoves(world);
    await sweep(world);
    return { world, approved, stop: approved };
  }],
  ['2b main moves between choose and act of the merge', { kept: true, writes: [...MAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const approved = world.refs['epic/9'];
    await sweep(world, { between: () => mainMoves(world) });
    // A lane that skips here merges in its next run.
    if (world.merges.length === 0) await sweep(world);
    return { world, approved, stop: approved };
  }],
  ['2c main moves during the merge request itself', { kept: true, writes: [...MAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const approved = world.refs['epic/9'];
    world.before = async (write) => { if (write === 'MERGE') await mainMoves(world); };
    await sweep(world);
    return { world, approved, stop: approved };
  }],
  ['3 epic/9 moves after the sync was made', { kept: true, writes: [...MAKE, ...REMAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const [earlier, outdated] = [world.refs['epic/9'], world.refs['sync/9']];
    await childInto(world);
    const approved = world.refs['epic/9'];
    await sweep(world);
    await sweep(world);
    return { world, approved, stop: approved, bad: outdated, lost: earlier };
  }],
  ['3b epic/9 moves between choose and act of the merge', { kept: true, writes: [...MAKE, ...REMAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const outdated = world.refs['sync/9'];
    await sweep(world, { between: async () => {
      await childInto(world);
      // Gate is green on the new head too, so only the comparison of the lane can hold the merge back.
      await world.judge();
    } });
    const approved = world.refs['epic/9'];
    await sweep(world);
    await sweep(world);
    return { world, approved, stop: approved, bad: outdated };
  }],
  ...[['4 two syncs in a row, sync/9 left behind', false, ['delete', ...MAKE]], ['4b two syncs in a row, sync/9 deleted by GitHub', true, MAKE]].map(([title, isDeleted, second]) => (
    [title, { kept: true, writes: [...MAKE, ...MERGE, ...second, ...MERGE] }, async (name) => {
      const world = await opened(name);
      const approved = world.refs['epic/9'];
      await sweep(world);
      if (isDeleted) world.drop('sync/9');
      await mainMoves(world);
      await sweep(world);
      await sweep(world);
      return { world, approved, stop: approved };
    }])),

  ['5 a sync from an earlier epic head, merged into the moved epic/9', { kept: false, reason: NOT_ON_BASE, writes: [...MAKE, ...REMAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const outdated = world.refs['sync/9'];
    await childInto(world);
    const approved = world.refs['epic/9'];
    const head = await mergeByHand(world, { first: approved, second: outdated });
    const early = await judged(world, { after: head });
    await sweep(world);
    await sweep(world);
    return { world, approved, head, stop: head, bad: outdated, early };
  }],
  ['5b epic/9 moves during the merge request itself', { kept: false, reason: NOT_ON_BASE, writes: [...MAKE, ...MERGE, 'comment'], says: /comment$/, isLaneLosing: true }, async (name) => {
    const world = await opened(name);
    world.before = async (write) => { if (write === 'MERGE') await childInto(world); };
    await sweep(world, { after: 1 });
    const [{ before: approved, after: head }] = world.merges;
    return { world, approved, head, stop: head };
  }],
  ['6 the sync squashed', { kept: false, reason: ORDINARY, writes: [...MAKE, 'delete', ...MAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const [approved, squashed] = [world.refs['epic/9'], world.refs['sync/9']];
    const pull = world.pulls.at(-1);
    await world.mergePull(pull.number, { sha: squashed, merge_method: 'squash' });
    world.merges.pop();
    const head = world.refs['epic/9'];
    const early = await judged(world, { after: head });
    await sweep(world);
    await sweep(world);
    return { world, approved, head, stop: head, bad: squashed, early };
  }],
  ...[['7 an extra commit on the sync, by a person', AGENT], ['7b an extra commit on the sync, under the keeper\'s name', KEEPER]].map(([title, by]) => (
    [title, { kept: false, reason: NOT_ON_BASE, writes: MAKE, says: ALONE }, async (name) => {
      const world = await opened(name);
      world.move('sync/9', await world.commit({ parents: [world.refs['sync/9']], files: EXTRA, by }));
      return badSync(world);
    }])),
  ['7c the sync merge with a hand-changed file, by a person', { kept: false, reason: DIFFERENT, writes: MAKE, says: ALONE }, async (name) => {
    const world = await opened(name);
    world.move('sync/9', await mergeByHand(world, { first: world.refs['epic/9'], second: world.refs.main, files: EXTRA }));
    return badSync(world);
  }],
  ['7d the same under the keeper\'s name, measured by Gate', { kept: false, reason: DIFFERENT, writes: [...MAKE, 'comment'], says: STOPPED }, async (name) => {
    const world = await opened(name, { gate: 'measured' });
    world.move('sync/9', await mergeByHand(world, { first: world.refs['epic/9'], second: world.refs.main, files: EXTRA, by: KEEPER }));
    return badSync(world);
  }],
  ['7e a clean sync, but a file added in the merge into epic/9', { kept: false, reason: NOT_ON_BASE, writes: [...MAKE, ...MERGE] }, async (name) => {
    const world = await opened(name);
    const approved = world.refs['epic/9'];
    const head = await mergeByHand(world, { first: approved, second: world.refs['sync/9'], files: EXTRA });
    const early = await judged(world, { after: head });
    await sweep(world);
    return { world, approved, head, stop: head, early };
  }],
  ['8 a conflict, nobody resolved it', { kept: false, label: 'no sync and epic/9 unmoved', reason: ORDINARY, writes: ['comment'], says: STOPPED }, async (name) => {
    const world = await World.create(name, { epicFiles: shared('epic', 9) });
    const approved = world.refs['epic/9'];
    await sweep(world);
    await sweep(world);
    if (world.refs['epic/9'] !== approved || world.refs['sync/9']) world.problems.push('a branch moved');
    return { world, approved, head: approved, stop: approved };
  }],
  ['8b a conflict resolved by hand, with a PR of the keeper', { kept: false, reason: CONFLICT, writes: [], says: ALONE }, async (name) => {
    const world = await World.create(name, { epicFiles: shared('epic', 9), gate: 'measured' });
    world.move('sync/9', await mergeByHand(world, { first: world.refs['epic/9'], second: world.refs.main, files: shared('main and epic', 9) }));
    await world.openPull({ title: 'chore: sync', head: 'sync/9', base: 'epic/9', body: null });
    return badSync(world);
  }],
  // clean-update sees one merge of `main` onto the approved head, which is a clean update; the branch it came from does not matter.
  ['9 the sync fast-forwarded into epic/9', { kept: true, writes: MAKE, says: /lane `merge` is off/ }, async (name) => {
    const world = await opened(name);
    const approved = world.refs['epic/9'];
    world.move('epic/9', world.refs['sync/9']);
    world.close(world.pulls.at(-1));
    await sweep(world);
    return { world, approved, stop: approved };
  }],
];

/** `sync/9` holds what the lane must not merge: a person merges it, for clean-update, and the lane gets the state before that, twice. */
async function badSync(world) {
  const [approved, bad] = [world.refs['epic/9'], world.refs['sync/9']];
  const head = await world.commit({ parents: [approved, bad], tree: commits.get(bad).tree });
  const early = await judged(world, { after: head });
  await sweep(world);
  await sweep(world);
  if (world.refs['sync/9'] !== bad) world.problems.push('the lane moved or deleted somebody\'s sync/9');
  return { world, approved, head, stop: head, bad, early };
}

function problemsOf(expected, { world, approved, stop, bad, lost, answer }) {
  const problems = [...world.problems];
  if (!Array.isArray(answer.from)) problems.push('clean-update computed nothing');
  if (isIn(answer.from, approved) !== expected.kept) problems.push(`the approval is ${expected.kept ? 'lost' : 'kept'}`);
  if (isIn(answer.from, lost)) problems.push('the approval of the earlier head is kept');
  if (answer.stop?.commit !== stop) problems.push(`the chain ends at ${answer.stop?.commit}, not at ${stop}`);
  if (!(expected.reason ?? ORDINARY).test(answer.stop?.reason)) problems.push(`another reason than ${expected.reason ?? ORDINARY}`);
  if (!(expected.says ?? /MERGE$/).test(world.story.at(-1))) problems.push(`the lane was expected to end with ${expected.says ?? 'MERGE'}`);
  if (!same(world.calls, expected.writes)) problems.push(`the lane was expected to write ${expected.writes.join(', ') || 'nothing'}`);
  if (world.merges.some(({ head }) => head === bad)) problems.push('the lane merged the sync it must not merge');
  if (world.merges.some(({ isKept }) => isKept === (expected.isLaneLosing ?? false))) problems.push('a merge by the lane is judged otherwise than expected');
  return problems;
}

async function prove([title, expected, act], index) {
  const label = `${title}, expected ${expected.label ?? (expected.kept ? 'kept' : 'lost')}`;
  try {
    const found = await act(`case-${index}`);
    const { world, approved } = found;
    const after = found.head ?? world.refs['epic/9'];
    const answer = found.early ?? world.merges.find((merge) => merge.after === after)?.answer ?? await judged(world, { after });
    const problems = problemsOf(expected, { ...found, answer });
    const from = isIn(answer.from, approved) ? `from holds the approved head (${answer.from.length})` : `from lacks it (${answer.from?.length}): ${answer.stop?.reason}`;
    const lines = [`${problems.length === 0 ? 'ok' : 'FAIL'} | ${label} | ${from} | ${world.story.join(' / ')}`, ...problems.map((problem) => `     ${problem}`)];
    return { isOk: problems.length === 0, lines };
  } catch (error) {
    return { isOk: false, lines: [`FAIL | ${label} | no answer | the proof crashed`, `     ${error.stack}`] };
  }
}

const started = performance.now();
let failed = 0;
try {
  const [queue, results] = [[...CASES.entries()], CASES.map(() => Promise.withResolvers())];
  const work = async () => { for (let next = queue.shift(); next; next = queue.shift()) results[next[0]].resolve(await prove(next[1], next[0])); };
  const workers = Array.from({ length: AT_ONCE }, work);
  for (const { promise } of results) {
    const { isOk, lines } = await promise;
    if (!isOk) failed += 1;
    process.stdout.write(`${lines.join('\n')}\n`);
  }
  await Promise.all(workers);
  const leftBehind = readdirSync(temporary);
  if (leftBehind.length > 0) {
    failed += 1;
    process.stdout.write(`FAIL | temporary folders | left behind: ${leftBehind.join(', ')} | -\n`);
  }
} finally {
  rmSync(folder, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
}
process.stdout.write(`${CASES.length} cases, ${failed} failed, ${Math.round((performance.now() - started) / 1000)} s\n`);
process.exitCode = failed === 0 ? 0 : 1;
