// Rebuilds the setup change S of #401 on the drill's main. Reads GitHub through git fetch only, pushes nothing.
//   node rebuild.mjs CLONE [BEFORE]
// CLONE is a clone of the drill; BEFORE is the commit of main before F4. Without BEFORE it is a rehearsal.
// Result: branch s401 in CLONE with S staged, and beside this file setup.diff and visit/ with the owner's six files.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;
const [clone, before] = process.argv.slice(2);
assert.ok(clone, 'usage: node rebuild.mjs CLONE [BEFORE]');
const git = (...args) => execFileSync('git', ['-C', clone, '-c', 'core.safecrlf=false', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
const lines = (text) => text.split('\n').filter(Boolean);
const inClone = (file) => path.join(clone, file);

const CLIENT_ID = 'client-id: Iv23liaJleQs0W1ikljd';
const WORKFLOWS = '.github/workflows/';
const RULESETS = '.github/groundwork/rulesets/';
// Every file in which the drill differs from the commit it was refreshed from. S takes them back.
const STAND_IN = [
  '.github/groundwork/config.json', `${RULESETS}epic-branches.json`, `${RULESETS}main.json`,
  `${WORKFLOWS}gate-sweep-pr.yml`, `${WORKFLOWS}gate-sweep.yml`, `${WORKFLOWS}gate.yml`,
  'scripts/gate/judge.test.mjs', 'scripts/gate/requirements.test.mjs', 'scripts/gate/sweep.test.mjs',
  'scripts/gate/workflows.test.mjs', 'scripts/groundwork/check.test.mjs',
];
// #396 repairs the check that Gate left unfinished by a PR of its own in the drill. S must keep that repair.
const REPAIRED = ['scripts/gate/post.mjs', 'scripts/gate/post.test.mjs', 'scripts/gate/gate-result.mjs', 'scripts/gate/observe.mjs', 'scripts/gate/main.mjs', 'scripts/gate/main.test.mjs'];
// The repair and the stand-in edits meet in this one file, so S takes only the stand-in edits out of it.
const MIXED = 'scripts/gate/sweep.test.mjs';
// main of the drill before the repair, and the refresh it came from: the difference of the two is the stand-in edits.
const STAND_IN_COMMIT = '991156d600a7a7b187c30fcd214f65e07516e9f8';
const STAND_IN_REFRESH = '4c963b5';
const VARIABLE_ID = 'client-id: ${{ vars.KEEPER_APP_CLIENT_ID }}';
const VARIABLE_MODE = 'GATE_MODE: ${{ vars.GATE_MODE }}';
const ON_MAIN = "github.event_name == 'schedule' || github.ref_name == github.event.repository.default_branch";
const inRegex = (text) => text.replace(/[.|()]/g, '\\$&');
// The lines S keeps different from epic/334, so that the owner sets no variable for them.
const EDITS = {
  [`${WORKFLOWS}gate.yml`]: [[VARIABLE_ID, CLIENT_ID], [VARIABLE_MODE, 'GATE_MODE: active']],
  [`${WORKFLOWS}gate-sweep-pr.yml`]: [[VARIABLE_ID, CLIENT_ID]],
  [`${WORKFLOWS}gate-sweep.yml`]: [[VARIABLE_MODE, 'GATE_MODE: active'], [`if: vars.GATE_MODE != '' && (${ON_MAIN})`, `if: ${ON_MAIN}`]],
  'scripts/gate/workflows.test.mjs': [
    [`'${VARIABLE_ID}'`, `'${CLIENT_ID}'`],
    [`['${VARIABLE_MODE}']`, "['GATE_MODE: active']"],
    ["count(GATE, 'vars.GATE_MODE'), 1)", "count(GATE, 'vars.'), 0)"],
  ],
  'scripts/gate/sweep.test.mjs': [[`if: vars\\.GATE_MODE != '' && \\(${inRegex(ON_MAIN)}\\)$`, `if: ${inRegex(ON_MAIN)}$`]],
};

const changedLines = (...range) => git('diff', '-U0', ...range, '--', MIXED).split('\n').filter((line) => /^[-+](?![-+]{2} )/.test(line));

function removeStandIn(main) {
  const parts = Object.entries({ main, base: STAND_IN_COMMIT, refresh: STAND_IN_REFRESH }).map(([name, commit]) => {
    const file = path.resolve(clone, '.git', `s401-${name}`);
    writeFileSync(file, git('show', `${commit}:${MIXED}`));
    return file;
  });
  // Exits with an error on a conflict.
  writeFileSync(inClone(MIXED), git('merge-file', '-p', ...parts));
  assert.deepEqual(changedLines(main), changedLines(STAND_IN_COMMIT, STAND_IN_REFRESH), `${MIXED}: S changes more than the stand-in edits`);
}

function edit(file, pairs) {
  let text = readFileSync(inClone(file), 'utf8');
  for (const [from, to] of pairs) {
    assert.equal(text.split(from).length, 2, `${file}: expected exactly once: ${from}`);
    text = text.replace(from, () => to);
  }
  writeFileSync(inClone(file), text);
}

function checkRange(from, main) {
  git('merge-base', '--is-ancestor', from, main);
  const units = lines(git('log', '--format=%s', `${from}..${main}`)).filter((title) => /^(feat|fix)\b|^\w+(\(.*\))?!:/.test(title));
  assert.equal(units.length, 1, `the first release must hold F4 alone, found: ${units.join('; ') || 'nothing'}`);
  assert.match(units[0], /^fix/);
}

git('fetch', '-q', '--no-tags', 'origin', 'main');
git('fetch', '-q', '--no-tags', 'https://github.com/wimdotgg/groundwork.git', 'epic/334');
const main = git('rev-parse', 'origin/main').trim();
if (before) checkRange(before, main);
const refresh = git('log', '-1', '--format=%s', '--grep=^chore: refresh main from groundwork epic/334 at', main).match(/ at ([0-9a-f]{7,40})/)[1];
assert.equal(refresh, STAND_IN_REFRESH, 'the drill was refreshed again: read its stand-in edits anew and set both STAND_IN commits');
const unrepaired = REPAIRED.concat(MIXED).filter((file) => !git('diff', '--name-only', STAND_IN_COMMIT, main, '--', file));
assert.ok(!before || unrepaired.length === 0, `the repair of #396 is not on main in: ${unrepaired.join(', ')}`);
git('checkout', '-q', '-f', '-B', 's401', main);

const OWN = /^(README\.md$|docs\/|\.github\/workflows\/signal\.yml$)/;
const changed = lines(git('diff', '--name-only', refresh, main)).filter((file) => !OWN.test(file) && !REPAIRED.includes(file));
assert.deepEqual(changed.sort(), [...STAND_IN].sort(), `the drill differs from ${refresh} in other files than the known stand-in edits`);

const visit = path.join(here, 'visit');
mkdirSync(path.join(visit, 'back'), { recursive: true });
['main', 'epic-branches'].forEach((name, index) => writeFileSync(path.join(visit, 'back', `${index + 1}-${name}.json`), git('show', `${main}:${RULESETS}${name}.json`)));
['main', 'epic-branches', 'release-tag-creation', 'release-tag-immutability'].forEach((name, index) => copyFileSync(path.join(here, 'rulesets', `${name}.json`), path.join(visit, `${index + 1}-${name}.json`)));

git('checkout', refresh, '--', ...STAND_IN.filter((file) => file !== MIXED));
removeStandIn(main);
for (const [file, pairs] of Object.entries(EDITS)) edit(file, pairs);
edit('release-please-config.json', [['  "packages": {', `  "bootstrap-sha": "${before ?? main}",\n  "packages": {`]]);
cpSync(path.join(here, '.github'), inClone('.github'), { recursive: true });
git('add', '-A');
git('diff', '--cached', '--check');
assert.equal(git('diff', '--cached', '--name-only', main, '--', ...REPAIRED), '', 'S changes a file of the repair');
writeFileSync(path.join(here, 'setup.diff'), git('diff', '--cached', main));

const sizes = lines(git('diff', '--cached', '--numstat', main)).map((line) => line.split('\t'));
const total = sizes.reduce((sum, [added, deleted]) => sum + Number(added) + Number(deleted), 0);
assert.ok(total <= 400 && sizes.length <= 20, `S has ${total} lines in ${sizes.length} files: take probe-keeper-reads.yml and its script out`);
// What stays different from the refresh commit: read these lines, they are the whole difference of S to epic/334.
const rest = git('diff', '--cached', '-U0', refresh, '--', ...STAND_IN);
console.log(rest.split('\n').filter((line) => /^[-+]/.test(line)).join('\n'));
const drift = lines(git('diff', '--name-only', refresh, 'FETCH_HEAD', '--', '.github', 'release-please-config.json', 'scripts/gate', 'scripts/ci'));
console.log(`${before ? 'S' : 'REHEARSAL of S'} on ${main}, taken back from ${refresh}: ${total} lines in ${sizes.length} files, tree ${git('write-tree').trim()}`);
if (unrepaired.length > 0) console.log(`NOT YET on main, the repair of #396 in: ${unrepaired.join(', ')}`);
const unlike = lines(git('diff', '--name-only', main, 'FETCH_HEAD', '--', ...REPAIRED));
console.log(`files of the repair that differ from epic/334, read why: ${unlike.join(', ') || 'none'}`);
console.log(`changed on epic/334 since the refresh, for information: ${drift.join(', ') || 'none of the Gate files'}`);
