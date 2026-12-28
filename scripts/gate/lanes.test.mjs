import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../lib/config.mjs';
import { createClient } from '../lib/github.mjs';
import { assertVoice } from './assert-voice.mjs';
import fixtures from '../ci/fixtures/gate.json' with { type: 'json' };
import { evaluateChecks } from './checks.mjs';
import { run } from './lanes.mjs';

const config = await loadConfig({ root: fileURLToPath(new URL('../../', import.meta.url)) });
const [OWN, APP, KEEPER] = ['wimdotgg/groundwork', 77, { login: `${config.apps.release}[bot]` }];
const env = { GITHUB_ACTIONS: 'true', GITHUB_REPOSITORY: OWN, GITHUB_TOKEN: 'read', GITHUB_OUTPUT: 'output', GATE_MODE: 'active',
  GATE_SWEEP_LANES: 'merge' };
const sha = (number) => String(number).padStart(40, '0');
const [MAIN, MERGED] = [sha(900), sha(800)];
const CLOSED = /^keeper (PUT pulls\/\d+\/merge|POST issues\/\d+\/comments|PATCH issues\/comments\/\d+)$/;
const [CURRENT, BEHIND] = [{ behind: 0 }, { behind: 2, mergeable_state: 'behind' }];
const rule = (change, checks = [{ context: 'Gate', integration_id: APP }]) => ({ type: 'required_status_checks',
  parameters: { strict_required_status_checks_policy: true, required_status_checks: checks, ...change } });
const pull = (number, { ref = `issue/${number}`, from = OWN, ...change } = {}) => ({ number, state: 'open', title: `chore: ${number}`, body: null, draft: false,
  user: { login: config.accounts.agent }, base: { ref: 'main', sha: MAIN }, head: { sha: sha(number), ref, repo: { full_name: from, owner: { login: 'wimdotgg' } } },
  created_at: `2026-01-02T00:00:0${number}Z`, changed_files: 1, auto_merge: null, mergeable: true, mergeable_state: 'clean', gate: 'passed', ...CURRENT, ...change });
const commit = (parents, message = 'x') => ({ author: KEEPER, parents: parents.map((parent) => ({ sha: parent })), commit: { message } });
const status = (code) => () => Response.json({ message: 'no' }, { status: code });
const gives = (data) => () => Response.json(data);
const lost = () => { throw new Error('socket closed'); };

/** GitHub over HTTP, below the real client. A write changes it, `after` spoils what the write left, and a route replaces one answer. */
function gitHub(pulls, { routes = {}, after = () => {} } = {}) {
  const [calls, comments, commits] = [[], [], {}];
  const at = (id) => pulls.find((each) => [String(each.number), each.head.sha].includes(id));
  const checks = ({ gate, summary = 'text', statuses = ['completed'] }) => (gate ? statuses.map((each, id) => ({ id, status: each, name: 'Gate', app: { id: APP, slug: config.apps.release }, output: { title: gate, summary } })) : []);
  const reads = [[/^rules/, () => [rule()]], [/^pulls\?.*state=open/, () => pulls.filter(({ state }) => state === 'open')], [/^pulls\/(\d+)$/, at],
    [/^pulls\/\d+\/files/, () => [{ filename: 'docs/a.md', status: 'modified', additions: 1, deletions: 0 }]],
    [/^compare\/main\.\.\.(.+)/, (id) => ({ behind_by: at(id).behind })], [/^commits\/(\w+)\/check-runs/, (id) => ({ check_runs: checks(at(id)) })],
    [/^compare/, () => ({ behind_by: 0 })], [/^commits\/(\w+)$/, (id) => commits[id]], [/^issues\/(\d+)\/comments/, (id) => comments.filter(({ number }) => number === id)], [/^actions\/runs/, () => ({ workflow_runs: [] })], [/./, () => []],
  ];
  const writes = [[/^pulls\/(\d+)\/merge/, (id, body) => {
    Object.assign(at(id), { state: 'closed', merged: true, merge_commit_sha: MERGED });
    commits[MERGED] = commit([MAIN], [body.commit_title, body.commit_message, 'Co-authored-by: A <a@b.c>'].filter(Boolean).join('\n\n'));
  }], [/^issues\/(\d+)\/comments/, (number, body) => comments.push({ id: 5, number, user: KEEPER, ...body })]];
  const fetchImpl = async (url, { method, headers, body: text }) => {
    const name = decodeURIComponent(url.split(`/repos/${OWN}/`)[1]).replace(/([?&])per_page=100&?/, '$1').replace(/[?&]$/, '');
    const [key, body] = [`${method} ${name}`, text && JSON.parse(text)];
    calls.push({ key, body, token: headers.Authorization.slice('Bearer '.length) });
    if (routes[key]) return routes[key]();
    const [pattern, answer] = (method === 'GET' ? reads : writes).find(([each]) => each.test(name));
    const data = answer(pattern.exec(name)[1], body);
    if (method === 'PUT') after({ pull: pulls[0], commits });
    return Response.json(method === 'GET' ? data : {});
  };
  return { calls, comments, pulls, routes, fetchImpl, writes: () => calls.filter(({ key }) => !key.startsWith('GET ')) };
}

