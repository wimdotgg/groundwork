// node 397-plan-lint.mjs CHECKOUT tests|change: #397, `plan-lint --close` reads what a reader sees (D-59). Run `tests` first, see them fail, commit, then `change`.
import { Tree } from './lib.mjs';

const [root, step] = process.argv.slice(2);
const tree = new Tree(root, `397 plan-lint ${step}`);
const LINT = 'scripts/agent/plan-lint.mjs';
const LINT_TEST = 'scripts/agent/plan-lint.test.mjs';
const LANDING = 'scripts/gate/landing.mjs';
const LANDING_TEST = 'scripts/gate/landing.test.mjs';

function tests() {
  tree.replace(LINT_TEST, 'const closeFailures = (nodes, accepted = acceptance(), decisions = DECISIONS) => lintClose({ nodes, epicCriteria: EPIC_CRITERIA, decisions }, accepted)',
    `const bodyWith = (decisions) => \`## Decisions\\n\\n\${decisions}\`;
const closeFailures = (nodes, accepted = acceptance(), decisions = DECISIONS) => lintClose({ nodes, epicCriteria: EPIC_CRITERIA, epicBody: bodyWith(decisions) }, accepted)`);
  tree.replace(LINT_TEST, 'epicCriteria: [], decisions: DECISIONS }', 'epicCriteria: [], epicBody: bodyWith(DECISIONS) }');
  tree.replace(LINT_TEST, "const closeIssue = (node) => issueFor(node, { state_reason: node.stateReason });", `test('#397: --close counts no reason, spike link or evidence row that a reader does not see', () => {
  const dropped = [task(4, { state: 'closed', stateReason: 'not_planned' })];
  const spike = [task(7, { state: 'closed', stateReason: 'completed', type: 'Spike' })];
  const row = '| E2 b | PR #9 |';
  for (const hide of [(line) => \`[//]: # (\${line})\`, (line) => \`<div hidden>\\n\\n\${line}\\n\\n</div>\`, (line) => \`- <!-- x\\n\${line}\`]) {
    assert.deepEqual(closeFailures(dropped, acceptance(), hide('#4 dropped')), [['not-planned-without-reason', 4]], hide('reason'));
    assert.deepEqual(closeFailures(spike, acceptance(), hide('see docs/decisions/7-choice.md')), [['spike-without-decision', 7]], hide('spike'));
    const table = hide(\`| Criterion | Evidence |\\n|---|---|\\n| E1 a | PR #9 |\\n\${row}\`);
    assert.deepEqual(closeFailures(closeNodes(), { body: table }), [['unmapped-criterion', null], ['unmapped-criterion', null]], table);
  }
});

test('#397: --close reads the whole epic body, so a comment left open above ## Decisions hides the reasons', () => {
  const nodes = [task(4, { state: 'closed', stateReason: 'not_planned' })];
  const failures = lintClose({ nodes, epicCriteria: EPIC_CRITERIA, epicBody: \`## Goal\\n- <!-- x\\n\\n\${bodyWith('- #4 dropped')}\` }, acceptance());
  assert.deepEqual(codes(failures), ['not-planned-without-reason']);
});

const closeIssue = (node) => issueFor(node, { state_reason: node.stateReason });`);
  tree.replace(LANDING_TEST, 'lintClose({ epicCriteria: [], decisions: line, nodes:', 'lintClose({ epicCriteria: [], epicBody: decisions(line), nodes:');
}

