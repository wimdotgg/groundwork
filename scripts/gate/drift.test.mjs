import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { after, test } from 'node:test';
import { createClient } from '../lib/github.mjs';
import { assertVoice } from './assert-voice.mjs';
import { fieldReader, summarize } from './drift.mjs';
import { run } from './sweep.mjs';

const { files, live: LIVE } = JSON.parse(await readFile(new URL('../ci/fixtures/settings-drift.json', import.meta.url), 'utf8'));
const { labels: { labels: [LABEL] }, 'rulesets/main': MAIN, 'rulesets/tags': TAGS } = files;
const root = await mkdtemp(path.join(os.tmpdir(), 'drift-'));
after(() => rm(root, { recursive: true, force: true }));
await cp(new URL('../lib/fixtures/config-root', import.meta.url), root, { recursive: true });
await mkdir(path.join(root, '.github/groundwork/rulesets'));
for (const [name, content] of Object.entries(files)) await writeFile(path.join(root, `.github/groundwork/${name}.json`), JSON.stringify(content));
await writeFile(path.join(root, '.github/groundwork/config.json'), (await readFile(path.join(root, '.github/groundwork/config.json'), 'utf8')).replace('"deploy": "none"', '"deploy": "scripts"'));
const [BOT, RULESETS] = [{ login: 'github-actions[bot]' }, [MAIN, { ...TAGS, bypass_actors: [{ ...TAGS.bypass_actors[0], actor_id: 77 }] }]];
const KEEPER_DENIED = /^(teams|vulnerability-alerts|automated-security-fixes|code-scanning\/default-setup|actions\/(permissions.*|policies|variables)|environments\/main\/(secrets|variables))$/;

/** GitHub over HTTP below the real client; it keeps the issue for a second run, beside a later one, one of a stranger and a PR with the same marker. */
function gitHub({ routes = {}, rulesets = RULESETS, denied, appStatus = 200 } = {}) {
  const [calls, body] = [[], '<!-- groundwork:settings-drift -->'];
  const issues = [{ number: 1, user: { login: 'stranger' }, body }, { number: 2, user: BOT, body, pull_request: {} }];
  const known = { ...LIVE, rulesets: rulesets.map(({ name }, id) => ({ id, name })), ...Object.fromEntries(rulesets.map((ruleset, id) => [`rulesets/${id}`, ruleset])), ...routes };
  const fetchImpl = async (url, { method, headers, body: sentText }) => {
    const name = decodeURIComponent(new URL(url).pathname).replace(/^\/repos\/wimdotgg\/[^/]+\/?/, ''), sent = sentText && JSON.parse(sentText);
    calls.push({ method, name, token: headers.Authorization.slice('Bearer '.length), state: sent?.state });
    if (method === 'POST') issues.unshift(...[9, 5].map((number) => ({ number, user: BOT, ...sent })));
    if (method === 'PATCH') Object.assign(issues.find(({ number }) => name === `issues/${number}`), sent);
    if (method !== 'GET' || name === 'issues') return Response.json(issues);
    if (name.startsWith('/apps/')) return Response.json({ id: 77 }, { status: appStatus });
    const status = denied && KEEPER_DENIED.test(name) ? denied : known[name]?.status ?? (name in known ? 200 : 404);
    return new Response(status === 204 ? null : JSON.stringify(known[name] ?? {}), { status });
  };
  return { calls, routes: known, fetchImpl, writes: () => calls.filter(({ method }) => method !== 'GET').map(({ method, name, state }) => `${method} ${name} ${state}`) };
}

async function start(world, extra, at = root) {
  let [log, text] = ['', ''];
  const env = { GITHUB_REPOSITORY: 'wimdotgg/groundwork', GITHUB_SERVER_URL: 'https://github.com', GITHUB_TOKEN: 'built-in', KEEPER_TOKEN: 'keeper', GATE_MODE: 'active', ...extra };
  assert.equal(await run('drift', { env, root: at, stdout: (part) => { log += part; }, appendFile: async (_file, part) => { text += part; },
    createClient: (options) => createClient({ ...options, fetchImpl: world.fetchImpl }) }), 0);
  const cells = text.split('\n').filter((line) => line.startsWith('| `')).map((line) => line.replaceAll('`', '').slice(2, -2).split(' | '));
  return { log, text, rows: cells.map(([section, key, ...rest]) => `${section} ${key}: ${rest[2] ?? rest[0]}`).filter((row) => !row.endsWith(': match')), all: cells.join('\n') };
}

