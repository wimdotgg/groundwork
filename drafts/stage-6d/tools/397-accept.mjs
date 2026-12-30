// node 397-accept.mjs CHECKOUT tests|change: #397, the inbox no longer asks for the `accepted` label that only the check `PR metadata` wanted. Run `tests` first, see them fail, commit, then `change`.
import { Tree } from './lib.mjs';

const [root, step] = process.argv.slice(2);
const tree = new Tree(root, `397 accept ${step}`);
const INBOX = 'scripts/human/inbox.mjs';
const INBOX_TEST = 'scripts/human/inbox.test.mjs';
const STATUS_TEST = 'scripts/human/status.test.mjs';

function tests() {
  tree.replace(STATUS_TEST, "test('#636: a plan step of an agent is no owner wait, and an approved plan without the accepted label is one',",
    "test('#636: a plan step of an agent is no owner wait, and neither is an approved plan without the accepted label',");
  tree.replace(STATUS_TEST, "  const accepted = { event: 'labeled', label: { name: 'accepted' }, actor: { login: 'wianvdm' }, created_at: ago(50) };\n", '');
  tree.replace(STATUS_TEST, `  const cases = [[[], [], []], [[plan()], [], [/^the owner approves the current head of plan PR #90/]], [[plan({ draft: true })], [], []],
    [[merged], [], [/^the owner applies the accepted label/]], [[merged], [accepted], []]];
  for (const [pulls, timeline, steps] of cases) {
    const { ownerWaits } = await statusOf({ issues: [issue(70, { type: { name: 'Epic' }, labels: timeline.map(({ label }) => label) })], routes: Object.fromEntries([
      ['pulls?head=wimdotgg:plan/70&per_page=100&state=all', ok(pulls)], ['issues/70/timeline?per_page=100', ok(timeline)],
`, `  const cases = [[[], []], [[plan()], [/^the owner approves the current head of plan PR #90/]], [[plan({ draft: true })], []], [[merged], []]];
  for (const [pulls, steps] of cases) {
    const { ownerWaits } = await statusOf({ issues: [issue(70, { type: { name: 'Epic' } })], routes: Object.fromEntries([
      ['pulls?head=wimdotgg:plan/70&per_page=100&state=all', ok(pulls)], ['issues/70/timeline?per_page=100', ok([])],
`);
}

function change() {
  tree.replace(INBOX, "const ACCEPT_STEP = 'the owner applies the accepted label, because the check PR metadata still asks for it';\n", '');
  tree.replace(INBOX, `async function planItem(epic, plan, context) {
  const detail = plan.next ?? plan.reviewStep ?? (await isAccepted(epic, context) ? null : ACCEPT_STEP);
  return detail && { ...itemFor(epic, { kind: 'issue', config: context.config }), detail, by: OWNER_STEP.test(detail) ? 'owner' : 'agent' };
}`, `function planItem(epic, plan, config) {
  const detail = plan.next ?? plan.reviewStep;
  return detail && { ...itemFor(epic, { kind: 'issue', config }), detail, by: OWNER_STEP.test(detail) ? 'owner' : 'agent' };
}`);
  tree.replace(INBOX, 'items.push(await planItem(epic, plan, context));', 'items.push(planItem(epic, plan, config));');
  // Nothing reads the timeline of an Epic with a plan any more.
  tree.replace(STATUS_TEST, ", ['issues/70/timeline?per_page=100', ok([])],\n", ',\n');
  tree.replace(INBOX_TEST, "      [`GET ${BASE}/issues/70/timeline?per_page=100`]: ok([{ event: 'labeled', label: { name: 'accepted' }, actor: { login: OWNER }, created_at: LONG_AGO }]),\n", '');
}

if (step === 'tests') tests();
else if (step === 'change') change();
else throw new Error('usage: 397-accept.mjs CHECKOUT tests|change');
tree.finish({ pattern: /ACCEPT_STEP|applies the accepted label/, known: [[/^docs\/|^AGENTS|^README/, 'texts, see texts.md'], ...(step === 'tests' ? [[/^scripts\/human\/inbox\.mjs/, 'goes with the change']] : [])] });
