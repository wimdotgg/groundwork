// #397, D-147: each failing fixture of pr-metadata holds its full list of refusals. Runs after 397-b.
import { spawnSync } from 'node:child_process';
import { treeOf } from './lib.mjs';

const tree = treeOf('397-fixtures');
const META_TEST = 'scripts/ci/pr-metadata.test.mjs';
const FIXTURE = 'scripts/ci/fixtures/pr-metadata.json';

// The texts.
const NO_CLOSING = 'No closing reference: the body needs exactly one `Closes #N`';
const NO_EVIDENCE = '## Evidence section is missing';
const NO_STATE = '## State section is missing';
const NO_PROOF = '## State lists AC1, AC2 as proven without evidence in ## Evidence';
const NO_SECTIONS = [NO_EVIDENCE, NO_STATE];
const HUMAN_COMMIT = [NO_CLOSING, NO_STATE];
const MAJOR = 'Dependabot update refused: dependency `x` has a major update-type';
const NO_COMMITS = 'Dependabot exemption refused: no commits were read';
const missing = (subject, sections) => sections.map((section) => `${subject} body is invalid: \`Missing section ## ${section}\``);

const ADDED = {
  'issue: non-epic ancestor with accepted -> fail': ['Issue #5 body is invalid: `Serves requires an Epic ancestor`'],
  'branch: without an issue the branch still has to look like issue/N -> fail': [NO_CLOSING],
  'title: Epic issue cannot be closed by a PR -> fail':
    missing('Issue #5', ['Goal', 'Success criteria', 'Constraints', 'Plan', 'Decisions', 'Open questions']),
  'evidence: section missing -> fail': [NO_PROOF],
  'dependabot exemption: major update is not exempt -> fail': [MAJOR],
  'dependabot exemption: major hidden in the body of a minor title -> fail':
    ['Dependabot update refused: title/table evidence is minor but trailer evidence is major, so they disagree'],
  'dependabot exemption: one major among grouped updates -> fail': [MAJOR],
  'dependabot exemption: no from-to pair is unknown, treated as major -> fail':
    ['Dependabot update refused: commit 1: expected exactly one --- / updated-dependencies trailer'],
  'dependabot exemption: valid label but another author -> fail': ['Branch `dependabot/npm_and_yarn/x-1.3.0` must be `issue/N`', NO_STATE],
  'dependabot major: issue rules still apply (untrusted author) -> fail': NO_SECTIONS,
  'dependabot major: issue rules still apply (no accepted epic) -> fail': NO_SECTIONS,
  'dependabot major: issue rules still apply (open blocker) -> fail': NO_SECTIONS,
  'dependabot major: title rule still applies (feat for a Chore issue) -> fail': NO_SECTIONS,
  'dependabot major: Closes a Feature issue does not fit the build title -> fail':
    [NO_COMMITS, 'A Dependabot PR must close a Chore issue; #8 is `Feature`', ...NO_SECTIONS],
  'dependabot waiver: a non-Dependabot author still needs the branch rule -> fail': NO_SECTIONS,
  'automated exemption: automated not valid -> fail': ['Branch `release-please--branches--main` must be `issue/N`', NO_STATE],
  'automated exemption: valid automated but another author -> fail': ['Branch `release-please--branches--main` must be `issue/N`', NO_STATE],
  'automated exemption: Dependabot author with automated is not exempt -> fail': [NO_STATE],
  'end-to-end: a commit that only carries Dependabot\'s noreply email -> exemption refused, fail': HUMAN_COMMIT,
  'end-to-end: a human commit pushed onto a Dependabot PR -> exemption refused, fail': HUMAN_COMMIT,
  'end-to-end: an unlinked commit with a non-Dependabot email -> exemption refused, fail': HUMAN_COMMIT,
  'end-to-end: Dependabot PR title renamed by a human -> exemption refused, fail': [NO_CLOSING],
  'evidence column: no column whose header starts with Evidence -> fail': [NO_PROOF],
  'dependabot table: one major row -> fail': [MAJOR],
  'dependabot links: version wrapped in link syntax, major -> fail': [MAJOR],
  'dependabot unreadable: a digit-led pair that does not parse beside a minor pair -> fail':
    ['Dependabot update refused: commit 1: entry 1 (`x`) has no valid update-type'],
  'dependabot commits: a human commit among them -> exemption refused, fail': HUMAN_COMMIT,
  'dependabot commits: an unknown author -> exemption refused, fail': HUMAN_COMMIT,
  'dependabot commits: no commits read -> exemption refused, fail': HUMAN_COMMIT,
  'dependabot rename: title renamed by a human -> exemption refused, fail': [NO_CLOSING],
  'dependabot rename: a major update is judged by the full rules, not the exemption check -> fail without the refusal text': [
    'Dependabot update refused: every commit on the PR must be authored by dependabot[bot]; commit 1 by `wimdotgg-agent[bot]` is not proven to be',
    NO_STATE,
  ],
  'dependabot issue type: Closes a Feature issue -> fail':
    [NO_COMMITS, 'Title `build(deps): bump x from 1.2.3 to 2.0.0` does not match issue type Feature: use feat', ...NO_SECTIONS],
  'dependabot head repository: fork head on a major PR -> fail': NO_SECTIONS,
  'standalone: sub-issues -> fail': ['Issue #5 has 1 sub-issues; grouping issues cannot be closed by a PR'],
  'plan non-Epic issue type fails':
    missing('Epic #3', ['Outcome', 'Serves', 'Scope', 'Touches', 'Acceptance criteria', 'Verification plan', 'Risk', 'Context']),
};

