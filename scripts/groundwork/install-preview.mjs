import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { ADOPTION_FILE, parseAdoption } from '../lib/adoption.mjs';
import { loadConfig } from '../lib/config.mjs';
import { loadDesiredState } from '../lib/settings.mjs';
import { normalizeLogin } from '../lib/trust.mjs';
import { look } from '../look.mjs';
import { inOrder, readOnly } from '../look-read.mjs';
import { compare, quote } from '../look-report.mjs';
import { buildBootstrapTree, contentPaths } from './bootstrap-tree.mjs';
import { MERGEABLE_PATHS } from './install-merge.mjs';
import { installCollisions, planInstall } from './install-tree.mjs';

const DECISION_KEYS = ['schemaVersion', 'target', 'head', 'kitTag', 'adoptedAt', 'issues', 'files', 'leaveOut', 'typeLabels'];
const RELEASE_TAG = /^v\d+\.\d+\.\d+$/;
const TARGET = /^(?!\.\.?\/)[\w.-]+\/(?!\.\.?$)[\w.-]+$/;
// Without one of these the plan would miss a collision or an issue.
const NEEDED_BY_PLAN = /^ {2}WHAT (collisions|issues|labels|workflow files) WHY .*$/gm;
// The contents API, through which the baseline is read, returns no larger file.
const MAX_BASELINE_BYTES = 1_000_000;

const refuse = (what, next) => { throw new Error(`${what}; ${next}`); };
const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const sha256 = (text) => createHash('sha256').update(text).digest('hex');

async function runGit(args, { cwd, input, settings = {} }) {
  // An inherited GIT_DIR would point at another repository; the rest keeps git from writing, fetching and swapping objects.
  const inherited = Object.entries(process.env).filter(([name]) => !name.toUpperCase().startsWith('GIT_'));
  const env = { ...Object.fromEntries(inherited), GIT_OPTIONAL_LOCKS: '0', GIT_NO_LAZY_FETCH: '1', GIT_NO_REPLACE_OBJECTS: '1' };
  const pairs = Object.entries(settings);
  pairs.forEach(([key, value], index) => Object.assign(env, { [`GIT_CONFIG_KEY_${index}`]: key, [`GIT_CONFIG_VALUE_${index}`]: value }));
  env.GIT_CONFIG_COUNT = String(pairs.length);
  const running = promisify(execFile)('git', args, { cwd, env, encoding: 'buffer', maxBuffer: Infinity, windowsHide: true });
  running.child.stdin.end(input);
  return (await running).stdout;
}

/** Git in one clean checkout, with the hooks and filters that its configuration names switched off. */
async function openGit(cwd, name) {
  let bytes, changes;
  try {
    const names = (await runGit(['config', '--name-only', '-z', '--list'], { cwd })).toString().split('\0');
    const filters = Object.fromEntries(names.filter((key) => key.startsWith('filter.')).map((key) => [key, key.endsWith('.required') ? 'false' : '']));
    const settings = { 'core.fsmonitor': 'false', 'core.hooksPath': '/dev/null', ...filters };
    bytes = (args, input) => runGit(args, { cwd, input, settings });
    changes = await bytes(['status', '--porcelain', '-unormal', '--ignore-submodules=dirty']);
  } catch (error) {
    return refuse(`${name} ${quote(cwd)} is no readable git checkout (${error.code ?? 'git failed'})`, 'check the folder and rerun');
  }
  if (changes.length > 0) refuse(`${name} ${quote(cwd)} has uncommitted changes`, 'commit or remove them, then rerun');
  return { bytes, git: async (...args) => (await bytes(args)).toString().trimEnd() };
}

const treeEntries = async ({ git }, commit) => (await git('ls-tree', '-r', '-t', '-z', '--full-tree', commit)).split('\0').filter(Boolean)
  .map((line) => /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/s.exec(line).groups);

/** The committed bytes of `paths`, so no checkout conversion counts. */
async function readBlobs({ bytes }, entries, paths) {
  const wanted = entries.filter(({ path: name, type }) => type === 'blob' && paths.includes(name));
  const output = await bytes(['cat-file', '--batch'], wanted.map(({ sha }) => `${sha}\n`).join(''));
  let start = 0;
  return Object.fromEntries(wanted.map(({ path: name }) => {
    const headEnd = output.indexOf('\n', start);
    const size = Number(output.toString('utf8', start, headEnd).split(' ')[2]);
    if (!Number.isInteger(size)) refuse(`the content of ${quote(name)} is not in the checkout`, 'fetch the whole commit, then rerun');
    start = headEnd + size + 2;
    return [name, output.subarray(headEnd + 1, headEnd + 1 + size)];
  }));
}

