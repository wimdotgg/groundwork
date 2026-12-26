// #440: legacyEpics, the landing rule through it, and the label accepted. The landing itself is not part of this script.
import { treeOf } from './lib.mjs';

const tree = treeOf('440');
const CONFIG = 'scripts/lib/config.mjs';
const MODEL = 'scripts/lib/issue-model.mjs';
const NEXT = 'scripts/agent/next.mjs';
const GATE = 'scripts/gate/metadata.mjs';
const JUDGE = 'scripts/gate/judge.mjs';
const LANDING = 'scripts/gate/landing.mjs';
const INBOX = 'scripts/human/inbox.mjs';

tree.replace('.github/groundwork/config.json', '  "legacyEpics": [334],\n', '');
tree.replace('.github/groundwork/config.json', '    "accepted": "owner",\n', '');
tree.replace('.github/groundwork/labels.json', '    { "name": "accepted", "color": "0e8a16", "description": "Epic authorized by the owner" },\n', '');

tree.replace(CONFIG, "['issueTypeLabels', 'legacyEpics', 'checks', 'protected'", "['issueTypeLabels', 'checks', 'protected'");
tree.replace(CONFIG, "['issueTypeLabels', 'legacyEpics', 'checks'];", "['issueTypeLabels', 'checks'];");
tree.replace(CONFIG, ' *   legacyEpics: number[], checks:', ' *   checks:');
tree.cutBlock(CONFIG, 'function checkLegacyEpics(');
tree.replace(CONFIG, '  checkLegacyEpics(file, raw);\n', '');
tree.replace(CONFIG, '    legacyEpics: raw.legacyEpics ?? [],\n', '');
if (tree.text(CONFIG).split('isIssueNumber').length === 2) tree.replace(CONFIG, 'const isIssueNumber = (value) => Number.isSafeInteger(value) && value > 0;\n', '');
tree.replace('scripts/kit-update.mjs', "['issueTypeLabels', 'legacyEpics', 'checks'];", "['issueTypeLabels', 'checks'];");

tree.replace(MODEL, 'epicPlan is there only when the nearest Epic is not in `legacyEpics` and not baselined.', 'epicPlan is there only when there is a nearest Epic that is not baselined.');
tree.replace(MODEL, 'export const isLegacyEpic = (epic, config) => (config.legacyEpics ?? []).includes(epic);\n', '');
tree.cut(MODEL, '  if (isLegacyEpic(epic.number, config)) {\n', "  const next = epicPlan?.epic === epic.number");
tree.replace(MODEL, 'function epicAcceptance(epic, { type, epicPlan }, config) {', 'function epicAcceptance(epic, { epicPlan }) {');
tree.replace(MODEL, 'epicAcceptance(epic, facts, config);', 'epicAcceptance(epic, facts);');
tree.replace(MODEL, "return 'no accepted ancestor';", "return 'no Epic ancestor';");
tree.replace(MODEL, 'reason: `no accepted ancestor${detail}`', 'reason: `no Epic ancestor${detail}`');
tree.replace(MODEL, '/** One read per Epic while callers share `plans`; null for an Epic in `legacyEpics`. */', '/** One read per Epic while callers share `plans`. */');
tree.replace(MODEL, '  if (isLegacyEpic(epic, config)) return null;\n', '');
tree.replace(MODEL, 'agent: string }, legacyEpics?: number[] }', 'agent: string } }');

tree.replace(NEXT, ' isHotfixLane, isLegacyEpic, leaseState,', ' isHotfixLane, leaseState,');
tree.replace(NEXT, 'function orderEpics(epics, config) {', 'function orderEpics(epics) {');
tree.replace(NEXT, 'ranks.has(number) && !isLegacyEpic(number, config))', 'ranks.has(number))');
tree.replace(NEXT, "sequence: [] })), config);", 'sequence: [] })));');
tree.replace(NEXT, 'orderEpics(epics, config)', 'orderEpics(epics)');

