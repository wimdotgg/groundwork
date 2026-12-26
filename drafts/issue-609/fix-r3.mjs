import { readFileSync, writeFileSync } from 'node:fs';
const edit = (file, from, to) => { const text = readFileSync(file, 'utf8'); if (text.split(from).length !== 2) throw new Error(`not once in ${file}`); writeFileSync(file, text.replace(from, () => to)); };
if (process.argv[2] === 'test') {
  edit('scripts/groundwork/drill-merges.test.mjs', "  const { step, writes } = await at(4, { onMain: [WORKFLOW] });\n",
    "  const stuck = await onForge({ merge: refusal('x'), answers: { [`DELETE git/refs/${DRILL}`]: [403, { message: 'locked' }] } });\n"
    + "  assert.match(stuck.step, /not proven: WHAT: GitHub gave no usable answer: .*403 locked/);\n  const { step, writes } = await at(4, { onMain: [WORKFLOW] });\n");
} else {
  edit('scripts/groundwork/drill-merges.mjs', "return verdict.state === 'proven' ? leftover : verdict;", "return verdict.state === 'FAILED' ? verdict : leftover ?? verdict;");
}