// Before the first test: once the tests known so far have ended, the runner calls the after hooks, also under a copy that still runs.
// An adopted project and, as the control, the same one without adoption.json. Fixed values, because a project may change its own files.
const [adopted, plain, small] = await Promise.all(['adopted', 'plain', 'small'].map((name) => mkdtemp(path.join(os.tmpdir(), `drift-${name}-`))));
after(() => Promise.all([adopted, plain, small].map((folder) => rm(folder, { recursive: true, force: true }))));
const rulesetOf = (name, ref, rules, bypass = []) => ({ name, target: ref.startsWith('refs/tags/') ? 'tag' : 'branch', enforcement: 'active', conditions: { ref_name: { include: [ref], exclude: [] } }, bypass_actors: bypass, rules });
const PULLS = { type: 'pull_request', parameters: { dismiss_stale_reviews_on_push: true, require_code_owner_review: true } };
const GATE = { type: 'required_status_checks', parameters: { required_status_checks: [{ context: 'Gate', integration_id: 5 }] } };
const KIT_MAIN = rulesetOf('main', '~DEFAULT_BRANCH', [{ type: 'deletion' }, { type: 'non_fast_forward' }, { type: 'required_linear_history' }, PULLS, GATE, { type: 'code_scanning' }], [{ actor_type: 'OrganizationAdmin', actor_id: 1, bypass_mode: 'pull_request' }]);
const [EPIC, ISSUE, IMMUTABILITY] = [rulesetOf('epic-branches', 'refs/heads/epic/*', [PULLS, GATE]), rulesetOf('issue-branches', 'refs/heads/issue/*', [{ type: 'non_fast_forward' }]), rulesetOf('release-tag-immutability', 'refs/tags/v*', [{ type: 'deletion' }])];
const CREATION = rulesetOf('release-tag-creation', 'refs/tags/v*', [{ type: 'creation' }], [{ actor_type: 'Integration', actor_id: '{{app-id:release}}', bypass_mode: 'always' }]);
const [LOOKS, KEEPER] = [['no-issue', 'priority:p0', 'autorelease: pending'], files.settings.environments.main];
const labelsIn = (color) => [LABEL, ...LOOKS.map((name) => ({ name, color, description: '' }))];
const settings = { ...files.settings, repository: { ...files.settings.repository, has_projects: false }, environments: { main: KEEPER, release: { ...KEEPER, secrets: [], variables: [] },
  production: { repos: 'projects', reviewers: ['owner'], prevent_self_review: false, can_admins_bypass: false, deployment_refs: [{ name: 'v*', type: 'tag' }] } } };
const DECLARED = { settings, labels: { labels: labelsIn('ffffff') }, ...Object.fromEntries([KIT_MAIN, EPIC, ISSUE, CREATION, IMMUTABILITY].map((ruleset) => [`rulesets/${ruleset.name}`, ruleset])) };
for (const folder of [adopted, plain, small]) await cp(root, folder, { recursive: true });
for (const folder of [adopted, plain]) await rm(path.join(folder, '.github/groundwork/rulesets/tags.json'));
for (const folder of [adopted, plain]) for (const [name, content] of Object.entries(DECLARED)) await writeFile(path.join(folder, `.github/groundwork/${name}.json`), JSON.stringify(content));
for (const folder of [adopted, small]) await writeFile(path.join(folder, '.github/groundwork/adoption.json'), JSON.stringify({ schemaVersion: 1, adoptedAt: '2026-01-01T00:00:00Z', issues: [] }));

test('#425 AC1: the keeper token only reads, the built-in token only touches the issue, and a missing keeper token ends the run', async () => {
  const [world, unread] = [gitHub({ routes: { labels: [] } }), gitHub()];
  await start(world);
  assert.deepEqual([...new Set(world.calls.map(({ token, method, name }) => (token === 'keeper' ? `keeper ${method}` : `${token} ${method} ${name}`)))], ['keeper GET', 'built-in GET issues', 'built-in POST issues']);
  await assert.rejects(start(unread, { KEEPER_TOKEN: undefined }), /token is empty/);
  for (const method of ['POST', 'PATCH', 'PUT', 'DELETE']) await assert.rejects(fieldReader(createClient({ env: {}, token: 'keeper', fetchImpl: unread.fetchImpl }), []).request(method, '/x'), /only reads/);
  assert.deepEqual(unread.calls, []);
});

