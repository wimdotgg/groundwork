// #440, the tests: approved plans take the place of the label in the shared helpers. Runs after 440.mjs.
import { dropCases, treeOf } from './lib.mjs';

const tree = treeOf('440-tests');
const N='scripts/agent/next.test.mjs',M='scripts/ci/pr-metadata.test.mjs';
tree.replace(N,", legacyEpics: [1, 5, 9, 10, 20, 30, 334, 335] };"," };");
tree.replace(N,"const accepted = (number, children, extra = []) => ({ number, labels: ['accepted', ...extra], children });","const accepted = (number, children, extra = []) => ({ number, plan: '', labels: extra, children });");
tree.replace(N,"const byPlan = (spec, legacyEpics = []) => rank(spec, { ...config, legacyEpics });","const byPlan = (spec) => rank(spec);");
tree.replace(M,", legacyEpics: [3] };"," };");
tree.replace(M,"{ ...used, legacyEpics: epicNumbers(facts) }","used");
tree.cutBlock(M,"function epicNumbers(facts) {");
tree.replace(M,"  const repo = facts.repo || 'wimdotgg/groundwork';\n","  const repo = facts.repo || 'wimdotgg/groundwork';\n  const epicNumber = facts.pair?.epic ?? facts.issue?.ancestors.find(({ type }) => type === 'Epic')?.number;\n");
tree.replace(M,"epicState: 'open', epicPlan: null, openEpicPrs: facts.pr","epicState: 'open', epicPlan: epicNumber ? { epic: epicNumber, approved: true, openPlanPr: null } : null, openEpicPrs: facts.pr");
tree.replace(M,"?? false, ownerExceptions: [],","?? false,");
tree.replace(M,"      routes[`GET /repos/wimdotgg/groundwork/git/ref/heads/epic/${number}`] ??= { status: 404, data: {}, headers: {} };\n","      routes[`GET /repos/wimdotgg/groundwork/git/ref/heads/epic/${number}`] ??= { status: 404, data: {}, headers: {} };\n      routes[`GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg:plan/${number}&per_page=100&state=all`] ??= ok([]);\n");
tree.replace(N,"    addIssue(issue);\n    if (issue.parent) routes[","    addIssue(issue);\n    if (issue.parent) Object.assign(routes, planRoutes({ number: issue.parent.number, plan: issue.parent.plan ?? '' }));\n    if (issue.parent) routes[");