const STOP = /^WHAT: (?<what>.+)\nWHY: (?<why>.+)\nNEXT: (?<next>.+)\nITEM: /;
async function start(name, world, { judge = () => ({ result: 'pass' }), ...extra } = {}) {
  let [log, output] = ['', ''];
  const code = await run(name, { env: { ...env, ...extra }, stdout: (text) => { log += text; }, appendFile: async (_file, text) => { output += text; }, wait: async () => {},
    createClient: (options) => createClient({ ...options, fetchImpl: world.fetchImpl }), evaluators: { judgePull: async (_context, { live }) => judge(live) } });
  for (const { token, key } of world.writes()) assert.match(`${token} ${key}`, CLOSED);
  for (const { body } of world.comments) assertVoice({ kind: 'lane-stop', body, ...STOP.exec(body)?.groups });
  return { code, log, steps: /^steps=(.*)\n$/.exec(output)?.[1] };
}
const actOn = (world, steps, extra) => start('act', world, { STEPS: steps, KEEPER_TOKEN: 'keeper', ...extra });
/** Both jobs of one run. `between` changes GitHub after the first. */
async function sweep(world, { between = () => {}, ...extra } = {}) {
  const chosen = await start('choose', world, extra);
  between(world);
  const acted = chosen.steps ? await actOn(world, chosen.steps) : { code: 0, log: '' };
  return { ...chosen, code: acted.code, log: chosen.log + acted.log };
}
const written = (world) => world.writes().map(({ key }) => key);
const lineOf = (log, number) => log.split('\n').filter((line) => line.startsWith(`#${number}: `));

