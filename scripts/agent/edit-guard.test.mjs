import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { GUARDED_FILE_STATES } from './edit-guard.mjs';

const source = fileURLToPath(new URL('./edit-guard.mjs', import.meta.url));
const session = 'session.test-1';
const copyGuard = (root) => {
  const script = join(root, 'scripts', 'agent', 'edit-guard.mjs');
  mkdirSync(dirname(script), { recursive: true });
  copyFileSync(source, script);
  writeFileSync(join(root, 'scripts', 'gw.mjs'), '');
  return script;
};
function git(root, ...args) {
  return execFileSync('git', ['-C', root, '-c', 'user.name=Test', '-c', 'user.email=test@example.com', '-c', 'commit.gpgsign=false', ...args],
    { encoding: 'utf8', stdio: 'pipe' }).trim();
}
function fixture(t) {
  const parent = mkdtempSync(join(tmpdir(), 'edit guard '));
  const root = join(parent, 'checkout [one]');
  mkdirSync(root);
  t.after(() => rmSync(parent, { recursive: true, force: true }));
  git(root, 'init', '-b', 'main');
  const script = copyGuard(root);
  const file = join(root, 'tracked.txt');
  writeFileSync(file, 'initial\n');
  git(root, 'add', '--', 'tracked.txt');
  git(root, 'commit', '-m', 'initial');
  return { parent, root, script, file };
}
function childEnv(path = process.env.PATH ?? process.env.Path ?? '') {
  const entries = Object.entries(process.env).filter(([key]) => key.toLowerCase() !== 'path');
  return { ...Object.fromEntries(entries), PATH: path };
}
function invoke(repo, changes = {}, options = {}) {
  const input = { session_id: session, cwd: repo.root, tool_name: 'Edit', tool_input: { file_path: repo.file }, ...changes };
  return spawnSync(process.execPath, [repo.script], { input: options.raw ?? JSON.stringify(input), encoding: 'utf8', timeout: 10000,
    env: { ...childEnv(options.path), ...options.env } });
}
function allowed(result) {
  assert.equal(result.status, 0);
  assert.equal(result.stdout, '');
  assert.equal(result.stderr, '');
}
function denied(result, branch, { gw = 'node scripts/gw.mjs start', sessionId = session } = {}) {
  assert.equal(result.status, 0);
  assert.equal(result.stderr, '');
  const decision = JSON.parse(result.stdout).hookSpecificOutput;
  assert.equal(decision.hookEventName, 'PreToolUse');
  assert.equal(decision.permissionDecision, 'deny');
  const reason = decision.permissionDecisionReason;
  const location = branch ? `on branch '${branch}'` : 'on a detached HEAD';
  assert.ok(reason.includes(`The checkout is ${location}, not on an issue branch.`));
  for (const text of [gw, 'git switch issue/N', sessionId, 'MODEL/HARNESS', 'worktree it names']) assert.ok(reason.includes(text), text);
  return reason;
}
function failOpen(result, problem) {
  assert.equal(result.status, 0);
  assert.equal(result.stderr, '');
  const output = JSON.parse(result.stdout);
  assert.deepEqual(Object.keys(output), ['systemMessage']);
  assert.ok(output.systemMessage.includes(problem));
  assert.match(output.systemMessage, /edit was not checked/i);
  assert.ok(!output.systemMessage.includes('fake secret'));
  assert.ok(!output.systemMessage.includes('code null'));
  assert.ok(!/stack trace|\n\s+at\s/.test(output.systemMessage));
}

