// What `claim` of the installed tree writes into a new PR after the project commit, with the project's own template kept (#620).
// Uses claim's own template loader; the values are claim's initial state. Run after 9-final (branch try/final).
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HERE, INSTALLED, git } from './standin.mjs';
const load = (name) => import(pathToFileURL(path.join(INSTALLED, 'scripts', name)).href);
const { loadTemplates } = await load('agent/claim.mjs');
const { fillTemplate, findClosingRefs, parseSections } = await load('lib/markdown.mjs');
git(INSTALLED, 'checkout', '-q', '-f', 'try/final');
const values = { issue: 133, checkpoint: 0, time: '2026-12-30 14:00', agent: 'model/harness', session: 'SESSION', done: 'none',
  'in progress': 'claimed, nothing built yet', next: 'start the first acceptance criterion', proven: 'none', unproven: 'all', rejected: 'none', gotchas: 'none', open: 'none' };
const { pullRequest } = await loadTemplates(INSTALLED);
const { text, unfilled } = fillTemplate(pullRequest, values);
const sections = Object.keys(parseSections(text).byName);
const has = (name) => sections.some((section) => section.startsWith(name));
console.log('claim body: closing refs', JSON.stringify(findClosingRefs(text)));
for (const name of ['State', 'Evidence', 'Review log', 'UI Evidence', 'Deployment & Privacy Impact', 'Rollback Plan']) console.log(`  has ${name}: ${has(name)}`);
console.log('  footer with session:', /SESSION/.test(text), '| placeholders of claim left:', JSON.stringify(unfilled.filter((token) => Object.keys(values).some((name) => token === `<${name}>`))));
console.log('  sections:', sections.join(' | '));
const OWN = '.github/pull_request_template.md';
const [before, after] = [git(path.join(HERE, 'scratch/target'), 'rev-parse', `HEAD:${OWN}`), git(INSTALLED, 'rev-parse', `try/final:${OWN}`)].map((out) => out.toString().trim());
console.log("project's own template unchanged:", before === after);
