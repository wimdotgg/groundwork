import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../lib/config.mjs';
import { evaluate } from '../ci/pr-metadata.mjs';
import { BASES, factsFor, merge, quotedMajorCase, shaOnlyCase, trailerCases, withDefaults } from '../ci/pr-metadata.test.mjs';
import { ERROR_ROWS, errorToFailure, evaluateMetadata, matchErrorRow } from './metadata.mjs';
import { RERUN_STEP } from './guidance.mjs';

const configRoot = fileURLToPath(new URL('../lib/fixtures/config-root/', import.meta.url));
const cases = JSON.parse(await readFile(new URL('../ci/fixtures/pr-metadata.json', import.meta.url), 'utf8'));
const config = await loadConfig({ root: configRoot });

function withGate(facts) {
  const repo = facts.repo || 'wimdotgg/groundwork';
  return { ...facts, gate: {
    prUrl: `https://github.com/${repo}/pull/${facts.pr?.number ?? 7}`,
    issueUrl: facts.issue ? `https://github.com/${repo}/issues/${facts.issue.number}` : null,
  } };
}

test('AC1, AC6: all fixtures and BASES pairs match legacy and every error has a row', async () => {
  const entries = [
    ...cases.filter((entry) => !entry.expected?.throws),
    ...Object.entries(BASES).map(([name, entry]) => ({ description: `BASES.${name}`, ...entry })),
  ];
  for (const raw of entries) {
    const entry = raw.base ? merge(structuredClone(BASES[raw.base]), { ...raw.overrides, description: raw.description }) : raw;
    const facts = await factsFor(structuredClone(entry));
    const legacy = evaluate(facts, config);
    const gate = evaluateMetadata(withGate(facts), config);
    assert.equal(gate.name, 'metadata', entry.description);
    assert.equal(gate.conclusion, legacy.conclusion, entry.description);
    assert.deepEqual(gate.failures.map((failure) => failure.what), legacy.errors, entry.description);
    assert.deepEqual(gate.warnings, legacy.warnings, entry.description);
    assert.equal(gate.details, legacy.details, entry.description);
    assert.deepEqual(gate.actions, legacy.actions, entry.description);
    for (const error of legacy.errors) assert.ok(matchErrorRow(error), `unmatched error in ${entry.description}: ${error}`);
  }
});

test('AC1: errorToFailure fails closed without a PR URL and keeps unmatched errors', () => {
  const facts = withGate(structuredClone(BASES.standalone.facts));
  const failure = errorToFailure('Unmatched synthetic check failure', facts);
  assert.equal(failure.kind, 'metadata-error');
  assert.equal(failure.what, 'Unmatched synthetic check failure');
  const fork = { ...facts, pr: { ...facts.pr, headRepo: 'fork/groundwork' } };
  assert.match(errorToFailure('`no-issue` must be re-applied after new commits or a reopen', fork).next, /that closes an issue with `Closes #N`/);
  assert.equal(errorToFailure('Issue #5 is not open', facts).item, facts.gate.issueUrl);
  assert.equal(errorToFailure('## Evidence section is missing', facts).item, facts.gate.prUrl);
  assert.deepEqual(evaluateMetadata(withGate(structuredClone(BASES.landing.facts)), config).landing, { epic: 3, task: null });
  assert.throws(() => errorToFailure('failure', { ...facts, gate: {} }), TypeError);
  assert.throws(() => evaluateMetadata({ ...facts, gate: { prUrl: '' } }, config), TypeError);
});

test('AC4: Gate keeps existing issue body and Serves validation', async () => {
  const entry = cases.find((candidate) => candidate.description === 'standalone: valid size:S task targeting main -> pass');
  const facts = await factsFor(structuredClone(entry));
  facts.issue.body = facts.issue.body.replace('## Acceptance criteria', '## Criteria');
  const gate = evaluateMetadata(withGate(facts), config);
  assert.equal(gate.conclusion, 'fail');
  assert.ok(gate.failures.some((failure) => failure.kind === 'issue-body'));
});

test('AC5: both evaluators judge every trailer case alike', () => {
  const fixture = (description) => cases.find((candidate) => candidate.description === description);
  const grouped = fixture('dependabot exemption: grouped minor and patch updates -> pass').facts;
  const foreign = fixture('dependabot commits: a human commit among them -> exemption refused, fail');
  const inputs = [quotedMajorCase(), shaOnlyCase(), ...trailerCases].map(([description, title, body, commitMessages, expected]) => {
    const facts = withDefaults(structuredClone(grouped), ['minor']);
    Object.assign(facts.pr, { title, body });
    return [description, { ...facts, commitMessages }, expected === 'major' ? 'fail' : 'pass'];
  });
  inputs.push(['foreign author', withDefaults(structuredClone(foreign.facts), foreign.commitTypes), 'fail']);
  for (const [description, facts, conclusion] of inputs) {
    const legacy = evaluate(facts, config);
    const gate = evaluateMetadata(withGate(facts), config);
    assert.deepEqual([legacy.conclusion, gate.conclusion], [conclusion, conclusion], description);
    assert.deepEqual(gate.failures.map((failure) => failure.what), legacy.errors, description);
    assert.equal(gate.details, legacy.details, description);
  }
});

