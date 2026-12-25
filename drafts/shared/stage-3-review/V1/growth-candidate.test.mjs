// Candidate replacement for the growth tests of scripts/ci/test-integrity.test.mjs (lines 205 to 226).
// GROWTH_MODULE: path of another test-integrity.mjs, relative to this file. GROWTH_REPAIRED=1 adds the R4.1 and R4.2
// inputs, which the module at dff2bcf fails because they are still quadratic there.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';

const { evaluate } = await import(process.env.GROWTH_MODULE ?? '../../../scripts/ci/test-integrity.mjs');
const config = await loadConfig({ root: fileURLToPath(new URL('../../../scripts/lib/fixtures/config-root/', import.meta.url)) });

const SIZE_FACTOR = 16; // linear work grows 16 times, quadratic work 256 times
const GROWTH_LIMIT = 64; // the geometric middle: four times away from both
const SHORT_RUNS = 20;
const LONG_ATTEMPTS = 5;

function elapsed(run, input) {
  const start = performance.now();
  run(input);
  return performance.now() - start;
}

/**
 * Load only ever adds time, so the smallest sample is the closest one. The short input is timed first and often, because
 * a slow short sample would hide growth. The long input gets several attempts, because one undisturbed attempt is proof.
 */
function assertBelowQuadratic(label, run, makeInput, shortLength) {
  const shortInput = makeInput(shortLength);
  const longInput = makeInput(shortLength * SIZE_FACTOR);
  let short = Infinity;
  for (let count = 0; count < SHORT_RUNS; count += 1) short = Math.min(short, elapsed(run, shortInput));
  let long = Infinity;
  for (let attempt = 0; attempt < LONG_ATTEMPTS; attempt += 1) {
    long = Math.min(long, elapsed(run, longInput));
    if (long / short < GROWTH_LIMIT) return;
  }
  assert.fail(`${label}: ${SIZE_FACTOR} times the length took ${(long / short).toFixed(1)} times as long (${short} ms, ${long} ms)`);
}

function evaluatePatch(patch) {
  const file = { filename: 'scripts/a.test.mjs', previousFilename: null, status: 'modified', additions: 1, deletions: 1, patch, patchSource: 'github' };
  return evaluate({ eventName: 'pull_request', validLabels: [], files: [file] }, config);
}

const skipKey = '\u0073kip';
const cases = [
  ['[/] after x = /', (length) => `+x = /${'[/]'.repeat(length)}\n test('unchanged', run);`, 1_000],
  ['=/[', (length) => `+${'=/['.repeat(length)}\n test('unchanged', run);`, 1_000],
  ['unclosed quote', (length) => `+const value = '${'a'.repeat(length)}`, 4_000],
  ['unclosed template', (length) => `+const value = \`${'a'.repeat(length)}`, 4_000],
];
if (process.env.GROWTH_REPAIRED === '1') {
  cases.push(
    ['escaped quotes before a last backslash', (length) => `+'${"\\'".repeat(length)}\\`, 1_000],
    ['escaped backticks before a last backslash', (length) => `+\`${'\\`'.repeat(length)}\\`, 1_000],
    ['keys after leading spaces', (length) => `+${' '.repeat(length * 4)}${`a ${skipKey}:`.repeat(length)}`, 1_000],
  );
}

for (const [label, makeInput, shortLength] of cases) {
  test(`${label} masking growth stays below quadratic`, () => assertBelowQuadratic(label, evaluatePatch, makeInput, shortLength));
}

test('the growth check refuses a quadratic regular expression', () => {
  const quadratic = (text) => text.replace(/a*b/g, '');
  assert.throws(() => assertBelowQuadratic('control', quadratic, (length) => 'a'.repeat(length), 1_000), /control: 16 times the length/);
});
