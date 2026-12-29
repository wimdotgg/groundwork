// usage, under the wrapper: node read-rules.mjs OWNER/REPO FOLDER_OF_IMPORT_FILES OUTPUT. GET only. Compares each live ruleset, read by its id, with its file.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [repo, folder, out] = process.argv.slice(2);
const { createClient } = await import(pathToFileURL(path.resolve('scripts/lib/github.mjs')).href);
const client = createClient({ env: process.env });
const files = readdirSync(folder).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(path.join(folder, f), 'utf8')));
// Every part of the file has to stand in the live answer; GitHub may add defaults of its own.
const holds = (want, live) => (Array.isArray(want) ? Array.isArray(live) && want.length === live.length && want.every((w) => live.some((l) => holds(w, l)))
  : want && typeof want === 'object' ? live && typeof live === 'object' && Object.entries(want).every(([k, v]) => holds(v, live[k])) : want === live);
const all = await client.paginate(`/repos/${repo}/rulesets`, { query: { includes_parents: true } });
const live = await Promise.all(all.map(async ({ id }) => (await client.request('GET', `/repos/${repo}/rulesets/${id}`)).data));
const rows = live.map((r) => { const f = files.find((x) => x.name === r.name); const { bypass_actors: hidden, ...rest } = f ?? {};
  return [r.id, r.name, r.enforcement, `bypass of the agent App: ${r.current_user_can_bypass ?? 'MISSING'}`, f ? (holds(rest, r) ? 'equals its file' : 'DIFFERS from its file') : 'no file of ours'].join(' | '); });
const main = await client.paginate(`/repos/${repo}/rules/branches/main`);
rows.push(`rules of main: ${main.map((r) => `${r.type}@${r.ruleset_id}${r.type === 'required_status_checks' ? `(${r.parameters.required_status_checks.map((c) => c.context)})` : ''}`).join(', ')}`);
writeFileSync(out, `${new Date().toISOString()}\n${rows.join('\n')}\n\n${JSON.stringify(live, null, 1)}\n`); console.log(rows.join('\n'));
