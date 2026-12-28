import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../lib/config.mjs';
import { createClient } from '../lib/github.mjs';
import { run } from './lanes.mjs';

const config = await loadConfig({ root: fileURLToPath(new URL('../../', import.meta.url)) });
const [OWN, APP, KEEPER, AGENT] = ['wimdotgg/groundwork', 77, { login: `${config.apps.release}[bot]` }, { login: config.accounts.agent }];
const env = { GITHUB_ACTIONS: 'true', GITHUB_REPOSITORY: OWN, GITHUB_TOKEN: 'read', GITHUB_OUTPUT: 'output', GATE_MODE: 'active', GATE_SWEEP_LANES: 'sync' };
const sha = (number) => String(number).padStart(40, '0');
const [ROOT, MAIN_BEFORE, MAIN, EPIC_BEFORE, EPIC, SYNC] = [1, 2, 3, 11, 12, 21].map(sha);
const commit = (parents, author = KEEPER) => ({ author, parents: parents.map((parent) => ({ sha: parent })), commit: { message: 'x' } });
const pull = (number, [ref, head, base], change) => ({ number, state: 'open', title: `chore: ${number}`, body: null, draft: false, user: AGENT, base: { ref: base },
  head: { sha: head, ref, repo: { full_name: OWN, owner: { login: 'wimdotgg' } } }, created_at: `2026-01-02T00:00:0${number}Z`, changed_files: 1,
  auto_merge: null, mergeable: true, mergeable_state: 'clean', gate: 'passed', ...change });
const landing = (change) => pull(3, ['epic/9', EPIC, 'main'], { mergeable_state: 'behind', ...change });
const syncPull = (change) => pull(7, ['sync/9', SYNC, 'epic/9'], { user: KEEPER, ...change });
const syncHead = (change) => ({ head: { ...syncPull().head, ...change } });
const status = (code) => () => Response.json({ message: 'no' }, { status: code });
const gives = (data) => () => Response.json(data);
const lost = () => { throw new Error('socket closed'); };

/** GitHub over HTTP, below the real client, with real parents. `answer` replaces an answer. */
function gitHub({ sync = null, made = commit([EPIC, MAIN]), pulls = [], first = landing(), answer = () => {} } = {}) {
  const refs = { main: MAIN, 'epic/9': first.head.sha, ...(sync && { 'sync/9': sync }) };
  const commits = { [ROOT]: commit([]), [MAIN_BEFORE]: commit([ROOT]), [MAIN]: commit([MAIN_BEFORE]), [EPIC_BEFORE]: commit([ROOT]), [EPIC]: commit([EPIC_BEFORE]), [SYNC]: made };
  const world = { refs, commits, pulls: [first, ...pulls], comments: [], calls: [], answer };
  const at = (id) => world.pulls.find((each) => [String(each.number), each.head.sha].includes(id));
  const reaches = (from, to) => from === to || commits[from].parents.some((parent) => reaches(parent.sha, to));
  const compare = (base, head) => ({ behind_by: reaches(refs[head] ?? head, refs[base] ?? base) ? 0 : 1 });
  const checks = ({ gate, base, statuses = ['completed'] }) => (gate ? statuses.map((each, id) => ({ id, status: each, name: base.ref === 'main' ? 'Gate' : 'Gate (epic)', app: { id: APP, slug: config.apps.release }, output: { title: gate } })) : []);
  const rule = { type: 'required_status_checks', parameters: { strict_required_status_checks_policy: true, required_status_checks: [{ context: 'Gate', integration_id: APP }] } };
  const tips = (branches) => Object.entries(branches).map(([name, tip]) => ({ ref: `refs/heads/${name}`, object: { sha: tip } }));
  const routes = [
    [/^GET rules/, () => [rule]], [/^GET pulls\?(?:head=wimdotgg:(\S+?)&)?.*state=open/, (ref) => world.pulls.filter((each) => each.state === 'open' && (!ref || each.head.ref === ref))],
    [/^GET pulls\/(\d+)$/, at],
    [/^GET pulls\/(\d+)\/files/, () => [{ filename: 'docs/a.md', status: 'modified', additions: 1, deletions: 0, patch: '@@ -1 +1,2 @@\n a\n+b' }]],
    [/^GET compare\/(.+)\.\.\.(.+)/, compare], [/^GET commits\/(\w+)\/check-runs/, (id) => ({ check_runs: checks(at(id)) })],
    [/^GET commits\/(\w+)$/, (id) => ({ sha: refs[id] ?? id, ...commits[refs[id] ?? id] })],
    [/^GET git\/matching-refs\/heads\/(.+)/, (name) => tips({ ...refs, 'sync/90': ROOT }).filter(({ ref }) => ref.startsWith(`refs/heads/${name}`))],
    [/^GET issues\/(\d+)\/comments/, (id) => world.comments.filter(({ number }) => number === id)], [/^GET actions\/runs/, () => ({ workflow_runs: [] })], [/^GET/, () => []],
  ];
  world.fetchImpl = async (url, { method, headers, body: text }) => {
    const name = decodeURIComponent(url.split(`/repos/${OWN}/`)[1]).replace(/([?&])per_page=100&?/, '$1').replace(/[?&]$/, '');
    const [key, body] = [`${method} ${name}`, text && JSON.parse(text)];
    world.calls.push({ key, body, token: headers.Authorization.slice('Bearer '.length) });
    const replaced = world.answer(key, world);
    if (replaced) return replaced();
    const [pattern, read] = routes.find(([each]) => each.test(key));
    return Response.json(read(...pattern.exec(key).slice(1), body) ?? {});
  };
  return world;
}