async function readKit(root) {
  const checkout = await openGit(root, 'the groundwork checkout');
  const tags = (await checkout.git('tag', '--points-at', 'HEAD')).split('\n').filter((tag) => RELEASE_TAG.test(tag));
  if (tags.length !== 1) refuse('the groundwork checkout is not at one release tag', 'check out a vX.Y.Z tag there, then rerun');
  const entries = (await treeEntries(checkout, 'HEAD')).filter(({ type }) => type === 'blob');
  const blobs = await readBlobs(checkout, entries, [...contentPaths(entries), ...MERGEABLE_PATHS]);
  const texts = Object.fromEntries(Object.entries(blobs).map(([name, bytes]) => [name, bytes.toString()]));
  return { tag: tags[0], tagSha: await checkout.git('rev-parse', 'HEAD'), entries, texts };
}

async function openClone(clone, target) {
  const checkout = await openGit(clone, 'the clone');
  const isTarget = new RegExp(`^(?:https://(?:[^@/]+@)?github\\.com/|(?:ssh://)?git@github\\.com[:/])${RegExp.escape(target)}(?:\\.git)?/?$`, 'i');
  // The URL can hold a password, so it is not shown.
  const remotes = (await checkout.git('remote', '-v')).split('\n').filter((line) => line.startsWith('origin\t')).map((line) => line.split(/[\t ]/)[1]);
  if (remotes.length === 0 || !remotes.every((url) => isTarget.test(url))) refuse(`origin is not ${target} on github.com`, 'pass its clone');
  return checkout;
}

async function readTarget(client, target) {
  const read = readOnly(client);
  const base = `/repos/${target}`;
  const dataOf = (field, { denied, data }) =>
    denied ? refuse(`could not read the ${field} of ${target}: ${denied}`, 'check the access of the agent App, then rerun') : data;
  const list = async (field, query) => dataOf(field, await read.list(`${base}/${field}`, { query }));
  const repo = dataOf('settings', await read.get(base));
  // Oldest first, so an issue opened between two pages shifts none of them.
  const issues = await list('issues', { state: 'all', sort: 'created', direction: 'asc' });
  const isIssue = ({ number, created_at: created, body }) => Number.isInteger(number) && Date.parse(created) > 0 && typeof (body ?? '') === 'string';
  if (!issues.every(isIssue) || new Set(issues.map(({ number }) => number)).size !== issues.length) refuse('the list of issues is malformed', 'rerun');
  const [labels, tags] = [await list('labels'), await list('tags')].map((items) => items.map(({ name }) => name));
  // Last, so a head that moved during the reads above is seen.
  const branch = dataOf('default branch', await read.get(`${base}/branches/${encodeURIComponent(repo.default_branch)}`));
  return { repo, issues, labels, tags, head: branch.commit.sha };
}

