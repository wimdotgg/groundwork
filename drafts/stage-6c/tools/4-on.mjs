// On's preview on the installed tree: before checks.required, after it, and with the names that leave the project's tag rules alone.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, TARGET, clientOf, git, load, standin } from './standin.mjs';
const DIR = path.join(HERE, 'scratch/installed'); const OUT = path.join(HERE, 'out');
const { planOn, refusalText } = await load('groundwork/on.mjs');
const CONFIG = '.github/groundwork/config.json';
const NEW = ['type:epic', 'type:spike'];
git(DIR, 'checkout', '-q', '-f', '-B', 'try/on', 'try/final');
const run = async (name, { overlay = {}, names = [] } = {}) => {
  const world = standin({ labels: NEW, dir: DIR, ref: 'try/on', gatePulls: true, ...overlay });
  let text; try { ({ text } = await planOn({ target: TARGET, names }, { client: await clientOf(world), root: KIT })); } catch (error) { text = refusalText(error); }
  writeFileSync(path.join(OUT, `on-${name}.txt`), text.replaceAll(KIT, '<kit>')); console.log(`\n=== ${name} (writes: ${world.writes.length})\n${text.split('\n').map((l) => l.replaceAll(KIT, '<kit>').slice(0, 330)).join('\n')}`);
};
{ const c = JSON.parse(readFileSync(path.join(DIR, CONFIG), 'utf8')); delete c.checks; writeFileSync(path.join(DIR, CONFIG), JSON.stringify(c, null, 2)); git(DIR, 'commit', '-qam', 'no checks'); }
await run('1-no-checks');
const config = JSON.parse(readFileSync(path.join(DIR, CONFIG), 'utf8'));
console.log('\ninstalled config: checks', JSON.stringify(config.checks), '| issueTypeLabels', JSON.stringify(config.issueTypeLabels), '| legacyEpics', JSON.stringify(config.legacyEpics), '| org', config.org);
config.checks = { required: ['Verify'] };
writeFileSync(path.join(DIR, CONFIG), `${JSON.stringify(config, null, 2)}\n`); git(DIR, 'commit', '-qam', 'checks');
await run('2-gate-never-passed', { overlay: { gatePulls: false } });
await run('3-all-five');
await run('4-keep-their-tag-rules', { names: ['release-tag-creation=release-tag-creation', 'release-tag-immutability=release-tag-immutability'] });
console.log(readdirSync(path.join(KIT, '.artifacts/on/wianvdm/winzelle-projects')));
console.log(readFileSync(path.join(KIT, '.artifacts/on/wianvdm/winzelle-projects/main.json'), 'utf8').replace(/\s+/g, ' '));
