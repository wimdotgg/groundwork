import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { recordedExceptions } from '../gate/requirements.mjs';
import { ADOPTION_FILE } from '../lib/adoption.mjs';
import { isProtectedPath, parseProtectedPatterns } from '../human/inbox.mjs';

// groundwork's own CODEOWNERS, and a workflow that no project gets. A project decides its CODEOWNERS itself.
const repoFile = (name) => readFile(new URL(`../../.github/${name}`, import.meta.url), 'utf8');

test('#537 AC2: the manifest is a protected path, and settings-plan and Gate run from the base, never from a PR head', async () => {
  assert.ok(isProtectedPath(ADOPTION_FILE, parseProtectedPatterns(await repoFile('CODEOWNERS'))));
  const workflow = async (name) => (await repoFile(`workflows/${name}`)).replaceAll('\r\n', '\n');
  const refs = (text) => text.split('\n').map((line) => line.trim()).filter((line) => line.startsWith('ref:'));
  const settingsPlan = (await workflow('ci.yml')).split('\n  settings-plan:\n')[1].split(/\n {2}(?=\S)/)[0];
  const [base, head] = ['ref: ${{ github.event.pull_request.base.sha || github.sha }}', 'ref: ${{ github.event.pull_request.head.sha }}'];
  // The first checkout is the one that runs; the head lies beside it, in pr-head, and is only read.
  assert.deepEqual(refs(settingsPlan), [base, head]);
  assert.ok(settingsPlan.includes(`${head}\n          path: pr-head\n`));
  const branch = 'ref: ${{ github.event.repository.default_branch }}';
  assert.deepEqual(refs(await workflow('gate.yml')), [branch, branch]);
});

test('#638 CODEOWNERS covers every path that the approval tests expect to be protected', async () => {
  const patterns = parseProtectedPatterns(await repoFile('CODEOWNERS'));
  for (const path of ['scripts/verify.sh', 'scripts/verify-x/a', 'scripts/ci/a.mjs', 'scripts/gate/main.mjs', 'scripts/agent/token.mjs', 'CLAUDE.md', 'version.txt']) {
    assert.ok(isProtectedPath(path, patterns), path);
  }
  for (const path of ['scripts/agent/next.mjs', 'src/a.js']) assert.ok(!isProtectedPath(path, patterns), path);
});

const guide = (name) => readFile(new URL(`../../${name}`, import.meta.url), 'utf8');

test('AGENTS.md names the exception lines that Gate reads from the owner\'s review', async () => {
  const [size, integrity] = ['size-exception: LINES/FILES', 'integrity-exception: PATH'];
  const agents = await guide('AGENTS.md');
  for (const form of [size, integrity]) assert.ok(agents.includes(`\`${form}\``), form);
  assert.match(agents, /The labels of the same names count for nothing\./);
  const headSha = 'a'.repeat(40);
  const body = `${size.replace('LINES/FILES', '512/21')}\n${integrity.replace('PATH', 'src/a.test.mjs')}`;
  const review = { author: 'boss', state: 'APPROVED', commitId: headSha, givenFor: [headSha], submittedAt: '2026-12-30T10:00:00Z', body, isUnedited: true };
  const { names } = recordedExceptions({ reviews: [review], headSha, number: 7, owner: 'boss', cleanBaseUpdateFrom: [], baseChangedAt: null });
  assert.deepEqual(names, ['size', 'integrity']);
});

// What #397 removed, said as if it were still there. Sections 19 to 21 of the spec are dated history.
const REMOVED = /[Ww](?:hile|here) `PR metadata` is (?:still )?(?:a )?required|`PR metadata` (?:fails|accepts|recomputes|needs)|`pr-size` (?:fails|treats|counts)|`Check` green|three old (?:checks|jobs) (?:still run|in a project)|still run there|jobs keep running|`(?:protected-labels|test-integrity)` (?:workflow|job|strips|removes)|`no-issue`|labels count only|\| `pr-size` \| `pr-metadata\.yml`/;
const currentText = (text) => text.split('\n## 19. ')[0];

test('no guide or skill waits for the switch to Gate, or says that what #397 removed still runs', async () => {
  const skills = ['planner', 'reviewer', 'triage', 'worker'].map((role) => `.claude/skills/groundwork-${role}/SKILL.md`);
  for (const name of ['AGENTS.md', 'docs/plans/README.md', 'docs/spec.md', 'docs/workflow.md', ...skills]) {
    const text = currentText(await guide(name));
    assert.doesNotMatch(text, /until (?:the owner's apply in )?#389|^- Being built \(#340\)|here it is off|is off here/im, name);
    assert.doesNotMatch(text, REMOVED, name);
  }
});
