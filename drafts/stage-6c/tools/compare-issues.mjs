// usage: node compare-issues.mjs before.json after.json [--except 103,900] ; exports of `gh issue list --state all --limit 500 --json number,title,body,state,labels,parent`
import { readFileSync } from 'node:fs';
const [before, after, flag, list = ''] = process.argv.slice(2);
const except = new Set(flag === '--except' ? list.split(',').map(Number) : []);
const read = (file) => { const rows = JSON.parse(readFileSync(file, 'utf8')); if (rows.length >= 500) throw new Error(`${file} holds 500 rows: raise --limit, the list may be cut`); return new Map(rows.map((row) => [row.number, row])); };
const stable = (value) => JSON.stringify(value, (_, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v));
// Label order is GitHub's, not a property of the issue.
const textOf = (row) => stable({ ...row, labels: row.labels.toSorted((a, b) => (a.name < b.name ? -1 : 1)) });
const [old, now] = [read(before), read(after)];
const changed = [...old].filter(([n, row]) => !now.has(n) || textOf(row) !== textOf(now.get(n))).map(([n]) => n);
const wrong = changed.filter((n) => !except.has(n));
console.log(`before ${old.size}, after ${now.size}, new: ${[...now.keys()].filter((n) => !old.has(n)).join(', ') || 'none'}; changed: ${changed.join(', ') || 'none'}; unexpected: ${wrong.join(', ') || 'none'}`);
process.exitCode = wrong.length === 0 ? 0 : 1;
