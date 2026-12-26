// node check-issue-edits.mjs EDITS DIR: DIR holds NUMBER.json from `gh issue view N --json body`. Every old text has to stand exactly once.
// Writes the new bodies to DIR/NUMBER.new.md and touches no issue.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const [editsFile, dir] = process.argv.slice(2);
const lf = (text) => text.replaceAll('\r\n', '\n');
const bodies = new Map(), problems = [];
const edits = [...lf(readFileSync(editsFile, 'utf8')).matchAll(/^@@ (\d+) \[([^\]]+)\]\n([\s\S]*?)\n====\n([\s\S]*?)\n@@end$/gm)];
for (const [, number, id, before, after] of edits) {
  if (!bodies.has(number)) bodies.set(number, lf(JSON.parse(readFileSync(path.join(dir, `${number}.json`), 'utf8')).body));
  const parts = bodies.get(number).split(before);
  if (parts.length === 2) bodies.set(number, parts.join(after));
  else problems.push(`#${number} [${id}]: old text found ${parts.length - 1} times`);
}
if (edits.length === 0) problems.push('no edit found');
if (problems.length > 0) { console.error(problems.join('\n')); process.exitCode = 1; }
else for (const [number, body] of bodies) writeFileSync(path.join(dir, `${number}.new.md`), body);
console.log(`${edits.length} edits in ${bodies.size} issues, ${problems.length} problems`);
