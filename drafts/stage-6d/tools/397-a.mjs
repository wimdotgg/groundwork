// #397, part A: the jobs and the workflow of the old checks, protected-labels, and what only they used.
// Moves the tests of repository files that stay out of check.test.mjs, which #436 deletes.
import { treeOf } from './lib.mjs';

const tree = treeOf('397-a');
const CI = '.github/workflows/ci.yml';
const CHECK_TEST = 'scripts/groundwork/check.test.mjs';
const NEW_TEST = 'scripts/groundwork/repository-files.test.mjs';
const BASE_REF = 'ref: ${{ github.event.pull_request.base.sha || github.sha }}';

tree.remove(['.github/workflows/pr-metadata.yml', '.github/workflows/protected-labels.yml',
  ...['protected-labels', 'check-results'].flatMap((name) => [`scripts/ci/${name}.mjs`, `scripts/ci/${name}.test.mjs`, `scripts/ci/fixtures/${name}.json`])]);

tree.cut(CI, '  # Validators run from the base commit so', '  scripts:\n');
tree.replace(CI, `  settings-plan:\n`, `  # Runs from the base commit, so a PR cannot change the plan that judges it.\n  settings-plan:\n`);
const text = tree.text(CI);
const checkAt = text.indexOf('\n  # Name must stay `Check`');
if (checkAt === -1) tree.problems.push(`${CI}: the job Check is not the last one any more`);
else tree.texts.set(CI, text.slice(0, checkAt));

tree.cut('.github/groundwork/settings.json', ',\n    "eventPolicies": [', '\n  },\n  "variables"');

const MOVED = ["test('#366 AC3: the real settings enable", "test('#366 AC1-AC3: the real branch", "test('#395 AC3-AC4: each branch class",
  "test('#404: the sweep that replaces", "test('the job that chooses in the sweep", "test('#425 AC1: the drift job", 'function yamlBlock(', "test('#366 AC4: ci triggers"];
const base = tree.text(CHECK_TEST);
const moved = MOVED.filter((start) => base.includes(`\n${start}`)).map((start) => tree.cutBlock(CHECK_TEST, start));
const missing = MOVED.filter((start) => !base.includes(`\n${start}`));
if (missing.length > 0) console.log(`  not on this tree, so not moved: ${missing.join(' | ')}`);
tree.cutBlock(CHECK_TEST, "test('#464: the real settings declare");

// #370: the read-back of the shipped rulesets, with the helper that only it uses.
moved.push(tree.cutBlock(CHECK_TEST, 'function githubReadbackRules('), tree.cutBlock(CHECK_TEST, "test('#370 AC1: real branch rulesets"));

// The setup stubs go with #436, the other stubs stay, and only this test reads them all.
const STUB_TEST = 'scripts/groundwork/stubs/setup.test.mjs';
const placeholders = tree.cutBlock(STUB_TEST, "test('stubs and templates carry no org or owner value");
moved.push(placeholders.replace("listFiles(STUBS_DIR).filter((file) => !file.endsWith('.test.mjs'))", 'stubs')
  .replace('  for (const path of', "  const stubs = readdirSync(STUBS_DIR, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile() && !entry.name.endsWith('.test.mjs'))\n    .map((entry) => path.join(entry.parentPath, entry.name));\n  assert.ok(stubs.length > 0);\n  for (const file of")
  .replace('const text = readText(path);', "const text = readFileSync(file, 'utf8');").replace('/wimdotgg|wianvdm/i, path)', '/wimdotgg|wianvdm/i, file)').replace('[], path);', '[], file);')
  .replace('stubs and templates carry', 'the stubs of a project carry'));
if (!moved.at(-1).includes('const stubs = ')) tree.problems.push(`${STUB_TEST}: the test of the placeholders has another form`);
tree.cutBlock(STUB_TEST, 'function listFiles(');
tree.replace(STUB_TEST, "const ALLOWED_PLACEHOLDERS = ['__ORG__', '__REPO__', '__DESCRIPTION__'];\n", '');

let body = moved.join('\n');
body = body.replace("test('#366 AC4: ci triggers and base checkouts enforce the required Check contract'",
  "test('#366 AC4: ci runs on every pull request and queue entry, and settings-plan judges from the base'");
const oldCheck = /  const check = yamlBlock\(ci, 'check'\);\n[^]*?  for \(const name of \['test-integrity', 'settings-plan', 'check'\]\) \{\n[^]*?\n  \}\n/;
if (!oldCheck.test(body)) tree.problems.push(`${CHECK_TEST}: the test of ci.yml has another form`);
body = body.replace(oldCheck, () => `  assert.ok(yamlBlock(ci, 'settings-plan').includes('${BASE_REF}'));\n`);