test('#425 AC3: what the token may not read is unreadable per field, never match, missing or not ours, for 403 and 404 alike', async () => {
  const rulesets = RULESETS.map(({ bypass_actors: _hidden, ...ruleset }) => ruleset);
  for (const denied of [403, 404]) {
    const { rows, all } = await start(gitHub({ denied, rulesets, routes: { '': { has_wiki: false } } }));
    assert.deepEqual(rows.sort(), [...['actions eventPolicies.protected-labels-events', 'actions permissions.enabled', 'environments main.secrets.APP_KEY', 'environments main.variables.APP_ID', 'repository allow_merge_commit', 'repository security_and_analysis.secret_scanning.status',
      'rulesets main.bypass_actors', 'rulesets tags.bypass_actors', 'security automated_security_fixes', 'security code_scanning_default_setup.state', 'security vulnerability_alerts',
      'teamAccess (anything not declared)', 'teamAccess devs', 'variables (anything not declared)', 'variables DEPLOY', 'variables READY'].map((row) => `${row}: unreadable`), 'variables GATE_MODE: not ours'].sort());
    for (const row of ['environments,main.can_admins_bypass', 'environments,main.deployment_refs', 'security,private_vulnerability_reporting']) assert.ok(all.includes(`${row},match`), row);
  }
});

test('#425 AC1, AC2, AC3: a setting drifts in one row, a second or differently cased name drifts, and names of the project are only "not ours"', async () => {
  const strict = { ...MAIN, rules: [MAIN.rules[0], { type: 'pull_request', parameters: { strict: true, extra: 5 } }, { type: 'update' }] };
  const routes = { labels: [{ ...LABEL, color: 'ffffff' }, { ...LABEL, name: 'theirs' }], teams: [{ slug: 'ops', permission: 'pull' }], environments: { environments: [...LIVE.environments.environments, { name: 'staging' }] },
    'actions/variables': { variables: [...LIVE['actions/variables'].variables, { name: 'THEIRS', value: 'their-value' }, { name: 'GATE_MODE', value: 'active' }] }, 'environments/main/secrets': { secrets: [{ name: 'APP_KEY' }, { name: 'THEIR_KEY' }] },
    'actions/workflows': { workflows: ['dynamic/pages', '.github/workflows/own.yml', '.github/workflows/plan-lint.yml'].map((file) => ({ path: file })) } };
  const { rows, text } = await start(gitHub({ routes, rulesets: [strict, MAIN, { ...MAIN, name: 'Tags' }, RULESETS[1], { ...MAIN, name: 'theirs' }] }));
  assert.deepEqual(rows.sort(), ['environments main.secrets.THEIR_KEY: not ours', 'environments staging: not ours', 'labels bug: differ', 'labels theirs: not ours', 'rulesets Tags: differ', 'rulesets main.rules.pull_request: differ', 'rulesets main.rules.update: extra', 'rulesets main: differ',
    'rulesets theirs: not ours', 'teamAccess devs: missing', 'teamAccess ops: not ours', 'variables GATE_MODE: not ours', 'variables THEIRS: not ours', 'workflows dynamic/pages: not ours']);
  assert.ok(text.includes('\n| `rulesets` | `main` | `"one of each name; the owner decides which one stays"` |') && !text.includes('their-value'), text);
  const project = await start(gitHub({ routes: { ...routes, 'contents/.github/groundwork/kit-version.txt': { status: 403 } } }), { GITHUB_REPOSITORY: 'wimdotgg/app' });
  assert.deepEqual(project.rows.filter((row) => /^workflows|READY/.test(row)), ['variables READY: unreadable', 'workflows .github/workflows/own.yml: not ours', 'workflows dynamic/pages: not ours']);
});

