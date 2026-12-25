import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {classifyGate, comparePermissions, isAllowedWrite, isReadOnly, validateAppId} from './probes.mjs';

const expected = {contents: 'write', issues: 'write', pull_requests: 'write', checks: 'write', actions: 'read', metadata: 'read'};
const rules = [{rules: [{type: 'required_status_checks', parameters: {required_status_checks: [{context: 'Gate', integration_id: 123}]}}]}];
const signal = [{databaseId: 10, headSha: 'abc', conclusion: 'success'}];
const judge = [{databaseId: 11, headSha: 'abc', conclusion: 'success'}];
const gate = {id: 12, app: {slug: 'wimdotgg-test-keeper'}, status: 'completed', conclusion: 'success'};

test('numeric App ID accepts digits only and safe positive integers', () => {
  assert.equal(validateAppId('123'), 123);
  for (const value of ['', '12x', '1.2', '-1', '0', ' 1', '9007199254740992', null, undefined]) assert.throws(() => validateAppId(value), /numeric App ID/);
});

test('permission comparison requires exactly six grants', () => {
  assert.deepEqual(comparePermissions(expected).ok, true);
  assert.deepEqual(comparePermissions({...expected, actions: 'write'}).missing, ['actions:read']);
  assert.deepEqual(comparePermissions({...expected, checks: undefined}).missing, ['checks:write']);
  assert.deepEqual(comparePermissions({...expected, deployments: 'write'}).unexpected, ['deployments']);
  assert.equal(comparePermissions({...expected, deployments: 'none'}).ok, true);
});

test('Gate classification covers no signal, token failure, wrong App, missing source and success', () => {
  assert.equal(classifyGate({}).result, 'no-signal');
  assert.equal(classifyGate({signal, judge: [{...judge[0], conclusion: 'failure'}], rules}).result, 'judge-token-failure');
  assert.equal(classifyGate({signal, judge, gates: [{...gate, app: {slug: 'other-app'}}], rules}).result, 'wrong-app');
  assert.equal(classifyGate({signal, judge, gates: [], rules}).result, 'missing-integration-id');
  assert.equal(classifyGate({signal, judge, gates: [gate], rules: [{rules: [{type: 'required_status_checks', parameters: {required_status_checks: [{context: 'Gate', integration_id: null}]}}]}]}).result, 'missing-integration-id');
  assert.equal(classifyGate({signal, judge, gates: [gate], rules}).result, 'success');
});

test('write guards allow only scoped drill operations', () => {
  assert.equal(isAllowedWrite('git', ['-C', '.artifacts/drill', 'push', 'origin', 'probe/380-update']), true);
  assert.equal(isAllowedWrite('git', ['-C', '.artifacts/drill', 'push', '-u', 'origin', 'probe/380-sync']), true);
  assert.equal(isAllowedWrite('git', ['-C', '.artifacts/drill', 'push', 'origin', 'main']), false);
  assert.equal(isAllowedWrite('git', ['-C', '.artifacts/drill', 'push', '--force', 'origin', 'probe/380-update']), false);
  assert.equal(isAllowedWrite('gh', ['pr', 'merge', '55', '--repo', 'wimdotgg/groundwork-drill', '--auto', '--squash']), true);
  assert.equal(isAllowedWrite('gh', ['pr', 'merge', '57', '--repo', 'wimdotgg/groundwork-drill', '--auto', '--squash']), false);
  assert.equal(isAllowedWrite('gh', ['pr', 'merge', '55', '--repo', 'wimdotgg/groundwork-drill', '--merge']), false);
  assert.equal(isAllowedWrite('gh', ['pr', 'edit', '57', '--base', 'main']), true);
  assert.equal(isAllowedWrite('gh', ['pr', 'close', '58']), true);
  assert.equal(isAllowedWrite('gh', ['issue', 'close', '56']), true);
  assert.equal(isReadOnly('gh', ['api', 'repos/wimdotgg/groundwork-drill/rulesets']), true);
  assert.equal(isReadOnly('gh', ['api', '--method', 'POST', 'repos/wimdotgg/groundwork-drill/check-runs']), false);
  assert.equal(isAllowedWrite('gh', ['api', '--method', 'POST', 'repos/wimdotgg/groundwork-drill/check-runs']), false);
});

test('dry-run of every writing command passes guards and prints at most 15 lines', () => {
  const commands = ['fill-app-id 123', 'a7-main', 'a7-own-diff', 'a9-update', 'a9-queue', 'a6-merge-group', 'a7-sync', 'a6-epic', 'a12-env', 'a6-no-signal', 'cleanup'];
  for (const command of commands) {
    const output = execFileSync(process.execPath, ['.artifacts/issue-380/probes/probes.mjs', ...command.split(' '), '--dry-run'], {encoding: 'utf8', env: {...process.env, GH_TOKEN: 'dry-run'}});
    const lines = output.trim().split('\n');
    assert.ok(lines.length <= 15, `${command}: ${lines.length} lines`);
    assert.doesNotMatch(output, /push(?: -u)? origin main|--force|gh api .*--method|gh api .* -f /, command);
    assert.match(output, /DRY RUN/, command);
  }
});
