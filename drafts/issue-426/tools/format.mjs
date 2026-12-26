import { readFile } from 'node:fs/promises'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const j = JSON.parse(await readFile('.artifacts/issue-426/read/613.json', 'utf8'));
for (const tree of ['main-tree', 'landing-tree']) { const m = await import(pathToFileURL(path.resolve('.artifacts/issue-426/scratch', tree, 'scripts/lib/issue-model.mjs')).href); const check = m.validateTaskBody ?? m.validateIssueBody; console.log(tree, '#613', JSON.stringify(check({ type: 'Chore', body: j.body, ancestors: [] }).errors)); }