test('#425 AC3: an App ID that cannot be resolved leaves the bypass actors unreadable, a keeper value is due without GATE_MODE in the list, and any other failed read writes nothing', async () => {
  assert.deepEqual((await start(gitHub({ appStatus: 404, routes: { 'actions/workflows': { status: 403 }, 'environments/main/variables': { variables: [] } } }))).rows, ['environments main.variables.APP_ID: missing', 'rulesets tags.bypass_actors: unreadable', 'workflows (anything not declared): unreadable', 'variables GATE_MODE: not ours']);
  const twins = [{ ...MAIN, target: 'tag', rules: [] }, { ...MAIN, rules: [{ type: 'code_scanning' }] }, RULESETS[1]];
  assert.ok((await start(gitHub({ routes: { 'code-scanning/default-setup': { state: 'not-configured' } }, rulesets: twins }))).all.includes('variables,DEPLOY,match'));
  for (const broken of [{ appStatus: 500 }, { routes: { labels: { status: 500 } } }, { routes: { 'vulnerability-alerts': { status: 502 } } }]) {
    const world = gitHub(broken);
    await assert.rejects(start(world), /: 50\d/);
    assert.deepEqual(world.writes(), []);
  }
});

test('#425 AC3: an answer that leaves a part out, or holds an unknown one, is unreadable for exactly the fields it was to fill, never match, missing or deferred', async () => {
  const security = 'security code_scanning_default_setup.state', main = ['conditions', 'enforcement', 'rules.deletion', 'rules.pull_request', 'target'].map((field) => `rulesets main.${field}`);
  const rule = { type: 'required_reviewers', reviewers: [], prevent_self_review: false }, guards = ['main.prevent_self_review', 'main.reviewers'].map((field) => `environments ${field}`);
  const release = (change) => ({ environments: { environments: [{ ...LIVE.environments.environments[0], ...change }, { name: 'theirs' }] } });
  const policies = (...entries) => ({ 'actions/policies': { policies: entries }, 'actions/policies/1': {} }), unread = ['actions eventPolicies.protected-labels-events'];
  const cases = [[{ 'vulnerability-alerts': { enabled: false } }, ['security vulnerability_alerts']], [{ labels: [{ name: 'bug', color: 'cc0000' }] }, ['labels bug']], [policies({ id: 1, name: 'protected-labels-events' }), unread], [policies({ id: 1 }), unread],
    [{ 'actions/variables': { variables: [{ name: 'READY' }, LIVE['actions/variables'].variables[1]] } }, ['variables READY'], 'app'], [{ 'rulesets/1': { ...RULESETS[1], rules: undefined } }, ['rulesets tags.rules']],
    ...[[undefined], [[{}], 'rulesets main.rules.undefined']].map(([rules, ...more]) => [{ 'code-scanning/default-setup': { state: 'not-configured' }, 'rulesets/0': { ...MAIN, rules } }, [...main.slice(2, 4), ...more, security, 'variables DEPLOY']]),
    [{ 'private-vulnerability-reporting': {} }, ['security private_vulnerability_reporting']], [{ 'automated-security-fixes': { enabled: true } }, ['security automated_security_fixes']],
    ...[{}, { state: 'new-state' }].map((setup) => [{ 'code-scanning/default-setup': setup }, [security, 'variables DEPLOY']]), [{ 'actions/permissions': {} }, ['actions permissions.enabled']],
    [{ '': { ...LIVE[''], allow_merge_commit: null } }, ['repository allow_merge_commit']], [{ teams: [{ slug: 'devs' }] }, ['teamAccess devs']], [{ 'rulesets/0': { name: 'main', bypass_actors: [] } }, main],
    [release({ can_admins_bypass: undefined }), ['environments main.can_admins_bypass']], [release({ deployment_branch_policy: undefined }), ['environments main.deployment_refs']],
    ...[undefined, [{}], [{ ...rule, reviewers: undefined }], [{ ...rule, prevent_self_review: undefined }]].map((rules) => [release({ protection_rules: rules }), guards]), [release({ protection_rules: [rule] }), []]];
  for (const [routes, fields, repo = 'groundwork'] of cases) {
    assert.deepEqual((await start(gitHub({ routes }), { GITHUB_REPOSITORY: `wimdotgg/${repo}` })).rows.filter((row) => !row.endsWith(': not ours')).sort(), fields.map((field) => `${field}: unreadable`), JSON.stringify(routes));
  }
});