const has = (word) => body.includes(word);
const lines = ["import { test } from 'node:test';", "import assert from 'node:assert/strict';", "import { readdirSync, readFileSync } from 'node:fs';", "import path from 'node:path';",
  has('runLanes') && "import { run as runLanes } from '../gate/lanes.mjs';", "import { checkNames } from '../gate/post.mjs';",
  has('CONFIG_ROOT') || "import { repoRoot } from '../lib/config.mjs';", has('createFixtureClient') && "import { createFixtureClient } from '../lib/github.mjs';",
  "import { compareStates, loadDesiredState } from '../lib/settings.mjs';", '', "// The settings, rulesets and workflows this repository ships.",
  has('OWNER') && "const OWNER = 'wimdotgg';", has('REPO') && "const REPO = 'groundwork';", has('${R}') && 'const R = `/repos/${OWNER}/${REPO}`;',
  'const GITHUB_ACTIONS_APP_ID = 15368;', 'const REAL_ROOT = repoRoot(import.meta.url);', "const STUBS_DIR = path.join(REAL_ROOT, 'scripts', 'groundwork', 'stubs');", "const ALLOWED_PLACEHOLDERS = ['__ORG__', '__REPO__', '__DESCRIPTION__'];",
  "const CONFIG = { controlRepo: 'groundwork', accounts: { owner: 'wianvdm', agent: 'wimdotgg-agent[bot]' }, apps: { release: 'wimdotgg-release' }, deploy: 'scripts' };",
  has('ok(') && 'const ok = (data) => ({ status: 200, data });', ''].filter((line) => line !== false && line !== true);
tree.create(NEW_TEST, `${lines.join('\n')}\n${body}`);
// What check.test.mjs no longer uses. The file itself goes with #436.
for (const line of ["import { run as runLanes } from '../gate/lanes.mjs';\n", "import { checkNames } from '../gate/post.mjs';\n"]) {
  if (tree.text(CHECK_TEST).includes(line)) tree.replace(CHECK_TEST, line, '');
}
for (const [word, line] of [['GITHUB_ACTIONS_APP_ID', 'const GITHUB_ACTIONS_APP_ID = 15368;\n']]) {
  if (tree.text(CHECK_TEST).split(word).length === 2) tree.replace(CHECK_TEST, line, '');
}
// The read-back of the real rulesets left with the moved tests, and with it what only they read.
tree.replace(CHECK_TEST, '  PROTECTED_LABELS_EVENT_POLICY as EVENT_POLICY, compareStates, loadDesiredState,\n', '  PROTECTED_LABELS_EVENT_POLICY as EVENT_POLICY,\n');
tree.replace(CHECK_TEST, "const REAL_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');\n", '');
tree.replace(CHECK_TEST, "import { fileURLToPath } from 'node:url';\n", '');

// #638 moved the proof about groundwork's own workflows here. It goes on to prove the same of those that stay.
const OWN_TEST = 'scripts/groundwork/own-files.test.mjs';
tree.replace(OWN_TEST, `test('#537 AC2: the manifest is a protected path, and PR metadata reads it from the base, never from a PR head', async () => {
  assert.ok(isProtectedPath(ADOPTION_FILE, parseProtectedPatterns(await repoFile('CODEOWNERS'))));
  const refs = (await repoFile('workflows/pr-metadata.yml')).split(/\\r?\\n/).map((line) => line.trim()).filter((line) => line.startsWith('ref:'));
  const base = '${BASE_REF}';
  assert.deepEqual(refs, [base, base]);
});
`, `test('#537 AC2: the manifest is a protected path, and settings-plan and Gate run from the base, never from a PR head', async () => {
  assert.ok(isProtectedPath(ADOPTION_FILE, parseProtectedPatterns(await repoFile('CODEOWNERS'))));
  const workflow = async (name) => (await repoFile(\`workflows/\${name}\`)).replaceAll('\\r\\n', '\\n');
  const refs = (text) => text.split('\\n').map((line) => line.trim()).filter((line) => line.startsWith('ref:'));
  const settingsPlan = (await workflow('ci.yml')).split('\\n  settings-plan:\\n')[1].split(/\\n {2}(?=\\S)/)[0];
  const [base, head] = ['${BASE_REF}', 'ref: \${{ github.event.pull_request.head.sha }}'];
  // The first checkout is the one that runs; the head lies beside it, in pr-head, and is only read.
  assert.deepEqual(refs(settingsPlan), [base, head]);
  assert.ok(settingsPlan.includes(\`\${head}\\n          path: pr-head\\n\`));
  const branch = 'ref: \${{ github.event.repository.default_branch }}';
  assert.deepEqual(refs(await workflow('gate.yml')), [branch, branch]);
});
`);

// This test opens admin-run.yml, which #434 deletes as a pure deletion. The file never reached a project.
tree.replace('scripts/look-files.test.mjs', "['failure-alert', 'release-please', 'deploy', 'admin-run']", "['failure-alert', 'release-please', 'deploy']");

