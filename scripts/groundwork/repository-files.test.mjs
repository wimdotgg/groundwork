import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { run as runLanes } from '../gate/lanes.mjs';
import { checkNames } from '../gate/post.mjs';
import { repoRoot } from '../lib/config.mjs';
import { createFixtureClient } from '../lib/github.mjs';
import { compareStates, loadDesiredState } from '../lib/settings.mjs';

// The settings, rulesets and workflows this repository ships.
const OWNER = 'wimdotgg';
const REPO = 'groundwork';
const R = `/repos/${OWNER}/${REPO}`;
const GITHUB_ACTIONS_APP_ID = 15368;
const REAL_ROOT = repoRoot(import.meta.url);
const STUBS_DIR = path.join(REAL_ROOT, 'scripts', 'groundwork', 'stubs');
const ALLOWED_PLACEHOLDERS = ['__ORG__', '__REPO__', '__DESCRIPTION__'];
const CONFIG = { controlRepo: 'groundwork', accounts: { owner: 'wianvdm', agent: 'wimdotgg-agent[bot]' }, apps: { release: 'wimdotgg-release' }, deploy: 'scripts' };
const ok = (data) => ({ status: 200, data });

test('#366 AC3: the real settings enable squash and merge commits', () => {
  const settings = JSON.parse(readFileSync(new URL('../../.github/groundwork/settings.json', import.meta.url), 'utf8'));
  assert.equal(settings.repository.allow_merge_commit, true);
  assert.equal(settings.repository.allow_squash_merge, true);
});

test('#366 AC1-AC3: the real branch rulesets declare their contracts', async () => {
  const state = await loadDesiredState({ root: REAL_ROOT });
  const epic = state.rulesets.find((ruleset) => ruleset.name === 'epic-branches');
  assert.equal(epic.target, 'branch');
  assert.deepEqual(epic.conditions.ref_name.include, ['refs/heads/epic/*']);
  assert.deepEqual(epic.bypass_actors, []);
  const ruleTypes = epic.rules.map((rule) => rule.type);
  for (const type of ['deletion', 'non_fast_forward', 'pull_request', 'required_status_checks']) assert.ok(ruleTypes.includes(type));
  for (const type of ['merge_queue', 'required_linear_history']) assert.ok(!ruleTypes.includes(type));
  const pullRequest = epic.rules.find((rule) => rule.type === 'pull_request');
  assert.equal(pullRequest.parameters.require_code_owner_review, false);
  const required = epic.rules.find((rule) => rule.type === 'required_status_checks').parameters;
  assert.equal(required.strict_required_status_checks_policy, true);
  assert.equal(required.do_not_enforce_on_create, true);
  assert.deepEqual(required.required_status_checks.map(({ context }) => context), ['Gate (epic)']);
  const main = state.rulesets.find((ruleset) => ruleset.name === 'main');
  assert.deepEqual(main.rules.find((rule) => rule.type === 'pull_request').parameters.allowed_merge_methods, ['squash']);
  assert.ok(main.rules.some((rule) => rule.type === 'required_linear_history'));
});

test('#395 AC3-AC4: each branch class requires only the check that Gate posts for it, from one App, and main keeps its other rules', async () => {
  const { rulesets } = await loadDesiredState({ root: REAL_ROOT });
  const rulesOf = (name) => rulesets.find((ruleset) => ruleset.name === name).rules;
  const parametersOf = (name, type) => rulesOf(name).find((rule) => rule.type === type).parameters;
  const { required_status_checks: [{ integration_id: keeper }], ...policy } = parametersOf('main', 'required_status_checks');
  // Every organization has its own keeper, so only the App that any workflow can post as is named here.
  assert.ok(Number.isInteger(keeper) && keeper !== GITHUB_ACTIONS_APP_ID, String(keeper));
  for (const [name, baseRef] of [['main', 'main'], ['epic-branches', 'epic/1']]) {
    const posted = checkNames({ mode: 'active', pull: { baseRef } }).map((context) => ({ context, integration_id: keeper }));
    assert.deepEqual([posted.length, parametersOf(name, 'required_status_checks').required_status_checks], [1, posted]);
  }
  assert.deepEqual(policy, { strict_required_status_checks_policy: true, do_not_enforce_on_create: false });
  assert.deepEqual(rulesOf('main').map((rule) => rule.type),
    ['deletion', 'non_fast_forward', 'required_linear_history', 'pull_request', 'required_status_checks', 'code_scanning']);
  const review = { required_approving_review_count: 0, dismiss_stale_reviews_on_push: true, require_last_push_approval: false,
    required_review_thread_resolution: true, require_extra_approval_for_unattributed_changes: true };
  assert.deepEqual(parametersOf('main', 'pull_request'), { ...review, require_code_owner_review: true, allowed_merge_methods: ['squash'] });
  assert.deepEqual(parametersOf('epic-branches', 'pull_request'), { ...review, require_code_owner_review: false, allowed_merge_methods: ['squash', 'merge'] });
});