async function start(name, world, { judge = () => ({ result: 'pass' }), ...extra } = {}) {
  let [log, output] = ['', ''];
  const code = await run(name, { env: { ...env, ...extra }, stdout: (text) => { log += text; }, appendFile: async (_file, text) => { output += text; }, wait: async () => {},
    createClient: (options) => createClient({ ...options, fetchImpl: world.fetchImpl }), evaluators: { judgePull: async (_context, { live }) => judge(live) } });
  return { code, log, steps: /^steps=(.*)\n$/.exec(output)?.[1] };
}

/** The job without the keeper key. Whatever a test does, it only reads, and it hands no step of this lane over. */
async function choose(world, extra = {}) {
  const from = world.calls.length;
  const chosen = await start('choose', world, extra);
  assert.deepEqual(world.calls.slice(from).filter(({ key, token }) => !key.startsWith('GET ') || token !== 'read'), []);
  assert.equal(chosen.steps, undefined);
  return chosen;
}
const lineOf = (log, number) => log.split('\n').filter((line) => line.startsWith(`#${number}: `)).join('\n');
const names = (step, head = EPIC) => `lane \`sync\` names step \`${step}\` at ${head}`;

const OUTDATED = commit([EPIC_BEFORE, MAIN]);
const STATES = [
  ['absent', {}, 'make'], ['cut off after its creation', { sync: EPIC }, 'make'], ['made, without a PR', { sync: SYNC }, 'open'], ['green', { sync: SYNC, pulls: [syncPull()] }, 'merge'],
  ['green, and only main has moved', { sync: SYNC, made: commit([EPIC, MAIN_BEFORE]), pulls: [syncPull()] }, 'merge'],
  ['green, and older than epic/N', { sync: SYNC, made: OUTDATED, pulls: [syncPull()] }, 'remake'], ['older than epic/N, without a PR', { sync: SYNC, made: OUTDATED }, 'remake'],
  // It merged cleanly, so it may still go in; what `main` got since then is for the next sync.
  ['green, while the landing conflicts', { first: landing({ mergeable: false }), sync: SYNC, made: commit([EPIC, MAIN_BEFORE]), pulls: [syncPull()] }, 'merge'],
];
const build = ([, options], extra) => gitHub({ ...structuredClone(options), ...extra });

