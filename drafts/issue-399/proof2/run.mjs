// usage: node run.mjs <clean|changed|kept|twice|old> [--source <clone>]
// Builds a v0.11.1 project beside this script, updates it to the clone's HEAD as v0.12.0 and checks the result.
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const OLD_TAG = 'v0.11.1';
const NEW_TAG = 'v0.12.0';
const BRANCH = 'issue/5';
const IDENTITY = ['-c', 'user.name=proof', '-c', 'user.email=proof@example.invalid'];
const CONTROL_ONLY = [
  'admin-ops', 'scripts/groundwork', 'scripts/owner', '.claude/skills/groundwork-setup', 'docs',
  '.github/workflows/reusable-verify.yml', '.github/workflows/reusable-security.yml', '.github/workflows/admin-run.yml',
];
const GATE_WORKFLOWS = ['gate', 'gate-signal', 'gate-sweep', 'gate-sweep-pr'].map((name) => `.github/workflows/${name}.yml`);
const EPIC_RULESET = '.github/groundwork/rulesets/epic-branches.json';
const CONFIG = '.github/groundwork/config.json';
const KEPT_LIST = '.github/groundwork/kept-files.json';
const EDITED_SCRIPT = 'scripts/lib/trust.mjs';
const PROJECT_ONLY = 'scripts/lib/project-only.mjs';
const PROJECT_EDIT = '\n// project edit\n';
const PROJECT_LEASE_MINUTES = 300;
const ONE_LINE_COMMANDS = ['scripts/agent/review-queue.mjs', 'scripts/human/status.mjs', 'scripts/human/inbox.mjs'];
const CASES = ['clean', 'changed', 'kept', 'twice', 'old'];

const here = import.meta.dirname;
const option = (name, fallback) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : fallback);
const caseName = process.argv[2];
if (!CASES.includes(caseName)) throw new Error(`case is one of ${CASES.join(', ')}`);
const source = path.resolve(option('--source', path.join(here, '../new')));
const root = path.join(here, `project-${caseName}`);

const git = (cwd, ...args) => execFileSync('git', args, { cwd, maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] });
const gitText = (cwd, ...args) => git(cwd, ...args).toString().trim();
const readText = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));
const writeText = (file, text) => fs.writeFileSync(path.join(root, file), text);
const appendText = (file, text) => fs.appendFileSync(path.join(root, file), text);
const commit = (message) => {
  git(root, 'add', '-A', '--force');
  git(root, ...IDENTITY, 'commit', '-qm', message);
};

const failures = [];
const expect = (condition, message) => {
  if (!condition) failures.push(message);
};

function cleanEnv() {
  const inherited = Object.entries(process.env).filter(([key]) => !/^(GATE_|GITHUB_|GH_|GROUNDWORK_)/.test(key));
  return Object.fromEntries(inherited);
}

// ---- the update itself, run in its own process as a project would ----

const reply = (data) => ({ status: 200, data, headers: {} });
const fileReply = (text) => reply({ type: 'file', encoding: 'base64', content: Buffer.from(text).toString('base64') });

function treeEntries(sha) {
  return gitText(source, 'ls-tree', '-r', sha).split('\n').map((line) => {
    const [meta, filePath] = line.split('\t');
    const [mode, type, blob] = meta.split(' ');
    return { path: filePath, mode, type, sha: blob };
  });
}

function defaultBranchFile(url) {
  const listed = url.endsWith(`/contents/${KEPT_LIST}`) && exists(KEPT_LIST);
  return listed ? fileReply(readText(KEPT_LIST)) : { status: 404, data: {}, headers: {} };
}

function fakeClient(commits) {
  const routes = [
    [/git\/ref\/tags\/(.+)$/, (tag) => reply({ object: { type: 'commit', sha: commits[tag] } })],
    [/git\/trees\/(\w+)/, (sha) => reply({ truncated: false, tree: treeEntries(sha) })],
    [/git\/blobs\/(\w+)/, (sha) => reply({ content: git(source, 'cat-file', 'blob', sha).toString('base64') })],
    [/^\/repos\/acme\/shop$/, () => reply({ full_name: 'acme/shop' })],
  ];
  return {
    async request(method, url) {
      if (method !== 'GET') throw new Error(`write ${method} ${url}`);
      if (url.includes('/contents/')) return defaultBranchFile(url);
      const route = routes.find(([pattern]) => pattern.test(url));
      if (!route) throw new Error(`no route ${url}`);
      return route[1](route[0].exec(url)[1]);
    },
  };
}

