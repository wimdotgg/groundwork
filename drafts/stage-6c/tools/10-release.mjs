// The release hand-over as one small PR: the project's release workflow uses the keeper App. Look before and after.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, TARGET, TYPES, clientOf, git, load, standin } from './standin.mjs';
const DIR = path.join(HERE, 'scratch/installed'); const FILE = '.github/workflows/release-please.yml';
git(DIR, 'checkout', '-q', '-f', '-B', 'try/release', 'try/final');
let text = readFileSync(path.join(DIR, FILE), 'utf8');
for (const [from, to] of [['      name: release\n', '      name: main\n'], [/(client-id: .*?)vars\.\w+/, '$1vars.KEEPER_APP_CLIENT_ID'], [/(private-key: .*?)secrets\.\w+/, '$1secrets.KEEPER_APP_KEY']]) { const next = text.replace(from, to); if (next === text) throw new Error(`missing ${from}`); text = next; }
writeFileSync(path.join(DIR, FILE), text); git(DIR, 'commit', '-qam', 'ci(release): let the keeper App make the releases');
console.log(git(DIR, 'show', '--format=', '--stat', 'HEAD').toString());
const { look } = await load('look.mjs'); const { loadConfig } = await load('lib/config.mjs'); const { loadDesiredState } = await load('lib/settings.mjs');
const [config, desired] = await Promise.all([loadConfig({ root: KIT }), loadDesiredState({ root: KIT })]);
for (const ref of ['try/final', 'try/release']) { const report = await look({ client: await clientOf(standin({ labels: ['type:epic', 'type:spike'], dir: DIR, ref })), target: TARGET, config, desired, typeLabels: TYPES });
  console.log(ref, '|', report.split('\n')[0], '\n', report.split('\n').filter((l) => /release-please\.yml/.test(l) && /WHAT/.test(l)).map((l) => l.trim().slice(0, 190)).join('\n ')); }
// What a failed drill would tell the owner to disable.
const { drill } = await load('groundwork/drill-merges.mjs'); void drill;