test('#404: the sweep that replaces the merge queue writes only from act, with the keeper token, one act at a time, and uses nothing of a run that started it', async () => {
  const text = readFileSync(path.join(REAL_ROOT, '.github', 'workflows', 'gate-sweep.yml'), 'utf8').replaceAll('\r\n', '\n');
  const [head, , , choose, act] = text.split(/\n {2}(?=(?:plan|sweep|choose|act):\n)/);
  assert.match(head, /\npermissions: \{\}\n[^]*\nconcurrency:\n {2}group: gate-sweep-\$\{\{ github\.event_name == 'workflow_run' && 'event' \|\| 'full' \}\}\n {2}cancel-in-progress: false\n/);
  assert.ok(act.includes('\n    concurrency:\n      group: gate-sweep-act\n      cancel-in-progress: false\n'));
  assert.doesNotMatch(text, /event\.workflow_run|head_ref|head_branch|\.title\b|\.body\b/);
  assert.equal(text.match(/ref: \$\{\{ github\.event\.repository\.default_branch \}\}/g).length, text.match(/uses: actions\/checkout@/g).length);
  const reads = /\n {4}permissions:\n {6}actions: read\n {6}checks: read\n {6}contents: read\n {6}issues: read\n {6}pull-requests: read\n {4}\w/;
  for (const [job, condition, timeout] of [[choose, "always() && needs.plan.outputs.mode != ''", 20], [act, "needs.plan.outputs.mode == 'active' && needs.choose.outputs.steps != '' && !cancelled()", 10]]) {
    for (const line of [`if: ${condition}`, `timeout-minutes: ${timeout}`, 'environment: main']) assert.ok(job.includes(`\n    ${line}\n`), line);
    assert.match(job, reads);
    assert.deepEqual([job.match(/persist-credentials: false/g).length, job.match(/uses: (?!\S+@[0-9a-f]{40} # v)/)], [1, null]);
    assert.ok(job.includes('GATE_SWEEP_LANES: ${{ vars.GATE_SWEEP_LANES }}'));
  }
  assert.doesNotMatch(choose, /KEEPER|secrets\./);
  assert.deepEqual(act.match(/permission-.*/g), ['permission-contents: write', 'permission-pull-requests: write', 'permission-issues: write']);
  assert.match(act, /GITHUB_TOKEN: \$\{\{ github\.token \}\}\n +KEEPER_TOKEN: \$\{\{ steps\.keeper\.outputs\.token \}\}\n/);
  // The lanes work only under these rules, so the file and the code have to agree.
  const { rulesets } = await loadDesiredState({ root: REAL_ROOT });
  const lines = [];
  const client = createFixtureClient({ [`GET ${R}/rules/branches/main?per_page=100`]: ok(rulesets.find(({ name }) => name === 'main').rules), [`GET ${R}/pulls?per_page=100&state=open`]: ok([]) });
  const env = { GITHUB_REPOSITORY: `${OWNER}/${REPO}`, GATE_MODE: 'active', GATE_SWEEP_LANES: 'merge' };
  await runLanes('choose', { env, createClient: () => client, stdout: (line) => lines.push(line) });
  assert.deepEqual(lines, []);
});

test('#425 AC1: the drift job mints a keeper token that only reads, and only its built-in token may write issues', () => {
  const drift = readFileSync(path.join(REAL_ROOT, '.github', 'workflows', 'gate-sweep.yml'), 'utf8').replaceAll('\r\n', '\n').split('\n  drift:\n')[1].split(/\n {2}(?=\S)/)[0];
  assert.match(drift, /\n {4}if: needs\.plan\.outputs\.mode != '' && github\.event_name != 'workflow_run'\n[^]*\n {4}environment: main\n {4}permissions:\n {6}contents: read\n {6}issues: write\n {4}\w/);
  assert.match(drift, /GITHUB_TOKEN: \$\{\{ github\.token \}\}\n +KEEPER_TOKEN: \$\{\{ steps\.keeper\.outputs\.token \}\}\n.*\n +run: node scripts\/gate\/sweep\.mjs drift\n/);
  assert.deepEqual([drift.match(/persist-credentials: false/g).length, drift.match(/uses: (?!\S+@[0-9a-f]{40} # v)/), ...drift.match(/(?:ref|permission-\w+): .*/g)], [1, null, 'ref: ${{ github.event.repository.default_branch }}', 'permission-actions: read', 'permission-contents: read', 'permission-issues: read']);
});

function yamlBlock(text, name) {
  const block = text.split(`  ${name}:\n`)[1];
  assert.ok(block, `${name} block exists`);
  return block.split(/\n  [\w-]+:/)[0];
}

test('#366 AC4: ci runs on every pull request and queue entry, and settings-plan judges from the base', () => {
  const ci = readFileSync(path.join(REAL_ROOT, '.github', 'workflows', 'ci.yml'), 'utf8').replaceAll('\r\n', '\n');
  const expectedPullRequest = '    types: [opened, synchronize, reopened, ready_for_review]';
  const assertPullRequest = (text) => assert.equal(yamlBlock(text, 'pull_request'), expectedPullRequest);
  assertPullRequest(ci);
  const withBranches = ci.replace(expectedPullRequest, `${expectedPullRequest}\n    branches: [main]`);
  assert.throws(() => assertPullRequest(withBranches), { name: 'AssertionError' });
  assert.match(ci, /^  merge_group:$/m);
  assert.ok(yamlBlock(ci, 'settings-plan').includes('ref: ${{ github.event.pull_request.base.sha || github.sha }}'));
});

function githubReadbackRules(ruleset) {
  return ruleset.rules.map((rule) => {
    if (rule.type !== 'pull_request') return structuredClone(rule);
    return {
      ...structuredClone(rule),
      parameters: {
        ...rule.parameters,
        required_reviewers: [],
        dismissal_restriction: { enabled: false, allowed_actors: [] },
        require_extra_approval_for_unattributed_changes: true,
      },
    };
  });
}

test('#370 AC1: real branch rulesets match the read-back except unreadable bypass actors', async () => {
  const desired = await loadDesiredState({ root: REAL_ROOT });
  desired.rulesets = desired.rulesets.filter((ruleset) => ['epic-branches', 'main'].includes(ruleset.name));
  const liveRulesets = desired.rulesets.map((ruleset) => {
    const live = structuredClone(ruleset);
    live.rules = githubReadbackRules(live);
    delete live.bypass_actors;
    return live;
  });
  const live = { rulesets: { readable: true, value: liveRulesets } };
  const context = { repoKind: 'control', config: CONFIG, signals: { kitInstalled: true, codeScanningConfigured: true, pass2Ran: true } };
  const rows = compareStates(desired, live, context).filter((row) => row.section === 'rulesets');
  const parameter = 'require_extra_approval_for_unattributed_changes';
  assert.deepEqual(rows.filter((row) => row.result !== 'match').map((row) => row.key).sort(), [
    'epic-branches.bypass_actors', 'main.bypass_actors',
  ]);
  for (const name of ['epic-branches', 'main']) {
    const ruleset = desired.rulesets.find((ruleset) => ruleset.name === name);
    const pullRequest = ruleset.rules.find((rule) => rule.type === 'pull_request');
    assert.equal(pullRequest.parameters[parameter], true);
    assert.equal(rows.find((row) => row.key === `${name}.bypass_actors`).result, 'unreadable');
    const match = rows.find((row) => row.key === `${name}.rules.pull_request`);
    assert.equal(match.result, 'match');
    assert.equal(match.live.parameters[parameter], true);
    assert.equal(rows.some((row) => row.key.endsWith('required_reviewers')), false);
    assert.equal(rows.some((row) => row.key.endsWith('dismissal_restriction')), false);
  }
});

test('the stubs of a project carry no org or owner value, only the three placeholders (AC3)', () => {
  const stubs = readdirSync(STUBS_DIR, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile() && !entry.name.endsWith('.test.mjs'))
    .map((entry) => path.join(entry.parentPath, entry.name));
  assert.ok(stubs.length > 0);
  for (const file of stubs) {
    const text = readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /wimdotgg|wianvdm/i, file);
    const placeholders = text.match(/__[A-Z]+__/g) ?? [];
    assert.deepEqual(placeholders.filter((token) => !ALLOWED_PLACEHOLDERS.includes(token)), [], file);
  }
});