async function updateInThisProcess(head) {
  const commits = { [OLD_TAG]: gitText(source, 'rev-parse', `${OLD_TAG}^{commit}`), [NEW_TAG]: head };
  const { run } = await import(pathToFileURL(path.join(root, 'scripts/kit-update.mjs')).href);
  const publish = async (args) => {
    if (args[1] === 'commit') git(root, ...IDENTITY, ...args.slice(1));
    return '';
  };
  return run({
    root, tag: NEW_TAG, client: fakeClient(commits), publish,
    git: async (args) => git(root, ...args).toString(),
    repository: async () => ({ owner: 'acme', repo: 'shop' }),
  });
}

function update(head) {
  const args = [import.meta.filename, caseName, '--source', source, '--update', head];
  const out = execFileSync(process.execPath, args, { env: cleanEnv(), maxBuffer: 1e9 });
  return JSON.parse(out.toString());
}

// ---- project fixtures ----

function buildOldProject() {
  fs.rmSync(root, { recursive: true, force: true });
  fs.mkdirSync(root);
  const archive = git(source, '-c', 'core.autocrlf=false', 'archive', OLD_TAG);
  execFileSync('tar', ['-x', '-C', '.'], { cwd: root, input: archive });
  for (const entry of CONTROL_ONLY) fs.rmSync(path.join(root, entry), { recursive: true, force: true });
  writeText('.github/groundwork/kit-version.txt', `${OLD_TAG}\n`);
  git(root, 'init', '-q', '-b', BRANCH);
  git(root, 'config', 'core.autocrlf', 'false');
  commit('v0.11.1 project');
}

function copyNewUpdater(head) {
  fs.writeFileSync(path.join(root, 'scripts/kit-update.mjs'), git(source, 'show', `${head}:scripts/kit-update.mjs`));
  commit('new updater');
}

function editAsProject() {
  appendText(EDITED_SCRIPT, PROJECT_EDIT);
  appendText('AGENTS.md', '\n## Project rules\n\n- Project line.\n');
  const config = JSON.parse(readText(CONFIG));
  config.limits.draftLeaseMinutes = PROJECT_LEASE_MINUTES;
  writeText(CONFIG, `${JSON.stringify(config, null, 2)}\n`);
  writeText(PROJECT_ONLY, "export const PROJECT_ONLY = 'kept by the project';\n");
  commit('project edits');
}

function keepAScript() {
  appendText(EDITED_SCRIPT, PROJECT_EDIT);
  writeText(KEPT_LIST, `${JSON.stringify({ schemaVersion: 1, kept: [EDITED_SCRIPT] })}\n`);
  commit('kept script');
}

const PREPARE = { changed: editAsProject, kept: keepAScript };

function addOwnerLines(notices) {
  const notice = notices.find((line) => line.startsWith('.github/CODEOWNERS'));
  if (!notice) return [];
  const { accounts } = JSON.parse(readText(CONFIG));
  const patterns = notice.match(/for (.*) in this/)[1].split(', ');
  appendText('.github/CODEOWNERS', patterns.map((pattern) => `${pattern} @${accounts.owner}\n`).join(''));
  commit('owner lines');
  return patterns;
}

// ---- checks ----

function snapshot() {
  const names = fs.readdirSync(root, { recursive: true }).map((name) => name.replaceAll('\\', '/'));
  const files = names.filter((name) => !/^\.git(\/|$)/.test(name) && fs.statSync(path.join(root, name)).isFile()).sort();
  const hash = createHash('sha256');
  for (const file of files) hash.update(`${file}\0`).update(fs.readFileSync(path.join(root, file)));
  return { head: gitText(root, 'rev-parse', 'HEAD'), status: gitText(root, 'status', '--porcelain'), tree: hash.digest('hex') };
}

function checkRerun(head) {
  const before = snapshot();
  const result = update(head);
  const after = snapshot();
  expect(result.changed.length === 0, `second run changed ${result.changed}`);
  expect(JSON.stringify(before) === JSON.stringify(after), 'second run altered the tree or committed');
  expect(before.status === '', `tree is dirty before the second run: ${before.status}`);
  return { changed: result.changed, skipped: result.skipped, identical: JSON.stringify(before) === JSON.stringify(after) };
}

