// leaveOut, Look after the install, and Gate on a child PR into an Epic branch of a project whose checks run only for main.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, TARGET, TYPES, clientOf, load, setupIssue, standin } from './standin.mjs';
const OUT = path.join(HERE, 'out'); const NEW = ['type:epic', 'type:spike'];
const { previewInstall, refusalText } = await load('groundwork/install-preview.mjs'); const { look } = await load('look.mjs');
const { loadConfig } = await load('lib/config.mjs'); const { loadDesiredState } = await load('lib/settings.mjs');
const [config, desired] = await Promise.all([loadConfig({ root: KIT }), loadDesiredState({ root: KIT })]);
const file = path.join(KIT, '.artifacts/adoption/wianvdm-winzelle-projects.json');
const kept = readFileSync(file, 'utf8');
const preview = async (change) => { writeFileSync(file, JSON.stringify({ ...JSON.parse(kept), ...change }, null, 2));
  try { return await previewInstall({ target: TARGET, clone: path.join(HERE, 'scratch/target'), issue: 900, labels: ['type:maintenance', 'area:repo'] }, { client: await clientOf(standin({ labels: NEW, issues: [setupIssue] })), root: KIT }); } catch (error) { return { refused: refusalText(error) }; } };
for (const leaveOut of [['.github/workflows/deploy.yml'], ['.github/workflows/release-sweep.yml'], ['.github/workflows/deploy.yml', '.github/workflows/release-sweep.yml']]) {
  const r = await preview({ leaveOut }); console.log('leaveOut', leaveOut.join(' + '), '->', r.refused ?? `${r.plan.entries.length} files, left out by decision: ${r.plan.leftOut.filter((x) => /decision/.test(x.reason)).map((x) => x.path)}`);
}
for (const [what, change] of [['type:docs too as Chore', { typeLabels: { ...TYPES, 'type:docs': 'Chore' } }], ['a label that does not exist', { typeLabels: { ...TYPES, 'type:none': 'Chore' } }]]) console.log(what, '->', (await preview(change)).refused?.split('\n').slice(0, 2).join(' / '));
writeFileSync(file, kept);
const noLabels = await previewInstall({ target: TARGET, clone: path.join(HERE, 'scratch/target'), issue: 900, labels: ['type:maintenance', 'area:repo'] }, { client: await clientOf(standin({ issues: [setupIssue] })), root: KIT }).catch((e) => ({ refused: refusalText(e) }));
console.log('before the labels type:epic and type:spike exist ->', noLabels.refused);
const installed = () => standin({ labels: NEW, dir: path.join(HERE, 'scratch/installed'), ref: 'try/on' });
const reports = []; for (const _ of [1, 2]) reports.push(await look({ client: await clientOf(installed()), target: TARGET, config, desired, typeLabels: TYPES }));
writeFileSync(path.join(OUT, 'look-after-install.txt'), reports[0]);
console.log('Look after the install, twice equal:', reports[0] === reports[1], '|', reports[0].split('\n')[0]); console.log(reports[0].split('\n').filter((l) => /blocks: yes/.test(l)).map((l) => l.slice(0, 150)).join('\n'));
const { evaluateChecks } = await load('gate/checks.mjs');
const sha = 'a'.repeat(40);
const r = evaluateChecks({ headSha: sha, prUrl: `https://github.com/${TARGET}/pull/1`, runs: [], config: { checks: { required: ['Verify'] } }, baseChangedAt: null });
console.log('\nchild PR into epic/E, where "Verify" never starts ->', r.conclusion, r.failures.map((f) => f.what).join('; '));
