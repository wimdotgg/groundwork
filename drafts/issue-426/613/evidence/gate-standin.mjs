// The real judge (main.mjs) and the real poster (post.mjs) on an in-memory GitHub. No network. Usage: TREE BODY_FILE BASE HEAD
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [tree, bodyFile, base, headName] = [path.resolve(process.argv[2]), ...process.argv.slice(3)];
const load = (file) => import(pathToFileURL(path.join(tree, file)));
const [main, post, { createClient }, { findCleanUpdates }, { loadConfig }] = await Promise.all(['scripts/gate/main.mjs', 'scripts/gate/post.mjs', 'scripts/lib/github.mjs', 'scripts/gate/clean-update.mjs', 'scripts/lib/config.mjs'].map(load));
const config = await loadConfig({ root: tree });
const git = (...args) => execFileSync('git', ['-C', tree, ...args], { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
const body = readFileSync(bodyFile, 'utf8').replaceAll('\r\n', '\n');
const liveIssue = JSON.parse(readFileSync(new URL('issue-613.json', import.meta.url)));
const BASE = git('rev-parse', `${base}^{commit}`), HEAD = git('rev-parse', `${headName}^{commit}`);
// main moves on with one other file, and "Update branch" merges it: a clean update.
const as = { env: { ...process.env, GIT_AUTHOR_NAME: 'x', GIT_AUTHOR_EMAIL: 'x@example.invalid', GIT_COMMITTER_NAME: 'x', GIT_COMMITTER_EMAIL: 'x@example.invalid' }, encoding: 'utf8' };
const commitTree = (treeSha, ...parents) => execFileSync('git', ['-C', tree, 'commit-tree', treeSha, ...parents.flatMap((sha) => ['-p', sha]), '-m', 'x'], as).trim();
const index = path.join(mkdtempSync(path.join(os.tmpdir(), 'standin-')), 'index');
const withFile = (rev, name) => {
  const env = { ...as.env, GIT_INDEX_FILE: index };
  execFileSync('git', ['-C', tree, 'read-tree', rev], { env });
  const blob = execFileSync('git', ['-C', tree, 'hash-object', '-w', '--stdin'], { env, input: `${name}\n`, encoding: 'utf8' }).trim();
  execFileSync('git', ['-C', tree, 'update-index', '--add', '--cacheinfo', `100644,${blob},${name}`], { env });
  return execFileSync('git', ['-C', tree, 'write-tree'], { env, encoding: 'utf8' }).trim();
};
const MAIN2 = commitTree(withFile(BASE, 'docs/other.md'), BASE);
const UPDATED = commitTree(withFile(HEAD, 'docs/other.md'), HEAD, MAIN2);
const EXTRA = commitTree(withFile(HEAD, 'docs/extra.md'), HEAD);
const bare = path.join(path.dirname(index), 'remote.git');
execFileSync('git', ['init', '-q', '--bare', bare]);
for (const [sha, ref] of [[MAIN2, 'main'], [UPDATED, 'updated'], [EXTRA, 'extra']]) execFileSync('git', ['-C', tree, 'push', '-q', bare, `${sha}:refs/heads/${ref}`]);
execFileSync('git', ['-C', bare, 'config', 'uploadpack.allowAnySHA1InWant', 'true']);
execFileSync('git', ['-C', bare, 'config', 'uploadpack.allowFilter', 'true']);

const STATUS = { A: 'added', M: 'modified', D: 'removed' };
const filesOf = (from, to) => git('diff', '--no-renames', '--name-status', `${from}...${to}`).split('\n').map((line) => {
  const [code, filename] = line.split('\t');
  const text = git('diff', '--no-renames', '-U3', `${from}...${to}`, '--', filename), patch = text.slice(text.search(/^@@/m));
  const count = (sign) => patch.split('\n').filter((each) => each.startsWith(sign)).length;
  return { filename, status: STATUS[code], additions: count('+'), deletions: count('-'), patch, sha: git('rev-parse', `${to}:${filename}`) };
});
const REPO = 'wimdotgg/groundwork', AGENT = { login: config.accounts.agent }, OWNER = { login: config.accounts.owner }, NUMBER = 900;
const at = (hour) => `2026-12-30T${String(hour).padStart(2, '0')}:00:00Z`;
const E6 = (text) => text.replace('## Serves\n\n## Scope', '## Serves\nE6\n\n## Scope');

function world({ head = HEAD, from = BASE, approvedAt = null, review = 'separate-session', serves = 'E6', labels = ['size:S'], text = body, draft = false, checks = 'success' }) {
  const files = filesOf(from, head);
  const pull = { number: NUMBER, state: 'open', title: liveIssue.title, body: text, draft, user: AGENT, base: { ref: 'main', sha: from }, created_at: at(1), changed_files: files.length,
    head: { sha: head, ref: 'issue/613', repo: { full_name: REPO, owner: { login: 'wimdotgg' } } } };
  const issue = { ...liveIssue, body: serves === 'E6' ? E6(liveIssue.body) : liveIssue.body, labels: labels.map((name) => ({ name })) };
  const reviews = [review && { user: AGENT, state: 'COMMENTED', commit_id: HEAD, submitted_at: at(4), body: `Reviewer: kimi-k3.1-pro/pi · session ${review}\n\nNo findings.`, node_id: 'R1' },
    approvedAt && { user: OWNER, state: 'APPROVED', commit_id: approvedAt, submitted_at: at(5), body: '', node_id: 'R2' }].filter(Boolean);
  const pushes = [[HEAD, 2], ...(head === HEAD ? [] : [[head, 6]])].map(([after, hour]) => ({ activity_type: 'push', actor: AGENT, after, before: BASE, timestamp: at(hour), ref: 'refs/heads/issue/613' })).reverse();
  const jobs = config.checks.required.map((name) => ({ name, status: 'completed', conclusion: checks, html_url: null }));
  const reads = [[/^pulls\?.*state=open/, [pull]], [/^pulls\/900$/, pull], [/^pulls\/900\/files/, files], [/^pulls\/900\/reviews/, reviews], [/^pulls\/900\/commits/, [{ sha: head, author: AGENT, commit: { message: 'x' } }]],
    [/^issues\/900$/, { ...pull, labels: [] }], [/^issues\/613$/, issue], [/^issues\/613\/parent/, 404], [/^issues\/613\/dependencies/, []], [/^git\/ref\/heads\/issue\/613/, { object: { sha: head } }], [/^git\/commits\//, { message: 'x' }],
    [/^activity/, pushes], [/^actions\/runs\?/, { workflow_runs: [{ id: 1, workflow_id: 5, run_number: 3, status: 'completed', conclusion: checks, event: 'pull_request', head_sha: head, created_at: at(7), head_branch: 'issue/613', head_repository: { full_name: REPO }, html_url: null }] }],
    [/^actions\/runs\/1\/jobs/, { jobs }], [/^commits\/\w+\/check-runs/, { check_runs: [] }], [/^pulls\?.*head=wimdotgg:issue\/613&state=all/, [pull]], [/^pulls\?.*state=closed/, []], [/^issues\/\d+\/(timeline|events|comments)/, []]];
  const writes = [], unknown = [];
  const fetchImpl = async (url, { method, body: sent }) => {
    if (url.endsWith('/graphql')) return Response.json({ data: { repository: { pullRequest: { isInMergeQueue: false } }, nodes: (JSON.parse(sent).variables.ids ?? []).map((id) => ({ id, lastEditedAt: null })) } });
    const name = decodeURIComponent(url.split(`/repos/${REPO}/`)[1]).replace(/([?&])per_page=100&?/, '$1').replace(/[?&]$/, '');
    if (method !== 'GET') { writes.push({ key: `${method} ${name}`, body: JSON.parse(sent) }); return Response.json({}); }
    const found = reads.find(([pattern]) => pattern.test(name));
    if (!found) unknown.push(name);
    return !found || found[1] === 404 ? Response.json({ message: 'Not Found' }, { status: 404 }) : Response.json(found[1]);
  };
  return { fetchImpl, writes, unknown, head };
}

async function gate(options, mode) {
  const { fetchImpl, writes, unknown, head } = world(options);
  const env = { GITHUB_ACTIONS: 'true', GITHUB_REPOSITORY: REPO, GITHUB_SERVER_URL: 'https://github.com', GITHUB_TOKEN: 'read', KEEPER_TOKEN: 'keeper', GITHUB_RUN_ID: '1', GITHUB_RUN_ATTEMPT: '1', GITHUB_EVENT_PATH: 'event', GITHUB_OUTPUT: 'out', GATE_MODE: mode };
  let output = '';
  const shared = { env, readFile: async () => JSON.stringify({ workflow_run: { head_sha: head, event: 'pull_request', head_branch: 'issue/613' } }), createClient: (given) => createClient({ ...given, fetchImpl }), stdout: () => {} };
  await main.run({ ...shared, appendFile: async (_file, text) => { output += text; }, evaluators: { findCleanUpdates: (input) => findCleanUpdates({ ...input, token: undefined, remoteUrl: pathToFileURL(bare).href }) } });
  const VERDICT = output.slice('verdict='.length).trim();
  await post.run({ ...shared, env: { ...env, VERDICT } });
  const check = writes.find(({ key }) => key === 'POST check-runs')?.body;
  return { check: check && `${check.name} | ${check.conclusion ?? check.status} | ${check.output.title}`, refusals: JSON.parse(VERDICT).failures?.map(({ kind, what }) => `${kind}: ${what}`) ?? [], unknown };
}

const rows = [
  ['ready and reviewed, no approval of the owner', {}],
  ['the owner approved this head', { approvedAt: HEAD }],
  ['approved, then main moved and "Update branch" merged it', { approvedAt: HEAD, head: UPDATED, from: MAIN2 }],
  ['approved, then one more commit', { approvedAt: HEAD, head: EXTRA }],
  ['approved, but nobody reviewed', { approvedAt: HEAD, review: null }],
  ['approved, reviewed by the author\'s session', { approvedAt: HEAD, review: 'author-session' }],
  ['approved, `## Serves` still empty', { approvedAt: HEAD, serves: '' }],
  ['approved, but the issue still has needs-format', { approvedAt: HEAD, labels: ['size:S', 'needs-format'] }],
  ['approved, but a check failed', { approvedAt: HEAD, checks: 'failure' }],
];
for (const [name, options] of rows) {
  for (const mode of ['shadow', 'active']) {
    const { check, refusals, unknown } = await gate(options, mode);
    console.log(`${mode.padEnd(6)} ${name}\n       ${check}${mode === 'shadow' ? '' : refusals.map((line) => `\n       - ${line}`).join('')}${unknown.length ? `\n       no answer for: ${[...new Set(unknown)].join(', ')}` : ''}`);
  }
}
const files = filesOf(BASE, HEAD);
console.log(`size: ${files.length} files, ${files.reduce((sum, file) => sum + file.additions + file.deletions, 0)} changed lines`);
rmSync(path.dirname(index), { recursive: true, force: true });