function expectedNotices() {
  const gate = ['.github/CODEOWNERS: add a line', '.github/workflows/gate.yml: Gate arrived switched off', `${EPIC_RULESET}: not written`];
  const keys = ['checks', 'issueTypeLabels', 'legacyEpics'].map((key) => `${CONFIG}: ${key} was left out`);
  const edited = caseName === 'changed' ? [`${EDITED_SCRIPT}: you had changed it and this update replaced it`] : [];
  return [...gate, ...keys, ...edited];
}

function checkResult(result, updateCommit) {
  const skipped = { changed: [EPIC_RULESET, 'AGENTS.md'], kept: [EPIC_RULESET, EDITED_SCRIPT] }[caseName] ?? [EPIC_RULESET];
  const kept = caseName === 'kept' ? [EDITED_SCRIPT] : undefined;
  expect(JSON.stringify(result.skipped) === JSON.stringify(skipped), `skipped is ${result.skipped}`);
  expect(JSON.stringify(result.kept) === JSON.stringify(kept), `kept is ${result.kept}`);
  expect(result.deleted === undefined, `deleted is ${result.deleted}`);
  const expected = expectedNotices();
  expect(result.notices.length === expected.length, `notice count is ${result.notices.length}, expected ${expected.length}`);
  for (const start of expected) expect(result.notices.some((notice) => notice.startsWith(start)), `no notice starting ${start}`);
  const committed = gitText(root, 'diff', '--name-only', `${updateCommit}~1`, updateCommit).split('\n').sort();
  expect(JSON.stringify(committed) === JSON.stringify(result.changed), 'result.changed differs from the update commit');
  for (const file of ['scripts/gate/main.mjs', 'scripts/kit-update.test.mjs', ...GATE_WORKFLOWS]) {
    expect(result.changed.includes(file), `changed lacks ${file}`);
  }
}

function checkProjectEdits(head) {
  const fromKit = (file) => git(source, 'show', `${head}:${file}`).toString();
  if (caseName === 'changed') {
    expect(readText(EDITED_SCRIPT) === fromKit(EDITED_SCRIPT), `${EDITED_SCRIPT} is not the kit's`);
    expect(readText('AGENTS.md').includes('- Project line.'), 'AGENTS.md lost the project line');
    expect(JSON.parse(readText(CONFIG)).limits.draftLeaseMinutes === PROJECT_LEASE_MINUTES, 'the project limit was lost');
    expect(exists(PROJECT_ONLY) && readText(PROJECT_ONLY).includes('kept by the project'), 'project-only file was touched');
  }
  if (caseName === 'kept') {
    const before = git(root, 'show', `HEAD~2:${EDITED_SCRIPT}`);
    expect(before.equals(fs.readFileSync(path.join(root, EDITED_SCRIPT))), 'the kept script changed');
    expect(readText(EDITED_SCRIPT).endsWith(PROJECT_EDIT), 'the kept script lost the project edit');
  }
}

function runScript(args) {
  const run = spawnSync(process.execPath, args, { cwd: root, env: cleanEnv(), timeout: 30_000 });
  return { args: args.join(' '), exit: run.status, stdout: run.stdout.toString(), stderr: run.stderr.toString() };
}

const GATE_PASSTHROUGH = /^GATE_MODE: \$\{\{ (vars\.GATE_MODE|needs\.mode\.outputs\.mode|inputs\.mode) \}\}$/;

