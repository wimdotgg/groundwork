import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../lib/config.mjs';
import { createClient } from '../lib/github.mjs';
import { run } from './lanes.mjs';

const config = await loadConfig({ root: fileURLToPath(new URL('../../', import.meta.url)) });
const [OWN, APP, KEEPER] = ['wimdotgg/groundwork', 77, { login: `${config.apps.release}[bot]` }];
const env = { GITHUB_ACTIONS: 'true', GITHUB_REPOSITORY: OWN, GITHUB_TOKEN: 'read', GATE_MODE: 'active',
  GATE_SWEEP_LANES: 'merge' };
const sha = (number) => String(number).padStart(40, '0');
const MAIN = sha(900);
const [CURRENT, BEHIND] = [{ behind: 0 }, { behind: 2, mergeable_state: 'behind' }];
const rule = (change, checks = [{ context: 'Gate', integration_id: APP }]) => ({ type: 'required_status_checks',
  parameters: { strict_required_status_checks_policy: true, required_status_checks: checks, ...change } });
const pull = (number, { ref = `issue/${number}`, from = OWN, ...change } = {}) => ({ number, state: 'open', title: `chore: ${number}`, body: null, draft: false,
  user: { login: config.accounts.agent }, base: { ref: 'main', sha: MAIN }, head: { sha: sha(number), ref, repo: { full_name: from, owner: { login: 'wimdotgg' } } },
  created_at: `2026-01-02T00:00:0${number}Z`, changed_files: 1, auto_merge: null, mergeable: true, mergeable_state: 'clean', gate: 'passed', ...CURRENT, ...change });
const status = (code) => () => Response.json({ message: 'no' }, { status: code });
const gives = (data) => () => Response.json(data);
const lost = () => { throw new Error('socket closed'); };

/** GitHub over HTTP, below the real client, so that no request can miss the record. A route replaces one answer. */
function gitHub(pulls, { routes = {} } = {}) {
  const calls = [];
  const at = (id) => pulls.find((each) => [String(each.number), each.head.sha].includes(id));
  const checks = ({ gate, summary = 'text', statuses = ['completed'] }) => (gate ? statuses.map((each, id) => ({ id, status: each, name: 'Gate', app: { id: APP, slug: config.apps.release }, output: { title: gate, summary } })) : []);
  const reads = [[/^rules/, () => [rule()]], [/^pulls\?.*state=open/, () => pulls.filter(({ state }) => state === 'open')], [/^pulls\/(\d+)$/, at],
    [/^pulls\/\d+\/files/, () => [{ filename: 'docs/a.md', status: 'modified', additions: 1, deletions: 0 }]],
    [/^compare\/main\.\.\.(.+)/, (id) => ({ behind_by: at(id).behind })], [/^commits\/(\w+)\/check-runs/, (id) => ({ check_runs: checks(at(id)) })],
  ];
  const fetchImpl = async (url, { method, headers }) => {
    const name = decodeURIComponent(url.split(`/repos/${OWN}/`)[1]).replace(/([?&])per_page=100&?/, '$1').replace(/[?&]$/, '');
    const key = `${method} ${name}`;
    calls.push({ key, token: headers.Authorization.slice('Bearer '.length) });
    if (routes[key]) return routes[key]();
    const [pattern, answer] = reads.find(([each]) => each.test(name));
    return Response.json(answer(pattern.exec(name)[1]));
  };
  return { calls, fetchImpl };
}

async function start(name, world, { judge = () => ({ result: 'pass' }), ...extra } = {}) {
  let log = '';
  const code = await run(name, { env: { ...env, ...extra }, stdout: (text) => { log += text; }, wait: async () => {},
    createClient: (options) => createClient({ ...options, fetchImpl: world.fetchImpl }), evaluators: { judgePull: async (_context, { live }) => judge(live) } });
  for (const { token, key } of world.calls) assert.match(`${token} ${key}`, /^read GET /);
  return { code, log };
}
const lineOf = (log, number) => log.split('\n').filter((line) => line.startsWith(`#${number}: `));

test('the oldest PR that could be merged is chosen, armed or not, every other one gets its reason, and both modes say the same', async () => {
  for (const GATE_MODE of ['shadow', 'active']) {
    const { code, log } = await start('choose', gitHub([pull(6, { draft: true }), pull(5), pull(4, { auto_merge: {} }), pull(3, { gate: null })]), { GATE_MODE });
    assert.deepEqual([code, log.includes('Nothing was written: this job only reads.')], [0, true]);
    assert.deepEqual([3, 4, 5, 6].map((number) => lineOf(log, number)), [['#3: skipped, its `Gate` is missing'], [`#4: chosen for lane \`merge\` at ${sha(4)}`],
      ['#5: skipped, lane `merge` goes to #4 in this run'], ['#6: skipped, it is a draft']]);
  }
});

test('two PRs of the same second go by number, and one whose creation time cannot be read is skipped', async () => {
  const same = { created_at: '2026-01-02T00:00:00Z' };
  const { log } = await start('choose', gitHub([pull(5, same), pull(3, { created_at: 'soon' }), pull(4, same)]));
  assert.deepEqual([3, 4, 5].map((number) => lineOf(log, number)), [['#3: skipped, its creation time cannot be read'], [`#4: chosen for lane \`merge\` at ${sha(4)}`],
    ['#5: skipped, lane `merge` goes to #4 in this run']]);
});