// The installer no longer meets a retired file or the event policy in the kit.
const INSTALL = 'scripts/groundwork/install-tree.mjs';
const INSTALL_TEST = 'scripts/groundwork/install-tree.test.mjs';
tree.replace(INSTALL, "const PR_METADATA_PATH = '.github/workflows/pr-metadata.yml';\n", '');
tree.cut(INSTALL, 'const RETIRED_PATHS = [', 'const RELEASE_PATHS');
tree.replace(INSTALL, "  retired: 'retired, groundwork no longer offers it',\n", '');
tree.replace(INSTALL, "  eventPolicy: 'actions.eventPolicies is retired, it only served protected-labels.yml',\n", '');
tree.replace(INSTALL, "['LICENSE', LEFT_OUT.license], ...RETIRED_PATHS.map((path) => [path, LEFT_OUT.retired])]);", "['LICENSE', LEFT_OUT.license]]);");
tree.cut(INSTALL, '  if (entry.path === SETTINGS_PATH) {\n', '  const pairs = Object.entries(typeLabels).sort(');
tree.replace(INSTALL, "const SETTINGS_PATH = '.github/groundwork/settings.json';\n", '');
tree.replace(INSTALL, "own(context.files, path) ?? (path === PR_METADATA_PATH ? 'keep' : undefined);", 'own(context.files, path);');
tree.replace(INSTALL, '...leftOut.keys(), ...(present.has(PR_METADATA_PATH) ? [PR_METADATA_PATH] : [])])]', '...leftOut.keys()])]');
tree.cut(INSTALL, '  // A settings entry that was rewritten lost its event policy.\n', '  return {\n    entries: [...added,');
tree.replace(INSTALL, 'leftOut: [...[...leftOut].map(([path, reason]) => ({ path, reason })), ...policyRow].sort(byPath),', 'leftOut: [...leftOut].map(([path, reason]) => ({ path, reason })).sort(byPath),');
tree.cut(INSTALL_TEST, "const PR_METADATA = '.github/workflows/pr-metadata.yml';", 'const RELEASE = [');
tree.replace(INSTALL_TEST, "['.gitattributes', 'LICENSE', ...RETIRED]", "['.gitattributes', 'LICENSE']");
tree.replace(INSTALL_TEST, 'every kit file but the retired ones, LICENSE and .gitattributes, and settings without the event policy', 'every kit file but LICENSE and .gitattributes');
tree.cut(INSTALL_TEST, '  assert.deepEqual(result.leftOut.map(({ path }) => path), [...ALWAYS_OUT, SETTINGS].sort());', "});\n\ntest('AC3 a readme, a release file");
tree.replace(INSTALL_TEST, "\n});\n\ntest('AC3 a readme, a release file", "\n  assert.deepEqual(result.leftOut.map(({ path }) => path), ALWAYS_OUT);\n});\n\ntest('AC3 a readme, a release file");
tree.replace(INSTALL_TEST, 'all.includes(path) && path !== SETTINGS);', 'all.includes(path));');
tree.replace(INSTALL_TEST, 'AC3 a pr-metadata.yml of theirs is kept without a row, and an identical file gets no entry', 'AC3 an identical file gets no entry');
tree.replace(INSTALL_TEST, "plan({ entries: [blob(PR_METADATA), { ...kitEntry('SECURITY.md'), type: 'blob' }] });", "plan({ entries: [{ ...kitEntry('SECURITY.md'), type: 'blob' }] });");
tree.cut(INSTALL_TEST, '  assert.deepEqual(result.table.map(({ path, decision }) => [path, decision]), [[PR_METADATA', "  assert.equal(entryOf(result, 'SECURITY.md'), undefined);");
tree.replace(INSTALL_TEST, "blob('docs/SECURITY.md'), blob('.github/workflows/protected-labels.yaml')];", "blob('docs/SECURITY.md')];");

tree.finish({
  pattern: /protected-labels(?!-events)|check-results|workflows\/pr-metadata|pr-metadata\.yml|\btest-integrity job\b/,
  known: [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'],
    [/^scripts\/kit-update/, 'kit-update: the rows have to stay, they are what deletes the files in a project'],
    [/^scripts\/lib\/settings|^scripts\/ci\/fixtures\/settings-drift\.json/, 'settings loader: a project still has the event policy in its own settings.json'],
    [/^scripts\/ci\/pr-metadata\.mjs: \/\/ Actions that void no-issue/, 'goes with 397-b'],
    [/^scripts\/groundwork\/install-tree\.test\.mjs: .*pr-metadata\.json/, 'a made-up name, no file of the kit'],
    [/^scripts\/groundwork\/(?:apply-settings|check)\.|^scripts\/owner\//, 'goes with #434 or #436']],
});
