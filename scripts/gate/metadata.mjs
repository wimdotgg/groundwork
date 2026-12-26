import { evaluate } from '../ci/pr-metadata.mjs';
import { gateResult } from './evaluate.mjs';
import { sameLogin } from '../lib/trust.mjs';
import { RERUN_STEP, createFailure } from './guidance.mjs';

const MERGE_GROUP_EVENT = 'merge_group';
const EPIC_HEAD = /^epic\/([1-9]\d*)$/;
const ISSUE_KINDS = new Set([
  'issue-closed', 'issue-type', 'issue-format', 'issue-body', 'issue-author',
  'issue-acceptance', 'issue-blocked', 'epic-missing', 'epic-closed',
  'epic-type', 'epic-author', 'epic-acceptance', 'epic-body',
]);

const numberOr = (value, fallback) => (Number.isInteger(value) ? value : fallback);
const prNumber = (facts) => numberOr(facts.pr?.number, 'N');
const issueNumber = (facts) => numberOr(facts.issue?.number, 'N');
const rerun = () => RERUN_STEP;
const thenRerun = (sentence) => `${sentence} ${RERUN_STEP}`;
const followWhat = () => 'Do what WHAT says, then push.';
const editWhat = () => 'Edit the PR title or body as WHAT says.';
const pairEpic = (facts) => numberOr(facts.pair?.epic, 'E');
const EVIDENCE_WHY = 'Every acceptance criterion needs substantive evidence.';
const STATE_WHY = 'A ready PR needs a complete State section supported by evidence.';
const CHECKPOINT = '`node scripts/agent/token.mjs exec -- node scripts/agent/checkpoint.mjs --session <id>`';
const TITLE_WHY = 'The squash title must be a Conventional Commit that fits the linked issue.';
const FORK_NEXT = 'Open a replacement PR from a branch in this repository that closes an issue with `Closes #N`.';

function expectedBase(facts) {
  if (facts.issue?.ancestors.length === 0) return 'main';
  return facts.expectedBase || 'main';
}

function retarget(facts) {
  const pairBase = facts.pair?.kind === 'landing' ? 'main' : `epic/${numberOr(facts.pair?.epic, 'E')}`;
  const base = facts.pair ? pairBase : expectedBase(facts);
  return `Run \`node scripts/agent/token.mjs exec -- gh pr edit ${prNumber(facts)} --base ${base}\`.`;
}

function acceptanceNext(facts) {
  if (facts.issue?.type === 'Epic') return 'Edit the PR body to close a task issue instead of the Epic.';
  const ancestors = facts.issue?.ancestors ?? [];
  const epic = ancestors.find((ancestor) => ancestor.type === 'Epic');
  if (epic) return thenRerun(`Ask the owner to apply the accepted label to Epic #${epic.number}.`);
  if (ancestors.length > 0) return thenRerun(`Give issue #${issueNumber(facts)} an accepted Epic ancestor, or remove its parent.`);
  return thenRerun(`Edit issue #${issueNumber(facts)} so it has exactly one of size:S or size:M, no size:L, and no sub-issues.`);
}