test('a merge state that GitHub has not worked out yet is read once more', async () => {
  const answers = [pull(3, { mergeable: null, mergeable_state: 'unknown' }), pull(3)];
  const { log } = await start('choose', gitHub([pull(3)], { routes: { 'GET pulls/3': () => Response.json(answers.shift()) } }));
  assert.deepEqual([answers, lineOf(log, 3)], [[], [`#3: chosen for lane \`merge\` at ${sha(3)}`]]);
});

const files = (...names) => gives(names.map((filename) => ({ filename, status: 'modified', additions: 1, deletions: 0 })));
const WORKFLOW = '.github/workflows/ci.yml';
test('a PR that a lane may not take is never chosen and gets its reason', async () => {
  const rows = [
    [{ base: { ref: 'epic/9' } }, /base is not `main`/], [{ draft: true }, /draft/], [{ from: 'stranger/groundwork' }, /another repository/],
    [{ user: { login: 'dependabot[bot]' } }, /#405/], [{ user: KEEPER, ref: 'release-please--branches--main' }, /#406/],
    [{ user: KEEPER }, /no lane/], [{ user: { login: 'stranger' } }, /no lane/],
    [{ gate: null }, /`Gate` is missing/], [{ gate: 'refused' }, /`Gate` is `refused`/], [{ gate: 'waiting for project checks' }, /waiting/],
    [{ statuses: ['queued', 'completed'] }, /`Gate` passed, but an older check of it is unfinished/], [{ auto_merge: undefined }, /did not say/], [{ mergeable_state: 'blocked' }, /`blocked`/], [{ mergeable_state: 'unstable' }, /`unstable`/],
    [{ mergeable: null, mergeable_state: 'unknown' }, /`unknown`/], [{ mergeable: false, mergeable_state: 'dirty' }, /`dirty`/],
    [BEHIND, /waits for lane `update`/], [{ ...BEHIND, ref: 'epic/9' }, /waits for `sync\/9` \(#590\)/],
    [{ ref: 'epic/9' }, /it is a landing.* \(#590\)\. With the approval of the owner a session runs `node \S+ exec -- gh pr merge 3 --auto --squash --subject /],
    [{ changed_files: 2 }, /#401/], [{ changed_files: undefined }, /#401/], [{}, /#401/, { 'GET pulls/3/files': files(WORKFLOW) }],
    [{}, /#401/, { 'GET pulls/3/files': gives([{ filename: 'a', previous_filename: WORKFLOW }]) }], [{}, /#401.*socket/, { 'GET pulls/3/files': lost }],
  ];
  for (const [change, reason, routes] of rows) {
    const world = gitHub([pull(3, change)], { routes });
    const { log } = await start('choose', world);
    assert.deepEqual([log.includes('chosen'), lineOf(log, 3).length], [false, 1], log);
    assert.match(lineOf(log, 3)[0], reason);
  }
  const refusal = { result: 'fail', failures: [{ what: 'No current owner approval\n::error::x' }] };
  for (const change of [CURRENT]) {
    const { log } = await start('choose', gitHub([pull(3, change)]), { judge: () => refusal });
    assert.match(log, /^#3: skipped, a fresh judgement gives `fail`: `No current owner approval ::error::x`$/m);
  }
});

const UNFIT = [
  [[rule(), { type: 'merge_queue' }], /merge queue/], [[], /up-to-date/], [[rule({ strict_required_status_checks_policy: false })], /up-to-date/],
  [[rule({}, [{ context: 'Check', integration_id: APP }])], /`Gate` from an App/], [[rule({}, [{ context: 'Gate' }])], /`Gate` from an App/],
  [[rule({}, [{ context: 'Gate', integration_id: 1 }])], /another App/],
];
test('a lane that is not named, an unset mode and rules that do not fit choose no PR', async () => {
  for (const [extra, isOn] of [[{ GATE_SWEEP_LANES: undefined }, false], [{ GATE_SWEEP_LANES: '' }, false], [{ GATE_SWEEP_LANES: 'Merge,sync, dependency' }, false],
    [{ GATE_SWEEP_LANES: 'update, merge' }, true], [{ GATE_MODE: undefined }, false], [{ GATE_MODE: '' }, false]]) {
    const world = gitHub([pull(3)]);
    const { code, log } = await start('choose', world, extra);
    assert.deepEqual([code, world.calls.length > 0, log.includes('chosen')], [0, isOn, isOn]);
  }
  for (const [rules, reason] of UNFIT) {
    const { log } = await start('choose', gitHub([pull(3)], { routes: { 'GET rules/branches/main': gives(rules) } }));
    assert.match(log, reason);
    assert.ok(!log.includes('chosen'));
  }
  await assert.rejects(start('merge', gitHub([])), /one of choose/);
});

const everyRead = (keys, check) => Promise.all([status(500), status(404), gives({}), lost].flatMap((answer) => [...keys].map((key) => check(key, answer))));
test('a read that fails, is missing or says nothing never ends in a choice', async () => {
  for (const change of [CURRENT]) {
    const good = gitHub([pull(3, change)]);
    assert.match((await start('choose', good)).log, /chosen/);
    assert.ok(good.calls.length >= 7);
    await everyRead(new Set(good.calls.map(({ key }) => key)), async (key, answer) => {
      const { log } = await start('choose', gitHub([pull(3, change)], { routes: { [key]: answer } })).catch((error) => ({ log: error.message }));
      assert.doesNotMatch(log, /chosen/, key);
    });
  }
});
