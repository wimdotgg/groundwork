// Usage: node apply-edits.mjs CHECKOUT EDITS_FILE. Every old text must stand exactly once; nothing is written when one does not.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const [root, editsFile] = process.argv.slice(2);
if (!root || !editsFile) throw new Error('usage: node apply-edits.mjs CHECKOUT EDITS_FILE');
const BLOCK = /^@@ (\S+) \[([^\]]+)\]\n([\s\S]*?)\n====\n([\s\S]*?)\n@@end$/gm;
const lf = (text) => text.replaceAll('\r\n', '\n');
const texts = new Map(), problems = [];
const edits = [...lf(await readFile(editsFile, 'utf8')).matchAll(BLOCK)];
for (const [, file, id, before, after] of edits) {
  if (!texts.has(file)) texts.set(file, lf(await readFile(path.join(root, file), 'utf8')));
  const parts = texts.get(file).split(before);
  if (parts.length === 2) texts.set(file, parts.join(after));
  else problems.push(`${file} [${id}]: old text found ${parts.length - 1} times`);
}
if (edits.length === 0) problems.push('no edit found');
if (problems.length > 0) {
  process.stderr.write(`${problems.join('\n')}\nNothing was written.\n`);
  process.exitCode = 1;
} else {
  for (const [file, text] of texts) await writeFile(path.join(root, file), text);
  process.stdout.write(`${edits.length} edits in ${texts.size} files\n`);
}
