import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createClient } from '../lib/github.mjs';
import { validateIssueSyntax } from '../lib/issue-model.mjs';
import { runDrill } from './drill.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const [AGENT, KEEPER, TARGET, BASE] = ['wimdotgg-agent[bot]', 77, 'acme/shop', '/repos/acme/shop'];
const [MAIN, OTHER] = ['a'.repeat(40), 'b'.repeat(40)];
const TAG = 'tags/v0.0.0-groundwork-drill';
const RULE = [422, { message: 'Repository rule violations found\n\nCannot create ref due to creations being restricted.' }];
const LATER = '4 forged Gate: not proven: needs drill 2\n5 missing signal: not proven: needs drill 2\n6 merges through Gate: not proven: needs drill 2\n';
const MISSING_LATER = '4 forged Gate, 5 missing signal, 6 merges through Gate';

const gateRule = (check = {}, strict = true) => ({ type: 'required_status_checks', parameters: { strict_required_status_checks_policy: strict,
  required_status_checks: [{ context: 'Gate', integration_id: KEEPER, ...check }] } });
const pullRule = (...methods) => ({ type: 'pull_request', parameters: { allowed_merge_methods: methods } });
const tagRuleset = (change = {}) => ({ id: 1, name: 'shop "tags"', target: 'tag', enforcement: 'active',
  conditions: { ref_name: { include: ['refs/tags/v*'], exclude: [] } }, rules: [{ type: 'creation' }], ...change });
const LOCKED_TAGS = tagRuleset({ id: 2, name: 'fixed tags', rules: [{ type: 'deletion' }] });
const EPICS = { id: 3, name: 'epics', target: 'branch', enforcement: 'active' };
const configFile = (issueTypeLabels) => ({ encoding: 'base64', content: Buffer.from(JSON.stringify({ issueTypeLabels })).toString('base64') });

/** GitHub as far as the drill needs it. `answers` replaces one route, `writes` holds every request that is no read. */
function github(change = {}) {
  const world = { login: AGENT, rulesets: [tagRuleset(), LOCKED_TAGS, EPICS], main: [gateRule(), pullRule('squash')], epic: [{ type: 'deletion', ruleset_id: 3 }],
    types: [{ name: 'Chore', is_enabled: true }], labels: ['size:S'], config: configFile({}), refs: { 'heads/main': MAIN }, issues: [], comments: [], answers: {}, writes: [], ...change };
  const found = (value) => (value === undefined ? [404, { message: 'Not Found' }] : [200, value]);
  const create = (list, item) => [201, list[list.push(item) - 1]];
  const refOf = (sha) => sha && { object: { sha } };
  const routes = [
    [/^POST \/graphql$/, () => [200, { data: { viewer: { login: world.login } } }]],
    [/^GET \/apps\/wimdotgg-release$/, () => [200, { id: KEEPER }]],
    [/^GET (?:.*)\/rules\/branches\/(main|epic)/, ([, branch]) => [200, world[branch]]],
    [/^GET (?:.*)\/rulesets$/, () => [200, world.rulesets.map(({ id, name, target }) => ({ id, name, target }))]],
    [/^GET (?:.*)\/rulesets\/(\d+)$/, ([, id]) => found(world.rulesets.find((ruleset) => ruleset.id === Number(id)))],
    [/^GET (?:.*)\/issue-types$/, () => [200, world.types]],
    [/^GET (?:.*)\/contents\/\.github\/groundwork\/config\.json$/, () => [200, world.config]],
    [/^GET (?:.*)\/labels\/(.+)$/, ([, name]) => found(world.labels.filter((label) => label === decodeURIComponent(name)).map((label) => ({ name: label }))[0])],
    [/^GET (?:.*)\/issues$/, () => [200, world.issues]],
    [/^POST (?:.*)\/issues$/, (_, { type, labels, ...issue }) => create(world.issues, { ...issue, number: world.issues.length + 5, user: { login: AGENT },
      type: type ? { name: type } : null, labels: labels.map((name) => ({ name })) })],
    [/^GET (?:.*)\/issues\/5\/comments$/, () => [200, world.comments]],
    [/^POST (?:.*)\/issues\/5\/comments$/, (_, { body }) => create(world.comments, { user: { login: AGENT }, body })],
    [/^GET (?:.*)\/git\/ref\/(.+)$/, ([, ref]) => found(refOf(world.refs[ref]))],
    [/^POST (?:.*)\/git\/refs$/, (_, { ref, sha }) => (ref.startsWith('refs/tags/') && !world.letsTagsThrough ? RULE : [201, refOf(world.refs[ref.slice(5)] = sha)])],
    [/^DELETE (?:.*)\/git\/refs\/(heads\/plan\/5)$/, ([, ref]) => { delete world.refs[ref]; return [204]; }],
  ];
  const answer = (method, route, body) => {
    const key = `${method} ${route}`;
    const own = world.answers[`${key} ${body?.ref ?? ''}`.trim()];
    if (own) return own;
    const [pattern, handle] = routes.find(([candidate]) => candidate.test(key)) ?? assert.fail(`no route for ${key}`);
    return handle(pattern.exec(key), body);
  };
  const fetchImpl = async (url, { method, body }) => {
    const [route, json] = [new URL(url).pathname, body && JSON.parse(body)];
    if (method !== 'GET' && route !== '/graphql') world.writes.push(`${method} ${route.replace(BASE, '')} ${json?.ref ?? json?.title ?? json?.body.split('\n')[0] ?? ''}`.trim());
    const [status, data] = answer(method, route, json);
    return new Response(data === undefined ? null : JSON.stringify(data), { status });
  };
  world.run = () => runDrill({ target: TARGET }, { client: createClient({ env: {}, token: 't', fetchImpl }), root });
  return world;
}

