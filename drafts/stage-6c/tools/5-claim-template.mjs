// What `claim` would write into a new PR when the project keeps its own PR template, against groundwork's template.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, load } from './standin.mjs';
const { fillTemplate, findClosingRefs, parseSections } = await load('lib/markdown.mjs');
const values = { issue: 133, time: '2026-12-27 22:00', agent: 'model/harness', session: 'SESSION', checkpoint: 0 };
for (const [name, file] of [['project', path.join(HERE, 'scratch/target/.github/pull_request_template.md')], ['groundwork', path.join(KIT, '.github/pull_request_template.md')], ['joined', path.join(HERE, 'scratch/installed/.github/pull_request_template.md')]]) {
  const text = readFileSync(file, 'utf8');
  const { text: filled } = fillTemplate(text, values);
  const sections = Object.keys(parseSections(filled).byName);
  console.log(`${name}: closing refs ${JSON.stringify(findClosingRefs(filled))}; has State: ${sections.some((s) => /^State/.test(s))}; Evidence: ${sections.includes('Evidence')}; Review log: ${sections.includes('Review log')}; footer with session: ${/SESSION/.test(filled)}\n   sections: ${sections.join(' | ')}`);
}
