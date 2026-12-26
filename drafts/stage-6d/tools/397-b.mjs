// #397, part B: the policy and the command lines of the old checks, and the label no-issue. Runs after 397-a.
// The fixtures of the old check stay and run through Gate.
import { dropCases, treeOf } from './lib.mjs';

const tree = treeOf('397-b');
const META = 'scripts/ci/pr-metadata.mjs';
const META_TEST = 'scripts/ci/pr-metadata.test.mjs';
const FIXTURE = 'scripts/ci/fixtures/pr-metadata.json';
const GATE = 'scripts/gate/metadata.mjs';
const GATE_TEST = 'scripts/gate/metadata.test.mjs';
const LIMITS_TEST = 'scripts/gate/limits.test.mjs';

// 1. The command lines. `name` was only for the runner.
const ENTRY = '\nif (import.meta.url === pathToFileURL(process.argv[1]).href) {\n  await runValidator({ name, collect, evaluate }, { argv: process.argv, env: process.env, scriptUrl: import.meta.url });\n}\n';
for (const name of ['pr-metadata', 'pr-size', 'test-integrity']) {
  const file = `scripts/ci/${name}.mjs`;
  tree.replace(file, ENTRY, '');
  tree.replace(file, "import { pathToFileURL } from 'node:url';\n", '');
  tree.replace(file, "import { runValidator } from '../lib/ci.mjs';\n", '');
  tree.replace(file, `export const name = '${name}';\n\n`, '');
}

// 2. The policy of the old check.
tree.cut(META, 'export const LEGACY_POLICY = {', 'function issueErrors(');
tree.cut(META, 'function isAccepted(issue, config) {', '// The needs-format label is set by');
tree.replace(META, "const ACCEPTED_LABEL = 'accepted';\n", '');
const meta = tree.text(META);
const lastDoc = meta.lastIndexOf('\n/**\n * @param {PrMetadataFacts} facts');
if (lastDoc === -1 || !meta.slice(lastDoc).includes('evaluateWithPolicy(facts, config, LEGACY_POLICY)')) tree.problems.push(`${META}: evaluate is not the last function`);
else tree.texts.set(META, meta.slice(0, lastDoc));

// 3. The label no-issue with its freshness rule.
tree.cut(META, "const NO_ISSUE_LABEL = 'no-issue';", 'const DEPENDENCIES_LABEL');
tree.replace(META, "const ISSUE_EVENTS_PATH = '/repos/{owner}/{repo}/issues/{number}/events';\n", '');
tree.cut(META, '// Repository activity types that put a commit on a branch', 'const RENAMED_EVENT');
tree.replace(META, '    noIssueLabeledAt: null,\n    headArrivedAt: null,\n', '');
tree.replace(META, '  const hasNoIssue = hasLabel(labels, NO_ISSUE_LABEL);\n', '');
tree.cut(META, '    noIssueLabeledAt: hasNoIssue', '    files: pairFacts');
tree.cut(META, 'function isLaterThan(', 'function dependabotRefusal(');
tree.replace(META, "  if (hasLabel(valid, NO_ISSUE_LABEL) && !isVoidedNoIssue(facts) && isFreshNoIssue(facts)) return 'no-issue applied after the head commit arrived';\n", '');
tree.cutBlock(META, 'function staleNoIssueError(');
tree.replace(META, '...staleNoIssueError(facts), ', '', 2);
tree.replace(META, `  const validLabels = input.pr.validLabels.filter((label) => policy.honoursNoIssue || normalizeLabel(label) !== NO_ISSUE_LABEL);
  const facts = { ...input, pr: { ...input.pr, validLabels } };
`, '');
tree.replace(META, 'export function evaluateWithPolicy(input, config, policy) {', 'export function evaluateWithPolicy(facts, config, policy) {');
tree.replace(META, '  if (input.eventName === MERGE_GROUP_EVENT)', '  if (facts.eventName === MERGE_GROUP_EVENT)');
tree.replace(META, '  if (!input.pr) return', '  if (!facts.pr) return');
tree.replace(META, 'expectedBase: string|null, noIssueLabeledAt: string|null, headArrivedAt: string|null,', 'expectedBase: string|null,');
tree.cut(META, ' *   headArrivedAt: the newest arrival', ' *   commitAuthors, commitMessages');

