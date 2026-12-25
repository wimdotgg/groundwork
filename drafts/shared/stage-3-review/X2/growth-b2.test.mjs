// Second candidate for the growth tests of scripts/ci/test-integrity.test.mjs (lines 205 to 226).
// GROWTH_MODULE: path of another test-integrity.mjs, relative to this file. GROWTH_REPAIRED=1 adds the R4.1 and R4.2
// inputs, which are still quadratic in the module at dff2bcf.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';

const moduleUrl = new URL(process.env.GROWTH_MODULE ?? '../../../scripts/ci/test-integrity.mjs', import.meta.url).href;
const config = await loadConfig({ root: fileURLToPath(new URL('../../../scripts/lib/fixtures/config-root/', import.meta.url)) });
const skipKey = '\u0073kip';

const GROWTH_LIMIT_MS = 60_000;
const REPEATS = 200_000; // linear work: about a hundredth of the limit; quadratic work: at least five times the limit
const EVALUATE_STDIN = `import { readFileSync } from 'node:fs';
const { evaluate } = await import(process.argv[1]);
const { facts, config } = JSON.parse(readFileSync(0, 'utf8'));
console.log(evaluate(facts, config).conclusion);`;

// A running regular expression blocks its own thread, so only another process can end it.
function assertFinishes(label, patch) {
  const file = { filename: 'scripts/a.test.mjs', previousFilename: null, status: 'modified', additions: 1, deletions: 1, patch, patchSource: 'github' };
  const facts = { eventName: 'pull_request', validLabels: [], files: [file] };
  const child = spawnSync(process.execPath, ['--input-type=module', '--eval', EVALUATE_STDIN, moduleUrl], {
    input: JSON.stringify({ facts, config }), encoding: 'utf8', timeout: GROWTH_LIMIT_MS, killSignal: 'SIGKILL',
  });
  assert.notEqual(child.error?.code, 'ETIMEDOUT', `${label}: not finished after ${GROWTH_LIMIT_MS} ms, so the work grows faster than the input`);
  assert.equal(child.stdout.trim(), 'pass', `${label}: ${child.error?.message ?? child.stderr}`);
}

const cases = [
  ['[/] after x = /', `+x = /${'[/]'.repeat(REPEATS)}\n test('unchanged', run);`],
  ['=/[', `+${'=/['.repeat(REPEATS)}\n test('unchanged', run);`],
  // Escaped quotes give a retry many places to start; plain letters give it one, and then no pattern is quadratic.
  ['unclosed quote', `+const value = '${"\\'".repeat(REPEATS)}`],
  ['unclosed template', `+const value = \`${'\\`'.repeat(REPEATS)}`],
];
if (process.env.GROWTH_REPAIRED === '1') {
  cases.push(
    ['escaped quotes before a last backslash', `+'${"\\'".repeat(REPEATS)}\\`],
    ['escaped backticks before a last backslash', `+\`${'\\`'.repeat(REPEATS)}\\`],
    ['keys after leading spaces', `+${' '.repeat(REPEATS * 4)}${`a ${skipKey}:`.repeat(REPEATS)}`],
  );
}
for (const [label, patch] of cases) {
  test(`${label} masking stays below quadratic`, () => assertFinishes(label, patch));
}
