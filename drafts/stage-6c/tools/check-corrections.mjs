// Every "Old" text of issue-corrections-2026-12-30.md has to stand exactly once in the saved issue. Usage: node check-corrections.mjs FILE DIR (DIR/iN.json from `gh issue view N --json title,body`)
import { readFileSync } from 'node:fs';
import path from 'node:path';
const [file, dir] = process.argv.slice(2);
const lines = readFileSync(file, 'utf8').replaceAll('\r\n', '\n').split('\n');
let issue = null, failed = 0, seen = 0;
for (let at = 0; at < lines.length; at += 1) {
  issue = /^### #(\d+)/.exec(lines[at])?.[1] ?? issue;
  if (lines[at] !== 'Old:') continue;
  const end = lines.indexOf('```', at + 2);
  const old = lines.slice(at + 2, end).join('\n');
  const { title, body } = JSON.parse(readFileSync(path.join(dir, `i${issue}.json`), 'utf8'));
  const count = `${title}\n${body.replaceAll('\r\n', '\n')}`.split(old).length - 1;
  seen += 1;
  if (count !== 1) { failed += 1; console.log(`#${issue}: ${count} times: ${old.slice(0, 90)}`); }
}
console.log(`${seen} old texts, ${failed} do not fit`);
process.exit(failed ? 1 : 0);
