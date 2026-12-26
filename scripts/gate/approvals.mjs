import { sameLogin } from '../lib/trust.mjs';
import { gateResult } from './evaluate.mjs';
import { isList, isNullOr, isSha, isText, isTime, requirePrUrl } from './facts.mjs';
import { RERUN_STEP, createFailure, quote } from './guidance.mjs';

const NAME = 'approvals';
// Probe-dependent (A7): not observed yet whether an approval may survive a clean base update, so none does.
const CLEAN_BASE_UPDATE_KEEPS_EVIDENCE = false;
// Probe-dependent (A9): not observed yet whether an approval may survive a base change, so none does.
const BASE_CHANGE_KEEPS_EVIDENCE = false;
const UNDECIDED_STATES = ['COMMENTED', 'PENDING'];
const UNREAD = {
  why: 'The reviews, head, accounts, author, base updates or last base change could not be read, and Gate never passes on missing evidence.',
  next: RERUN_STEP,
};

const NEEDED_KINDS = ['protected', 'adoption', 'major-update', 'size', 'integrity'];
const isNeeded = (entry) => NEEDED_KINDS.includes(entry?.kind) && isText(entry.item);
const isReview = (review) => ['author', 'state', 'commitId'].every((key) => isNullOr(review?.[key], isText));

// Reviews submitted at the same time cannot be ordered, so all of them are returned.
function newestDecisions(reviews, owner) {
  const decisions = reviews.filter((review) => sameLogin(review.author, owner) && !UNDECIDED_STATES.includes(review.state));
  // An unreadable time could belong to the newest review, so then the reviews are unread (null).
  if (!decisions.every((review) => isTime(review.submittedAt))) return null;
  const newest = Math.max(...decisions.map((review) => Date.parse(review.submittedAt)));
  return decisions.filter((review) => Date.parse(review.submittedAt) === newest);
}

function approveStep(prUrl, headSha) {
  return `Owner: open ${prUrl}/files and submit Review changes, Approve, on head ${quote(headSha)}.`;
}

function decisionProblem(decision, { headSha, cleanBaseUpdateFrom, baseChangedAt }, keeps) {
  if (decision.state !== 'APPROVED') return `The newest owner review is ${quote(decision.state)}, which voids any earlier approval.`;
  if (!keeps.baseChange && baseChangedAt !== null && Date.parse(decision.submittedAt) <= Date.parse(baseChangedAt)) {
    return `The owner approved before the base of this PR changed at ${quote(baseChangedAt)}.`;
  }
  const keptShas = keeps.cleanBaseUpdate ? cleanBaseUpdateFrom : [];
  if (decision.commitId === headSha || keptShas.includes(decision.commitId)) return null;
  const rule = keeps.cleanBaseUpdate ? 'Only a clean base update keeps an approval.' : 'Every update, a clean base update included, needs a new approval.';
  return `The owner approved ${quote(decision.commitId)}, not the current head. ${rule}`;
}

// An approval covers the whole PR, so one reason applies to every needed item.
function refusal(input, keeps) {
  const { pr, prUrl, headSha, reviews, owner, agent, cleanBaseUpdateFrom, baseChangedAt } = input;
  if (!isSha(headSha) || ![pr?.author, owner, agent].every(isText) || !isList(reviews, isReview)) return UNREAD;
  // A null base change says the base never changed.
  if (!isNullOr(baseChangedAt, isTime) || (keeps.cleanBaseUpdate && !isList(cleanBaseUpdateFrom, isSha))) return UNREAD;
  if (sameLogin(owner, agent)) {
    return {
      why: 'The owner and agent accounts are the same login, so the agent could approve itself.',
      next: 'Owner: set accounts.owner and accounts.agent in .github/groundwork/config.json to different logins.',
    };
  }
  if (sameLogin(pr.author, owner)) {
    return { why: 'The PR author is the owner, and a self-approval does not count.', next: `Have the agent account open this change as a new PR in place of ${prUrl}.` };
  }
  const decisions = newestDecisions(reviews, owner);
  if (!decisions) return UNREAD;
  const next = approveStep(prUrl, headSha);
  if (decisions.length === 0) return { why: 'No approval by the owner is recorded; reviews by other accounts do not count.', next };
  const why = decisions.map((decision) => decisionProblem(decision, input, keeps)).find(Boolean);
  return why ? { why, next } : null;
}

export function evaluateApprovals(input, cleanBaseUpdateKeepsEvidence = CLEAN_BASE_UPDATE_KEEPS_EVIDENCE, baseChangeKeepsEvidence = BASE_CHANGE_KEEPS_EVIDENCE) {
  const { needed, prUrl } = input;
  requirePrUrl(prUrl, 'evaluateApprovals');
  if (!isList(needed, isNeeded)) {
    const what = 'The items that need owner approval are unknown';
    return gateResult(NAME, { failures: [createFailure({ kind: 'approval-unread', what, ...UNREAD, item: prUrl })] });
  }
  const reason = refusal(input, { cleanBaseUpdate: cleanBaseUpdateKeepsEvidence === true, baseChange: baseChangeKeepsEvidence === true });
  const failures = reason ? needed.map(({ kind, item }) => createFailure({
    kind: `approval-${kind}`, what: `No current owner approval for ${kind} ${quote(item)}`, ...reason, item: prUrl,
  })) : [];
  return gateResult(NAME, { failures, details: `${needed.length} items need owner approval.` });
}
