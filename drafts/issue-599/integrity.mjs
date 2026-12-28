import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
const { evaluate } = await import(pathToFileURL(resolve('scripts/ci/test-integrity.mjs')).href);
const config = JSON.parse(readFileSync('.github/groundwork/config.json', 'utf8'));
const files = readFileSync('../change.diff', 'utf8').split(/^diff --git .*\n/m).slice(1).map((part) => ({ filename: part.match(/^\+\+\+ b\/(.*)$/m)[1], previousFilename: null, status: 'modified',
  additions: (part.match(/^\+(?!\+\+)/gm) ?? []).length, deletions: (part.match(/^-(?!--)/gm) ?? []).length, patch: part.slice(part.indexOf('@@')), patchSource: 'github' }));
console.log(files.map((f) => [f.filename, f.additions, f.deletions]), JSON.stringify(evaluate({ eventName: 'pull_request', validLabels: [], files }, config), null, 1));
