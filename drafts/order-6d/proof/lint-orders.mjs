// The failures of plan-lint on the live plan and on changed links and Touches. No network.
import { readFileSync } from 'node:fs';
import { analyzePlan, lintPlan } from '../../../scripts/agent/plan-lint.mjs';
const saved = JSON.parse(readFileSync(new URL('plan.json', import.meta.url)));
const edits = [...readFileSync(new URL('../issue-texts.md', import.meta.url), 'utf8').matchAll(/^@@ (\d+) \[[^\]]+\]\n([\s\S]*?)\n====\n([\s\S]*?)\n@@end$/gm)];
/** Every text of issue-texts.md, on the tasks of the plan. */
const move = (nodes) => { for (const [, number, before, after] of edits) {
  const task = nodes.find((node) => node.number === Number(number));
  if (task) task.body = task.body.replaceAll('\r\n', '\n').replace(before, () => after);
} };
const orders = {
  'today': () => {},
  'recommended: 397<-427, 428<-397, 434<-397+431': (n, l) => { l(397, [427, 564]); l(434, [397, 431]); l(428, [...n.find((x) => x.number === 428).blockedBy, 397]); move(n); },
  'wrong: 434 without 431': (n, l) => { l(397, [427, 564]); move(n); },
};
for (const [name, edit] of Object.entries(orders)) {
  const nodes = structuredClone(saved.nodes);
  edit(nodes, (number, blockedBy) => { nodes.find((x) => x.number === number).blockedBy = blockedBy; });
  const plan = analyzePlan(nodes);
  const failures = lintPlan(plan, { limits: saved.limits, hotspots: saved.hotspots, epicCriteria: saved.epicCriteria });
  console.log(`${name}: ${failures.length} failures`, failures.map((f) => f.message));
  console.log('  lanes', plan.lanes?.lanes.map((lane) => lane.map((t) => t.number).join('+')).join(' > '));
}
