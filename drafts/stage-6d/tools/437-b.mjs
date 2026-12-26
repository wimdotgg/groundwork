// #437, part B: code that only the removed runners called.
import { treeOf } from './lib.mjs';

const tree = treeOf('437-b');
const RULES = 'scripts/groundwork/gate-rules.mjs';
const TREE = 'scripts/groundwork/bootstrap-tree.mjs';
const TREE_TEST = 'scripts/groundwork/bootstrap-tree.test.mjs';

if (!tree.text(RULES).includes('export function assertKeeper(')) tree.problems.push(`${RULES}: #416 is not merged; it exports what stays here`);
tree.replace(RULES, `// Which required checks the branch rulesets get. Gate that never answers would stop every merge, so a repository
// keeps the old checks until the keeper has passed a pull request there.
`, `// Gate that never answers would stop every merge, so On refuses until the keeper has passed a pull request there.
`);
tree.replace(RULES, "import { SettingsError, lookupAppId } from '../lib/settings.mjs';\n", "import { SettingsError } from '../lib/settings.mjs';\n");
tree.cut(RULES, "export const REQUIRED_CHECKS_ARG = 'requiredChecks';", "const ACTIVE = 'active';");
tree.replace(RULES, "const ENFORCED = 'active';\n", '');
tree.replace(RULES, "const KEEPER_KEY = 'release';\n", '');
tree.cut(RULES, 'const GITHUB_ACTIONS_APP_ID = 15368;', 'const RECENT_PULLS');
tree.cut(RULES, 'const REQUIRE_GATE_STEP', '\nconst checksOf');
tree.replace(RULES, "const namesOf = (rulesets) => rulesets.filter(requiresGate).map(({ name }) => name).join(', ');\n", '');
tree.replace(RULES, '    // Numbers first: admin-run cuts a refusal at 200 characters.\n', '');
for (const start of ['async function isRequiredLive(', 'function replaceGate(']) tree.cutBlock(RULES, start);
const rules = tree.text(RULES);
const tail = rules.indexOf('\n/**\n * The rulesets this repository gets now');
if (tail === -1) tree.problems.push(`${RULES}: rulesetsFor has another comment`);
else tree.texts.set(RULES, rules.slice(0, tail));

