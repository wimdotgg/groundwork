import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { isNotOurs } from '../lib/fixtures/checkout.mjs';
import { createFixtureClient } from '../lib/github.mjs';
import { collect, evaluate } from './failure-alert.mjs';

const cases = JSON.parse(await readFile(new URL('./fixtures/failure-alert.json', import.meta.url), 'utf8'));
const REPO = { owner: 'wimdotgg', repo: 'groundwork' };

async function factsFor(testCase) {
  if (testCase.facts) return testCase.facts;
  const client = testCase.routes ? createFixtureClient(testCase.routes) : undefined;
  const { eventName, payload } = testCase;
  return collect({ eventName, payload, repo: REPO, client });
}

for (const testCase of cases) {
  test(testCase.description, async () => {
    if (testCase.expected.throws) {
      await assert.rejects(factsFor(testCase), (error) => error.message.includes(testCase.expected.throws));
      return;
    }
    const result = evaluate(await factsFor(testCase));
    assert.equal(result.conclusion, testCase.expected.conclusion);
    assert.deepEqual(result.errors, []);
    if (testCase.expected.warningsInclude === undefined) assert.deepEqual(result.warnings, []);
    assert.deepEqual(result.actions, testCase.expected.actions);
  });
}

// The pull_request success rule in evaluate holds only while the closed run carries just the notifier job.
const RELEASE_WORKFLOW_URL = new URL('../../.github/workflows/release-please.yml', import.meta.url);
// A project with its own releases does not get ours.
const isLeftOut = (t) => isNotOurs(t, '.github/workflows/release-please.yml');
const NOTIFIER_JOB = 'dispatch-on-main';
const RELEASE_JOB = 'release-please';
const DISPATCH_ONLY_TERM = "github.event_name == 'workflow_dispatch'";
const JOB_HEADER = /^ {2}([\w-]+):\s*(#.*)?$/;
const JOB_HEADER_INDENT = 2;
const JOB_KEY_INDENT = 4;
const CONDITION_CONTINUATION_INDENT = 6;
const TOP_LEVEL_KEY = /^[^\s#]/;
const PLAIN_TOP_LEVEL_KEY = /^[\w-]+:/;
const LONE_CR = /\r(?!\n)/;
const NON_ASCII = /[^\x20-\x7E\r\n]/;
const BLANK_OR_COMMENT_LINE = /^ *(#.*)?$/;
const VALUE_TOKEN = String.raw`(?:[\w./@-]+|==|!=|&&|'[\w-]*'|\[[\w, -]*\]|\$\{\{ [\w.-]+ \}\})`;
const VALUE = String.raw`(?=[\w./$'[])${VALUE_TOKEN}(?: ${VALUE_TOKEN})*`;
const ENTRY = String.raw`(?:[\w-]+:(?: (?:>-|${VALUE}))?|${VALUE})`;
const ALLOWED_LINE = new RegExp(String.raw`^(?:  )*(?:- )?${ENTRY}(?: #.*)?$`);

function unreadableLine(line) {
  return new Error(`unreadable line in release-please.yml: ${line}`);
}

// Fails closed: the parser reads job headers and `on:` triggers at 2 spaces, job keys at 4 and `if` continuations at 6
// or more. A quoted or flow-mapping key, or a line at 1, 3 or 5 spaces, is valid YAML it would misread, so the test
// refuses it.
function assertReadableLine(line) {
  const content = line.trimStart();
  if (content === '' || content.startsWith('#')) return;
  const indent = line.length - content.length;
  const misreadIndent = indent < CONDITION_CONTINUATION_INDENT && indent % 2 === 1;
  if (misreadIndent || (indent === JOB_HEADER_INDENT && !JOB_HEADER.test(line))) throw unreadableLine(line);
}

// Allowlist, so a YAML form the line readers would misread refuses by default: ASCII only, LF or CRLF breaks, plain
// top-level keys, and every other line an even indent, an optional `- `, then `key:`, `key: >-`, `key: value` or a bare
// value. A value is plain words, `==`, `!=`, `&&`, single-quoted words, `[a, b]` flows and `${{ name }}` expressions,
// so no quote, flow or block scalar can open a value whose next line would read as a key.
function assertReadableWorkflow(workflowText) {
  if (LONE_CR.test(workflowText)) throw new Error('unreadable line break in release-please.yml');
  if (NON_ASCII.test(workflowText)) throw new Error('unreadable character in release-please.yml');
  for (const line of workflowText.split(/\r?\n/)) {
    if (BLANK_OR_COMMENT_LINE.test(line)) continue;
    const quotedTopLevelKey = TOP_LEVEL_KEY.test(line) && !PLAIN_TOP_LEVEL_KEY.test(line);
    if (quotedTopLevelKey || !ALLOWED_LINE.test(line)) throw unreadableLine(line);
  }
}

function jobConditions(workflowText) {
  assertReadableWorkflow(workflowText);
  const jobsText = workflowText.split(/^jobs:\s*$/m)[1] ?? '';
  const jobs = new Map();
  let current = null;
  for (const line of jobsText.split(/\r?\n/)) {
    if (TOP_LEVEL_KEY.test(line)) break;
    assertReadableLine(line);
    const jobHeader = JOB_HEADER.exec(line);
    if (jobHeader) {
      current = { condition: '', inCondition: false };
      jobs.set(jobHeader[1], current);
      continue;
    }
    if (current !== null) readConditionLine(current, line);
  }
  return new Map([...jobs].map(([job, state]) => [job, state.condition.trim()]));
}

function readConditionLine(state, line) {
  const content = line.trim();
  const indent = line.length - line.trimStart().length;
  const condition = /^if:\s*(.*)$/.exec(content);
  if (condition && indent === JOB_KEY_INDENT) {
    state.inCondition = true;
    state.condition = condition[1].replace(/^>-?\s*$/, '');
    return;
  }
  if (state.inCondition && content !== '' && indent >= CONDITION_CONTINUATION_INDENT) state.condition += ` ${content}`;
  else if (content !== '') state.inCondition = false;
}

// Every AND term must be a plain comparison, so `||`, grouping, negation, `${{ }}` and a trailing or own-line YAML
// comment cannot carry a dispatch term the real condition lacks.
const PLAIN_TERM = /^[\w.]+( (==|!=) ('[\w-]*'|[\w.]+))?$/;

function requiresTerm(condition, requiredTerm) {
  const terms = condition.split('&&').map((term) => term.trim());
  return terms.every((term) => PLAIN_TERM.test(term)) && terms.includes(requiredTerm);
}

function runsOnlyOnDispatch(condition) {
  return requiresTerm(condition, DISPATCH_ONLY_TERM);
}

// Mirrors NOTIFIER_RUN_EVENT in failure-alert.mjs: evaluate keeps the alert open after a success on this event.
const NOTIFIER_RUN_EVENT = 'pull_request';
const NOTIFIER_RUN_TERM = `github.event_name == '${NOTIFIER_RUN_EVENT}'`;
const ON_KEY = /^on:/;
const BLOCK_ON_KEY = /^on:\s*(#.*)?$/;

// Reads the keys at 2 spaces between `on:` and the next top-level key. Fails closed: refuses a flow, scalar or second
// `on:`.
function workflowTriggers(workflowText) {
  assertReadableWorkflow(workflowText);
  const lines = workflowText.split(/\r?\n/);
  const onLines = lines.filter((line) => ON_KEY.test(line));
  if (onLines.length !== 1 || !BLOCK_ON_KEY.test(onLines[0])) throw new Error('release-please.yml needs one block-mapping on: key');
  const triggers = [];
  for (const line of lines.slice(lines.indexOf(onLines[0]) + 1)) {
    if (TOP_LEVEL_KEY.test(line)) break;
    assertReadableLine(line);
    const trigger = JOB_HEADER.exec(line);
    if (trigger) triggers.push(trigger[1]);
  }
  return triggers;
}

function assertNotifierRunsOnPullRequest(workflowText) {
  const condition = jobConditions(workflowText).get(NOTIFIER_JOB) ?? '';
  if (!requiresTerm(condition, NOTIFIER_RUN_TERM)) throw new Error(`${NOTIFIER_JOB} job can run on an event other than ${NOTIFIER_RUN_EVENT}`);
  if (!workflowTriggers(workflowText).includes(NOTIFIER_RUN_EVENT)) throw new Error(`release-please.yml on: does not trigger on ${NOTIFIER_RUN_EVENT}`);
}

test('release-please.yml: the release job runs only on workflow_dispatch and only the notifier can run on pull_request', async (t) => {
  if (isLeftOut(t)) return;
  const conditions = jobConditions(await readFile(RELEASE_WORKFLOW_URL, 'utf8'));
  assert.ok(conditions.has(NOTIFIER_JOB), `no ${NOTIFIER_JOB} job`);
  assert.ok(runsOnlyOnDispatch(conditions.get(RELEASE_JOB) ?? ''), `${RELEASE_JOB} job can run on an event other than workflow_dispatch`);
  const otherJobs = [...conditions].filter(([job, condition]) => job !== NOTIFIER_JOB && !runsOnlyOnDispatch(condition)).map(([job]) => job);
  assert.deepEqual(otherJobs, [], 'jobs besides the notifier that can run on pull_request');
});

test('release-please.yml: dispatch-on-main runs only on pull_request and the workflow triggers on pull_request', async (t) => {
  if (isLeftOut(t)) return;
  const workflowText = await readFile(RELEASE_WORKFLOW_URL, 'utf8');
  assert.doesNotThrow(() => assertNotifierRunsOnPullRequest(workflowText));
});

const ON_BLOCK = /^on:.*\n(?:[ #].*\n|\n)*/m;
const NOTIFIER_REJECTION = /dispatch-on-main job can run on an event other than pull_request/;
const TRIGGER_REJECTION = /on: does not trigger on pull_request/;
const ON_FORM_REJECTION = /needs one block-mapping on: key/;
const UNREADABLE_REJECTION = /unreadable line in release-please.yml/;
const PULL_REQUEST_TRIGGER = /^ {2}pull_request:.*\n(?: {4}.*\n)*/m;
const NOTIFIER_MUTATIONS = [
  { name: 'pull_request term removed from the dispatch-on-main if', pattern: /github\.event_name == 'pull_request' &&/, replacement: '', rejection: NOTIFIER_REJECTION },
  { name: 'pull_request term replaced by push in the dispatch-on-main if', pattern: /github\.event_name == 'pull_request'/, replacement: "github.event_name == 'push'", rejection: NOTIFIER_REJECTION },
  { name: 'pull_request removed from on:', pattern: PULL_REQUEST_TRIGGER, replacement: '', rejection: TRIGGER_REJECTION },
  { name: 'pull_request commented out in on:', pattern: /^ {2}pull_request:/m, replacement: '  # pull_request:', rejection: TRIGGER_REJECTION },
  { name: 'pull_request renamed to pull_request_target in on:', pattern: /^ {2}pull_request:/m, replacement: '  pull_request_target:', rejection: TRIGGER_REJECTION },
  { name: 'on: in flow form', pattern: ON_BLOCK, replacement: 'on: [pull_request_target, workflow_dispatch]\n\n', rejection: ON_FORM_REJECTION },
  { name: 'on: in scalar form', pattern: ON_BLOCK, replacement: 'on: pull_request\n\n', rejection: ON_FORM_REJECTION },
  {
    name: 'pull_request key inside an open quoted value in on:',
    pattern: PULL_REQUEST_TRIGGER,
    replacement: '  workflow_call:\n    inputs:\n      note:\n        description: "first\n  pull_request:\n        second"\n',
    rejection: UNREADABLE_REJECTION,
  },
  {
    name: 'pull_request if inside an open quoted value after the dispatch-on-main if',
    pattern: /^ {4}if: >-\n {6}github\.event_name == 'pull_request' &&\n((?: {6}.*\n)*)/m,
    replacement: "    if: >-\n      github.event_name == 'push' &&\n$1    name: \"dispatch\n    if: github.event_name == 'pull_request'\n    on main\"\n",
    rejection: UNREADABLE_REJECTION,
  },
  {
    name: 'pull_request key inside a flow sequence left open by a comment in on:',
    pattern: PULL_REQUEST_TRIGGER,
    replacement: '  workflow_call:\n    inputs: [a, #]\n  pull_request:\n    ]\n',
    rejection: UNREADABLE_REJECTION,
  },
  { name: 'top-level value left open', pattern: /^name: release-please$/m, replacement: 'name: "release-please', rejection: UNREADABLE_REJECTION },
  { name: 'quoted top-level key', pattern: /^permissions:/m, replacement: '"permissions":', rejection: UNREADABLE_REJECTION },
  {
    name: 'pull_request key inside a quoted anchor name in on:',
    pattern: ON_BLOCK,
    replacement: "on:\n    &a' { workflow_dispatch: , push: { branches: [ 'c\n  pull_request:\n    d' ] } } #'\n\n",
    rejection: UNREADABLE_REJECTION,
  },
  {
    name: 'pull_request if inside a quoted anchor name in dispatch-on-main',
    pattern: /^ {2}dispatch-on-main:\n(?: {4,}.*\n)*/m,
    replacement: "  dispatch-on-main:\n    &a\" { runs-on: ubuntu-latest, steps: [ { run: echo } ], if: github.event_name == 'push', name: \"x\n    if: github.event_name == 'pull_request'\n    y\" } #\"\n",
    rejection: UNREADABLE_REJECTION,
  },
  {
    name: 'pull_request key inside a quote that a same-line flow closes over in on:',
    pattern: ON_BLOCK,
    replacement: 'on:\n    { workflow_dispatch: , push: { branches: [ "c ] } }\n  pull_request:\n    d #" ] } }\n\n',
    rejection: UNREADABLE_REJECTION,
  },
  {
    name: 'pull_request key behind a no-break space before # in on:',
    pattern: ON_BLOCK,
    replacement: "on:\n    &a\xa0# { workflow_dispatch: , push: { branches: [ 'c\n  pull_request:\n    d\xa0#' ] } }\n\n",
    rejection: /unreadable character/,
  },
  { name: 'block scalar on the line after on:', pattern: ON_BLOCK, replacement: 'on:\n    |\n  pull_request:\n\n', rejection: UNREADABLE_REJECTION },
  { name: 'lone CR line break in on:', pattern: /^ {2}pull_request:/m, replacement: '  # note\renv:\n  pull_request:', rejection: /unreadable line break/ },
];

function replaceOnce(text, pattern, replacement) {
  assert.equal(text.match(new RegExp(pattern.source, `${pattern.flags}g`))?.length, 1, `mutation pattern ${pattern} must match once`);
  return text.replace(pattern, replacement);
}

for (const mutation of NOTIFIER_MUTATIONS) {
  test(`release-please.yml mutation rejected: ${mutation.name}`, async (t) => {
    if (isLeftOut(t)) return;
    const workflowText = await readFile(RELEASE_WORKFLOW_URL, 'utf8');
    const mutated = replaceOnce(workflowText, mutation.pattern, mutation.replacement);
    assert.throws(() => assertNotifierRunsOnPullRequest(mutated), mutation.rejection);
  });
}

test('release-please.yml mutation rejected: an if under a top-level key after jobs cannot stand in for the last job', async (t) => {
  if (isLeftOut(t)) return;
  const workflowText = await readFile(RELEASE_WORKFLOW_URL, 'utf8');
  const releaseOnPush = replaceOnce(workflowText, /github\.event_name == 'workflow_dispatch'/, "github.event_name == 'push'");
  const mutated = `${releaseOnPush}env:\n    if: github.event_name == 'workflow_dispatch'\n`;
  assert.equal(runsOnlyOnDispatch(jobConditions(mutated).get(RELEASE_JOB) ?? ''), false);
});
