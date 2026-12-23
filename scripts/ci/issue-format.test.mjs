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
