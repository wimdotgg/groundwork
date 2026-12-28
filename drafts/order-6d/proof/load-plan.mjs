// Turns graph.json (plan.graphql, one read of the live plan) into plan.json, in the shape of loadPlan.
import { readFileSync, writeFileSync } from 'node:fs';
import { loadConfig, loadHotspots } from '../../../scripts/lib/config.mjs';
import { criterionIds, parseSections } from '../../../scripts/lib/markdown.mjs';
const here = (name) => new URL(name, import.meta.url);
const epic = JSON.parse(readFileSync(here('../live/334.json')));
const stages = JSON.parse(readFileSync(here('graph.json'))).data.repository.issue.subIssues.nodes;
const node = (issue, parent, level) => ({ number: issue.number, title: issue.title, type: issue.issueType?.name ?? null, state: issue.state.toLowerCase(),
  stateReason: issue.stateReason?.toLowerCase() ?? null, body: issue.body, parent, level, blockedBy: issue.blockedBy.nodes.map(({ number }) => number) });
const nodes = stages.flatMap((stage) => [node(stage, 334, 2), ...stage.subIssues.nodes.map((task) => node(task, stage.number, 3))]);
const root = process.cwd();
const byName = parseSections(epic.body).byName;
writeFileSync(here('plan.json'), JSON.stringify({ nodes, epicCriteria: criterionIds(byName['Success criteria'], 'E'), limits: (await loadConfig({ root })).limits, hotspots: await loadHotspots({ root }) }));
console.log(nodes.length, 'issues', nodes.filter((n) => n.level === 3).length, 'tasks');