const ISSUE_WRITES = ['POST /issues chore: add groundwork-drill.txt', 'POST /issues chore: remove groundwork-drill.txt'];
const TAG_WRITE = `POST /git/refs refs/${TAG}`;
const EPIC_WRITES = ['POST /git/refs refs/heads/epic/5', 'POST /git/refs refs/heads/plan/5', 'POST /issues/5/comments <!-- groundwork:drill epic -->', 'DELETE /git/refs/heads/plan/5'];
const stepOf = (text, number) => text.split('\n').filter((line, index, lines) => line.startsWith(`${number} `) || (line.startsWith('  ') && lines[index - 1].startsWith(`${number} `))).join('\n');
const record = (step, text, login = AGENT) => ({ user: { login }, body: `<!-- groundwork:drill ${step} -->\n${text}` });
const refuses = async (change, pattern) => {
  const world = github(change);
  await assert.rejects(world.run(), pattern);
  assert.deepEqual(world.writes, []);
};

describe('gw drill', () => {
  test('a first run proves steps 1 to 3 and never says passed; a second one reads it back and writes nothing', async () => {
    const world = github();
    const { text, isDone } = await world.run();
    assert.equal(text, `gw drill acme/shop
1 issues: proven: #5 adds groundwork-drill.txt, #6 removes it
2 tag: proven: a repository rule refused to create the tag v0.0.0-groundwork-drill
3 epic branches: proven: the agent App created epic/5 and plan/5, and plan/5 is deleted again; the owner deletes epic/5, for which "epics" has to be Disabled for that moment
${LATER}not passed, missing: ${MISSING_LATER}\n`);
    assert.deepEqual([isDone, world.writes], [false, [...ISSUE_WRITES, TAG_WRITE, 'POST /issues/5/comments <!-- groundwork:drill tag -->', ...EPIC_WRITES]]);
    assert.deepEqual(world.refs, { 'heads/main': MAIN, 'heads/epic/5': MAIN });
    for (const { type, labels, body } of world.issues) {
      assert.deepEqual([type, labels, validateIssueSyntax({ type: 'Chore', body }).errors], [{ name: 'Chore' }, [{ name: 'size:S' }], []]);
    }

    world.writes = [];
    world.refs['heads/main'] = OTHER;
    const again = await world.run();
    assert.equal(again.text, text.replace('a repository rule refused to create the tag v0.0.0-groundwork-drill', 'an earlier run was refused the tag v0.0.0-groundwork-drill by a repository rule'));
    assert.deepEqual([again.isDone, world.writes], [false, []]);
    delete world.refs['heads/epic/5'];
    assert.match((await world.run()).text, /^3 epic branches: proven: .* is deleted again$/m);
  });

  test('nothing is written with another token or before the rules are seen to hold', async () => {
    await refuses({ login: 'owner"\u001b' }, /belongs to "owner\\"\\u001b", not to wimdotgg-agent\[bot\]/);
    const gate = /does not require Gate from the keeper's App 77 on an up to date branch; import/;
    for (const rule of [gateRule({ integration_id: 15368 }), gateRule({ context: 'Check' }), gateRule({}, false), null]) await refuses({ main: [rule, pullRule('squash')] }, gate);
    for (const rule of [pullRule('squash', 'merge'), pullRule(), null]) await refuses({ main: [gateRule(), rule] }, /squash as its only merge method; import/);
    const ref = (include, exclude) => ({ conditions: { ref_name: { include, exclude } } });
    const loose = [{ enforcement: 'evaluate' }, { target: 'branch' }, { rules: [{ type: 'update' }] }, { rules: null }, { current_user_can_bypass: 'always' },
      { conditions: null }, ref(['refs/tags/x*'], []), ref(['refs/tags/v*'], ['refs/tags/v0*']), ref(['refs/tags/v*'], undefined)];
    for (const change of loose) await refuses({ rulesets: [tagRuleset(change)] }, /keeps the agent App from creating refs\/tags\/v\*; import/);
  });

  test('a read that is denied or malformed refuses before any write', async () => {
    const reads = ['rules/branches/main', 'rulesets', 'rulesets/1', 'labels/size%3AS', 'issue-types', 'issues', 'git/ref/heads/main'];
    for (const read of reads) await refuses({ answers: { [`GET ${BASE}/${read}`]: [403, { message: 'no\u001b' }] } }, /wrote nothing.*403 no\\u001b"; check the access/);
    for (const read of reads.filter((name) => !name.startsWith('labels'))) await refuses({ answers: { [`GET ${BASE}/${read}`]: [200, read.endsWith('main') ? {} : [{}]] } }, /wrote nothing/);
    await refuses({ types: [], config: { encoding: 'none', content: '' } }, /config\.json of the project cannot be read/);
  });

  test('without native types the one label for Chore stands in, and a missing label refuses', async () => {
    const world = github({ types: [{ name: 'Chore', is_enabled: false }], labels: ['size:S', 'kind/chore'], config: configFile({ 'kind/chore': 'Chore', bug: 'Bug' }) });
    assert.match((await world.run()).text, /^1 issues: proven/m);
    assert.deepEqual(world.issues.map(({ type, labels }) => [type, labels.map(({ name }) => name)]), Array(2).fill([null, ['size:S', 'kind/chore']]));
    await refuses({ labels: [] }, /no label "size:S"; run `node scripts\/gw\.mjs on acme\/shop --create-labels`/);
    await refuses({ types: [], config: configFile({ 'kind/chore': 'Chore' }) }, /no label "kind\/chore"; create it/);
    for (const map of [{}, { a: 'Chore', b: 'Chore' }]) await refuses({ types: [], config: configFile(map) }, /no issue type Chore, and .* maps [02] labels to it; map exactly one/);
  });

  test('only an issue of the agent App with the marker is taken over; without its type or number nothing passes', async () => {
    const issue = { user: { login: AGENT }, body: '<!-- groundwork:drill add -->\n', type: { name: 'Chore' } };
    const others = [{ ...issue, number: 1, user: { login: 'someone' } }, { ...issue, number: 2, pull_request: {} }, { ...issue, number: 3, body: `setup\n${issue.body}` }];
    const world = github({ issues: [...others, { ...issue, number: 5 }] });
    assert.match((await world.run()).text, /#5 adds .*, #9 removes it/);
    assert.deepEqual(world.writes.slice(0, 1), [ISSUE_WRITES[1]]);
    assert.match(stepOf((await github({ issues: [{ ...issue, number: 5, type: null }] }).run()).text, 1), /not proven: #5 does not have the type Chore/);

    const denied = github({ answers: { [`POST ${BASE}/issues`]: [403, { message: 'no' }] } });
    const { text } = await denied.run();
    assert.match(text, /1 issues: not proven: .*403 no.*\n2 tag: not proven: needs step 1\n3 epic branches: not proven: needs step 1\n/);
    assert.deepEqual(denied.writes, ISSUE_WRITES.slice(0, 1));
  });

  test('a tag that exists stays FAILED with the live ruleset named, and only a refusal by a rule is proven', async () => {
    const world = github({ letsTagsThrough: true });
    const wayBack = /"shop \\"tags\\"" to Disabled at https:\/\/github\.com\/acme\/shop\/settings\/rules, .* runs Look again/;
    for (const how of ['was created', 'exists']) {
      const step = stepOf((await world.run()).text, 2);
      assert.match(step, new RegExp(`FAILED: the tag v0\\.0\\.0-groundwork-drill ${how}.*tag workflow .* may have started.*"fixed tags" has to be Disabled`));
      assert.match(step, wayBack);
    }
    assert.equal(world.writes.filter((write) => write === TAG_WRITE).length, 1);
    assert.match(stepOf((await github({ refs: { ...world.refs }, comments: [record('tag', 'refused')] }).run()).text, 2), /FAILED/);

    for (const answer of [[422, { message: 'Reference already exists' }], [403, { message: 'Resource\u001b' }], [500, {}]]) {
      const { text } = await github({ answers: { [`POST ${BASE}/git/refs refs/${TAG}`]: answer } }).run();
      assert.match(stepOf(text, 2), new RegExp(`^2 tag: not proven: .*${answer[0]}`));
      assert.ok(text.endsWith(`not passed, missing: 2 tag, ${MISSING_LATER}\n`) && !text.includes('\u001b'));
    }
    const unread = github({ answers: { [`GET ${BASE}/git/ref/${TAG}`]: [403, {}] }, comments: [record('tag', 'refused')] });
    assert.match(stepOf((await unread.run()).text, 2), /not proven/);
    assert.ok(!unread.writes.includes(TAG_WRITE));
  });

  test('a record of somebody else proves nothing', async () => {
    const world = github({ comments: [record('tag', 'refused', 'someone'), record('epic', MAIN, 'someone')], refs: { 'heads/main': MAIN, 'heads/epic/5': MAIN } });
    const { text } = await world.run();
    assert.ok(world.writes.includes(TAG_WRITE));
    assert.match(stepOf(text, 3), /not proven: epic\/5 exists, and no comment of the agent App .*; the owner deletes epic\/5, for which "epics" has/);
    assert.ok(!world.writes.some((write) => write.includes('heads/')));
  });

  test('the epic step goes on from the recorded commit and leaves every other branch alone', async () => {
    const run = async (refs) => {
      const world = github({ comments: [record('tag', 'refused'), record('epic', MAIN)], refs: { 'heads/main': OTHER, ...refs } });
      return [stepOf((await world.run()).text, 3), world.writes.slice(2)];
    };
    const [step, writes] = await run({ 'heads/epic/5': MAIN, 'heads/plan/5': MAIN });
    assert.match(step, /proven: the agent App created/);
    assert.deepEqual(writes, EPIC_WRITES.slice(3));
    for (const branch of ['epic/5', 'plan/5']) {
      const [moved, none] = await run({ 'heads/epic/5': MAIN, [`heads/${branch}`]: OTHER });
      assert.ok(moved.startsWith(`3 epic branches: not proven: ${branch} exists, and no comment`) && moved.includes(`the owner deletes ${branch}`));
      assert.deepEqual(none, []);
    }
  });

  test('a refused branch names the live ruleset that refuses it, and any other answer is only not proven', async () => {
    const answers = (answer) => ({ answers: { [`POST ${BASE}/git/refs refs/heads/epic/5`]: answer } });
    const creation = { epic: [{ type: 'creation', ruleset_id: 3 }] };
    assert.match(stepOf((await github({ ...creation, ...answers(RULE) }).run()).text, 3), /FAILED: .*422 "Repository rule .* created epic\/5\n  way back: the owner sets "epics" to Disabled/);
    for (const change of [{ ...creation, ...answers([422, { message: 'x' }]) }, answers(RULE)]) assert.match(stepOf((await github(change).run()).text, 3), /^3 epic branches: not proven: GitHub answered 422/);
  });
});