// 1. The test: no refusal that nothing expects.
const WARNINGS_LOOP = '    for (const text of testCase.expected.warningsInclude ?? []) {\n';
tree.replace(META_TEST, WARNINGS_LOOP, `    for (const error of result.errors) {
      assert.ok(testCase.expected.errorsInclude.some((text) => error.includes(text)), \`a refusal that nothing expects: \${error}\`);
    }
${WARNINGS_LOOP}`);

// 2. The lists. Each text goes before the closing bracket of the case's own list; no other byte changes.
for (const [description, texts] of Object.entries(ADDED)) {
  const fixture = tree.text(FIXTURE);
  // The file has two layouts: one case on one line without spaces, or spread out.
  const start = [':', ': '].map((colon) => fixture.indexOf(`"description"${colon}${JSON.stringify(description)}`)).find((at) => at !== -1) ?? -1;
  const next = fixture.indexOf('"description":', start + 1);
  const own = start === -1 ? '' : fixture.slice(start, next === -1 ? undefined : next);
  const list = /^[\s\S]*?"errorsInclude":\s*\[\s*"(?:[^"\\]|\\.)*"(?:\s*,\s*"(?:[^"\\]|\\.)*")*(?=\s*\])/.exec(own)?.[0];
  if (!list) { tree.problems.push(`${FIXTURE}: no case with a list of refusals: ${description}`); continue; }
  tree.replace(FIXTURE, list, `${list}${texts.map((text) => `,${JSON.stringify(text)}`).join('')}`);
}

// 3. Gate of this checkout says what each case refuses; the loader is the one of the test file.
const MARK = 'REFUSALS ';
const epicNumbers = /^function epicNumbers\(facts\) \{\n[\s\S]*?\n\}/m.exec(tree.text(META_TEST))?.[0];
if (!epicNumbers) tree.problems.push(`${META_TEST}: no function epicNumbers`);

const judge = `
import { readFileSync } from 'node:fs';
import { BASES, factsFor, merge, withGate } from './${META_TEST}';
import { evaluateMetadata } from './scripts/gate/metadata.mjs';
import { loadConfig } from './scripts/lib/config.mjs';
${epicNumbers}
const config = await loadConfig({ root: 'scripts/lib/fixtures/config-root' });
const refusals = {};
for (const entry of JSON.parse(readFileSync('${FIXTURE}', 'utf8'))) {
  const testCase = entry.base ? merge(structuredClone(BASES[entry.base]), { ...entry.overrides, description: entry.description }) : entry;
  if (testCase.expected.throws) continue;
  const facts = await factsFor(testCase);
  const { failures } = evaluateMetadata(withGate(facts), { ...config, legacyEpics: epicNumbers(facts) });
  refusals[testCase.description] = failures.map(({ what }) => what.replace(/\\.$/, ''));
}
process.stderr.write(\`\\n${MARK}\${JSON.stringify(refusals)}\\n\`);
`;

function refusalsOf(root) {
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', judge], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'ignore', 'pipe'], maxBuffer: 16 * 1024 * 1024, timeout: 120_000 });
  const line = run.stderr?.split('\n').find((row) => row.startsWith(MARK));
  if (line) return JSON.parse(line.slice(MARK.length));
  tree.problems.push(`${FIXTURE}: the cases could not be judged: ${run.error?.message ?? run.stderr?.trim().slice(-600)}`);
  return {};
}

if (tree.problems.length === 0) {
  const listed = new Map(JSON.parse(tree.text(FIXTURE)).map((entry) => [entry.description, (entry.overrides ?? entry).expected?.errorsInclude ?? []]));
  for (const [description, errors] of Object.entries(refusalsOf(tree.root))) {
    for (const error of errors.filter((refusal) => !listed.get(description).some((text) => refusal.includes(text)))) {
      tree.problems.push(`${FIXTURE}: not covered in "${description}": ${error}`);
    }
  }
}

tree.finish({ pattern: /(?!)/ });
