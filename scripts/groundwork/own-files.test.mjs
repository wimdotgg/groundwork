import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { ADOPTION_FILE } from '../lib/adoption.mjs';
import { isProtectedPath, parseProtectedPatterns } from '../human/inbox.mjs';

// groundwork's own CODEOWNERS, and a workflow that no project gets. A project decides its CODEOWNERS itself.
const repoFile = (name) => readFile(new URL(`../../.github/${name}`, import.meta.url), 'utf8');

test('#537 AC2: the manifest is a protected path, and PR metadata reads it from the base, never from a PR head', async () => {
  assert.ok(isProtectedPath(ADOPTION_FILE, parseProtectedPatterns(await repoFile('CODEOWNERS'))));
  const refs = (await repoFile('workflows/pr-metadata.yml')).split(/\r?\n/).map((line) => line.trim()).filter((line) => line.startsWith('ref:'));
  const base = 'ref: ${{ github.event.pull_request.base.sha || github.sha }}';
  assert.deepEqual(refs, [base, base]);
});

test('#638 CODEOWNERS covers every path that the approval tests expect to be protected', async () => {
  const patterns = parseProtectedPatterns(await repoFile('CODEOWNERS'));
  for (const path of ['scripts/verify.sh', 'scripts/verify-x/a', 'scripts/ci/a.mjs', 'scripts/gate/main.mjs', 'scripts/agent/token.mjs', 'CLAUDE.md', 'version.txt']) {
    assert.ok(isProtectedPath(path, patterns), path);
  }
  for (const path of ['scripts/agent/next.mjs', 'src/a.js']) assert.ok(!isProtectedPath(path, patterns), path);
});