/** Rows are [legacy error pattern, kind, why, concrete repair]. */
export const ERROR_ROWS = [
  [/could not be read$/, 'unreadable-fact', 'A required repository fact could not be read, so Gate fails closed.', rerun],
  [/^The event carries no pull request/, 'missing-pr', 'Metadata checks require pull request facts.',
    () => 'Run Gate from a pull_request event that carries pull request facts.'],
  [/^no-issue does not apply/, 'no-issue', 'The no-issue exemption never covers a PR from another repository.',
    () => FORK_NEXT],
  [/^`no-issue` must be re-applied|^no-issue predates/, 'no-issue',
    'The no-issue exemption must be valid for this repository and current head.',
    (facts) => (sameLogin(facts.pr?.headRepo, facts.repo) ? 'Ask the owner to re-apply no-issue to this PR after its latest push or reopen.' : FORK_NEXT)],
  [/^Dependabot (?:exemption|update) refused:/, 'dependabot-exemption',
    'Only dependabot[bot] minor or patch updates with valid trailers receive the exemption.',
    () => 'Edit the PR body to add one `Closes #N` for an open Chore issue.'],
  [/^No closing reference:|^\d+ closing references found:|^Closing reference #\d+ points to|^Issue #\d+ was not found/, 'closing-ref',
    'An ordinary PR must close exactly one open issue in this repository.',
    () => 'Edit the PR body to contain exactly one `Closes #N` for an open issue in this repository.'],
  [/^Issue #\d+ is not open$/, 'issue-closed', 'A PR cannot close an issue that is already closed.',
    (facts) => thenRerun(`Reopen issue #${issueNumber(facts)}, or change the PR to close an open issue.`)],
  [/^Issue #\d+ (?:has no issue type|has unsupported type)/, 'issue-type',
    'The linked issue needs a supported type that matches its work.',
    (facts) => thenRerun(`Run \`node scripts/agent/token.mjs exec -- gh issue edit ${issueNumber(facts)} --type <Feature|Bug|Chore|Spike>\` with the type that matches the work.`)],
  [/^Issue #\d+ is marked needs-format$/, 'issue-format', 'The linked issue has failed format validation.',
    (facts) => thenRerun(`Edit issue #${issueNumber(facts)} to satisfy its required headings and observable criteria.`)],
  [/^Issue #\d+ body is invalid:/, 'issue-body', 'The linked issue body violates the existing issue contract.',
    (facts) => thenRerun(`Edit issue #${issueNumber(facts)} to fix the exact body error quoted in WHAT.`)],
  [/^Issue #\d+ was authored by /, 'issue-author', 'Only trusted issues authorize repository changes.',
    () => 'Ask a trusted author to recreate the report as an issue, then reference that issue in the PR body.'],
  [/^Issue #\d+ has no ancestor epic/, 'issue-acceptance',
    'The linked issue has not met the acceptance rule for its place in the hierarchy.', acceptanceNext],
  [/^Issue #\d+ is blocked by open /, 'issue-blocked', 'Open blockers prevent this task from landing.',
    () => thenRerun('Finish and close the open blocker issues named in WHAT.')],
  [/^Issue #\d+ (?:has no Epic ancestor|belongs to an Epic)/, 'base-branch',
    'The PR base does not match the issue hierarchy.', retarget],
  [/^A Dependabot PR must close/, 'dependabot-issue', 'A non-exempt Dependabot PR must trace to a Chore issue.',
    () => 'Edit the PR body to close an open Chore issue instead of the current issue.'],
  [/^Branch `[^`]+` must be /, 'branch-name', 'The head branch must match the linked issue.',
    (facts) => `Open a replacement PR from branch \`issue/${issueNumber(facts)}\` containing the same commits.`],
  [/^Head repository /, 'fork-head', 'Groundwork does not accept fork heads for trusted branch claims.',
    () => 'Open a replacement PR from a branch in this repository containing the same commits.'],
  [/^Title .* is not a Conventional Commit$/, 'pr-title', TITLE_WHY,
    () => 'Rewrite the PR title as type(optional-scope): summary using the linked issue type.'],
  [/^Title .* contains a closing keyword: remove it$/, 'pr-title', TITLE_WHY,
    () => 'Remove the closing keyword from the PR title.'],
  [/^Title .* use none \(a PR cannot close this type\)$/, 'pr-title', TITLE_WHY,
    () => 'Edit the PR body to close a task issue instead.'],
  [/^Title .* does not match issue type/, 'pr-title', TITLE_WHY,
    () => 'Set the PR title to the exact type and scope named after `use` in WHAT.'],
  [/^## Evidence section is missing/, 'evidence', EVIDENCE_WHY,
    () => 'Add ## Evidence to the PR body with an `Evidence` column and a row per criterion; close any unclosed comment WHAT names.'],
  [/^## Evidence table has no column/, 'evidence', EVIDENCE_WHY,
    () => 'Start the header of the proof column in the ## Evidence table with `Evidence`.'],
  [/^## Evidence has no evidence for /, 'evidence', EVIDENCE_WHY,
    () => 'Add one substantive ## Evidence table row for each acceptance criterion named in WHAT.'],
  [/^## State (?:section is missing|still contains template placeholders)/, 'state-section', STATE_WHY,
    () => `Restore ## State in the PR body from .github/groundwork/templates/state-section.md with a numeric checkpoint, fill .artifacts/checkpoint.json, then run ${CHECKPOINT}.`],
  [/^## State lists .* as proven without evidence/, 'state-section', STATE_WHY,
    () => 'Add the ## Evidence row for each criterion named in WHAT, or move it from Proven to Unproven in ## State.'],
  [/^## State has missing or empty fields/, 'state-section', STATE_WHY,
    () => `Keep a numeric checkpoint in the ## State heading, give every State field a text value under "fields" and a "journal" in .artifacts/checkpoint.json, then run ${CHECKPOINT}.`],
  [/^Spike PR must add/, 'spike-files', 'A Spike delivers exactly one decision record.',
    () => 'Make the single docs/decisions/N-<slug>.md addition named in WHAT the only change, then push.'],
  [/^Sync merge was not measured/, 'sync-unread', 'The sync merge could not be measured.', rerun],
  [/^Sync changed non-conflicted /, 'sync-conflict', 'The sync branch or its conflict declarations need repair.', followWhat],
  [/^Sync conflict `/, 'sync-conflict', 'The sync branch or its conflict declarations need repair.', editWhat],
  [/^Sync (?:conflict resolutions |has )/, 'sync-limit', 'The sync conflict resolutions exceed a size limit.',
    () => 'Reduce the conflict resolutions below the limit named in WHAT, or split the Epic work, then push.'],
  [/^Landing merged child PRs were not read/, 'landing-unread', 'Merged child PRs could not be read.', rerun],
  [/^Landing requires /, 'landing-plan', 'An Epic landing needs its plan file at the head SHA.',
    (facts) => `Merge the plan/${pairEpic(facts)} PR into epic/${pairEpic(facts)}.`],
  [/^Landing title `/, 'landing-title', 'The landing title must represent every merged child.', editWhat],
  [/^Child PR #/, 'child-title', 'Every merged child title must be a Conventional Commit.',
    () => thenRerun('Set the child PR title named in WHAT to a Conventional Commit, and update the landing title if its rank changes.')],
  [/^Landing (?:Release notes |body repeats|title or body|title or Release notes)/, 'landing-message',
    'The landing title and Release notes become the commit on main.', editWhat],
  [/^Pair base /, 'pair-base', 'The Epic pair targets the wrong base.', retarget],
  [/^Pair body contains a closing keyword/, 'pair-closing', 'A pair PR must not close its Epic automatically.',
    () => 'Remove the closing keyword from the PR body and use the required `Epic: #E` line.'],
  [/^Pair body needs exactly one line/, 'pair-body', 'The pair needs one visible Epic reference.',
    (facts) => `Edit the PR body to contain exactly one visible line \`Epic: #${numberOr(facts.pair?.epic, 'E')}\`.`],
  [/^Plan PR must/, 'plan-files', 'A plan PR may change only its Epic plan file.',
    (facts) => `Make docs/plans/${pairEpic(facts)}.md the only changed file, added or modified, then push.`],
  [/^Epic #\d+ was not found/, 'epic-missing', 'The head branch names no existing Epic.',
    () => 'Fix the head branch so that it names an existing Epic, in a replacement PR.'],
  [/^Epic #\d+ is not open/, 'epic-closed', 'A closed Epic cannot accept pair work.',
    (facts) => thenRerun(`Ask the owner to reopen Epic #${pairEpic(facts)}.`)],
  [/^Issue #\d+ must have type Epic/, 'epic-type', 'The pair must reference an Epic issue.',
    (facts) => thenRerun(`Run \`node scripts/agent/token.mjs exec -- gh issue edit ${pairEpic(facts)} --type Epic\`.`)],
  [/^Epic #\d+ was authored/, 'epic-author', 'Only a trusted Epic authorizes pair work.',
    () => 'Ask a trusted author to recreate the Epic, then correct the pair head branch.'],
  [/^Epic #\d+ needs its own valid accepted label/, 'epic-acceptance', 'The Epic itself needs owner acceptance.',
    (facts) => thenRerun(`Ask the owner to apply the accepted label to Epic #${pairEpic(facts)}.`)],
  [/^Epic #\d+ body is invalid/, 'epic-body', 'The Epic body violates the issue contract.',
    (facts) => thenRerun(`Edit Epic #${pairEpic(facts)} to fix the exact body error quoted in WHAT.`)],
];