function change() {
  tree.replace(LANDING, `// Copied, like the issue match in givesReason, from scripts/agent/plan-lint.mjs: Gate and plan-lint --close agree.
`, '');
  tree.replace(LANDING, `function isSettled(task, decisions) {
  if (task.state !== 'closed') return false;
  const isReason = ({ text, seen }) => [text, withoutTargets(seen), plainText(seen)].every((line) => givesReason(line, task.number));
  return task.stateReason === COMPLETED || decisions.some(isReason);
}`, `const isExplained = (number, decisions) => decisions.some(({ text, seen }) => [text, withoutTargets(seen), plainText(seen)].every((line) => givesReason(line, number)));

/** Tells whether \`## Decisions\` of this Epic gives a reason for a task that a reader sees. \`plan-lint --close\` asks the same. */
export function reasonReader(epicBody) {
  const decisions = readDecisions(epicBody);
  return (number) => isExplained(number, decisions);
}

const isSettled = (task, decisions) => task.state === 'closed' && (task.stateReason === COMPLETED || isExplained(task.number, decisions));`);
  tree.replace(LINT, "import { criterionIds,", "import { requireGateFolder } from '../lib/gate-folder.mjs';\nimport { criterionIds,");
  tree.replace(LINT, "import './token.mjs'; // exits on an unsupported Node before the script runs\n", `import './token.mjs'; // exits on an unsupported Node before the script runs

requireGateFolder();
const { reasonReader } = await import('../gate/landing.mjs');
const { CODE, HIDDEN, viewLines } = await import('../gate/visibility.mjs');
`);
  tree.replace(LINT, "const NOT_PLANNED_REASON = /not planned|dropped|won'?t|superseded|duplicate|obsolete|no longer|cancel/i;\n", '');
  tree.replace(LINT, ` and its \`## Decisions\` text.`, ' and its body.');
  tree.replace(LINT, 'Promise<{ nodes: PlanNode[], epicCriteria: string[], decisions: string }>', 'Promise<{ nodes: PlanNode[], epicCriteria: string[], epicBody: string }>');
  tree.replace(LINT, `  const byName = parseSections(normalizeIssueBody('Epic', issue.body ?? '')).byName;
  return { nodes, epicCriteria: criterionIds(byName['Success criteria'] ?? '', 'E'), decisions: byName.Decisions ?? '' };`, `  const epicBody = normalizeIssueBody('Epic', issue.body ?? '');
  return { nodes, epicCriteria: criterionIds(parseSections(epicBody).byName['Success criteria'] ?? '', 'E'), epicBody };`);
  tree.replace(LINT, "const namesIssue = (line, number) => new RegExp(`(?<![\\\\w/])#${number}(?!\\\\d)`).test(line);\n", `// Blank lines stand in for what a reader does not see, so that a table keeps its place.
const readableText = (text) => viewLines(text).map(({ line, view }) => (view === HIDDEN || view === CODE ? '' : line)).join('\\n');
`);
  tree.replace(LINT, `// A reason line names the issue and says why it left the plan; a bare mention such as "claimed by" is not one.
const givesReason = (decisions, number) => decisions.split(/\\r?\\n/).some((line) => namesIssue(line, number) && NOT_PLANNED_REASON.test(line));
`, '');
  tree.replace(LINT, 'function subIssueCloseFailures({ number, state, stateReason, type }, decisions) {', 'function subIssueCloseFailures({ number, state, stateReason, type }, { decisions, hasReason }) {');
  tree.replace(LINT, 'if (givesReason(decisions, number)) return [];', 'if (hasReason(number)) return [];');
  tree.replace(LINT, 'const rows = parseTable(acceptance.body).filter(', 'const rows = parseTable(readableText(acceptance.body)).filter(');
  tree.replace(LINT, '@param {{ nodes: PlanNode[], epicCriteria: string[], decisions: string }} plan', '@param {{ nodes: PlanNode[], epicCriteria: string[], epicBody: string }} plan');
  tree.replace(LINT, `export function lintClose(plan, acceptance) {
  return [`, `export function lintClose(plan, acceptance) {
  const decisions = parseSections(readableText(plan.epicBody)).byName.Decisions ?? '';
  const seen = { decisions, hasReason: reasonReader(plan.epicBody) };
  return [`);
  tree.replace(LINT, 'subIssueCloseFailures(node, plan.decisions)', 'subIssueCloseFailures(node, seen)');
  tree.replace(LINT, "needs a line naming #${number} with the reason`", "needs a line a reader sees that names #${number} with the reason`");
}

if (step === 'tests') tests();
else if (step === 'change') change();
else throw new Error('usage: 397-plan-lint.mjs CHECKOUT tests|change');
tree.finish({ pattern: /Copied, like the issue match in givesReason/, known: step === 'tests' ? [[/^scripts\/gate\/landing/, 'goes with the change']] : [] });