tree.cut(GATE, "  [/^no-issue does not apply/, 'no-issue',", '  [/^Dependabot ');
tree.replace(GATE, '  honoursNoIssue: false,\n', '');
tree.replace('.github/groundwork/labels.json', '    { "name": "no-issue", "color": "5319e7", "description": "PR needs no issue; re-apply after each new commit (owner only)" },\n', '');
tree.replace('.github/groundwork/config.json', '    "no-issue": "owner",\n', '');
tree.replace('.claude/skills/groundwork-planner/SKILL.md', '`size-exception`, `no-issue` or `integrity-exception`', '`size-exception` or `integrity-exception`');

// 4. The tests. Gate judges every fixture; its result is read in the form of the old check.
dropCases(tree, FIXTURE, { matches: (text) => /"labels":\s*\[[^\]]*"?no-issue"|"name":\s*"no-issue"/.test(text), atLeast: 10 });
tree.replace(META_TEST, 'collect, dependabotUpdateType, evaluate, landingSquashMessage,', 'collect, dependabotUpdateType, landingSquashMessage,');
tree.replace(META_TEST, "import { evaluateMetadata } from '../gate/metadata.mjs';\n", "import { evaluateMetadata, matchErrorRow } from '../gate/metadata.mjs';\n");
tree.replace(META_TEST, ', noIssueLabeledAt: null, headArrivedAt: null,', ',');
const epicNumbers = tree.cutBlock(GATE_TEST, 'function epicNumbers(facts) {');
const withGate = tree.cutBlock(GATE_TEST, 'function withGate(facts) {');
tree.replace(META_TEST, 'for (const entry of cases) {\n', `${epicNumbers}
export ${withGate}
/** Gate judges the facts; each failure text comes back without the full stop that Gate adds. */
function evaluate(facts, used) {
  const { conclusion, failures, warnings, details, actions } = evaluateMetadata(withGate(facts), { ...used, legacyEpics: epicNumbers(facts) });
  const errors = failures.map(({ what }) => what.replace(/\\.$/, ''));
  for (const error of errors) assert.ok(matchErrorRow(error) ?? matchErrorRow(\`\${error}.\`), \`no row for: \${error}\`);
  return { conclusion, errors, warnings, details, actions };
}

for (const entry of cases) {
`);
tree.replace(GATE_TEST, "import { LEGACY_POLICY, evaluate, evaluateWithPolicy } from '../ci/pr-metadata.mjs';\n", "import { evaluateWithPolicy } from '../ci/pr-metadata.mjs';\n");
tree.cutBlock(GATE_TEST, "test('AC1, AC6: all fixtures and BASES pairs match legacy");
tree.cutBlock(GATE_TEST, "test('#570 AC8: no-issue exempts");
tree.cutBlock(META, 'function eventTimes(');
tree.cut(META, '// Server-side arrival of the head in this PR', 'async function loadHeadArrival(');
tree.cutBlock(META, 'async function loadHeadArrival(');
const SIZE = 'scripts/ci/pr-size.mjs', SIZE_TEST = 'scripts/ci/pr-size.test.mjs';
tree.replace(SIZE, 'dependabotCommitsAreTrusted, evaluate as evaluateMetadata, isReleasePull,', 'dependabotCommitsAreTrusted, evaluateWithPolicy, isReleasePull,');
tree.replace(SIZE, "const SYNC_NEXT_STEP =", "// Gate adds what it knows of the approved plan and of the open Epic PRs.\nconst CONTRACT_POLICY = { pairAcceptanceErrors: () => [], openEpicPrErrors: () => [] };\nconst SYNC_NEXT_STEP =");
tree.replace(SIZE, 'return evaluateMetadata(facts, config).errors;', 'return evaluateWithPolicy(facts, config, CONTRACT_POLICY).errors;');
tree.replace(SIZE_TEST, "import { collect as collectMetadata, evaluate as evaluateMetadata } from './pr-metadata.mjs';\n", '');
tree.cutBlock(SIZE_TEST, "test('invalid epic landing with valid no-issue gets no exemption'");
tree.replace(SIZE_TEST, " : options.noIssue ? { name: 'no-issue', actor: 'wianvdm' } : null;", ' : null;');
tree.cut(SIZE_TEST, '  if (options.noIssue) {\n', '  if (options.includeFiles');
tree.replace(SIZE_TEST, "    { accepted: false }, { author: 'stranger' }", "    { author: 'stranger' }");
tree.replace(SIZE_TEST, '? { accepted: false, sizeActor }', '? { planMissing: true, sizeActor }');
// Comparisons with the old policy.
tree.cut(GATE_TEST, '  assert.deepEqual(evaluateWithPolicy(facts, config, LEGACY_POLICY)', "});\n\ntest('#537 AC5");
tree.replace(GATE_TEST, "test('AC5: the old check keeps its policy, and no caller gets it by default'", "test('AC5: no caller gets a policy by default'");
tree.cutBlock(GATE_TEST, 'const sentences = ');
tree.replace(GATE_TEST, '// Gate closes the texts of the old check with a full stop.\n', '');
tree.replace(GATE_TEST, 'both evaluators judge every trailer case alike', 'Gate judges every trailer case');
tree.replace(GATE_TEST, "    const legacy = evaluate(facts, config);\n", '');
tree.replace(GATE_TEST, "    assert.deepEqual([legacy.conclusion, gate.conclusion], [conclusion, conclusion], description);\n    assert.deepEqual(gate.failures.map((failure) => failure.what), sentences(legacy.errors), description);\n    assert.equal(gate.details, legacy.details, description);\n", "    assert.equal(gate.conclusion, conclusion, description);\n");
tree.replace(GATE_TEST, "import { BASES, factsFor, merge, quotedMajorCase, shaOnlyCase, trailerCases, withDefaults }", "import { BASES, factsFor, quotedMajorCase, shaOnlyCase, trailerCases, withDefaults, withGate }");
tree.replace(GATE_TEST, "  const fork = { ...facts, pr: { ...facts.pr, headRepo: 'fork/groundwork' } };\n", '');
tree.cut(GATE_TEST, "  assert.match(errorToFailure('`no-issue` must be re-applied", "  assert.equal(errorToFailure('Issue #5 is not open'");
tree.cut(GATE_TEST, "  ['no-issue does not apply to PRs", "  ['Dependabot exemption refused: no commits were read'");
tree.replace(GATE_TEST, "    // Gate never honours no-issue, so nobody sees those texts of the old check there.\n    if (kind !== 'no-issue') assertVoice(failure);\n", '    assertVoice(failure);\n');
tree.replaceFrom('#409', META_TEST, "    assert.equal(evaluate(facts, config).errors.some((error) => error.startsWith('Branch ')), kinds.includes('branch-name'), 'the old check and Gate agree');\n", '');

tree.replace(META_TEST, "assert.ok(result.errors.includes(expected), ", "assert.ok(result.errors.includes(expected.slice(0, -1)), ");
tree.replace(META_TEST, 'assert.ok(!draft.errors.includes(expected));', 'assert.ok(!draft.errors.includes(expected.slice(0, -1)));');
const unusedImports = { [META]: ['latestLabeledEvent', 'isStandaloneTask', 'isHotfixLane', 'normalizeLabel', 'ACTIVITY_PATH'], [GATE]: [] };
for (const [file, names] of Object.entries(unusedImports)) for (const name of names) {
  if (tree.text(file).split(new RegExp(`\\b${name}\\b`)).length === 2) tree.texts.set(file, tree.text(file).replace(new RegExp(` ?\\b${name},|, ${name}\\b|const ${name} = .*\n`), ''));
}
tree.finish({ pattern: /no-issue(?! |")|NoIssue|LEGACY_POLICY|headArrivedAt|loadHeadArrival/,
  known: [[/^scripts\/ci\/fixtures\/pr-metadata\.json/, 'two null fields in old cases, harmless'], [/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'],
    [/^scripts\/groundwork\/apply|^scripts\/owner/, 'goes with #434 or #436']] });
