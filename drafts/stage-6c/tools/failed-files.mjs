import { readFileSync } from 'node:fs';
const m = {}; for (const x of readFileSync(process.argv[2], 'utf8').matchAll(/^not ok \d+ - (.*)\r?\n  ---\r?\n(?:  .*\r?\n)*?  location: '(.*?)'\r?\n/gm)) { const f = x[2].replace(/\\+/g, '/').replace(/.*\/scripts\//, 'scripts/').replace(/:\d+:\d+$/, ''); (m[f] ??= []).push(x[1]); }
for (const f in m) console.log(`${f} ${m[f].length} | ${m[f].slice(0, 2).join(' ; ').slice(0, 170)}`);