test('#425 AC5: one issue follows the state: silent while unchanged, reopened by something new, closed when nothing is left', async () => {
  const world = gitHub();
  const steps = [[{}, []], [{ labels: [], teams: [] }, ['POST issues undefined']], [{}, []], [{ teams: LIVE.teams }, ['PATCH issues/5 undefined']], [{ teams: [] }, ['PATCH issues/5 open']],
    [{ teams: LIVE.teams, labels: [LABEL] }, ['PATCH issues/5 closed']], [{}, []]];
  for (const [change, expected] of steps) {
    const before = world.writes().length;
    Object.assign(world.routes, change);
    await start(world);
    assert.deepEqual(world.writes().slice(before), expected);
  }
});

test('#425 AC5: shadow reports in the summary and the log alone, a hostile name stays one inert cell, and only names with nothing to do are cut', async () => {
  const [world, off] = [gitHub({ routes: { labels: [{ ...LABEL, name: 'a|b`@owner <img src=x>\n[x](http://evil) #1' }] } }), gitHub()];
  const { log, text } = await start(world, { GATE_MODE: 'shadow' });
  assert.ok(text.startsWith('## Settings drift\n') && log.includes(text.trim()) && log.startsWith('::stop-commands::'));
  assert.ok(text.includes("\n| `labels` | `a¦b'@owner <img src=x> [x](http://evil) #1` | `not ours` |\n"), text);
  await start(off, { GATE_MODE: '' });
  assert.deepEqual([world.calls.every(({ token }) => token === 'keeper'), world.writes(), off.calls], [true, [], []]);
  const long = await start(gitHub({ routes: { teams: [], labels: Array.from({ length: 3000 }, (_, index) => ({ ...LABEL, name: `label ${index}` })) } }));
  assert.ok(long.text.length < 60_000 && /^28\d\d more names are not listed\.$/m.test(long.text) && long.rows.includes('teamAccess devs: missing'), long.text);
});

test('#425 AC4: the guide names page, file and undo, exports before it imports, offers no admin command and speaks with the voice of Gate', async () => {
  const { text } = await start(gitHub({ routes: { teams: [] }, rulesets: [{ ...MAIN, enforcement: 'disabled' }] }));
  const order = ['already shows the check `Gate` as passed', 'Export ruleset', 'Download raw file', 'such as `-old`', 'Import a ruleset', 'delete the one you renamed', 'Undo', '"{{app-id:release}}"` with `77`', '| Section |'].map((part) => text.indexOf(part));
  assert.deepEqual([order.includes(-1), order], [false, order.toSorted((a, b) => a - b)]);
  for (const link of ['blob/main/.github/groundwork/rulesets/main.json', 'blob/main/.github/groundwork/rulesets/tags.json', 'settings/rules', 'settings/access']) assert.ok(text.includes(`](https://github.com/wimdotgg/groundwork/${link})`), link);
  assert.doesNotMatch(text, /apply-settings|request\.mjs|\bgh /);
  assert.doesNotMatch((await start(gitHub({ routes: { teams: [] } }))).text, /Import a ruleset/);
  const summary = summarize(['differ', 'missing', 'unreadable', 'not ours'].map((result) => ({ result })));
  assertVoice(summary);
  assert.deepEqual([/^2 .* 1 /.test(summary.what), summary.next.startsWith('Ask the owner to ')], [true, true]);
});

// As the keeper reads what was imported: no bypass list, no code_scanning, and the empty list that GitHub adds on saving.
const imported = ({ bypass_actors: _hidden, ...ruleset }, name = `groundwork-${ruleset.name}`) => ({ ...ruleset, name,
  rules: ruleset.rules.filter(({ type }) => type !== 'code_scanning').map((rule) => (rule.type === 'pull_request' ? { ...rule, parameters: { ...rule.parameters, required_reviewers: [] } } : rule)) });
