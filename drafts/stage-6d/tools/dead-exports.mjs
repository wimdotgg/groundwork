// node dead-exports.mjs BEFORE AFTER: exports that code used in BEFORE and that only tests, or nothing, use in AFTER.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';

const [before, after] = process.argv.slice(2);
function unused(root) {
  const files = execFileSync('git', ['-C', root, 'ls-files', 'scripts'], { encoding: 'utf8' }).split('\n').filter((file) => file.endsWith('.mjs'));
  const texts = new Map(files.map((file) => [file, readFileSync(path.join(root, file), 'utf8')]));
  const found = new Map();
  for (const [file, text] of texts) {
    if (file.endsWith('.test.mjs')) continue;
    for (const [, name] of text.matchAll(/^export (?:async )?(?:const|function\*?|class|let) (\w+)/gm)) {
      const word = new RegExp(`\\b${name}\\b`);
      const users = [...texts].filter(([other, content]) => other !== file && content.includes(path.posix.basename(file)) && word.test(content)).map(([other]) => other);
      if (users.some((user) => !user.endsWith('.test.mjs'))) continue;
      const inside = text.match(new RegExp(`\\b${name}\\b`, 'g')).length > 1;
      found.set(`${file} ${name}`, `${inside ? 'used inside the file' : 'no code uses it'}; tests: ${users.join(', ') || 'none'}`);
    }
  }
  return found;
}
const old = unused(before);
for (const [key, value] of unused(after)) if (!old.has(key)) console.log(`${key}: ${value}`);
