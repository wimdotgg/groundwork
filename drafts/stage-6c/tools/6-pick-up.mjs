// Preview of `gw pick-up` for real baselined issues of the target, on the installed tree. Writes nothing.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, clientOf, load, standin } from './standin.mjs';
const { pickUp } = await load('agent/pick-up.mjs'); const { parseConfig, loadConfig } = await load('lib/config.mjs');
const base = await loadConfig({ root: path.join(HERE, 'scratch/installed') });
const world = standin({ labels: ['type:epic', 'type:spike', 'size:S', 'size:M'], dir: path.join(HERE, 'scratch/installed'), ref: 'try/on' });
const client = await clientOf(world); const repo = { owner: 'wianvdm', repo: 'winzelle-projects' };
for (const [issue, size] of [['103', 'S'], ['133', 'M']]) {
  let result; try { result = await pickUp({ issue, number: Number(issue), size }, { client, repo, config: base, checkBody: () => [], claimCommand: (n) => `claim ${n}` }); } catch (error) { result = { code: 'threw', text: error.stack }; }
  writeFileSync(path.join(HERE, 'out', `pick-up-${issue}.txt`), result.text);
  console.log(`#${issue}: code ${result.code}; writes ${world.writes.length}\n${result.text.split('\n').filter((l) => /^(#|WHAT|next|write|refused|type|size|label|NEXT|sections|missing|finger|node|preview|parent|\w+:)/i.test(l)).slice(0, 25).join('\n').slice(0, 2500)}`);
}
