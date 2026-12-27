// usage: node load.mjs <case>... ; imports every shipped script of project-<case> and exits 1 when one does not load
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function loadFailure(root, name) {
  const file = path.join(root, 'scripts', name);
  const code = `await import(${JSON.stringify(pathToFileURL(file).href)})`;
  // The extra argument keeps a script that compares process.argv[1] from running its command.
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', code, 'load-only'], { cwd: root, timeout: 30_000 });
  if (run.status === 0) return null;
  const lines = run.stderr.toString().split('\n');
  return `${name}: exit ${run.status}: ${lines.find((line) => /ERR_|is missing|Error/.test(line)) ?? lines[0]}`;
}

function checkProject(caseName) {
  const root = path.join(import.meta.dirname, `project-${caseName}`);
  const names = fs.readdirSync(path.join(root, 'scripts'), { recursive: true })
    .map((name) => name.replaceAll('\\', '/'))
    .filter((name) => name.endsWith('.mjs') && !name.endsWith('.test.mjs') && !/fixtures|stubs/.test(name))
    .sort();
  const failures = names.map((name) => loadFailure(root, name)).filter(Boolean);
  console.log(JSON.stringify({ case: caseName, scripts: names.length, failures }));
  return names.length > 0 && failures.length === 0;
}

const results = process.argv.slice(2).map(checkProject);
process.exitCode = results.length > 0 && results.every(Boolean) ? 0 : 1;