test('the oldest PR that could be merged is chosen, armed or not, every other one gets its reason, and only the mode `active` hands it over', async () => {
  for (const [GATE_MODE, isHandedOver] of [['shadow', false], ['active', true]]) {
    const { code, log, steps } = await start('choose', gitHub([pull(6, { draft: true }), pull(5), pull(4, { auto_merge: {} }), pull(3, { gate: null })]), { GATE_MODE });
    assert.deepEqual([code, Boolean(steps), log.includes('Nothing was written, because Gate is in mode `shadow`.')], [0, isHandedOver, !isHandedOver]);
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

test('a PR that a lane may not take is never chosen and gets its reason', async () => {
  const rows = [
    [{ base: { ref: 'epic/9' } }, /base is not `main`/], [{ draft: true }, /draft/], [{ from: 'stranger/groundwork' }, /another repository/],
    [{ user: { login: 'dependabot[bot]' } }, /#405/], [{ user: KEEPER, ref: 'release-please--branches--main' }, /#406/],
    [{ user: KEEPER }, /no lane/], [{ user: { login: 'stranger' } }, /no lane/],
    [{ gate: null }, /`Gate` is missing/], [{ gate: 'refused' }, /`Gate` is `refused`/], [{ gate: 'waiting for project checks' }, /waiting/],
    [{ statuses: ['queued', 'completed'] }, /`Gate` passed, but an older check of it is unfinished/], [{ auto_merge: undefined }, /did not say/], [{ mergeable_state: 'blocked' }, /`blocked`/], [{ mergeable_state: 'has_hooks' }, /`has_hooks`/],
    [{ mergeable: null, mergeable_state: 'unknown' }, /`unknown`/], [{ mergeable: false, mergeable_state: 'dirty' }, /`dirty`/],
    [BEHIND, /waits for lane `update`/], [{ ...BEHIND, ref: 'epic/9' }, /waits for `sync\/9` \(#590\)/],
    [{ ref: 'epic/9' }, /it is a landing.* \(#590\)\. With the approval of the owner a session runs `node \S+ exec -- gh pr merge 3 --auto --squash --subject /],
  ];
  for (const [change, reason] of rows) {
    const world = gitHub([pull(3, change)]);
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

test('AC1: the oldest current PR, here an armed one that changes a workflow, is merged with its title and an empty message, also beside a red check that does not decide, and co-author lines may follow or not', async () => {
  for (const [state, after] of [['clean', undefined], ['unstable', ({ commits }) => { commits[MERGED].commit.message = 'chore: 3 (#3)'; }]]) {
    const world = gitHub([pull(4), pull(3, { mergeable_state: state, auto_merge: {}, body: '## Release notes\n- Added a board.' })], { after, routes: { 'GET pulls/3/files': gives([{ filename: '.github/workflows/ci.yml', status: 'modified', additions: 1, deletions: 0 }]) } });
    const { code, log } = await sweep(world);
    assert.deepEqual([code, world.writes().map(({ key, body }) => [key, body])], [0, [['PUT pulls/3/merge', { sha: sha(3), merge_method: 'squash', commit_title: 'chore: 3 (#3)', commit_message: '' }]]]);
    assert.equal(lineOf(log, 3).at(-1), `#3: merged as ${MERGED}`);
  }
});

test('AC5: beside a merge state of `unstable` a red, missing or unfinished project check of `checks.required` still refuses the merge', async () => {
  const green = { ...fixtures.run, workflowId: 1, runNumber: 1, runId: 1, runConclusion: 'success' };
  for (const [runs, line] of [[[green], /^#3: chosen .*, beside a check that does not decide and is not green$/m], [[{ ...green, conclusion: 'failure' }], /`fail`.*failure/],
    [[], /`fail`.*has no run/], [[{ ...green, status: 'in_progress', conclusion: null }], /skipped, .* is not completed/]]) {
    const { conclusion: result, failures } = evaluateChecks({ ...fixtures, runs, config: { checks: { required: ['test'] } }, baseChangedAt: null });
    assert.match((await start('choose', gitHub([pull(3, { mergeable_state: 'unstable' })]), { judge: () => ({ result, failures }) })).log, line);
  }
});

test('AC8: act writes nothing once the mode, the lane or the rules do not fit any more', async () => {
  const { steps } = await start('choose', gitHub([pull(3)]));
  for (const extra of [{ GATE_MODE: undefined }, { GATE_MODE: 'shadow' }, { GATE_SWEEP_LANES: '' }, { GATE_SWEEP_LANES: 'update' }]) {
    const world = gitHub([pull(3)]);
    assert.deepEqual([(await actOn(world, steps, extra)).code, written(world)], [0, []]);
  }
  for (const [rules, reason] of UNFIT) {
    const world = gitHub([pull(3)], { routes: { 'GET rules/branches/main': gives(rules) } });
    const { code, log } = await actOn(world, steps);
    assert.deepEqual([code, written(world)], [0, []]);
    assert.match(log, reason);
  }
});

test('a PR that changed after it was judged gets no write', async () => {
  const { head } = pull(3);
  for (const fields of [{ head: { ...head, sha: sha(33) } }, { head: { ...head, ref: 'issue/33' } }, { title: 'x' }, { body: 'x' }, { draft: true }, { state: 'closed' }, { base: { ref: 'epic/9' } }, { auto_merge: {} },
    { gate: 'refused' }, { summary: 'x' }, { behind: 1 }, { mergeable_state: 'dirty' }]) {
    const world = gitHub([pull(3)]);
    const { code, log } = await sweep(world, { between: ({ pulls: [first] }) => Object.assign(first, fields) });
    assert.deepEqual([code, written(world), lineOf(log, 3).length], [0, [], 2]);
  }
});

test('a read of act that fails, is missing or says nothing ends without a write', async () => {
  const good = gitHub([pull(3)]);
  const { steps } = await start('choose', good);
  good.calls.length = 0;
  await actOn(good, steps);
  const before = new Set(good.calls.slice(0, good.calls.findIndex(({ key }) => key.startsWith('PUT'))).map(({ key }) => key));
  assert.ok(before.size >= 10);
  await everyRead(before, async (key, answer) => {
    const world = gitHub([pull(3)], { routes: { [key]: answer } });
    const { code, log } = await actOn(world, steps);
    assert.deepEqual([code, written(world), lineOf(log, 3).length], [0, [], 1], `act, ${key}`);
  });
});

test('AC1, AC5: a write that is refused, lost or read back wrong ends red with one comment, and the next run writes nothing', async () => {
  const merge = 'PUT pulls/3/merge';
  const spoil = (id, change) => ({ after: ({ commits }) => Object.assign(commits[id], change(commits[id])) });
  const onPull = (change) => ({ after: ({ pull: first }) => Object.assign(first, change) });
  const message = (change) => spoil(MERGED, (old) => ({ commit: { message: change(old.commit.message) } }));
  const rows = [
    ...[status(405), status(409), status(502), lost].map((answer) => ({ routes: { [merge]: answer } })), { after: lost }, onPull({ merged: false, state: 'open' }),
    message((old) => `${old}\n\nCloses #1`), message((old) => `x${old}`), message((old) => old.replace('\n\n', ' ')), spoil(MERGED, () => commit([MAIN, sha(3)], 'chore: 3 (#3)')),
    { routes: { [`GET commits/${MERGED}`]: lost } }, { routes: { [`GET compare/${MERGED}...main`]: gives({ behind_by: 1 }) } },
  ];
  for (const options of rows) {
    const world = gitHub([pull(3)], options);
    const { code, log } = await sweep(world);
    assert.deepEqual([code, written(world)], [1, [merge, 'POST issues/3/comments']], log);
    assert.ok(world.comments[0].body.includes(`at commit ${world.pulls[0].head.sha}: the merge failed: \``), world.comments[0].body);
    assert.ok(world.comments[0].body.includes(`\nNEXT: Have a session repair it: \`say: continue #3\`.\nITEM: https://github.com/${OWN}/pull/3\n`));
    await sweep(world);
    assert.equal(world.writes().length, 2);
  }
  const silent = gitHub([pull(3)], { routes: { [merge]: lost, 'POST issues/3/comments': status(403) } });
  assert.deepEqual([(await sweep(silent)).code, written(silent)], [1, [merge, 'POST issues/3/comments']]);
});

test('AC5: a stopped PR is left alone at its head, and judged and merged as usual once a person pushes a new one', async () => {
  const world = gitHub([pull(3)], { routes: { 'PUT pulls/3/merge': status(409) } });
  await sweep(world);
  delete world.routes['PUT pulls/3/merge'];
  assert.match((await sweep(world)).log, /^#3: skipped, the keeper stopped at this head/m);
  world.pulls[0].head = { ...world.pulls[0].head, sha: sha(33) };
  assert.equal((await sweep(world)).code, 0);
  assert.deepEqual(world.writes().map(({ key, body }) => [key, body.sha]), [['PUT pulls/3/merge', sha(3)], ['POST issues/3/comments', undefined], ['PUT pulls/3/merge', sha(33)]]);
});

test('malformed steps and a missing keeper token end act before any request', async () => {
  const { steps } = await start('choose', gitHub([pull(3)]));
  const [step] = JSON.parse(steps);
  for (const bad of [[], {}, [null], [step, step], [{ ...step, lane: 'sync' }], [{ ...step, number: 0 }], [{ ...step, number: '3' }], [{ ...step, headSha: 'main' }],
    [{ ...step, digest: undefined }], [{ ...step, force: true }]].map((value) => JSON.stringify(value)).concat('', 'x', undefined)) {
    const world = gitHub([pull(3)]);
    await assert.rejects(actOn(world, bad), /malformed|JSON/);
    assert.deepEqual(world.calls, []);
  }
  const world = gitHub([pull(3)]);
  await assert.rejects(actOn(world, steps, { KEEPER_TOKEN: undefined }), /token is empty/);
  assert.deepEqual(world.calls, []);
});
