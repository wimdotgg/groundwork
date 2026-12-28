import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { GitHubError, createFixtureClient } from '../lib/github.mjs';
import { requireOnRules } from './live-rules.mjs';

const [BASE, KEEPER] = ['/repos/acme/shop', 77];
const MAIN = `GET ${BASE}/rules/branches/main?per_page=100`;
const LIST = `GET ${BASE}/rulesets?includes_parents=true&per_page=100`;
const [DETAIL, HOSTILE] = [`GET ${BASE}/rulesets/1`, 'shop "tags"\u001b[2J'];

const gateRule = (check = {}, strict = true) => ({ type: 'required_status_checks', parameters: { strict_required_status_checks_policy: strict,
  required_status_checks: [{ context: 'Gate', integration_id: KEEPER, ...check }] } });
const pullRule = (...methods) => ({ type: 'pull_request', parameters: { allowed_merge_methods: methods } });
const tagRuleset = (change = {}) => ({ id: 1, name: HOSTILE, target: 'tag', enforcement: 'active',
  conditions: { ref_name: { include: ['refs/tags/v*'], exclude: [] } }, rules: [{ type: 'creation' }], ...change });
const refNames = (include, exclude) => ({ conditions: { ref_name: { include, exclude } } });
const ok = (data) => ({ status: 200, data });

/** `answers` replaces single routes. Only the details of tag rulesets are there, so reading another one fails. */
function check({ main = [gateRule(), pullRule('squash')], rulesets = [tagRuleset()], answers = {} } = {}) {
  const details = rulesets.filter(({ target }) => target === 'tag').map((ruleset) => [`GET ${BASE}/rulesets/${ruleset.id}`, ok(ruleset)]);
  const summaries = rulesets.map(({ id, name, target }) => ({ id, name, target }));
  const routes = { [MAIN]: ok(main), [LIST]: ok(summaries), ...Object.fromEntries(details), ...answers };
  return requireOnRules({ client: createFixtureClient(routes), base: BASE, keeperId: KEEPER });
}

describe('live rules of On', () => {
  test('the names of the rulesets that hold the release tags come back as they are on GitHub', async () => {
    const rulesets = [tagRuleset(),
      tagRuleset({ id: 2, name: 'fixed', rules: [{ type: 'deletion' }, { type: 'update' }] }),
      { id: 3, name: 'main', target: 'branch' },
      tagRuleset({ id: 4, name: 'all tags', current_user_can_bypass: 'never', rules: [{ type: 'creation' }, { type: 'deletion' }], ...refNames(['~ALL'], []) }),
      tagRuleset({ id: 5, name: 'off', enforcement: 'disabled' })];
    assert.deepEqual(await check({ rulesets }), { checks: 1, creation: [HOSTILE, 'all tags'], deletion: ['fixed', 'all tags'] });
    const others = [null, { type: 'deletion' }, gateRule({ context: 'Check' })];
    assert.deepEqual(await check({ main: [...others, gateRule(), pullRule('squash')] }), { checks: 2, creation: [HOSTILE], deletion: [] });
    const own = (...apps) => ({ type: 'required_status_checks', parameters: { required_status_checks: apps.map((app) => ({ context: 'ci', integration_id: app })) } });
    for (const [checks, more] of [[1, [gateRule({}, false)]], [3, [own(1, 2)]], [4, [own(1, undefined), own(2, 1)]]])
      assert.equal((await check({ main: [gateRule(), ...more, pullRule('squash')] })).checks, checks);
  });

  test('a main that lets something else than a squashed pull request with the Gate of the keeper through refuses', async () => {
    const noChecks = { type: 'required_status_checks', parameters: { strict_required_status_checks_policy: true } };
    const noParameters = { type: 'required_status_checks' };
    const loose = [gateRule({ integration_id: 15368 }), gateRule({ context: 'Check' }), gateRule({}, false), noChecks, noParameters, null];
    for (const rule of loose) {
      await assert.rejects(check({ main: [rule, pullRule('squash')] }),
        /^Error: main does not require Gate from the keeper's App 77 on an up to date branch; import/);
    }
    for (const rule of [pullRule('squash', 'merge'), pullRule('merge'), pullRule(), { type: 'pull_request' }, null]) {
      await assert.rejects(check({ main: [gateRule(), rule] }), /^Error: main does not require a pull request with squash as its only merge method; import/);
    }
  });

  test('a tag rule that does not keep the agent App from every v* tag refuses, without a word of the project', async () => {
    const loose = [{ enforcement: 'evaluate' }, { enforcement: 'disabled' }, { target: 'branch' },
      { current_user_can_bypass: 'always' }, { current_user_can_bypass: 'exempt' },
      { rules: [{ type: 'update' }] }, { rules: [null] }, { rules: null }, { conditions: null },
      refNames(['refs/tags/x*'], []), refNames(null, []), refNames(['refs/tags/v*'], ['refs/tags/v0*']), refNames(['refs/tags/v*'], undefined)];
    const message = 'no active ruleset keeps the agent App from creating refs/tags/v*; import the rulesets of `gw on` first, then rerun';
    for (const rulesets of [[], ...loose.map((change) => [tagRuleset(change)])]) {
      await assert.rejects(check({ rulesets }), { message });
    }
  });

  test('a read that is denied or malformed is an error of GitHub and never a pass', async () => {
    const denied = { status: 403, data: { message: 'no' } };
    for (const route of [MAIN, LIST, DETAIL]) await assert.rejects(check({ answers: { [route]: denied } }), { name: 'GitHubError', status: 403 });
    const malformed = [[MAIN, {}], [LIST, {}], [LIST, [{ name: 'x', target: 'tag' }]], [LIST, [{ id: 1, target: 'tag' }]], [LIST, [null]],
      [DETAIL, null], [DETAIL, {}], [DETAIL, tagRuleset({ name: ' ' })], [DETAIL, tagRuleset({ id: 9 })], [DETAIL, tagRuleset({ target: 'branch' })]];
    for (const [route, data] of malformed) await assert.rejects(check({ answers: { [route]: ok(data) } }), GitHubError);
  });
});
