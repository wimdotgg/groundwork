import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { RERUN_STEP } from '../../../scripts/gate/guidance.mjs';
import { evaluateLanding } from '../../../scripts/gate/landing.mjs';
import { evaluateIntegrity, evaluateSize } from '../../../scripts/gate/limits.mjs';
import { errorToFailure, evaluateMetadata } from '../../../scripts/gate/metadata.mjs';
import { judge } from '../../../scripts/gate/main.mjs';
import { neededApprovals } from '../../../scripts/gate/requirements.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const HEAD = 'a'.repeat(40);
const PR_URL = 'https://github.com/wimdotgg/groundwork/pull/7';
const gate = { prUrl: PR_URL, issueUrl: 'https://github.com/wimdotgg/groundwork/issues/5' };
const show = (name, failure) => console.log(`\n${name}\nWHAT: ${failure.what}\nWHY: ${failure.why}\nNEXT: ${failure.next}`);

// Two open PRs on one head: closing one starts no subscribed gate-signal event.
const pull = (number) => ({ number, head: { sha: HEAD } });
const client = createFixtureClient({
  'GET /repos/wimdotgg/groundwork/pulls?state=open&per_page=100': { status: 200, data: [pull(7), pull(8)] },
});
const several = await judge({
  payload: { workflow_run: { head_sha: HEAD, event: 'pull_request', head_branch: 'issue/5' } },
  mode: 'active', env: { GITHUB_REPOSITORY: 'wimdotgg/groundwork' }, client, config: {}, root: ROOT,
});
const severalFailure = several.verdict.failures[0];
assert.equal(severalFailure.kind, 'pull-several');
assert.ok(!severalFailure.next.includes(RERUN_STEP));
show('pull-several: close-all-but-one repair has no rerun', severalFailure);

// A legacy issue/L landing can be within both limits, so no size/integrity refusal supplies exact exception values.
const fixtures = JSON.parse(await readFile(new URL('../../../scripts/ci/fixtures/pr-metadata.json', import.meta.url), 'utf8'));
const facts = structuredClone(fixtures[0].facts);
facts.pr.baseRef = 'main';
facts.issue.ancestors[0].criterionIds = ['E1'];
facts.issue.body = facts.issue.body.replace('## Touches\nsrc', '## Touches\n- src\n- lands epic/3');
facts.issue.subIssueCount = 0;
facts.gate = { ...gate, epicState: 'open', epicPlan: null, openEpicPrs: null, epicBranchExists: true, ownerExceptions: [] };
const config = { ...await loadConfig({ root: ROOT }), legacyEpics: [3] };
const metadata = evaluateMetadata(facts, config);
const exceptionFailure = metadata.failures.find((failure) => failure.kind === 'owner-exceptions');
assert.ok(exceptionFailure);
const safeFile = { filename: 'src/a.js', previousFilename: null, status: 'modified', additions: 1, deletions: 0, patch: '+x' };
const guardedFacts = { eventName: 'pull_request', author: 'wimdotgg-agent[bot]', validLabels: [], pair: null,
  files: [safeFile], changedFiles: 1, pr: { number: 7, headSha: HEAD } };
const size = evaluateSize(guardedFacts, config, { exception: null, prUrl: PR_URL });
const integrity = evaluateIntegrity(guardedFacts, config, { exception: null, prUrl: PR_URL });
assert.deepEqual([size.conclusion, integrity.conclusion], ['pass', 'pass']);
assert.match(exceptionFailure.next, /size and integrity refusals of the same Gate result give the exact values/);
show('owner-exceptions: same result has no size or integrity refusal', exceptionFailure);
console.log(`same-result size=${size.conclusion}; integrity=${integrity.conclusion}`);

// Closing a task as not planned and editing the Epic body starts no gate-signal event.
const landing = evaluateLanding({ landing: { epic: 3, task: null }, prUrl: PR_URL,
  descendants: [{ number: 5, title: 'Dropped task', url: 'https://github.com/wimdotgg/groundwork/issues/5',
    state: 'closed', stateReason: 'not_planned', subIssueCount: 0 }], readError: null, epicBody: '## Decisions\n', pr: { body: '' }, template: '' });
assert.equal(landing.failures[0].kind, 'landing-open-task');
assert.ok(!landing.failures[0].next.includes(RERUN_STEP));
show('landing-open-task: close-as-not-planned repair has no rerun', landing.failures[0]);

// The plan repair names a merge but not the owner approval required for that plan PR.
const planFailure = errorToFailure('Landing requires docs/plans/3.md as a file at the head SHA', {
  pr: { number: 7 }, pair: { kind: 'landing', epic: 3 }, gate,
});
assert.equal(planFailure.kind, 'landing-plan');
assert.doesNotMatch(planFailure.next, /approv/i);
const planNeeds = neededApprovals({ kind: 'child', pair: { kind: 'plan' }, landing: null,
  files: [{ filename: 'docs/plans/3.md', previousFilename: null }], changedFiles: 1,
  codeowners: '', commitAuthors: ['agent'], updateType: undefined }, config);
assert.deepEqual(planNeeds, [{ kind: 'protected', item: 'docs/plans/3.md' }]);
show('landing-plan: owner approval omitted', planFailure);
console.log(`plan PR needs: ${JSON.stringify(planNeeds)}`);

const baseFailure = errorToFailure('Issue #5 belongs to an Epic; base must be `epic/3`, not `main`. Retarget with gh pr edit 7 --base epic/3', {
  pr: { number: 7, baseRef: 'main' }, issue: { number: 5, ancestors: [{ number: 3, type: 'Epic' }] }, pair: null,
  gate: { ...gate, epicBranchExists: true },
});
assert.match(baseFailure.what, /Retarget with gh pr edit/);
assert.match(baseFailure.next, /token\.mjs exec -- gh pr edit/);
show('base-branch: WHAT contains a forbidden bare gh repair', baseFailure);

console.log('\nverified: five guidance defects; all imported real evaluators');