/** Every line of a tracked file that gives GATE_MODE a value other than handing on the repository variable. */
function gateModeAssignments() {
  const files = gitText(root, 'ls-files').split('\n').filter((file) => !/\.(mjs|md)$/.test(file) && !/fixtures/.test(file));
  return files.flatMap((file) => readText(file).split('\n')
    .map((line) => line.trim())
    .filter((line) => /GATE_MODE["']?\s*[:=](?!=)/.test(line) && !/^#|echo /.test(line) && !GATE_PASSTHROUGH.test(line))
    .map((line) => `${file}: ${line}`));
}

function jobBlocks(workflow) {
  const jobs = readText(workflow).replaceAll('\r\n', '\n').split(/^jobs:\n/m)[1];
  return jobs.split(/^(?=  [\w-]+:\n)/m).filter((block) => /^  [\w-]+:/.test(block));
}

/** The guard of each job that runs repository code. gate-sweep-pr is only called by the guarded sweep job. */
function checkGuards() {
  const guards = {
    'gate.yml judge': "needs.mode.outputs.mode != ''",
    'gate.yml post': "needs.mode.outputs.mode != ''",
    'gate-sweep.yml plan': "vars.GATE_MODE != ''",
    'gate-sweep.yml sweep': "needs.plan.outputs.heads != ''",
    'gate-sweep-pr.yml judge': null,
    'gate-sweep-pr.yml post': null,
  };
  const runsCode = (block) => /uses: (actions\/checkout|\.\/)/.test(block);
  const found = GATE_WORKFLOWS.flatMap((workflow) => jobBlocks(workflow).filter(runsCode)
    .map((block) => ({ job: `${path.basename(workflow)} ${/^  ([\w-]+):/.exec(block)[1]}`, block })));
  const names = found.map(({ job }) => job);
  expect(JSON.stringify(names.sort()) === JSON.stringify(Object.keys(guards).sort()), `jobs running repository code: ${names}`);
  for (const { job, block } of found.filter(({ job }) => guards[job])) {
    const condition = /^    if:(.*(?:\n      .*)*)/m.exec(block)?.[1] ?? '';
    // An `||` inside parentheses cannot bypass the guard; one outside them could.
    const topLevel = condition.replace(/\([^()]*\)/g, '').replace(/\([^()]*\)/g, '');
    expect(condition.includes(guards[job]) && !topLevel.includes('||'), `${job} is not guarded by the mode`);
  }
  expect(readText('.github/workflows/gate-sweep-pr.yml').includes('workflow_call:'), 'gate-sweep-pr has another trigger');
  return names;
}

function checkGateOff() {
  expect(exists('scripts/gate'), 'scripts/gate/ is absent');
  for (const workflow of GATE_WORKFLOWS) expect(exists(workflow), `${workflow} is absent`);
  const assignments = gateModeAssignments();
  expect(assignments.length === 0, `GATE_MODE is set: ${assignments}`);
  const guardedJobs = checkGuards();
  const runs = [['scripts/gate/main.mjs'], ['scripts/gate/sweep.mjs', 'plan']].map(runScript);
  for (const run of runs) expect(run.exit === 0 && run.stdout === 'Gate is off: GATE_MODE is unset.\n', `${run.args}: exit ${run.exit} ${run.stderr}`);
  return { guardedJobs, runs: runs.map(({ args, exit, stdout }) => ({ args, exit, line: stdout.trim() })) };
}

function checkUpdated(head) {
  copyNewUpdater(head);
  const result = update(head);
  const updateCommit = gitText(root, 'rev-parse', 'HEAD');
  checkResult(result, updateCommit);
  checkProjectEdits(head);
  const ownerLines = addOwnerLines(result.notices);
  expect(ownerLines.length > 0, 'no CODEOWNERS lines were named');
  const version = readText('.github/groundwork/kit-version.txt').trim();
  expect(version === NEW_TAG, `kit-version is ${version}`);
  const gate = checkGateOff();
  const rerun = checkRerun(head);
  const { changed, skipped, kept = [], notices } = result;
  return { changedCount: changed.length, skipped, kept, notices, ownerLines, gate, rerun };
}

function checkOldUpdater(head) {
  const result = update(head);
  expect(!exists('scripts/gate'), 'the old updater brought scripts/gate/');
  expect(!exists('scripts/gw.mjs'), 'the old updater brought scripts/gw.mjs');
  const stops = ONE_LINE_COMMANDS.map((command) => runScript([command]));
  for (const { args, exit, stderr } of stops) {
    const oneLine = /^scripts\/gate\/ is missing.*scripts\/kit-update\.mjs.*\n$/.test(stderr);
    expect(exit === 1 && oneLine, `${args}: exit ${exit}, stderr ${JSON.stringify(stderr.slice(0, 300))}`);
  }
  git(root, ...IDENTITY, 'revert', '--no-edit', 'HEAD');
  return { changedCount: result.changed.length, stops: stops.map(({ args, exit, stderr }) => ({ args, exit, stderr: stderr.trim().slice(0, 300) })) };
}

function runCase() {
  const head = gitText(source, 'rev-parse', 'HEAD');
  buildOldProject();
  PREPARE[caseName]?.();
  const old = caseName === 'old' ? checkOldUpdater(head) : undefined;
  const updated = checkUpdated(head);
  console.log(JSON.stringify({ case: caseName, head, ok: failures.length === 0, failures, ...(old && { oldUpdater: old }), ...updated }, null, 2));
  process.exitCode = failures.length === 0 ? 0 : 1;
}

const childHead = option('--update');
if (childHead) console.log(JSON.stringify(await updateInThisProcess(childHead)));
else runCase();