test('AC4: NEXT gives the acceptance repair for an Epic child and a parentless task', async () => {
  const child = await factsFor(structuredClone(BASES.child));
  child.issue.ancestors[0].validLabels = [];
  const childFailure = evaluateMetadata(withGate(child), config).failures.find((failure) => failure.kind === 'issue-acceptance');
  assert.match(childFailure.next, /owner to apply the accepted label to Epic #3/);

  const standalone = await factsFor(structuredClone(BASES.standalone));
  standalone.issue.validLabels = [];
  const taskFailure = evaluateMetadata(withGate(standalone), config).failures.find((failure) => failure.kind === 'issue-acceptance');
  assert.match(taskFailure.next, /exactly one of size:S or size:M/);
  standalone.issue.ancestors = [{ number: 4, type: 'Feature', validLabels: [] }];
  const orphan = evaluateMetadata(withGate(standalone), config).failures.find((failure) => failure.kind === 'issue-acceptance');
  assert.match(orphan.next, /accepted Epic ancestor, or remove its parent\. Re-run/);
  Object.assign(standalone.issue, { type: 'Epic', ancestors: [] });
  const closedEpic = evaluateMetadata(withGate(standalone), config).failures.find((failure) => failure.kind === 'issue-acceptance');
  assert.equal(closedEpic.next, 'Edit the PR body to close a task issue instead of the Epic.');
  const landing = structuredClone(BASES.landing.facts);
  landing.pr.baseRef = 'dev';
  const pairBase = evaluateMetadata(withGate(landing), config).failures.find((failure) => failure.kind === 'pair-base');
  assert.match(pairBase.next, /gh pr edit 7 --base main`/);
});

// [error, kind, distinctive part of NEXT]
const ERROR_CASES = [
  ['Repository ref could not be read', 'unreadable-fact', RERUN_STEP],
  ['The event carries no pull request', 'missing-pr', 'pull_request event'],
  ['no-issue does not apply to PRs from another repository', 'no-issue', 'from a branch in this repository that closes an issue'],
  ['`no-issue` must be re-applied after new commits or a reopen', 'no-issue', 'owner to re-apply'],
  ['no-issue predates the head commit; the owner must re-apply it after the latest push', 'no-issue', 'owner to re-apply'],
  ['Dependabot exemption refused: no commits were read', 'dependabot-exemption', 'open Chore issue'],
  ['Dependabot update refused: major', 'dependabot-exemption', 'open Chore issue'],
  ['No closing reference: the body needs exactly one `Closes #N`', 'closing-ref', 'exactly one `Closes #N`'],
  ['2 closing references found: exactly one is allowed', 'closing-ref', 'exactly one `Closes #N`'],
  ['Closing reference #5 points to `a/b`, not this repository', 'closing-ref', 'exactly one `Closes #N`'],
  ['Issue #5 was not found in this repository', 'closing-ref', 'exactly one `Closes #N`'],
  ['Issue #5 is not open', 'issue-closed', 'Reopen issue #5'],
  ['Issue #5 has no issue type', 'issue-type', 'gh issue edit 5 --type <Feature|Bug|Chore|Spike>'],
  ['Issue #5 has unsupported type `Task`', 'issue-type', 'gh issue edit 5 --type'],
  ['Issue #5 is marked needs-format', 'issue-format', 'required headings'],
  ['Issue #5 body is invalid: `x`', 'issue-body', 'body error'],
  ['Issue #5 was authored by `x`, not a trusted account', 'issue-author', 'trusted author'],
  ['Issue #5 has no ancestor epic with a valid accepted label', 'issue-acceptance', 'exactly one of size:S'],
  ['Issue #5 is blocked by open #9', 'issue-blocked', 'close the open blocker issues named in WHAT. Re-run'],
  ['Issue #5 has no Epic ancestor; the PR base must be main', 'base-branch', 'gh pr edit 7 --base main'],
  ['Issue #5 belongs to an Epic; base must be `epic/3`', 'base-branch', 'node scripts/agent/token.mjs exec -- gh pr edit 7 --base'],
  ['A Dependabot PR must close a Chore issue; #5 is `Bug`', 'dependabot-issue', 'instead of the current issue'],
  ['Branch `x` must be `issue/5`', 'branch-name', 'from branch `issue/5`'],
  ['Head repository `a/b` must be this repository: forks are not accepted', 'fork-head', 'containing the same commits'],
  ['Title `x` is not a Conventional Commit', 'pr-title', 'type(optional-scope): summary'],
  ['Title `fix: closes #1` contains a closing keyword: remove it', 'pr-title', 'Remove the closing keyword'],
  ['Title `x` does not match issue type Epic: use none (a PR cannot close this type)', 'pr-title', 'close a task issue'],
  ['Title `x` does not match issue type Bug: use fix', 'pr-title', 'named after `use`'],
  ['## Evidence section is missing', 'evidence', 'Add ## Evidence'],
  ['## Evidence table has no column whose header starts with `Evidence`', 'evidence', 'header of the proof column'],
  ['## Evidence has no evidence for AC1', 'evidence', 'table row for each'],
  ['## State section is missing', 'state-section', 'state-section.md with a numeric checkpoint'],
  ['## State still contains template placeholders: `<time>`', 'state-section', 'state-section.md with a numeric checkpoint'],
  ['## State lists AC1 as proven without evidence in ## Evidence', 'state-section', 'from Proven to Unproven'],
  ['## State has missing or empty fields: `next`', 'state-section', 'numeric checkpoint in the ## State heading'],
  ['Spike PR must add exactly one file', 'spike-files', 'only change, then push'],
  ['Sync merge was not measured; rerun the validator', 'sync-unread', RERUN_STEP],
  ['Sync changed non-conflicted `a`: move your edit', 'sync-conflict', 'Do what WHAT says, then push'],
  ['Sync conflict `a` is undeclared', 'sync-conflict', 'title or body as WHAT says'],
  ['Sync conflict resolutions have 401 lines over limit 400', 'sync-limit', 'below the limit'],
  ['Sync has 21 conflicted files over limit 20', 'sync-limit', 'below the limit'],
  ['Landing merged child PRs were not read; rerun the check', 'landing-unread', RERUN_STEP],
  ['Landing requires docs/plans/3.md as a file at the head SHA', 'landing-plan', 'Merge the plan/3 PR into epic/3'],
  ['Landing title `x` ranks below highest child PR #1', 'landing-title', 'title or body as WHAT says'],
  ['Child PR #1 title `x` is not a Conventional Commit', 'child-title', 'child PR title'],
  ['Landing Release notes line `x` is refused', 'landing-message', 'title or body as WHAT says'],
  ['Landing body repeats ## Release notes', 'landing-message', 'title or body as WHAT says'],
  ['Landing title or body contains commit override markers', 'landing-message', 'title or body as WHAT says'],
  ['Landing title or Release notes contains a closing keyword', 'landing-message', 'title or body as WHAT says'],
  ['Pair base must be `main`', 'pair-base', 'gh pr edit 7 --base'],
  ['Pair body contains a closing keyword', 'pair-closing', 'Epic: #E'],
  ['Pair body needs exactly one line `Epic: #3`', 'pair-body', 'exactly one visible line'],
  ['Plan PR must add or modify only docs/plans/3.md', 'plan-files', 'only changed file'],
  ['Epic #3 was not found; create it', 'epic-missing', 'Fix the head branch so that it names an existing Epic'],
  ['Epic #3 is not open; reopen it before merging this pair', 'epic-closed', 'reopen Epic #3'],
  ['Issue #3 must have type Epic; correct its type', 'epic-type', 'gh issue edit 3 --type Epic'],
  ['Epic #3 was authored by `x`', 'epic-author', 'recreate the Epic'],
  ['Epic #3 needs its own valid accepted label, applied by the owner', 'epic-acceptance', 'accepted label to Epic #3'],
  ['Epic #3 body is invalid: `x`', 'epic-body', 'Edit Epic #3'],
];

test('AC4: every error form reaches its own kind and repair', () => {
  for (const [error, kind, next] of ERROR_CASES) {
    const facts = withGate(structuredClone(BASES.standalone.facts));
    facts.pair = { kind: 'plan', epic: 3 };
    if (kind === 'base-branch') delete facts.pair;
    const failure = errorToFailure(error, facts);
    assert.equal(failure.kind, kind, error);
    assert.ok(failure.next.includes(next), `${error}: ${failure.next}`);
  }
  assert.equal(new Set(ERROR_CASES.map(([error]) => matchErrorRow(error))).size, ERROR_ROWS.length);
});