const THEIR_MAIN = { name: 'main', target: 'branch', enforcement: 'active', conditions: KIT_MAIN.conditions, rules: [{ type: 'pull_request', parameters: { dismiss_stale_reviews_on_push: false, require_code_owner_review: false } }, { type: 'required_status_checks', parameters: { required_status_checks: [{ context: 'Verify' }, { context: 'PR metadata' }] } }] };
const [OURS_MAIN, OURS_EPIC, OURS_REST] = [imported(KIT_MAIN), imported(EPIC), [imported(ISSUE), imported(CREATION, CREATION.name), imported(IMMUTABILITY, IMMUTABILITY.name)]];
const [COPY, told] = [[THEIR_MAIN, OURS_MAIN, OURS_EPIC, ...OURS_REST], (rows) => rows.filter((row) => !/: (unreadable|deferred)$/.test(row)).sort()];
const COPY_ROUTES = { '': { ...LIVE[''], has_projects: true, has_wiki: true }, labels: labelsIn('000000'), 'private-vulnerability-reporting': { enabled: false },
  'contents/.github/groundwork/kit-version.txt': {}, 'actions/variables': { variables: [...LIVE['actions/variables'].variables, { name: 'GATE_MODE', value: 'active' }] } };
const copy = (rulesets = COPY, routes = {}) => gitHub({ rulesets, routes: { ...COPY_ROUTES, ...routes } });
const inProject = (world, at = adopted) => start(world, { GITHUB_REPOSITORY: 'wimdotgg/app' }, at);
const between = (text, from, to) => text.slice(text.indexOf(from), text.indexOf(to));
const IMPORTING = /Import a ruleset|Import a drifted|Export ruleset|Download raw file|-old|\bdelete the\b|blob\/main/;