// JSON.parse keeps the last of two equal keys and says nothing, so one decision of the owner would vanish.
function repeatedKey(text) {
  const objects = [];
  for (const [token, key] of text.matchAll(/("(?:[^"\\]|\\.)*")\s*:|"(?:[^"\\]|\\.)*"|[{}]/g)) {
    if (token === '{') objects.push(new Set());
    if (token === '}') objects.pop();
    if (key && objects.at(-1).has(JSON.parse(key))) return JSON.parse(key);
    if (key) objects.at(-1).add(JSON.parse(key));
  }
}

function readDecisions(file) {
  if (!existsSync(file)) return null;
  const text = readFileSync(file, 'utf8');
  const bad = (problem) => refuse(`the decision file ${quote(file)} ${problem}`, 'repair it, or rename it and rerun for a new one');
  let decisions;
  try {
    decisions = JSON.parse(text);
  } catch {
    return bad('is not valid JSON');
  }
  const repeated = repeatedKey(text);
  if (repeated !== undefined) bad(`has the key ${quote(repeated)} twice`);
  if (Object.keys(Object(decisions)).sort().join() !== DECISION_KEYS.toSorted().join()) bad(`needs exactly the keys ${DECISION_KEYS.join(', ')}`);
  const { schemaVersion, issues, files, leaveOut, typeLabels } = decisions;
  const isRow = (row) => Number.isInteger(row?.number) && /^[0-9a-f]{64}$/.test(row.bodySha256);
  const isValid = schemaVersion === 1 && [files, typeLabels].every(isObject) && [leaveOut, issues].every(Array.isArray) && issues.every(isRow);
  return isValid ? decisions : bad('has a field of the wrong form');
}

function newDecisions({ target, kit, live, now, setupIssue }) {
  const listed = live.issues.filter((issue) => !issue.pull_request && issue.number !== setupIssue);
  // A clock behind GitHub's would put a listed issue after the adoption.
  const adopted = listed.reduce((latest, issue) => Math.max(latest, Date.parse(issue.created_at)), now.getTime());
  const issues = listed.map(({ number, body }) => ({ number, bodySha256: sha256(body ?? '') }));
  return { schemaVersion: 1, target, head: live.head, kitTag: kit.tag, adoptedAt: new Date(adopted).toISOString().replace(/\.\d+/, ''),
    issues, files: {}, leaveOut: [], typeLabels: {} };
}

function requireSamePin(decisions, expected) {
  const moved = Object.entries(expected).find(([key, value]) => decisions[key] !== value);
  const next = 'rename it, rerun for a new one and carry the decisions over';
  if (moved) refuse(`the decision file has ${moved[0]} ${quote(decisions[moved[0]])}, not ${quote(moved[1])}`, next);
}

function baselineText({ adoptedAt, issues }) {
  const rows = issues.toSorted((a, b) => a.number - b.number).map(({ number, bodySha256 }) => `\n    ${JSON.stringify({ number, bodySha256 })}`);
  const text = `{\n  "schemaVersion": 1,\n  "adoptedAt": ${JSON.stringify(adoptedAt)},\n  "issues": [${rows.join(',')}\n  ]\n}\n`;
  if (Buffer.byteLength(text) > MAX_BASELINE_BYTES) refuse(`the baseline of ${issues.length} issues is over 1 MB`, 'groundwork cannot read it');
  // The reader of the project refuses a broken file, so the install does too.
  parseAdoption(text);
  return text;
}

function writeDecisions({ file, decisions, collisions }) {
  mkdirSync(path.dirname(file), { recursive: true });
  // wx: a file that appeared meanwhile holds decisions of the owner.
  writeFileSync(file, `${JSON.stringify(decisions, null, 2)}\n`, { flag: 'wx' });
  const rows = collisions.map(({ path: name, state, allowed }) => `  ${quote(name)} | ${state} | ${allowed.join(', ')}`);
  return { text: ['decision file written, every collision is set to keep:', `  ${file}`, 'collisions and the possible words:',
    ...(rows.length > 0 ? rows : ['  none']), 'edit the file, then run the same command again', ''].join('\n') };
}

/**
 * Reads only: GitHub through GET, the clone through git. The first run writes the decision file, a later one builds the plan and the baseline.
 * @param {{ target: string, clone: string, issue: number }} request
 * @param {{ client: object, root: string, now?: Date }} deps
 * @returns {Promise<{ text: string, plan?: object, baseline?: string }>}
 */
export async function previewInstall({ target, clone, issue: setupIssue }, { client, root, now = new Date() }) {
  if (!TARGET.test(target)) refuse('the target is not OWNER/REPO', 'pass its name on GitHub');
  const file = path.join(root, '.artifacts/adoption', `${normalizeLogin(target).replace('/', '-')}.json`);
  const recorded = readDecisions(file);
  const [kit, checkout] = await inOrder([readKit(root), openClone(clone, target)]);
  const [config, desired] = await Promise.all([loadConfig({ root }), loadDesiredState({ root })]);
  const report = await look({ client, target, config, desired, typeLabels: recorded?.typeLabels });
  const unread = [...report.matchAll(NEEDED_BY_PLAN)].map(([, field]) => field);
  if (unread.length > 0) refuse(`Look could not read ${unread.join(', ')}`, `run scripts/look.mjs ${target} and follow its NEXT`);
  const live = await readTarget(client, target);
  const decisions = recorded ?? newDecisions({ target: live.repo.full_name, kit, live, now, setupIssue });
  requireSamePin(decisions, { target: live.repo.full_name, head: live.head, kitTag: kit.tag });
  const baseline = baselineText(decisions);
  const entries = await treeEntries(checkout, live.head).catch(() =>
    refuse(`the clone does not hold ${live.head}, the head of the default branch`, 'run git fetch there, then rerun'));
  const theirs = await readBlobs(checkout, entries, MERGEABLE_PATHS);
  const [, name] = target.split('/');
  const tree = buildBootstrapTree({ entries: kit.entries, contents: kit.texts, org: config.org, controlRepo: config.controlRepo, repo: name,
    description: live.repo.description ?? name, tag: kit.tag, tagSha: kit.tagSha });
  const options = { kit: tree, kitTexts: kit.texts, target: { entries, texts: theirs, tags: live.tags, labels: live.labels }, decisions };
  if (!recorded) {
    const collisions = installCollisions(options);
    // Refuses an installed project and a path that has to move first, before the file asks for decisions.
    decisions.files = Object.fromEntries(collisions.map((collision) => [collision.path, 'keep']));
    planInstall(options);
    return writeDecisions({ file, decisions, collisions });
  }
  const plan = planInstall(options);
  plan.entries = [...plan.entries, { path: ADOPTION_FILE, mode: '100644', content: baseline }].sort((a, b) => compare(a.path, b.path));
  return { plan, baseline, text: `the decisions fit ${kit.tag} and ${live.head}, nothing was written\n` };
}
