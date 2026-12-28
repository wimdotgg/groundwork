// Look twice and the install preview with several decision sets. Writes trees below scratch/, nothing to GitHub.
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { HERE, KIT, TARGET, TYPES, clientOf, load, setupIssue, standin } from './standin.mjs';
const CLONE = path.join(HERE, 'scratch/target');
const OUT = path.join(HERE, 'out'); mkdirSync(OUT, { recursive: true });
const { look } = await load('look.mjs');
const { loadConfig } = await load('lib/config.mjs'); const { loadDesiredState } = await load('lib/settings.mjs');
const { previewInstall, refusalText } = await load('groundwork/install-preview.mjs');
const [config, desired] = await Promise.all([loadConfig({ root: KIT }), loadDesiredState({ root: KIT })]);
const save = (name, text) => writeFileSync(path.join(OUT, name), text);
const NEW = ['type:epic', 'type:spike'];
const world = (extra = {}) => standin({ labels: NEW, issues: [setupIssue], ...extra });
const now = new Date('2026-12-27T20:40:00Z');

const reports = [];
for (const _ of [1, 2]) reports.push(await look({ client: await clientOf(world()), target: TARGET, config, desired, typeLabels: TYPES }));
save('look-with-labels.txt', reports[0]);
console.log('look twice equal:', reports[0] === reports[1], '|', reports[0].split('\n')[0]);

const file = path.join(KIT, '.artifacts/adoption/wianvdm-winzelle-projects.json');
const request = { target: TARGET, clone: CLONE, issue: 900, labels: ['type:maintenance', 'area:repo'] };
const run = async (w = world(), req = request) => { try { return await previewInstall(req, { client: await clientOf(w), root: KIT, now }); } catch (error) { return { refused: refusalText(error) }; } };
rmSync(file, { force: true });
const first = await run(); save('install-1-decisions.txt', first.text ?? first.refused); console.log(first.text ?? first.refused);
if (!existsSync(file)) process.exit(1);
const blank = JSON.parse(readFileSync(file, 'utf8')); save('decision-file.json', JSON.stringify(blank, null, 2));
const words = Object.fromEntries([...(first.text.matchAll(/^ {2}"([^"]+)" \| .* \| ([^|]*)$/gm))].map(([, name, allowed]) => [name, allowed.split(', ')]));
save('allowed-words.json', JSON.stringify(words, null, 2));
const all = (word) => Object.fromEntries(Object.entries(words).map(([name, allowed]) => [name, allowed.includes(word) ? word : 'keep']));
const sets = {
  'keep': { files: all('keep') }, 'merge': { files: all('merge') }, 'add-beside': { files: all('add-beside') },
  'recommended': JSON.parse(readFileSync(path.join(HERE, 'tools/recommended.json'), 'utf8')),
};
for (const [name, set] of Object.entries(sets)) {
  const decisions = { ...blank, ...set, files: { ...all('keep'), ...set.files }, typeLabels: TYPES };
  writeFileSync(file, JSON.stringify(decisions, null, 2));
  const a = await run(); const b = await run();
  save(`install-2-${name}.txt`, a.text ?? a.refused);
  console.log(`\n== ${name}:`, a.refused ?? `${a.plan.entries.length} files; second preview equal: ${a.text === b.text}; body ${a.body.length} characters; decided: ${a.plan.table.map((row) => `${row.path}=${row.decision}`).join(', ')}`);
  if (a.plan) save(`plan-${name}.json`, JSON.stringify({ entries: a.plan.entries.map(({ path: p, mode, sha, content }) => ({ path: p, mode, sha, content })), leftOut: a.plan.leftOut, title: a.title, body: a.body, labels: a.labels }, null, 1));
}
