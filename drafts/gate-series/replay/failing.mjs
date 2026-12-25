import { readFile } from 'node:fs/promises';
import { evaluate } from '../../../scripts/ci/pr-metadata.mjs';
import { loadConfig } from '../../../scripts/lib/config.mjs';
const config = await loadConfig({ root: '.' });
for (const { number, facts } of JSON.parse(await readFile('.artifacts/gate-draft/replay/facts.json', 'utf8'))) {
  if (facts.issue) { facts.issue.state = 'open'; facts.issue.blockedBy.forEach((b) => { b.state = 'closed'; }); }
  const result = evaluate(facts, config);
  if (result.conclusion === 'fail') console.log(number, result.errors.join(' | ').slice(0, 250));
}