tree.replace(GATE, "import { evaluateWithPolicy, hasLabel, noAcceptedAncestorError }", "import { evaluateWithPolicy, noEpicAncestorError }");
tree.replace(GATE, "import { ISSUE_TYPES, isHotfixLane, isStandaloneTask, normalizeIssueBody } from '../lib/issue-model.mjs';\nimport { parseSections } from '../lib/markdown.mjs';\n", "import { isHotfixLane, isStandaloneTask } from '../lib/issue-model.mjs';\n");
tree.replace(GATE, "const ACCEPTED_LABEL = 'accepted';\n", '');
tree.replace(GATE, "const REQUIRED_LANDING_EXCEPTIONS = ['size', 'integrity'];\n", '');
tree.replace(GATE, "'epic-author', 'epic-acceptance', 'epic-body'", "'epic-author', 'epic-body'");
tree.cut(GATE, "  const epic = ancestors.find((ancestor) => ancestor.type === 'Epic');\n  if (epic) return", '  if (ancestors.length > 0) return thenRerun(`Give issue');
tree.replace(GATE, 'an accepted Epic ancestor, or remove its parent', 'an Epic ancestor with an approved plan, or remove its parent');
tree.cut(GATE, "  [/^Epic #\\d+ needs its own valid accepted label/", '  [/^Epic #\\d+ body is invalid/');
tree.replace(GATE, 'An unlisted Epic needs an owner-approved merged plan.', 'An Epic needs an owner-approved merged plan.');
tree.replace(GATE, 'An unlisted Epic cannot have another open plan PR.', 'An Epic cannot have another open plan PR.');
tree.replace(GATE, 'An unlisted Epic branch needs an open landing or plan PR.', 'An Epic branch needs an open landing or plan PR.');
tree.cut(GATE, "  [/^Landing PR #\\d+ is missing recorded owner exceptions:/", '  [/^Issue #\\d+ has \\d+ sub-issues;/');
tree.replace(GATE, 'const legacySet = (config) => new Set(config.legacyEpics ?? []);\n\n', '');
tree.cutBlock(GATE, 'function hasTouchesLanding(');
tree.cutBlock(GATE, 'function isLegacyTaskLanding(');
tree.replace(GATE, 'if (!epic) return [noAcceptedAncestorError(issue)];', 'if (!epic) return [noEpicAncestorError(issue)];');
tree.replace(GATE, `    if (legacySet(config).has(epic.number)) {
      return hasLabel(epic.validLabels, ACCEPTED_LABEL) ? [] : [noAcceptedAncestorError(issue)];
    }
`, '');
tree.replace(GATE, `  pairAcceptanceErrors(epic, facts, config) {
    if (legacySet(config).has(epic.number)) {
      return hasLabel(epic.validLabels, ACCEPTED_LABEL)
        ? [] : [\`Epic #\${epic.number} needs its own valid accepted label, applied by the owner\`];
    }
`, '  pairAcceptanceErrors(epic, facts) {\n');
tree.replace(GATE, '  epicBaseErrors(facts, config) {', '  epicBaseErrors(facts) {');
tree.cut(GATE, '    if (isLegacyTaskLanding(facts, epic.number, config)) {\n      const exceptions', '    const expected = facts.gate.epicBranchExists');
tree.replace(GATE, '  openEpicPrErrors(facts, config) {', '  openEpicPrErrors(facts) {');
tree.replace(GATE, 'if (epic === null || legacySet(config).has(epic)) return [];', 'if (epic === null) return [];');
tree.replace(GATE, `function resolveLanding(facts, config, details) {
  const match = EPIC_HEAD.exec(facts.pr?.headRef ?? '');
  if (match) return { epic: Number(match[1]), task: null };
  if (details.startsWith('Exempt:') || !facts.issue) return null;
  const epic = nearestEpic(facts.issue);
  return epic && isLegacyTaskLanding(facts, epic.number, config)
    ? { epic: epic.number, task: facts.issue.number } : null;
}
`, `function resolveLanding(facts) {
  const match = EPIC_HEAD.exec(facts.pr?.headRef ?? '');
  return match ? { epic: Number(match[1]) } : null;
}
`);
tree.replace(GATE, 'landing: resolveLanding(facts, config, legacy.details) }', 'landing: resolveLanding(facts) }');
tree.replace('scripts/ci/pr-metadata.mjs', 'export function noAcceptedAncestorError(issue) {', 'export function noEpicAncestorError(issue) {');
tree.replace('scripts/ci/pr-metadata.mjs', 'has no ancestor epic with a valid accepted label and is not a hotfix', 'has no ancestor epic and is not a hotfix');