test('#601 AC1, AC2, AC5: each state of sync/N names its one step in both modes, for an Epic and a stage landing', async () => {
  for (const [name, options, step] of STATES) {
    for (const [type, GATE_MODE] of [['Epic', 'active'], ['Chore', 'shadow']]) {
      const world = build([name, options], { answer: (key) => (key === 'GET issues/9' ? gives({ type: { name: type } }) : undefined) });
      const { code, log } = await choose(world, { GATE_MODE });
      assert.deepEqual([code, lineOf(log, 3)], [0, `#3: ${names(step)}`], name);
      assert.ok(!world.calls.some(({ key }) => /issues\/9\b/.test(key)), 'the type of the issue is never asked for');
    }
  }
});

test('#601 AC1: the oldest landing that passes takes the lane, and one that is unapproved, red, pending or a draft never does', async () => {
  const other = pull(4, ['epic/8', ROOT, 'main'], { mergeable_state: 'behind' });
  const last = pull(5, ['epic/7', MAIN_BEFORE, 'main'], { mergeable_state: 'behind' });
  const world = (change) => {
    const made = gitHub({ first: landing(change), pulls: [last, other] });
    Object.assign(made.refs, { 'epic/8': ROOT, 'epic/7': MAIN_BEFORE });
    return made;
  };
  const wait = (number) => `skipped, lane \`sync\` goes to #${number} in this run`;
  const both = await choose(world());
  assert.deepEqual([3, 4, 5].map((number) => lineOf(both.log, number)), [`#3: ${names('make')}`, `#4: ${wait(3)}`, `#5: ${wait(3)}`]);
  const unapproved = ({ number }) => (number === 3 ? { result: 'fail', failures: [{ what: 'No current owner approval' }] } : { result: 'pass' });
  for (const [change, reason, judge] of [[{}, /a fresh judgement gives `fail`: `No current owner approval`/, unapproved], [{ gate: 'refused' }, /`refused`/],
    [{ gate: 'waiting for project checks' }, /waiting/], [{ gate: null }, /missing/], [{ draft: true }, /a draft/]]) {
    const { log } = await choose(world(change), { judge });
    assert.match(lineOf(log, 3), new RegExp(`^#3: skipped, .*${reason.source}`));
    assert.deepEqual([4, 5].map((number) => lineOf(log, number)), [`#4: ${names('make', ROOT)}`, `#5: ${wait(4)}`]);
  }
});

