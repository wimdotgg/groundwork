import { combineResults, gateResult } from '../../../scripts/gate/evaluate.mjs';
import { createFailure } from '../../../scripts/gate/guidance.mjs';
const f = createFailure({ kind: 'k', what: 'w', why: 'y', next: 'n', item: 'i' });
const REQ = ['base', 'metadata', 'review'];
const pass = (n) => gateResult(n);
const bad = (n) => [undefined, null, { ...pass(n), conclusion: 'skip' }, { ...pass(n), conclusion: 'pending' }, { ...pass(n), conclusion: 'PASS' }, { ...pass(n), conclusion: ['pass'] }, { ...pass(n), conclusion: 'fail' },
  { ...pass(n), failures: [f] }, { ...pass(n), failures: null }, { ...pass(n), failures: {} }, { ...pass(n), failures: Array(1) }, { ...pass(n), failures: [{}] }, { ...pass(n), warnings: [1] }, { ...pass(n), warnings: undefined },
  { ...pass(n), details: 1 }, { ...pass(n), name: [n] }, gateResult(n, { failures: [f] }), [pass(n)], 'pass', Promise.resolve(pass(n)), Object.create({ name: n, conclusion: 'pass' })];
let total = 0, holes = 0;
const check = (required, results, why) => { total++; let r; try { r = combineResults({ required, results, item: 'x' }); } catch { return; } if (r.conclusion === 'pass') { holes++; console.log('HOLE', why); } };
for (const n of REQ) {
  const rest = REQ.filter((x) => x !== n).map(pass);
  bad(n).forEach((b, i) => { for (const extra of [[], [pass('other')], [undefined]]) for (const at of [0, 1, 2]) { const l = [...rest, ...extra]; l.splice(at, 0, b); check(REQ, l, `${n} bad ${i}`); }
    check(REQ, [...rest, pass(n), b], `${n} good then bad ${i}`); check(REQ, [...rest, b, pass(n)], `${n} bad ${i} then good`); });
  check(REQ, rest, `${n} missing`); check(REQ, [...rest, pass(n), pass(n)], `${n} twice`);
}
const all = REQ.map(pass);
for (const r of [[], null, undefined, 'base', [''], [' '], ['base', 'base'], [...REQ, 'x'], [...REQ, undefined], Array(3), new Set(REQ)]) check(r, all, `required ${JSON.stringify(r)}`);
for (const r of [null, undefined, {}, 'x', new Map()]) check(REQ, r, `results ${r}`);
check(REQ, [...all, gateResult('facts', { failures: [f] })], 'extra failing');
let s = 7; const rnd = (n) => (s = (s * 48271) % 2147483647) % n;
for (let i = 0; i < 40000; i++) {
  const results = Array.from({ length: rnd(6) }, () => { const n = [...REQ, 'facts'][rnd(4)]; const b = bad(n); return rnd(3) ? pass(n) : b[rnd(b.length)]; });
  const good = REQ.every((n) => results.filter((x) => x && Object.hasOwn(Object(x), 'name') && x.name === n && x.conclusion === 'pass' && Array.isArray(x.failures) && x.failures.length === 0 && Object.keys(x.failures).length === x.failures.length).length === 1);
  if (!good) check(REQ, results, 'random ' + JSON.stringify(results));
}
console.log({ total, holes, control: combineResults({ required: REQ, results: all, item: 'x' }).conclusion });
process.exitCode = holes ? 1 : 0;