tree.replace('scripts/gate/read-epic.mjs', "  const epicPlan = config.legacyEpics.includes(epic) ? null\n    : await attempt('epicPlan'", "  const epicPlan = await attempt('epicPlan'");
tree.replace(JUDGE, 'plannedTasks: config.legacyEpics.includes(landing?.epic) ? null : epic?.epicPlan?.sequence,', 'plannedTasks: epic?.epicPlan?.sequence,');
// Only the old landing read the recorded exceptions as a fact of the metadata rule.
tree.replace(JUDGE, 'function withGate(context, { prUrl, facts, epic, exceptions }) {', 'function withGate(context, { prUrl, facts, epic }) {');
tree.replace(JUDGE, "?? null, ownerExceptions: exceptions?.names,\n", '?? null,\n');
tree.replace(JUDGE, 'const metadataFacts = (exception = exceptions) => withGate(', 'const metadataFacts = () => withGate(');
tree.replace(JUDGE, 'updates), epic, exceptions: exception });', 'updates), epic });');
tree.replace(JUDGE, 'judgedLimit((exception) => judgeMetadata(metadataFacts(exception)), { exception: exceptions, unweighed }));', 'judgeMetadata(metadataFacts()));');
tree.replace(JUDGE, '// The legacy judgement of a pair asks every Epic for the `accepted` label, so Gate judges the pair again for the size rule.', '// The size collector judges a pair without the approved plan, so Gate judges the pair again for the size rule.');
tree.replace(LANDING, '  // A listed Epic has no plan file.\n  if (plannedTasks === null) return [];\n', '');
tree.replace(LANDING, '  const { epic, task } = landing;\n', '  const { epic } = landing;\n');
tree.replace(LANDING, "  // An empty list, or one without the landing's own task, is a partial read.\n  const complete = Array.isArray(descendants) && descendants.length > 0\n    && (task === null || descendants.some((issue) => issue.number === task));\n",
  '  // An empty list is a partial read.\n  const complete = Array.isArray(descendants) && descendants.length > 0;\n');
tree.replace(LANDING, 'issues.filter((issue) => issue.number !== task).flatMap(', 'issues.flatMap(');

tree.replace(INBOX, `    const plan = conflict ? null : await epicPlanOf(client, repoRef, epic.number, { config });
    if (plan) {
      const detail = plan.next ?? plan.reviewStep;
      if (detail) items.push({ ...itemFor(epic, { kind: 'issue', config }), detail });
      continue;
    }
    const timeline = await client.paginate(apiPath(\`\${REPO_PATH}/issues/{number}/timeline\`, { ...repoRef, number: epic.number }));
    if (conflict || !hasLabel(validLabels({ labels: labelNames(epic), timeline }, config), 'accepted')) items.push({ ...itemFor(epic, { kind: 'issue', config }), ...conflict });
`, `    const plan = conflict ? { next: conflict.detail } : await epicPlanOf(client, repoRef, epic.number, { config });
    const detail = plan.next ?? plan.reviewStep;
    if (detail) items.push({ ...itemFor(epic, { kind: 'issue', config }), detail });
`);
if (tree.text(INBOX).split(/\bvalidLabels\b/).length === 2) tree.replace(INBOX, ', validLabels }', ' }');
tree.replace('scripts/human/status.mjs', "'read the Epic and its plan, then apply the accepted label'", "'read the Epic and its plan, then approve the plan PR'");

// Left without a caller by #436; #437 has no room for it.
const SETTINGS = 'scripts/lib/settings.mjs';
const SETTINGS_TEST = 'scripts/lib/settings.test.mjs';
tree.cut(SETTINGS, '/**\n * A ruleset name as an ASCII JSON string literal', 'const isPlainObject');
tree.replace(SETTINGS_TEST, 'resolvePlaceholders, rulesetNameLiteral,', 'resolvePlaceholders,');
tree.cut(SETTINGS_TEST, 'const RULESET_NAME_LITERALS = [', "test('#421 AC3 the real settings load");

const KNOWN = [[/^docs\/(?:runs|overhaul|decisions)\/|^CHANGELOG/, 'history'], [/^docs\/|^AGENTS|^README/, 'texts, see texts.md'], [/^\.claude\//, 'texts of the skills, see texts.md'],
  [/^scripts\/.*\.test\.mjs|fixtures/, 'tests, see 440-tests.patch']];
tree.finish({ pattern: /legacyEpics|isLegacyEpic|legacySet|['"`]accepted['"`]|accepted (?:label|ancestor|epic)|unlisted Epic|ownerExceptions|lands epic/i, known: KNOWN });
