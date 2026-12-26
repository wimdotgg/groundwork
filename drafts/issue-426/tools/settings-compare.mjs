// Usage: settings-compare.mjs CHECKER_TREE LANDING_TREE   GET requests only.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [checker, landing] = process.argv.slice(2);
const load = (file) => import(pathToFileURL(path.resolve(checker, file)).href);
const s = await load('scripts/lib/settings.mjs'); const { createClient } = await load('scripts/lib/github.mjs'); const { loadConfig } = await load('scripts/lib/config.mjs');
const client = createClient({ env: process.env }); const repo = { owner: 'wimdotgg', repo: 'groundwork' };
const config = await loadConfig({ root: path.resolve(checker) }); const desired = await s.loadDesiredState({ root: path.resolve(landing) });
const live = await s.readLiveState(client, repo, { environmentNames: ['admin', 'release', 'main'] });
const signals = await s.readSignals(client, repo, { repoKind: 'control' });
const rows = s.compareStates(desired, live, { repoKind: 'control', config, signals });
const { evaluate } = await load('scripts/ci/settings-plan.mjs');
console.log('settings-plan', evaluate({ eventName: 'pull_request', touched: true, repoKind: 'control', desired, loadError: null, live, signals, baseSettings: null }, config).conclusion);
for (const r of rows.filter((row) => row.result !== 'match')) console.log(r.result, r.section, r.key);
