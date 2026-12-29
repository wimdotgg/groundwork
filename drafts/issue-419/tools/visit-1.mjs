// usage: node visit-1.mjs <groundwork checkout with Look> created|done
// The agent's side of visit 1 of #419, before the claim. GET only; the one POST is the wrapper asking for its token.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const TARGET = 'wianvdm/gw-fresh-419';
const HOME = 'wimdotgg/groundwork';
const APPS = ['wimdotgg-agent', 'wimdotgg-release'];
// An empty project: no label yet for Chore, Epic and Spike, no test command; the release App and the secrets are not for the agent to read.
const VERDICT = `Look ${TARGET}: BLOCKED (4 blockers, 2 unreadable)`;
const TIMEOUT_MS = 90_000;
const EVIDENCE = path.resolve(import.meta.dirname, '../evidence');
const [kit, moment] = process.argv.slice(2);

function wrapper(repository, ...command) {
  const run = spawnSync(process.execPath, ['scripts/agent/token.mjs', 'exec', '--', ...command],
    { cwd: path.resolve(kit), env: { ...process.env, GITHUB_REPOSITORY: repository }, encoding: 'utf8', timeout: TIMEOUT_MS });
  if (run.error) throw run.error;
  return { code: run.status, out: run.stdout, err: run.stderr };
}

function stop(text) {
  console.error(`STOP: ${text}`);
  process.exit(1);
}

function save(name, { code, out, err }) {
  mkdirSync(EVIDENCE, { recursive: true });
  const file = path.join(EVIDENCE, name);
  if (existsSync(file)) return console.log(`kept, not overwritten: ${file}`);
  writeFileSync(file, `${new Date().toISOString()} exit ${code}\n${out}${err}`);
  console.log(`saved: ${file}`);
}

// The first line of a saved file is its time.
const report = (text) => text.slice(text.indexOf('\n') + 1);

const runLook = () => wrapper(TARGET, 'node', 'scripts/look.mjs', TARGET);

function created() {
  const read = wrapper(HOME, 'gh', 'api', `repos/${TARGET}`);
  if (read.code !== 0) stop(`GitHub does not show ${TARGET}: ${read.err.trim()}`);
  const repo = JSON.parse(read.out);
  const isExpected = repo.full_name === TARGET && repo.owner.type === 'User' && repo.visibility === 'public' && repo.default_branch === 'main';
  if (!isExpected) stop(`not as step 1.2 says: ${repo.full_name}, ${repo.owner.type}, ${repo.visibility}, ${repo.default_branch}`);

  // Look has to refuse while the App is not installed, so the links come only after that proof.
  const refusal = '0.3-look-before-install.txt';
  if (!existsSync(path.join(EVIDENCE, refusal))) {
    const look = runLook();
    const isRefused = look.code === 1 && look.err.includes(`${TARGET}: no installation of this App`);
    if (!isRefused) stop(`the first Look did not refuse as expected (exit ${look.code}): ${(look.err || look.out).split('\n')[0]}`);
    save(refusal, look);
  }
  console.log(`repository ${repo.id}, account ${repo.owner.id}\nLinks for 1.6:`);
  for (const app of APPS) {
    console.log(`https://github.com/apps/${app}/installations/new/permissions?suggested_target_id=${repo.owner.id}&repository_ids[]=${repo.id}`);
  }
}

/** What Look does not show: the commit of main and what the rulesets say. GitHub hides bypass_actors from the agent App, so it reads null. */
function readState() {
  const head = wrapper(TARGET, 'gh', 'api', `repos/${TARGET}/branches/main`, '--jq', '.commit.sha');
  const list = wrapper(TARGET, 'gh', 'api', `repos/${TARGET}/rulesets`, '--jq', '.[].id');
  if (head.code !== 0 || list.code !== 0) stop(`cannot read main or the rulesets: ${head.err}${list.err}`);
  const rulesets = list.out.split('\n').filter(Boolean).map((id) => {
    const rule = wrapper(TARGET, 'gh', 'api', `repos/${TARGET}/rulesets/${id.trim()}`, '--jq', '{id, name, enforcement, conditions, rules, bypass_actors} | tojson');
    if (rule.code !== 0) stop(`cannot read ruleset ${id}: ${rule.err}`);
    return rule.out;
  });
  return `main ${head.out}${rulesets.join('')}`;
}

function done() {
  const look = runLook();
  if (look.code !== 0) stop(`Look failed (exit ${look.code}): ${look.err.trim()}`);
  const installed = wrapper(TARGET, 'gh', 'api', 'installation/repositories', '--jq', '.total_count');
  // Exactly these four belong to an empty project; the labels and the test command come after the claim.
  const blockers = look.out.split('\n').filter((row) => row.includes('[blocks: yes]'));
  const expected = [/issue type "Chore"/, /issue type "Epic"/, /issue type "Spike"/, /no test command found/];
  const problems = blockers.filter((row) => !expected.some((pattern) => pattern.test(row)));
  problems.push(...expected.filter((pattern) => !blockers.some((row) => pattern.test(row))).map((pattern) => `expected blocker missing: ${pattern.source}`));
  if (!/"project-main" \| target: "branch" \| enforcement: "active"/.test(look.out)) problems.push('step 1.5: the ruleset project-main is not there or not active');
  if (look.out.split('\n')[0] !== VERDICT) problems.push(`the first line is not "${VERDICT}" but "${look.out.split('\n')[0]}"`);
  if (installed.out.trim() !== '1') problems.push(`step 1.6: the agent App sees ${installed.out.trim() || 'an unknown number of'} repositories, not 1`);
  if (problems.length) stop(`visit 1 is not complete:\n${problems.join('\n')}`);
  look.out += readState();
  const saved = path.join(EVIDENCE, '1-look-after-visit-1.txt');
  if (existsSync(saved)) {
    if (report(readFileSync(saved, 'utf8')) !== look.out + look.err) stop(`${TARGET} has changed since visit 1; compare with ${saved}:\n${look.out}`);
    return console.log('unchanged since visit 1');
  }
  save('1-look-after-visit-1.txt', look);
  console.log(`visit 1 is as expected: ${VERDICT}\nNot visible to the agent: the message for squash merges (1.4), the bypass list (1.5) and the release App (1.6).`);
}

const moments = { created, done };
if (!kit || !Object.hasOwn(moments, moment ?? '')) stop('usage: node visit-1.mjs <groundwork checkout with Look> created|done');
moments[moment]();
