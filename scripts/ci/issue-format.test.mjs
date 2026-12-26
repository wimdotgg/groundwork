import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createFixtureClient } from '../lib/github.mjs';
import { loadConfig, repoRoot } from '../lib/config.mjs';
import { REQUIRED_HEADINGS } from '../lib/issue-model.mjs';
import { collect, evaluate } from './issue-format.mjs';

const root = repoRoot(import.meta.url);
const configRoot = fileURLToPath(new URL('../lib/fixtures/config-root/', import.meta.url));
const cases = JSON.parse(await readFile(new URL('./fixtures/issue-format.json', import.meta.url), 'utf8'));
const config = await loadConfig({ root: configRoot });
const REPO = { owner: 'wimdotgg', repo: 'groundwork' };
const INLINE_CONTENT = {
  Outcome: 'o', Scope: 's', Touches: 't', 'Acceptance criteria': '- [ ] AC1 done',
  'Verification plan': 'v', Risk: 'low', Context: 'c', Reproduction: 'r', 'Expected vs actual': 'e',
  Question: 'q?', Timebox: '2h', Output: 'o',
};
const MISSING_HEADING = { Feature: 'Outcome', Bug: 'Reproduction', Chore: 'Scope', Spike: 'Timebox' };

function inlineBody(type, serves = '', omit = []) {
  return REQUIRED_HEADINGS[type]
    .filter((heading) => !omit.includes(heading))
    .map((heading) => `## ${heading}\n\n${heading === 'Serves' ? serves : INLINE_CONTENT[heading]}\n`)
    .join('\n');
}

function inlineFacts(type, body) {
  return {
    eventName: 'issues', action: 'opened', markerCommentExists: false,
    issue: { number: 353, author: 'owner', type, body, labels: [] },
  };
}

async function factsFor(testCase) {
  if (testCase.facts) return testCase.facts;
  const client = testCase.routes ? createFixtureClient(testCase.routes) : undefined;
  const { eventName, payload, env } = testCase;
  return collect({ eventName, payload, env, repo: REPO, client, config, root });
}

for (const testCase of cases) {
  test(testCase.description, async () => {
    if (testCase.expected.throws) {
      await assert.rejects(factsFor(testCase), (error) => error.message.includes(testCase.expected.throws));
      return;
    }
    const result = evaluate(await factsFor(testCase), config);
    assert.equal(result.conclusion, testCase.expected.conclusion);
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.actions, testCase.expected.actions);
  });
}

for (const type of ['Feature', 'Bug', 'Chore', 'Spike']) {
  test(`issue-format relaxed Serves syntax: ${type}`, () => {
    const valid = evaluate(inlineFacts(type, inlineBody(type)));
    assert.deepEqual(valid.actions, [{ kind: 'remove-label', number: 353, label: 'needs-format' }]);

    const missingHeading = MISSING_HEADING[type];
    const missing = evaluate(inlineFacts(type, inlineBody(type, '', [missingHeading])));
    assert.deepEqual(missing.actions[0], { kind: 'add-label', number: 353, label: 'needs-format' });
    assert.match(missing.actions[1].body, new RegExp(`Missing section ## ${missingHeading}`));

    const invalid = evaluate(inlineFacts(type, inlineBody(type, 'AC1')));
    assert.deepEqual(invalid.actions[0], { kind: 'add-label', number: 353, label: 'needs-format' });
    assert.match(invalid.actions[1].body, /Serves lists only E<n> IDs; found AC1/);
  });
}

const labelConfig = { ...config, issueTypeLabels: Object.fromEntries(['Epic', 'Feature', 'Bug', 'Chore', 'Spike'].map((type) => [`type:${type.toLowerCase()}`, type])) };
const CONFIGURED = `configured labels: ${Object.keys(labelConfig.issueTypeLabels).join(', ')}`;
const CLEARED = [{ kind: 'remove-label', number: 353, label: 'needs-format' }];
const flagged = (error) => [{ kind: 'add-label', number: 353, label: 'needs-format' },
  { kind: 'upsert-comment', number: 353, marker: 'issue-format', body: `Issue format errors:\n\n- \`${error}\`` }];
const TYPED = [
  ['native', { type: 'Feature' }, CLEARED],
  ['label-mapped', { labels: ['type:feature'] }, CLEARED],
  ['typeless', {}, flagged('Issue type is missing')],
  ['unknown unmapped', { type: 'Task', used: config }, flagged('Unknown issue type Task')],
  ['unknown mapped', { type: 'Task' }, flagged(`issue #353 has native type "Task"; ${CONFIGURED}; set one of Epic, Feature, Bug, Chore, Spike, then rerun`)],
  ['ambiguous', { labels: ['type:feature', 'type:bug'] }, flagged(`issue #353 has type labels type:feature, type:bug; ${CONFIGURED}; keep exactly one, then rerun`)],
  ['skipped ambiguous', { labels: ['type:feature', 'type:bug'], action: 'assigned' }, []],
];

for (const [name, { type, labels = [], used = labelConfig, action = 'opened' }, expected] of TYPED) {
  test(`#413 AC5: issue-format actions for a ${name} type`, async () => {
    const issue = { number: 353, user: { login: 'owner' }, type: type && { name: type }, body: inlineBody('Feature'), labels: labels.map((label) => ({ name: label })) };
    const client = createFixtureClient({ 'GET /repos/wimdotgg/groundwork/issues/353/comments?per_page=100': { status: 200, data: [] } });
    const facts = await collect({ eventName: 'issues', payload: { action, issue }, repo: REPO, client, config: used, root });
    assert.deepEqual(evaluate(facts).actions, expected);
  });
}
