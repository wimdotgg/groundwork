// Usage: node scripts/agent/token.mjs exec -- node sweep-down-proof.mjs CHECKOUT OWNER/REPO HOURS. Reads only: `gw status` on the real runs, with the clock HOURS ahead.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [checkout, slug, hours] = process.argv.slice(2);
const load = (file) => import(pathToFileURL(path.resolve(checkout, file)));
const [{ createClient }, { loadConfig }, { collectStatus, formatStatus }] = await Promise.all(
  ['scripts/lib/github.mjs', 'scripts/lib/config.mjs', 'scripts/human/status.mjs'].map(load));
const [owner, repo] = slug.split('/');
const now = new Date(Date.now() + Number(hours) * 3_600_000);
const status = await collectStatus({ client: createClient({ env: process.env }), repoRef: { owner, repo }, config: await loadConfig({ root: checkout }),
  root: checkout, now, listLocalBranches: async () => [] });
console.log(`clock: ${now.toISOString()}, ${hours} hours ahead\n${formatStatus(status, { json: false })}`);