test('denies tracked edits on main, detached HEAD and a feature branch for Edit, Write and MultiEdit', (t) => {
  const repo = fixture(t);
  const hostile = 'bad"\nSESSION';
  const hostileReason = denied(invoke(repo, { session_id: hostile }), 'main', { sessionId: 'your session id' });
  assert.ok(!hostileReason.includes(hostile));
  denied(invoke(repo), 'main');
  for (const branch of ['main', 'feature/work', null]) {
    if (branch && branch !== 'main') git(repo.root, 'switch', '-c', branch);
    else if (!branch) git(repo.root, 'checkout', '--detach');
    for (const tool_name of ['Edit', 'Write', 'MultiEdit']) denied(invoke(repo, { tool_name }), branch);
  }
  rmSync(join(repo.root, 'scripts', 'gw.mjs'));
  const gw = `node "${join(repo.root, 'scripts', 'gw.mjs').replaceAll('\\', '/')}" start`;
  const reason = denied(invoke(repo), null, { gw });
  assert.ok(reason.includes(`${gw} --issue N`) && reason.includes(`${gw} --type Feature`));
});
test('branch allowlist accepts four prefixes, denies near misses and never calls gh', (t) => {
  const repo = fixture(t);
  const bin = join(repo.parent, 'bin');
  const marker = join(repo.parent, 'gh-called');
  mkdirSync(bin);
  writeFileSync(join(bin, 'gh'), `#!/bin/sh\ntouch "${marker}"\n`);
  writeFileSync(join(bin, 'gh.cmd'), `@echo off\r\necho called > "${marker}"\r\n`);
  chmodSync(join(bin, 'gh'), 0o755);
  const path = `${bin}${process.platform === 'win32' ? ';' : ':'}${process.env.PATH}`;
  for (const name of ['issue/12', 'epic/12', 'plan/12', 'sync/12']) {
    git(repo.root, 'switch', '-c', name);
    if (name === 'issue/12') git(repo.root, 'tag', 'issue/12');
    allowed(invoke(repo, {}, { path }));
    assert.equal(git(repo.root, 'branch', '--show-current'), name);
  }
  for (const name of ['issue/x', 'issue/12-foo', 'issues/12', 'feature/issue/12', 'issue/0']) {
    git(repo.root, 'switch', '-c', name);
    denied(invoke(repo, {}, { path }), name);
  }
  assert.equal(existsSync(marker), false);
});
test('ignored files are allowed but tracked wins over an ignore rule', (t) => {
  const repo = fixture(t);
  writeFileSync(join(repo.root, '.gitignore'), 'tracked.txt\nignored.log\n');
  writeFileSync(join(repo.root, 'ignored.log'), 'log');
  allowed(invoke(repo, { tool_input: { file_path: join(repo.root, 'ignored.log') } }));
  denied(invoke(repo), 'main');
});
test('external files outside any repository and in another repository are allowed; non-file tools are ignored', (t) => {
  const repo = fixture(t);
  const other = fixture(t);
  const outside = join(repo.parent, 'outside');
  mkdirSync(outside);
  writeFileSync(join(outside, 'file.txt'), 'outside');
  allowed(invoke(repo, { cwd: outside, tool_input: { file_path: join(outside, 'file.txt') } }));
  allowed(invoke(repo, { cwd: other.root, tool_input: { file_path: other.file } }));
  allowed(invoke(repo, { tool_name: 'Bash', tool_input: {} }));
  git(other.root, 'switch', '-c', 'issue/12');
  git(repo.root, 'add', '--', 'scripts');
  for (const env of [{ GIT_DIR: join(other.root, '.git') }, { GIT_CEILING_DIRECTORIES: repo.root },
    { GIT_OBJECT_DIRECTORY: join(repo.parent, 'missing-objects') }, { GIT_LITERAL_PATHSPECS: '1' }])
    denied(invoke(repo, { tool_input: { file_path: repo.script } }, { env }), 'main');
  const broken = join(repo.parent, 'broken');
  mkdirSync(broken);
  writeFileSync(join(broken, '.git'), 'gitdir: missing');
  failOpen(invoke(repo, { cwd: broken, tool_input: { file_path: join(broken, 'file.txt') } }), 'Git refused the repository');
});
test('branch policy leaves new untracked files allowed by the present one-word policy', (t) => {
  const repo = fixture(t);
  assert.deepEqual([...GUARDED_FILE_STATES], ['tracked']);
  allowed(invoke(repo, { tool_input: { file_path: join(repo.root, 'new.txt') } }));
  writeFileSync(join(repo.root, '.gitignore'), '.artifacts/\n');
  const flipped = join(dirname(repo.script), 'flipped.mjs');
  writeFileSync(flipped, readFileSync(source, 'utf8').replace("new Set(['tracked'])", "new Set(['tracked', 'new'])"));
  const policy = { ...repo, script: flipped };
  denied(invoke(policy, { tool_input: { file_path: join(repo.root, 'new.txt') } }), 'main');
  allowed(invoke(policy, { tool_input: { file_path: join(repo.root, '.artifacts', 'issue.md') } }));
});
test('linked worktree branch is judged both ways', (t) => {
  const repo = fixture(t);
  const linked = join(repo.parent, 'linked [two]');
  git(repo.root, 'worktree', 'add', '-b', 'issue/12', linked);
  const linkedRepo = { ...repo, root: linked, file: join(linked, 'tracked.txt'), script: copyGuard(linked) };
  denied(invoke(repo), 'main');
  allowed(invoke(linkedRepo));
  allowed(invoke(repo, { cwd: linked, tool_input: { file_path: linkedRepo.file } }));
  const reason = denied(invoke(linkedRepo, { cwd: repo.root, tool_input: { file_path: repo.file } }), 'main');
  assert.ok(reason.includes(repo.root.replaceAll('\\', '/')));
});
test('denies spaces, brackets, Windows letter case and deleted tracked files correctly', (t) => {
  const repo = fixture(t);
  const nested = join(repo.root, 'folder [x]', 'file [1].txt');
  mkdirSync(dirname(nested));
  writeFileSync(nested, 'nested');
  git(repo.root, 'add', '--', 'folder [x]/file [1].txt');
  denied(invoke(repo, { tool_input: { file_path: nested } }), 'main');
  allowed(invoke(repo, { tool_input: { file_path: join(repo.root, 'literal [x]*:.txt') } }));
  if (process.platform === 'win32') denied(invoke(repo, { tool_input: { file_path: repo.file.toUpperCase() } }), 'main');
  const unicode = join(repo.root, 'tråck😀.txt');
  writeFileSync(unicode, 'unicode');
  git(repo.root, 'add', '--', 'tråck😀.txt');
  const head = `{"session_id":"${session}","cwd":${JSON.stringify(repo.root)},"tool_name":"Write","tool_input":{"content":"`;
  const middle = '","file_path":';
  const pathStart = JSON.stringify(join(repo.root, 'tråck'));
  const length = 65534 - Buffer.byteLength(head + middle + pathStart);
  const content = '😀'.repeat(Math.floor(length / 4)) + 'x'.repeat(length % 4);
  const raw = `${head}${content}${middle}${JSON.stringify(unicode)}}}`;
  denied(invoke(repo, {}, { raw }), 'main');
  rmSync(repo.file);
  if (['win32', 'darwin'].includes(process.platform)) denied(invoke(repo, { tool_input: { file_path: repo.file.toUpperCase() } }), 'main');
  else denied(invoke(repo), 'main');
});
test('denies a symlink into the repository and allows an external symlink', (t) => {
  const repo = fixture(t);
  const outside = join(repo.parent, 'outside.txt');
  writeFileSync(outside, 'outside');
  try {
    symlinkSync(repo.file, join(repo.parent, 'into-repo.txt'));
    symlinkSync(outside, join(repo.root, 'out-of-repo.txt'));
  } catch (error) {
    if (error.code === 'EPERM') { t.diagnostic('symlink creation refused: EPERM'); return; }
    throw error;
  }
  t.diagnostic('symlink creation worked');
  denied(invoke(repo, { cwd: repo.parent, tool_input: { file_path: join(repo.parent, 'into-repo.txt') } }), 'main');
  allowed(invoke(repo, { tool_input: { file_path: join(repo.root, 'out-of-repo.txt') } }));
});
test('fail open warnings cover bad input, missing file_path, missing git and injected errors', (t) => {
  const repo = fixture(t);
  assert.match(readFileSync(source, 'utf8'), /const GIT_TIMEOUT_MS = 2000;/);
  failOpen(invoke(repo, {}, { raw: '' }), 'empty or malformed hook input');
  failOpen(invoke(repo, {}, { raw: '{not json' }), 'empty or malformed hook input');
  failOpen(invoke(repo, { tool_name: undefined }), 'empty or malformed hook input');
  failOpen(invoke(repo, { tool_input: {} }), 'no file path');
  failOpen(invoke(repo, {}, { path: join(repo.parent, 'no-git') }), 'Git was not found');
  const url = pathToFileURL(repo.script).href;
  for (const [expression, problem] of [
    ["new Error('fake secret')", 'unexpected problem'],
    ['Object.assign(new Error(), { isGitError: true, killed: true, code: null })', 'Git timed out'],
    ['Object.assign(new Error(), { isGitError: true, code: 128 })', 'Git refused the repository'],
  ]) {
    const code = `import { main } from ${JSON.stringify(url)}; await main({ runGit: async () => { throw ${expression}; } });`;
    const input = JSON.stringify({ session_id: session, cwd: repo.root, tool_name: 'Edit', tool_input: { file_path: repo.file } });
    const result = spawnSync(process.execPath, ['--input-type=module', '--eval', code], { input, encoding: 'utf8', timeout: 10000, env: childEnv() });
    failOpen(result, problem);
  }
});
