// Checks the drafts: node check.mjs (from the repository root). Offline.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const out = path.join('.artifacts', 'out');
const load = (file) => import(pathToFileURL(path.resolve(file)).href);
const { FIXTURES, EPICS, ...texts } = await load(`${out}/drill/texts.mjs`);
const { validateIssueSyntax, parseConventionalTitle, footerSessions } = await load('scripts/lib/issue-model.mjs');
const { evaluate, landingSquashMessage } = await load('scripts/ci/pr-metadata.mjs');
const { readAll, render, getter } = await load(`${out}/drill/.github/probes/keeper-reads.mjs`);
const config = JSON.parse(readFileSync('.github/groundwork/config.json', 'utf8'));
const who = { session: '{{SESSION_ID}}', agent: 'claude-opus-5-6/claude-code', time: '2026-12-26 12:00Z' };
let count = 0;
const check = (name, run) => { run(); count += 1; };

const passing = JSON.parse(readFileSync('scripts/ci/fixtures/pr-metadata.json', 'utf8'))[0].facts;
for (const [key, fixture] of Object.entries(FIXTURES)) {
  check(`issue ${key}`, () => {
    const result = validateIssueSyntax({ type: fixture.type, body: texts.issueText(key) });
    assert.ok(result.ok, `${key}: ${JSON.stringify(result.errors)}`);
    assert.ok(parseConventionalTitle(fixture.title), key);
  });
  check(`PR ${key}`, () => {
    const facts = structuredClone(passing);
    facts.pr = { ...facts.pr, title: fixture.title, body: texts.prText(key, { issue: 5, ...who }) };
    facts.issue = { ...facts.issue, type: fixture.type, body: texts.issueText(key) };
    if (!fixture.serves) Object.assign(facts.issue, { ancestors: [], labels: ['size:S'], validLabels: ['size:S'], subIssueCount: 0 }) && Object.assign(facts.pr, { baseRef: 'main' });
    if (fixture.serves) facts.issue.ancestors[0].criterionIds = ['E1'];
    const result = evaluate(facts, config);
    assert.equal(result.conclusion, 'pass', `${key}: ${JSON.stringify(result.errors)}`);
    assert.deepEqual([...new Set(footerSessions(facts.pr.body))], [who.session]);
  });
}
for (const key of Object.keys(EPICS)) {
  check(`epic ${key}`, () => {
    const result = validateIssueSyntax({ type: 'Epic', body: texts.epicText(key) });
    assert.ok(result.ok, `${key}: ${JSON.stringify(result.errors)}`);
    const message = landingSquashMessage({ number: 9, title: EPICS[key].landing, body: texts.landingText(key, { epic: 3, ...who }) });
    assert.equal(message.body, EPICS[key].notes);
  });
}

