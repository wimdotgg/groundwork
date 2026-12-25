// Offline: node compare.mjs <old pr-metadata.mjs> <new pr-metadata.mjs> [facts.json]
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const [oldFile, newFile, factsFile = path.join(here, 'facts.json')] = process.argv.slice(2);
if (!oldFile || !newFile) throw new Error('usage: compare.mjs <old pr-metadata.mjs> <new pr-metadata.mjs> [facts.json]');
const load = (file) => import(pathToFileURL(path.resolve(file)).href);
const [before, after] = [await load(oldFile), await load(newFile)];
const config = await loadConfig({ root: path.resolve(here, '../../..') });
const entries = JSON.parse(await readFile(factsFile, 'utf8'));
if (entries.length === 0) throw new Error(`no facts in ${factsFile}`);

function undoMerge(facts) {
  const copy = structuredClone(facts);
  if (copy.issue) {
    copy.issue.state = 'open';
    for (const blocker of copy.issue.blockedBy) blocker.state = 'closed';
  }
  if (copy.pair?.issue) copy.pair.issue.state = 'open';
  return copy;
}
const run = (module, facts) => {
  try {
    return module.evaluate(structuredClone(facts), structuredClone(config));
  } catch (error) {
    return { threw: error.message };
  }
};

let differences = 0;
for (const [state, prepare] of [['as collected', (facts) => facts], ['merge undone', undoMerge]]) {
  const totals = {};
  let identical = 0;
  for (const entry of entries) {
    const facts = prepare(entry.facts);
    const [a, b] = [run(before, facts), run(after, facts)];
    const conclusion = a.conclusion ?? 'threw';
    totals[conclusion] = (totals[conclusion] ?? 0) + 1;
    if (JSON.stringify(a) === JSON.stringify(b)) {
      identical += 1;
      continue;
    }
    differences += 1;
    console.log(`DIFF #${entry.number} (${state})\n  old: ${JSON.stringify(a)}\n  new: ${JSON.stringify(b)}`);
  }
  console.log(`${state}: old conclusions ${JSON.stringify(totals)}; identical ${identical}/${entries.length}`);
}
console.log(`differences: ${differences}`);
process.exitCode = differences === 0 ? 0 : 1;