const FOREIGN = [
  { made: commit([EPIC, MAIN], AGENT) }, { made: commit([EPIC]) }, { made: commit([EPIC, MAIN, ROOT]) }, { made: commit([EPIC, EPIC_BEFORE]) }, { made: commit([MAIN_BEFORE, MAIN]) },
  { sync: EPIC_BEFORE }, { sync: EPIC, pulls: [syncPull(syncHead({ sha: EPIC }))] }, { sync: null, pulls: [syncPull()] },
  ...[{ user: AGENT }, { base: { ref: 'main' } }, { base: { ref: 'epic/8' } }, { draft: true }, syncHead({ sha: ROOT })].map((change) => ({ pulls: [syncPull(change)] })),
  { pulls: [syncPull(), syncPull({ number: 8 })] }, { made: OUTDATED, pulls: [syncPull({ user: AGENT })] },
  // As if GitHub had answered with the PR of another branch.
  { pulls: [syncPull(syncHead({ ref: 'sync/8' }))], answer: (key) => (key.includes('head=') && key.includes('state=open') ? gives([syncPull(syncHead({ ref: 'sync/8' }))]) : undefined) },
];
const SKIPPED = [
  ...FOREIGN.map((options) => [{ sync: SYNC, ...options }, /`sync\/9` or its PR .*left alone as somebody's work/]),
  [{ sync: SYNC, pulls: [syncPull({ gate: null })] }, /#7 waits: .* missing/], [{ sync: SYNC, pulls: [syncPull({ gate: 'waiting for project checks' })] }, /#7 waits: .*project checks/],
  [{ sync: SYNC, pulls: [syncPull({ statuses: ['queued', 'completed'] })] }, /#7 waits: .* passed, but an older check of it is unfinished/], [{ first: landing({ mergeable: null }) }, /not computed/],
  [{ answer: (key) => (key === 'GET git/matching-refs/heads/epic/9' ? gives([{ ref: 'refs/heads/epic/9', object: { sha: ROOT } }]) : undefined) }, /not the head of `epic\/9` any more/],
];
test('#601 AC2, AC3, AC7: a sync that is not ready or is not the keeper\'s is named without a step', async () => {
  await Promise.all(SKIPPED.map(async ([options, reason]) => {
    assert.match(lineOf((await choose(gitHub(options))).log, 3), new RegExp(`^#3: skipped, .*${reason.source}`));
  }));
  const { log } = await choose(build(STATES[3]), { judge: ({ number }) => (number === 7 ? { result: 'fail', failures: [{ what: 'red' }] } : { result: 'pass' }) });
  assert.equal(lineOf(log, 3), '#3: skipped, sync PR #7 waits: a fresh judgement gives `fail`: `red`');
});

const FORKS = [{ full_name: 'wimdotgg/other', owner: { login: 'wimdotgg' } }, null].map((repo) => syncPull({ number: 8, ...syncHead({ repo }) }));
test('#601 AC3: a PR from sync/N of another repository is nobody\'s sync/N: it changes no step and holds no lane back', async () => {
  for (const [name, options, step] of STATES) {
    const { log } = await choose(build([name, { ...options, pulls: [...(options.pulls ?? []), ...FORKS] }]));
    assert.equal(lineOf(log, 3), `#3: ${names(step)}`, name);
  }
});

const STOPS = [
  ...[{}, { sync: EPIC }, { sync: SYNC, made: OUTDATED }, { sync: SYNC, made: OUTDATED, pulls: [syncPull()] }]
    .map((options) => [{ ...options, first: landing({ mergeable: false }) }, 'it conflicts with `main`']),
  [{ sync: SYNC, pulls: [syncPull({ gate: 'refused' })] }, '`Gate (epic)` refuses sync PR #7'],
];
test('#601 AC2, AC4: a conflict and a refused sync are named with their cause, and not as a step', async () => {
  for (const [options, cause] of STOPS) assert.equal(lineOf((await choose(gitHub(options))).log, 3), `#3: lane \`sync\` names no step, because ${cause} at ${EPIC}`);
});

test('#601 AC6: no value of the switch but one that lists `sync` names a step', async () => {
  for (const [GATE_SWEEP_LANES, isOn] of [['sync', true], ['merge, sync', true], ...[undefined, '', 'synch', 'merge, update'].map((value) => [value, false])]) {
    assert.equal((await choose(gitHub(), { GATE_SWEEP_LANES })).log.includes('names step'), isOn, GATE_SWEEP_LANES);
  }
  for (const GATE_MODE of [undefined, '']) assert.doesNotMatch((await choose(gitHub(), { GATE_MODE })).log, /names/);
});

/** Answers one request of a run differently: the one with this index. */
const only = (index, answer) => (_key, { calls }) => (calls.length === index + 1 ? answer : undefined);

test('#601 AC7: a read that fails, or has a missing part, never ends in a step', async () => {
  const good = build(STATES[3]);
  await choose(good);
  const partial = [[{}], [{ number: 7 }], [{ number: 7, head: { ref: 'sync/9' } }]].map(gives);
  const isSyncList = (key) => key.includes('matching-refs') || (key.includes('head=') && key.includes('state=open'));
  await Promise.all(good.calls.flatMap(({ key }, index) => [status(500), status(404), gives({}), lost, ...(isSyncList(key) ? partial : [])].map(async (bad) => {
    const world = build(STATES[3], { answer: only(index, bad) });
    const { log } = await choose(world).catch((error) => ({ log: error.message }));
    assert.doesNotMatch(log, /names/, `${index} ${key}`);
  })));
});