test('#672 AC1, AC2, AC5: in an adopted project the names of On are compared, what was kept is not ours, and what cannot be told is maybe yours, with no import step', async () => {
  const { rows, text, all } = await inProject(copy());
  assert.deepEqual(told(rows), ['environments production: missing', 'environments release: missing', ...LOOKS.map((name) => `labels ${name}: not ours`), 'repository has_projects: maybe yours', 'repository has_wiki: maybe yours',
    'security private_vulnerability_reporting: maybe yours', 'rulesets main: not ours', 'variables GATE_MODE: not ours'].sort());
  assert.deepEqual(rows.filter((row) => row.startsWith('rulesets ') && row.endsWith(': unreadable')).sort(), ['groundwork-epic-branches', 'groundwork-issue-branches', 'groundwork-main', 'release-tag-creation', 'release-tag-immutability'].map((name) => `rulesets ${name}.bypass_actors: unreadable`));
  for (const key of ['groundwork-main.rules.pull_request', 'groundwork-epic-branches.rules.pull_request', 'groundwork-issue-branches.enforcement', 'release-tag-creation.rules.creation']) assert.ok(all.includes(`rulesets,${key},match`), key);
  for (const pattern of [IMPORTING, /\bdelete\b|A drifted ruleset/]) assert.doesNotMatch(text, pattern);
  assert.match(text, /^WHAT: 2 live settings .* 3 may be the project's own\.$/m);
  assert.ok(text.includes('only while a workflow of groundwork uses it') && !between(text, '### Maybe yours', '### Nothing to do').includes(']('), text);
});

test('#672 AC2, AC3: a ruleset of On that was changed or removed still drifts, and the text says how to put it back', async () => {
  const rules = OURS_MAIN.rules.map((rule) => (rule.type === 'required_status_checks' ? { ...rule, parameters: { ...rule.parameters, required_status_checks: [{ context: 'Verify' }] } } : rule));
  const { rows, text } = await inProject(copy([THEIR_MAIN, { ...OURS_MAIN, enforcement: 'disabled', rules: [...rules, { type: 'update' }] }, ...OURS_REST], { labels: [LABEL], teams: [] }));
  for (const row of [`labels ${LOOKS[0]}: missing`, 'teamAccess devs: missing']) assert.ok(rows.includes(row), row);
  assert.deepEqual(told(rows).filter((row) => row.startsWith('rulesets ')), ['rulesets groundwork-epic-branches: missing', 'rulesets groundwork-main.enforcement: differ',
    'rulesets groundwork-main.rules.required_status_checks: differ', 'rulesets groundwork-main.rules.update: extra', 'rulesets main: not ours']);
  for (const part of ['### A drifted ruleset of groundwork', '`node scripts/gw.mjs on OWNER/REPO`', '`--name`', 'writes no file for it', 'Never rename, disable or delete']) assert.ok(text.includes(part), part);
  assert.doesNotMatch(text, IMPORTING);
});

test('#672 AC4, AC5: without a live ruleset of On, or with another one, and for a changed environment, the row is maybe yours and has neither page nor step', async () => {
  const environment = { name: 'production', can_admins_bypass: false, deployment_branch_policy: { custom_branch_policies: true }, protection_rules: [{ type: 'required_reviewers', prevent_self_review: false, reviewers: [{ type: 'User', reviewer: { login: 'theirs' } }] }] };
  const routes = { environments: { environments: [...LIVE.environments.environments, environment] }, 'environments/production/deployment-branch-policies': { branch_policies: [{ name: 'v*', type: 'tag' }] },
    'environments/production/secrets': { secrets: [] }, 'environments/production/variables': { variables: [] },
    teams: [{ slug: 'devs', permission: 'pull' }], 'actions/variables': { variables: [{ name: 'READY', value: 'theirs' }] } };
  const { rows, text } = await inProject(copy([THEIR_MAIN, OURS_EPIC, ...OURS_REST, { ...OURS_MAIN, name: 'groundwork-main-2' }], routes));
  assert.deepEqual(told(rows).filter((row) => /^(rulesets|environments) /.test(row)), ['environments production.reviewers: maybe yours', 'environments release: missing', 'rulesets groundwork-main-2: maybe yours',
    ...['deletion', 'non_fast_forward', 'pull_request', 'required_linear_history', 'required_status_checks'].map((type) => `rulesets main.rules.${type}: maybe yours`)]);
  for (const row of ['teamAccess devs: maybe yours', 'variables READY: maybe yours']) assert.ok(rows.includes(row), row);
  const maybe = between(text, '### Maybe yours', '### Nothing to do');
  assert.ok(maybe.includes('| `groundwork-main-2` |') && maybe.includes('dismiss_stale_reviews_on_push: false') && !maybe.includes(']('), text);
  assert.ok(text.includes('only while a workflow of groundwork uses it'), text);
  for (const pattern of [IMPORTING, /A drifted ruleset/]) assert.doesNotMatch(text, pattern);
});

test('#672 AC6: without adoption.json the same live project gets the report as before', async () => {
  const { rows, text } = await inProject(copy(), plain);
  for (const row of ['rulesets main.rules.pull_request: differ', 'rulesets epic-branches: missing', 'rulesets issue-branches: missing', 'rulesets groundwork-main: not ours', 'labels no-issue: differ', 'repository has_wiki: differ']) assert.ok(rows.includes(row), row);
  for (const part of ['### Import a drifted ruleset', 'Import a ruleset', 'for a drifted ruleset, follow the import steps instead']) assert.ok(text.includes(part), part);
  assert.doesNotMatch(text, /maybe yours|A drifted ruleset|Maybe yours/);
});

test('#672 AC4: a maybe yours row alone opens the issue, a new one reopens it, and while one is left it stays open', async () => {
  const world = gitHub();
  const [wiki, merge] = [{ ...LIVE[''], has_wiki: true }, { ...LIVE[''], has_wiki: true, allow_merge_commit: false }];
  const steps = [[LIVE[''], []], [wiki, ['POST issues undefined']], [LIVE[''], ['PATCH issues/5 closed']], [wiki, ['PATCH issues/5 open']], [merge, ['PATCH issues/5 open']], [wiki, ['PATCH issues/5 undefined']]];
  for (const [repository, expected] of steps) {
    const before = world.writes().length;
    world.routes[''] = repository;
    const { rows } = await inProject(world, small);
    assert.deepEqual([world.writes().slice(before), rows.includes('repository has_wiki: maybe yours')], [expected, repository.has_wiki]);
  }
});

test('#672 AC4: the summary with a maybe yours row speaks with the voice of Gate and says to leave it', () => {
  const summary = summarize(['differ', 'maybe yours', 'maybe yours'].map((result) => ({ result })));
  assertVoice(summary);
  assert.deepEqual([/^1 .* 0 .* 2 may be the project's own\.$/.test(summary.what), summary.next.endsWith('Leave each row that reads `maybe yours` as it is, unless the owner knows that groundwork made it.')], [true, true]);
});
