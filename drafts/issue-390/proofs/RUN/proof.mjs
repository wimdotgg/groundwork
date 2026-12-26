// Proof for R1 (tied cancelled ci run) and R2 (docs/plans/README.md), real modules, no network.
import assert from 'node:assert/strict';
import { evaluateChecks } from '../../../scripts/gate/checks.mjs';
import { evaluateBase } from '../../../scripts/gate/requirements.mjs';

const headSha = 'a'.repeat(40);
const prUrl = 'https://github.com/o/r/pull/1';
const run = (conclusion) => ({ name: 'scripts', event: 'pull_request', headSha, status: 'completed', conclusion, url: `${prUrl}#run`, startedAt: '2026-12-26T07:11:40Z' });
const checks = (runs) => evaluateChecks({ headSha, prUrl, runs, config: { checks: { required: ['scripts'] } }, baseChangedAt: null });
for (const [label, runs] of [['success + cancelled twin', [run('success'), run('cancelled')]], ['after rerun of the cancelled run', [run('success'), run('success')]]]) {
  const result = checks(runs);
  console.log(`R1 ${label}: ${result.conclusion ?? result.result} ${result.failures.map((f) => `${f.kind} | NEXT ${f.next}`).join('; ')}`);
}
const base = evaluateBase({ kind: 'child', pair: null, prUrl, pr: { number: 1, headRef: 'issue/398', baseRef: 'epic/334' },
  files: [{ filename: 'docs/plans/README.md', previousFilename: null }] });
console.log(`R2 child changes docs/plans/README.md: ${base.conclusion ?? base.result} ${base.failures.map((f) => `${f.kind} | ${f.what} | NEXT ${f.next}`).join('; ')}`);
assert.equal(base.failures[0].kind, 'base-plan');