export function matchErrorRow(error) {
  return ERROR_ROWS.find(([pattern]) => pattern.test(error)) ?? null;
}

function requiredPrUrl(facts) {
  const prUrl = facts.gate?.prUrl;
  if (typeof prUrl !== 'string' || prUrl.trim() === '') {
    throw new TypeError('evaluateMetadata requires facts.gate.prUrl');
  }
  return prUrl;
}

function itemForError(kind, facts, prUrl) {
  const issueUrl = facts.gate?.issueUrl;
  return ISSUE_KINDS.has(kind) && typeof issueUrl === 'string' && issueUrl.trim() !== '' ? issueUrl : prUrl;
}

export function errorToFailure(error, facts) {
  const prUrl = requiredPrUrl(facts);
  const row = matchErrorRow(error);
  if (!row) {
    return createFailure({ kind: 'metadata-error', what: error,
      why: 'PR metadata failed a required Gate rule.',
      next: thenRerun('Repair the metadata error in WHAT on the PR or its linked issue.'), item: prUrl });
  }
  const [, kind, why, next] = row;
  return createFailure({ kind, what: error, why, next: next(facts), item: itemForError(kind, facts, prUrl) });
}

function resolveLanding(facts) {
  const match = EPIC_HEAD.exec(facts.pr?.headRef ?? '');
  return match ? { epic: Number(match[1]), task: null } : null;
}

export function evaluateMetadata(facts, config) {
  if (facts.eventName === MERGE_GROUP_EVENT) {
    return { name: 'metadata', conclusion: 'skip', failures: [], warnings: [], details: '', actions: [], landing: null };
  }
  requiredPrUrl(facts);
  const legacy = evaluate(facts, config);
  const failures = legacy.errors.map((error) => errorToFailure(error, facts));
  const result = gateResult('metadata', { failures, warnings: legacy.warnings, details: legacy.details });
  return { ...result, actions: legacy.actions, landing: resolveLanding(facts) };
}