const COLLECTED_PLAN = "'GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg:plan/3&per_page=100&state=all'";
// next
tree.replace(N, "if ('plan' in epic) Object.assign(routes, planRoutes(epic));", 'Object.assign(routes, planRoutes({ plan: null, ...epic }));');
tree.replace(N, "    if (issue.parent) Object.assign(routes, planRoutes({ number: issue.parent.number, plan: issue.parent.plan ?? '' }));\n", '');
tree.replace(N, "  if (pr) routes[`GET ${BASE}/issues/${900 + number}/comments", "  if (parent) Object.assign(routes, planRoutes({ number: parent.number, plan: parent.plan ?? null }));\n  if (pr) routes[`GET ${BASE}/issues/${900 + number}/comments");
tree.replace(N, "parent: { number: 5, labels: ['accepted'] }", "parent: { number: 5, labels: [], plan: '' }");
tree.replace(N, "parent: { number: 1, labels: ['accepted'] }", "parent: { number: 1, labels: [], plan: '' }");
tree.replace(N, "const parent = { number: 1, labels: ['accepted'] };", "const parent = { number: 1, labels: [], plan: '' };");
tree.replace(N, "parent: { number: 9, labels: ['accepted'] }", "parent: { number: 9, labels: [], plan: '' }");
for (const n of [8, 9, 10]) tree.replace(N, "[{ number: " + n + ", labels: ['accepted']", "[{ number: " + n + ", labels: [], plan: ''");
tree.replace(N, "label === 'accepted' || label.startsWith('priority:')", "label.startsWith('priority:')");
tree.replace(N, "const rank = (spec, used) =>", 'const rank = (spec, used = config) =>');
tree.replace(N, "    // A listed Epic binds and pulls no other; #20 itself has no accepted label here.\n    ['- #30\\n- #20\\n', '', [60, 50, 41, 11, 31], [20]],\n", '');
tree.replace(N, 'for (const [first, second, expected, listed = []] of cases)', 'for (const [first, second, expected] of cases)');
tree.replace(N, 'onCall: (call) => calls.push(call) }, listed)), expected);', 'onCall: (call) => calls.push(call) })), expected);');
tree.replace(N, 'epics.length - listed.length', 'epics.length');
tree.replace(N, "planned(10, plan, children, ['accepted'])", 'planned(10, plan, children)');
tree.replace(N, "planned(8, '', [task(81)], ['accepted'])", "planned(8, '', [task(81)])");
tree.cutBlock(N, "test('#398 AC6: Epic #334 with a valid accepted label");
tree.replace(N, "reason: 'accepted ancestor'", "reason: 'approved plan'");
tree.replace(N, "!path.includes('plan') && !path.includes('/issues/8/')", "!path.includes('plan/8') && !path.includes('/issues/8/')");
// pr-metadata
dropCases(tree, 'scripts/ci/fixtures/pr-metadata.json', { atLeast: 7, matches: (text) =>
  /"description":\s*"(?:issue: epic ancestor without a valid accepted label|end-to-end: accepted applied by the wrong actor|child of unaccepted epic|sync without accepted|sync with ancestor-only accepted|landing own label missing|landing wrong actor label)/.test(text) });
tree.replace(M, "'GET /repos/wimdotgg/groundwork/issues/3/timeline?per_page=100': ok([{ event: 'labeled', label: { name: 'accepted' }, actor: { login: 'wianvdm' }, created_at: '2026-01-01' }]),",
  "'GET /repos/wimdotgg/groundwork/issues/3/timeline?per_page=100': ok([]), " + COLLECTED_PLAN + ': ok([]),');
tree.replace(M, "body: epicBody, labels: [{ name: 'accepted' }] })", 'body: epicBody, labels: [] })');
tree.replace(M, "issue: { ...epic, validLabels: kind === 'plan' ? [] : ['accepted'] }", 'issue: { ...epic }');
// pr-size
const S = 'scripts/ci/pr-size.test.mjs';
tree.replace(S, '{ ...await loadConfig({ root: configRoot }), legacyEpics: [3] }', 'await loadConfig({ root: configRoot })');
tree.replace(S, ', accepted = options.accepted ?? true;', ';');
tree.replace(S, "labels: accepted ? [{ name: 'accepted' }] : [] }),", 'labels: [] }),');
tree.replace(S, "ok(accepted ? [{ event: 'labeled', label: { name: 'accepted' }, actor: { login: 'wianvdm' }, created_at: '2026-01-01' }] : []),", 'ok([]),\n    ' + COLLECTED_PLAN + ': ok([]),');
// landing
const L = 'scripts/gate/landing.test.mjs';
tree.replace(L, "landing: { epic: 10, task: null },\n", 'landing: { epic: 10 },\n');
tree.replace(L, '  plannedTasks: null,\n  ...facts,\n});', '  ...facts,\n  plannedTasks: Object.hasOwn(facts, \'plannedTasks\') ? facts.plannedTasks : leavesOf(facts.descendants ?? [task(1)]),\n});');
tree.replace(L, 'const judge = (facts = {}) => evaluateLanding({', '// The plan names every task below the Epic unless a test says otherwise.\nconst leavesOf = (descendants) => (Array.isArray(descendants) ? descendants.filter(({ subIssueCount }) => !(subIssueCount > 0)).map(({ number }) => number) : []);\nconst judge = (facts = {}) => evaluateLanding({');
tree.replace(L, "{ epic: '10', task: null }", "{ epic: '10' }");
tree.replace(L, "    [{ landing: { epic: 10, task: 4 }, descendants: [task(1)] }, /sub-issues of #10: the list .*incomplete/],\n", '');
tree.replace(L, '  assert.deepEqual(evaluate({ plannedTasks: null }).failures, []);\n', '');
tree.replace(L, 'a plan without a readable task list refuses, and a listed Epic has none', 'a plan without a readable task list refuses');
tree.replace(L, "for (const plannedTasks of [undefined, '1',", "for (const plannedTasks of [undefined, null, '1',");
// judge, read-epic, sync-lane
const J = 'scripts/gate/judge.test.mjs';
tree.cutBlock(J, "test('#575 AC1: a landing whose owner exceptions nobody could weigh");
tree.cut(J, "  const label = { name: 'accepted' };\n  const listed = wholeLanding(", "});\n\nconst closedEpic");
tree.replace(J, 'env = {}, legacyEpics = config.legacyEpics, rules } = {}', 'env = {}, rules } = {}');
tree.replace(J, 'config: { ...config, legacyEpics, ...rules }', 'config: { ...config, ...rules }');
tree.replace(J, 'the approved plan, not the accepted label, lifts', 'the approved plan lifts');
const E = 'scripts/gate/read-epic.test.mjs';
tree.replace(E, "agent: 'bot' }, legacyEpics: [334] };", "agent: 'bot' } };");
tree.cut(E, '  const listed = await read({ [PLANS]: undefined }', "});\n\ntest('the plan facts come from");
tree.replace(E, 'an Epic is read in full, a fork head never counts, and a listed Epic needs no plan', 'an Epic is read in full, and a fork head never counts');
// release, resume
const R = 'scripts/agent/release.test.mjs';
tree.replace(R, "validLabels: ['accepted'] }]", 'validLabels: [] }], epicPlan: { epic: 1, next: null }', 2);
tree.replace(R, 'config: { legacyEpics: [1] }', 'config: {}', 2);
tree.replace('scripts/agent/resume.test.mjs', '  legacyEpics: [1],\n', '');
// config
const C = 'scripts/lib/config.test.mjs';
tree.replace(C, 'const GATE_DEFAULTS = { legacyEpics: [], checks:', 'const GATE_DEFAULTS = { checks:');
tree.replace(C, '    legacyEpics: [334, 7],\n', '');
tree.replace(C, "{ config.legacyEpic = [334]; }, /unknown top-level key \"legacyEpic\"/", "{ config.legacyEpics = [334]; }, /unknown top-level key \"legacyEpics\"/");
tree.cutBlock(C, "test('#382 AC4: malformed legacyEpics is refused'");
tree.replace(C, "{ config.legacyEpics = 'all'; }", "{ config.protected = 'all'; }");
tree.replace(C, 'NEXT: fix legacyEpics in', 'NEXT: fix protected in');
tree.replace(C, "  // #440 removes the key once no Epic needs it.\n  if (Object.hasOwn(raw, 'legacyEpics')) assert.deepEqual(raw.legacyEpics, [334]);\n", "  assert.equal(Object.hasOwn(raw, 'legacyEpics'), false);\n");

// metadata: a child of Epic #3 has an approved plan unless a test says otherwise
const G = 'scripts/gate/metadata.test.mjs';
tree.replace(G, "epicState: 'open', epicPlan: null,\n    openEpicPrs: null, epicBranchExists: true, ownerExceptions: [], ...gate } };", "epicState: 'open', epicPlan: plan(),\n    openEpicPrs: [10], epicBranchExists: true, ...gate } };");
tree.replace(G, "const plan = (overrides) => ({ epic: 3, approved: true, openPlanPr: null, ...overrides });\n", '');
tree.replace(G, 'function childFacts({', 'const plan = (overrides) => ({ epic: 3, approved: true, openPlanPr: null, ...overrides });\n\nfunction childFacts({');
tree.replace(G, "const listed = { ...config, legacyEpics: [3] };\nconst unlisted = { ...config, legacyEpics: [] };\n", '');
tree.cut(G, '  const child = await factsFor(structuredClone(BASES.child));', '  const standalone = await factsFor(structuredClone(BASES.standalone));');
tree.replace(G, 'AC4: NEXT gives the acceptance repair for an Epic child and a parentless task', 'AC4: NEXT gives the acceptance repair for a parentless task');
tree.cut(G, "  ['Epic #3 needs its own valid accepted label", "  ['Epic #3 body is invalid");
tree.cut(G, "  ['Landing PR #", "  ['Issue #5 has 2 sub-issues");
tree.cutBlock(G, "test('AC1: a label by the wrong actor does not count, and a nested ancestor does'");
tree.cutBlock(G, "test('AC2: lands epic/E needs a listed Epic and both owner exceptions'");
tree.cutBlock(G, "test('#575 AC1: the lines that a landing within both limits is told to ask for");
tree.cutBlock(G, "test('AC2: only base main and head issue/L give a landing");
tree.cutBlock(G, 'const landingChild = ');
tree.cut(G, "    ['unread ownerExceptions'", '  ]) {\n    const result = evaluateMetadata(facts, rules);');
tree.replace(G, '\nimport { recordedExceptions } from \'./requirements.mjs\';', '');
tree.replace(G, "[description, facts, rules, expected]", '[description, facts, expected]');
tree.replace(G, 'evaluateMetadata(facts, rules)', 'evaluateMetadata(facts, config)');
tree.replace(G, 'for (const used of [listed, unlisted]) {', '{');
let gate = tree.text(G).replaceAll(', listed)', ', config)').replaceAll(', unlisted)', ', config)').replaceAll(', unlisted, ', ', ').replaceAll(', listed, ', ', ').replaceAll('evaluateMetadata(child, used)', 'evaluateMetadata(child, config)');
tree.texts.set(G, gate);
// sync-lane, inbox, kit-update, issue-model
const Y = 'scripts/gate/sync-lane.test.mjs';
tree.replaceFrom('#590', Y, 'config: { ...context.config, legacyEpics: [9] }', 'config: context.config');
const K = 'scripts/kit-update.test.mjs';
tree.replace(K, 'withKeys({ legacyEpics: [1], checks: { own: true } })', "withKeys({ issueTypeLabels: { mine: 'Bug' }, checks: { own: true } })");
tree.replace(K, '[config.legacyEpics, config.checks]', '[config.issueTypeLabels, config.checks]');
tree.replace(K, "['checks', 'legacyEpics']);", "['checks', 'issueTypeLabels']);");
tree.replace(K, 'const own = { legacyEpics: [1], checks: { own: true } };', "const own = { issueTypeLabels: { mine: 'Bug' }, checks: { own: true } };");
tree.replace(K, 'theirs: { legacyEpics: [1, 2], checks:', "theirs: { issueTypeLabels: { other: 'Chore' }, checks:");
for (const [file, before, after] of [['scripts/groundwork/bootstrap-tree.test.mjs', 'without groundwork legacyEpics and checks', 'without the checks of groundwork'],
  ['scripts/groundwork/bootstrap-tree.test.mjs', ' legacyEpics: [334],', ''], ['scripts/groundwork/install-tree.test.mjs', "'legacyEpics', ", '']]) tree.replace(file, before, after);
const I = 'scripts/human/inbox.test.mjs';
tree.replace(I, 'const config = { ...await loadConfig({ root: configRoot }), legacyEpics: [10, 11, 12, 13, 50] };', 'const config = await loadConfig({ root: configRoot });');
const D = 'scripts/lib/issue-model.test.mjs';
tree.replace(D, 'claimWithoutPrMinutes: 30 }, legacyEpics: [1, 2, 5] };', 'claimWithoutPrMinutes: 30 } };');
tree.replace(D, "    ancestors: [{ number: 1, type: 'Epic', validLabels: ['accepted'] }],\n    blockedBy: []", "    ancestors: [{ number: 1, type: 'Epic', validLabels: [] }], epicPlan: { epic: 1, next: null },\n    blockedBy: []");
tree.replace(D, '  legacyEpics: [1],\n', '');

// what tests the label itself
tree.cut(L, '    // An issue/L landing leaves out only L and judges no stage Feature.\n', '  ];\n  for (const [facts, blocking] of cases) {');
tree.replace(L, '/**/', '', 0);
tree.replace(L, "    [{ descendants: [task(1, { stateReason: null }), task(2, { state: 'OPEN' })] }, [1, 2]],\n", "    [{ descendants: [task(1, { stateReason: null }), task(2, { state: 'OPEN' })] }, [1, 2]],\n    [{ descendants: [stage, open(6, { subIssueCount: 1 }), open(7)] }, [7]],\n");
tree.replace(L, "  const landing = { epic: 10, task: 4 };\n  const stage", '  const stage');
tree.replace(G, 'config).landing, { epic: 3, task: null });', 'config).landing, { epic: 3 });');
tree.replace(G, '/accepted Epic ancestor, or remove its parent', '/Epic ancestor with an approved plan, or remove its parent');
tree.replace(G, 'AC1: Epic state fails closed; listed Epics use accepted', 'AC1: Epic state fails closed');
tree.cut(G, "  assert.equal(evaluateMetadata(childFacts({ ancestors: [{ number: 3, type: 'Epic', validLabels: [], criterionIds: ['E1'] }] })", "});\n\ntest('AC2: legacy branch bases");
tree.replace(G, 'AC2: legacy branch bases and the visible lands epic/E exception produce landing', 'AC2: the base follows the Epic branch, and only an epic/E head lands');
tree.cut(G, "\n  const landingFacts = childFacts({ baseRef: 'main', touches:", "});\n\ntest('AC3: only an unlisted Epic base");
tree.replace(G, "});\n\ntest('AC3: only an unlisted Epic base", "  assert.deepEqual([wrongBase.landing, kinds(wrongBase)], [null, ['base-branch']]);\n});\n\ntest('AC3: an Epic base");
tree.replace(G, "test('AC3: an Epic base needs an open epic or plan PR', () => {\n  assert.equal(evaluateMetadata(childFacts({ gate: { openEpicPrs: [] } }), config).conclusion, 'pass');\n", "test('AC3: an Epic base needs an open epic or plan PR', () => {\n");
const NO_PLAN = "[`GET ${BASE}/pulls?head=wimdotgg:plan/";
const noPlan = (number) => "    " + NO_PLAN + number + "&per_page=100&state=all`]: { status: 200, data: [] },\n";
tree.cutBlock(I, "test('lists an epic without a valid accepted label as a proposed epic'");
tree.replace(I, "    [`GET ${BASE}/issues/50/timeline?per_page=100`]: { status: 200, data: [] },\n", noPlan(50));
tree.replace(I, 'an unaccepted epic stays proposed with a merged plan PR and a draft landing PR', 'an Epic without an approved plan stays proposed with a draft landing PR');
tree.replace(I, "const epics = [[10, []], [11, ['accepted'], OWNER], [12, ['accepted'], 'stranger'], [13, [], undefined, { user: { login: 'stranger' } }]];", "const epics = [[10, []], [13, [], { user: { login: 'stranger' } }]];");
tree.cut(I, '  const timelines = Object.fromEntries([...epics, [14], [15]]', '  const list = async (data, run)');
tree.replace(I, '  const list = async (data, run)', "  const timelines = Object.fromEntries([10, 13, 15].map((number) => [`GET ${BASE}/pulls?head=wimdotgg:plan/${number}&per_page=100&state=all`, { status: 200, data: [] }]));\n  const list = async (data, run)");
tree.replace(I, '([number, names, , extra])', '([number, names, extra])', 2);
tree.replace(I, "['#10 issue 10', '#12 issue 12', ", "['#10 issue 10', ");
tree.replace(I, "assert.deepEqual([conflict.title, others], ['#14 issue 14', []]);", "assert.deepEqual([conflict.title, others.map(({ title }) => title)], ['#14 issue 14', []]);");
tree.replace(I, 'an unlisted Epic is listed with its plan step, a listed one by its label, and no other section changes', 'an Epic is listed with its plan step, and no other section changes');
tree.replace(I, "ok([epic(10), epic(11, ['accepted']), epic(70, ['accepted'])]),\n", 'ok([epic(70)]),\n');
tree.cut(I, "      [`GET ${BASE}/issues/10/timeline?per_page=100`]: ok([]),\n      [`GET ${BASE}/issues/11", '      ' + NO_PLAN + '70');
tree.replace(I, "['#10 issue 10', ...(step ? ['#70 issue 70'] : [])]);\n    assert.equal(items[0].detail, undefined);\n    if (step) assert.match(items[1].detail, step);", "step ? ['#70 issue 70'] : []);\n    if (step) assert.match(items[0].detail, step);");
tree.replace(I, "const epic = (number, names = []) => issue(number, { type: { name: 'Epic' }, labels: names.map((name) => ({ name })) });", "const epic = (number) => issue(number, { type: { name: 'Epic' } });");
const UNPLANNED = "epicPlan: { epic: 1, next: 'open a plan/1 PR' }";
tree.replace(D, "assert.equal(status({ ancestors: [{ number: 1, type: 'Epic', validLabels: [] }] }), 'proposed');", 'assert.equal(status({ ' + UNPLANNED + " }), 'proposed');");
tree.replace(D, "assert.equal(status({ ancestors: [{ number: 1, type: 'Epic', validLabels: [] }], blockedBy:", 'assert.equal(status({ ' + UNPLANNED + ', blockedBy:');
tree.replace(D, "  assert.equal(status({ ancestors: [{ number: 1, type: 'Epic', validLabels: [] }], labels: ['accepted'] }), 'proposed');\n", '');
tree.replace(D, 'deriveStatus: proposed covers epics and unaccepted ancestors', 'deriveStatus: the nearest Epic with an approved plan makes a task ready');
tree.cut(D, "  const nested = [{ number: 2, type: 'Feature'", "});\n\ntest('deriveStatus: an accepted epic is not proposed'");
tree.replace(D, "});\n\ntest('deriveStatus: an accepted epic is not proposed'", "  const nested = [{ number: 2, type: 'Feature', validLabels: [] }, { number: 1, type: 'Epic', validLabels: [] }];\n  assert.equal(status({ ancestors: nested }), 'ready');\n  assert.equal(status({ ancestors: [{ number: 2, type: 'Epic', validLabels: [] }, ...nested.slice(1)] }), 'proposed');\n});\n\ntest('deriveStatus: an accepted epic is not proposed'");
tree.cutBlock(D, "test('deriveStatus: an accepted epic is not proposed'");
tree.cutBlock(D, "test('deriveStatus: only an Epic ancestor can supply accepted'");
const PLAN_ROUTE = "[`GET ${REPO}/pulls?head=acme:plan/1&per_page=100&state=all`]: found([]),";
tree.replace(D, "    [`GET ${REPO}/issues/1/timeline?per_page=100`]: found([labeledBy('accepted', 'OWNER1')]),\n", "    [`GET ${REPO}/issues/1/timeline?per_page=100`]: found([labeledBy('accepted', 'OWNER1')]),\n    " + PLAN_ROUTE + '\n');
tree.replace(D, "      [`GET ${REPO}/issues/1/timeline?per_page=100`]: found([labeledBy('accepted', 'owner1')]),\n", "      [`GET ${REPO}/issues/1/timeline?per_page=100`]: found([labeledBy('accepted', 'owner1')]),\n      " + PLAN_ROUTE + '\n');
tree.replace(D, 'const read = (legacyEpics) => loadIssueFacts(client, { ...baseRepo, number: 5 }, { config: { ...loadConfig, legacyEpics }, plans });', 'const read = () => loadIssueFacts(client, { ...baseRepo, number: 5 }, { config: loadConfig, plans });');
tree.replace(D, "  assert.equal('epicPlan' in await read([1]), false);\n  assert.ok(calls.every((path) => !path.includes('plan')));\n", '');
tree.replace(D, '[await read([]), await read([])]', '[await read(), await read()]');
tree.replace(D, 'facts carry the plan of an unlisted nearest Epic, read once', 'facts carry the plan of the nearest Epic, read once');
tree.replace(D, 'the nearest Epic decides, by label when listed and by plan when not', 'the plan of the nearest Epic decides');
tree.replace(D, "validLabels: ['accepted'], ...extra });\n  const plan", "validLabels: [], ...extra });\n  const plan");
tree.cut(D, '  // A label from the wrong actor is not in validLabels', '    [[epic(8, { state: \'closed\' })]');
tree.replace(D, "    [[epic(8, { state: 'closed' })]", "  const cases = [\n    [[epic(8, { state: 'closed' })]");
tree.replace(D, '[[epic(8, { validLabels: [] }), epic(1, { validLabels: [] })], plan(8)', '[[epic(8), epic(1)], plan(8)');
tree.replace(D, "    [[epic(8)], {}, 'Epic #8 has no", "    [[epic(8)], { epicPlan: undefined }, 'Epic #8 has no");
tree.replace(D, '/^(accepted ancestor|approved plan)$/.test(reason)', "reason === 'approved plan'");
tree.replace(D, "ancestors: [epic(1)], validLabels: ['accepted'] };\n", "ancestors: [epic(1)], validLabels: [], epicPlan: undefined };\n");
tree.replace(D, "{ ...parentRoutes('Epic'), ...marked });", "{ ...parentRoutes('Epic'), ...marked, " + PLAN_ROUTE.slice(0, -1) + ' });');
tree.replace(D, "{ status: 'proposed', reason: 'no accepted ancestor' }", "{ status: 'proposed', reason: underEpic.epicPlan && `Epic #1 has no approved plan: ${underEpic.epicPlan.next}` }");
tree.replace(D, "parentRoutes('Epic', ['accepted']), { ...loadConfig, legacyEpics: [] });", "parentRoutes('Epic'));");
tree.replace(D, "parentRoutes('Epic', ['accepted']));", "parentRoutes('Epic'));");
tree.replace(M, "testCase.routes['GET /repos/wimdotgg/groundwork/git/ref/heads/epic/3'] = ok({ object: { sha: 'epic-sha' } });", "testCase.routes['GET /repos/wimdotgg/groundwork/git/ref/heads/epic/3'] = ok({ object: { sha: 'epic-sha' } });\n  testCase.routes[" + COLLECTED_PLAN + '] = ok([]);');

tree.replaceFrom('#409', M, "'GET /repos/wimdotgg/groundwork/git/ref/heads/main': ok({ object: { sha: 'main' } }) });\n    const client", "'GET /repos/wimdotgg/groundwork/git/ref/heads/main': ok({ object: { sha: 'main' } }), " + COLLECTED_PLAN + ": ok([]) });\n    const client");
tree.replaceFrom('#409', M, "epicState: 'open', epicPlan: null, openEpicPrs: [99], epicBranchExists: false, ownerExceptions: [] };", "epicState: 'open', epicPlan: { epic: 3, approved: true, openPlanPr: null }, openEpicPrs: [99], epicBranchExists: false };");
tree.replace(I, "{ status: 200, data: [] }]));\n  const list = async", "{ status: 200, data: [] }]));\n  timelines[`GET ${BASE}/issues/13/timeline?per_page=100`] = { status: 200, data: [] };\n  const list = async");
tree.replaceFrom('#590', Y, "  const [accepted, time] = [{ name: 'accepted' }, '2026-01-03T00:00:00Z'];\n", "  const [time, planHead] = ['2026-01-03T00:00:00Z', 'f'.repeat(40)];\n  const planFile = { sha: 'blob', encoding: 'base64', content: '' };\n");
tree.replaceFrom('#590', Y, "'GET issues/9/timeline': [{ event: 'labeled', label: accepted, actor: { login: config.accounts.owner }, created_at: time }],", "'GET issues/9/timeline': [],\n    ['GET pulls?head=' + OWN.split('/')[0] + ':plan/9&state=all']: [{ number: 19, state: 'closed', merged_at: time, base: { ref: 'epic/9' }, head: { ref: 'plan/9', sha: planHead, repo: { full_name: OWN } } }],\n    'GET activity?ref=refs/heads/plan/9': [{ activity_type: 'push', after: planHead, timestamp: '2026-01-01T00:00:00Z' }],\n    'GET pulls/19/reviews': [{ state: 'APPROVED', commit_id: planHead, submitted_at: time, user: { login: config.accounts.owner } }],\n    ['GET contents/docs/plans/9.md?ref=' + planHead]: planFile, 'GET contents/docs/plans/9.md?ref=epic/9': planFile,");
tree.replaceFrom('#590', Y, "labels: [accepted], body: '## Success criteria", "labels: [], body: '## Success criteria");
tree.replace(G, "ancestors = [{ number: 3, type: 'Epic', validLabels: ['accepted'], criterionIds", "ancestors = [{ number: 3, type: 'Epic', validLabels: [], criterionIds", 2);
tree.replace('scripts/lib/templates.test.mjs', "['accepted', 'priority:p0', 'size-exception']", "['priority:p0', 'size-exception']");

// tests that took a label from the shipped labels.json
const Q = 'scripts/lib/settings.test.mjs';
tree.replace(Q, "live.labels.value[0].name, 'accepted'", 'live.labels.value[0].name, desired.labels[0].name');
tree.replace(Q, "find(driftedRows, 'labels', 'accepted')", "find(driftedRows, 'labels', 'needs-decision')");
const V = 'scripts/look-lists.test.mjs';
tree.replace(V, 'label "Accepted" | same name as kit label "accepted"', 'label "Needs-Decision" | same name as kit label "needs-decision"');
tree.replace(V, "{ name: 'Accepted' }", "{ name: 'Needs-Decision' }", 2);

tree.finish({ pattern: /legacyEpics|['"]accepted['"]/, known: [[/^docs|^AGENTS|^CHANGELOG|^\.claude/, 'texts'], [/trust\.test|settings\.test|issue-model\.test|fixtures\/|bootstrap-tree|config\.test/, 'an ordinary label in test data']] });