// keeper-reads: a denied, a redacted and a missing field never read as readable, and only GET is sent.
const desired = JSON.parse(readFileSync('.github/groundwork/settings.json', 'utf8'));
const methods = [];
const reply = (status, body) => ({ ok: status < 400, status, text: async () => (body === undefined ? '' : JSON.stringify(body)) });
async function fake(url, { method }) {
  methods.push(method);
  if (url.endsWith('/repos/o/r')) return reply(200, { visibility: 'public', security_and_analysis: null });
  if (url.includes('/teams')) return reply(404);
  if (url.includes('/vulnerability-alerts')) return reply(404);
  if (url.includes('/environments?')) return reply(200, { environments: [{ name: 'main', protection_rules: [], can_admins_bypass: true }] });
  if (url.endsWith('/environments/main')) return reply(200, { protection_rules: [], can_admins_bypass: true });
  if (url.includes('/environments/main/secrets')) return reply(200, { secrets: [{ name: 'KEEPER_APP_KEY' }] });
  if (url.includes('/rulesets?')) return reply(200, [{ id: 1, name: 'main' }]);
  if (url.includes('/actions/policies?')) return reply(200, { policies: [{ id: 7, name: 'protected-labels-events' }] });
  if (url.includes('/actions/policies/7')) return reply(200, { name: 'protected-labels-events', enforcement: 'active', conditions: {} });
  if (url.includes('/rulesets/1')) return reply(200, { target: 'branch', enforcement: 'active', conditions: {}, rules: [] });
  return reply(403);
}
const calls = [];
const rows = await readAll({ get: getter('TOKEN-VALUE', calls, fake), desired: { ...desired, environments: { ...desired.environments, main: {} } }, rulesetNames: ['main', 'epic-branches'], base: '/repos/o/r' });
const result = (field) => rows.find((entry) => entry.field === field)?.result;
check('reads', () => {
  assert.equal(result('repository.visibility'), 'readable');
  for (const field of ['repository.has_wiki', 'repository.security_and_analysis.secret_scanning.status', 'teamAccess', 'security.vulnerability_alerts',
    'actions.permissions.enabled', 'actions.eventPolicies.protected-labels-events.rules', 'variables', 'rulesets.main.bypass_actors', 'labels']) assert.equal(result(field), 'unreadable', field);
  assert.equal(result('environments.main.secrets'), 'readable');
  for (const field of ['rulesets.epic-branches.rules', 'environments.release.secrets', 'environments.release.can_admins_bypass']) assert.equal(result(field), 'not present', field);
  assert.deepEqual([...new Set(methods)], ['GET']);
  const text = render(rows, { reader: 'x', base: '/repos/o/r', calls });
  assert.ok(!text.includes('TOKEN-VALUE') && !text.includes('KEEPER_APP_KEY'));
});

for (const file of readdirSync(`${out}/drill/rulesets`)) check(file, () => JSON.parse(readFileSync(`${out}/drill/rulesets/${file}`, 'utf8')));
check('main ruleset', () => {
  const { rules } = JSON.parse(readFileSync(`${out}/drill/rulesets/main.json`, 'utf8'));
  assert.ok(!rules.some(({ type }) => type === 'merge_queue'));
  const { parameters } = rules.find(({ type }) => type === 'required_status_checks');
  assert.equal(parameters.strict_required_status_checks_policy, true);
  assert.deepEqual(parameters.required_status_checks, [{ context: 'Gate', integration_id: 5796650 }]);
});

const settings = { ...desired, environments: { main: {}, release: {} } };
const denied = await readAll({ get: getter('T', [], async () => reply(403)), desired: settings, rulesetNames: ['main'], base: '/repos/o/r' });
const POLICY = 'actions.eventPolicies.protected-labels-events.';
const emptyLists = async (url) => (url.includes('/actions/policies?') ? reply(200, { policies: [] }) : reply(404));
const absent = await readAll({ get: getter('T', [], emptyLists), desired: settings, rulesetNames: [], base: '/repos/o/r' });
check('an absent policy has its rows', () => {
  assert.deepEqual(absent.filter(({ field }) => field.startsWith(POLICY)).map((entry) => entry.result), Array(4).fill('not present'));
});
check('a denied list names every dependent field', () => {
  assert.ok(denied.every((entry) => entry.result === 'unreadable'));
  for (const name of Object.keys(settings.environments)) assert.equal(denied.filter(({ field }) => field.startsWith(`environments.${name}.`)).length, 5);
  assert.equal(denied.filter(({ field }) => field.startsWith('rulesets.main.')).length, 5);
  assert.equal(denied.filter(({ field }) => field.startsWith(POLICY)).length, 4);
});

const files = (folder) => readdirSync(folder).flatMap((name) => (statSync(path.join(folder, name)).isDirectory() ? files(path.join(folder, name)) : [path.join(folder, name)]));
const SECRET = /-----BEGIN|\bgh[pousr]_[A-Za-z0-9]{20}|github_pat_[A-Za-z0-9]|[A-Z]:\\Users|@gmail/;
for (const file of files(out).filter((name) => !name.endsWith('check.mjs'))) check(file, () => assert.ok(!SECRET.test(readFileSync(file, 'utf8')), `private text in ${file}`));
console.log(`${count} checks passed`);