// The proofs that On still needs, asked of the two functions it calls.
tree.texts.set('scripts/groundwork/gate-rules.test.mjs', `import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GitHubError, createFixtureClient } from '../lib/github.mjs';
import { SettingsError } from '../lib/settings.mjs';
import { assertKeeper, countUnpassed, requiresGate } from './gate-rules.mjs';

const KEEPER = 'acme-release';
const KEEPER_ID = 42;
const REPO = '/repos/acme/widget';
const PULLS = \`GET \${REPO}/pulls?direction=desc&per_page=30&sort=updated&state=all\`;
const checksKey = (sha) => \`GET \${REPO}/commits/\${sha}/check-runs?filter=all&per_page=100\`;
const ok = (data) => ({ status: 200, data });
const pull = (sha, ref = 'main') => ({ head: { sha }, base: { ref } });
const checks = ({ title = 'passed', name = 'Gate', slug = KEEPER } = {}) => ok({ check_runs: [{ id: 1, name, app: { slug }, output: { title, summary: 'Gate' } }] });
const requiring = (name, context, integrationId = KEEPER_ID) => ({ name,
  rules: [{ type: 'required_status_checks', parameters: { required_status_checks: [{ context, integration_id: integrationId }] } }] });

async function count(routes) {
  const calls = [];
  const client = createFixtureClient(routes, { onCall: ({ method, path }) => calls.push(\`\${method} \${path}\`) });
  const unpassed = await countUnpassed({ client, repoRef: { owner: 'acme', repo: 'widget' }, config: { apps: { release: KEEPER } } });
  return { unpassed, calls };
}

test('#564: only the two active names of Gate make a ruleset require it', () => {
  assert.deepEqual(['Gate', 'Gate (epic)', 'Gate (shadow)', 'Check'].map((name) => requiresGate(requiring('main', name))), [true, true, false, false]);
  assert.equal(requiresGate({ name: 'tags' }), false);
});

test('#564 AC1: refused, waiting, shadow and foreign checks do not count', async () => {
  const refusedLater = ok({ check_runs: [{ ...checks({ title: 'refused' }).data.check_runs[0], id: 2 }, ...checks().data.check_runs] });
  for (const answer of [checks({ title: 'refused' }), refusedLater, checks({ title: 'waiting for project checks' }), checks({ name: 'Gate (shadow)' }), checks({ slug: 'github-actions' })]) {
    const { unpassed } = await count({ [PULLS]: ok([pull('a1'), pull('b2')]), [checksKey('a1')]: answer, [checksKey('b2')]: answer });
    assert.equal(unpassed, 2, JSON.stringify(answer));
  }
});

test('#564 AC1: without a pull request the count is 0, not a pass', async () => {
  assert.deepEqual(await count({ [PULLS]: ok([]) }), { unpassed: 0, calls: [PULLS] });
});

test('#564 AC2: the first pass, on main or on an epic branch, stops the reading', async () => {
  for (const [name, ref] of [['Gate', 'main'], ['Gate (epic)', 'epic/7']]) {
    const { unpassed, calls } = await count({ [PULLS]: ok([pull('a1'), pull('b2', ref), pull('c3')]),
      [checksKey('a1')]: checks({ title: 'refused' }), [checksKey('b2')]: checks({ name }) });
    assert.deepEqual([unpassed, calls], [null, [PULLS, checksKey('a1'), checksKey('b2')]], name);
  }
});

test('#564 AC3: another App in either file is refused by name', () => {
  for (const name of ['main', 'epic-branches']) {
    const rulesets = ['epic-branches', 'main'].map((each) => requiring(each, 'Gate', each === name ? 77 : KEEPER_ID));
    assert.throws(() => assertKeeper(rulesets, KEEPER_ID), (error) => error instanceof SettingsError
      && error.message === \`rulesets/\${name}.json requires Gate from App 77, the keeper is App \${KEEPER_ID}: put \${KEEPER_ID} in rulesets/epic-branches.json and rulesets/main.json\`);
  }
});

test('#564: a failed read is never a yes or a no', async () => {
  for (const status of [403, 404]) {
    const denied = { status, data: { message: 'no' } };
    for (const routes of [{ [PULLS]: denied }, { [PULLS]: ok([pull('a1')]), [checksKey('a1')]: denied }]) {
      await assert.rejects(count(routes), (error) => error instanceof GitHubError && error.status === status);
    }
  }
});
`);

tree.cut(TREE, "const README_PATH = 'README.md';\nconst LICENSE_PATH", '/**\n * @param {TreeEntry[]} treeEntries output of buildBootstrapTree');
const builder = tree.text(TREE);
const settingsFiles = builder.indexOf('\n/**\n * @param {TreeEntry[]} treeEntries output of buildBootstrapTree');
if (settingsFiles === -1) tree.problems.push(`${TREE}: settingsFiles has another comment`);
else tree.texts.set(TREE, builder.slice(0, settingsFiles));
tree.replace(TREE_TEST, '  adoptTreeEntries,\n', '');
tree.replace(TREE_TEST, '  settingsFiles,\n', '');
tree.replace(TREE_TEST, '; settingsFiles returns the settings files as text', '');
tree.cut(TREE_TEST, '  assert.deepEqual(settingsFiles(tree, contents), {', "});\n\ntest('AC6: a missing stub");
tree.cut(TREE_TEST, '// --- adopt (#274, spec 14.4)', '// Lives here, not in kit-update.test.mjs');

tree.replace(TREE_TEST, `  const adopted = adoptTreeEntries({ treeEntries: tree, contents: {}, target: { tree: [] } });
  for (const entries of [tree, adopted]) {
    assert.deepEqual(JSON.parse(find(entries, '.github/groundwork/config.json').content), FIXTURE_CONFIG);
  }
`, "  assert.deepEqual(JSON.parse(find(tree, '.github/groundwork/config.json').content), FIXTURE_CONFIG);\n");


tree.finish({ pattern: /adoptTreeEntries|settingsFiles\(|ADOPT_|rulesetsFor|oldRulesets|asksForOldChecks|wayBackNotice/,
  known: [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md']] });
