// The step `dependency` of the sweep (spec 10.2, #405): it opens the Chore issue of a Dependabot PR and links it. Merging and updating stay with lanes.mjs.
import { dependabotCommitsAreTrusted, dependabotUpdateType, loadCommitFacts } from '../ci/pr-metadata.mjs';
import { resolveIssueType } from '../lib/issue-model.mjs';
import { addMarker, findClosingRefs, hasMarker } from '../lib/markdown.mjs';
import { isTrustedAuthor, sameLogin } from '../lib/trust.mjs';
import { isList, isNullOr, isText } from './facts.mjs';
import { get, pathOf } from './lanes.mjs';
import { readPull, saveComment } from './post.mjs';
import { readOpenPulls } from './read-pr.mjs';

const DEPENDABOT = 'dependabot[bot]';
const MAX_BODY_LENGTH = 65535;
export const CONFLICT_ADVICE = { why: 'Dependabot rebuilds a branch that only it wrote to, and a commit by a session would end that.',
  next: 'Wait for Dependabot to rebuild the branch. If anyone else wrote to it, ask the owner to comment `@dependabot recreate`' };
const MARKED = /<!-- groundwork:dependency-pr-([1-9]\d{0,14}) -->/;
const NOTICE = 'dependency-closed';
const CLASSES = ['patch', 'minor', 'major'];
// What a mention elsewhere leaves in a timeline. Anything else by another account counts as work on the issue.
const PASSIVE_EVENTS = ['cross-referenced', 'mentioned', 'subscribed'];
const markerOf = (number) => `dependency-pr-${number}`;

export const isDependabotPull = ({ user }) => sameLogin(user?.login, DEPENDABOT);

/** The one issue a PR closes. The body holds release notes of strangers, so a reference in it counts only when its issue names the PR. */
export async function readLink(context, { number: pull, body }) {
  const { config, repo, keeper } = context;
  const refs = findClosingRefs(body ?? '');
  if (refs.length === 0) return { issue: null };
  const [{ owner, repo: name, number }] = refs;
  if (refs.length > 1 || (owner !== null && !sameLogin(`${owner}/${name}`, `${repo.owner}/${repo.repo}`))) return { reason: 'its text does not close exactly one issue of this repository' };
  const issue = await get(context, 'issues/{number}', { number });
  if (issue?.state !== 'open') return { reason: `issue #${number} is closed: reopen it, or close the PR` };
  const isTrusted = sameLogin(issue.user?.login, keeper) || isTrustedAuthor({ login: issue.user?.login, kind: 'issue' }, config);
  const isChore = !issue.pull_request && resolveIssueType(issue, config) === 'Chore' && new RegExp(`\\bPR #${pull}\\b`).test(issue.body ?? '');
  return isTrusted && isChore ? { issue: number } : { reason: `#${number}, which it closes, is no Chore issue of a trusted author that names PR #${pull}` };
}

const readIssues = (context, state) => context.client.paginate(pathOf(context, 'issues'), { query: { creator: context.keeper, state } });
const isOwn = ({ keeper }, issue) => sameLogin(issue.user?.login, keeper) && !issue.pull_request;
const isOpenIssue = (issue) => Number.isSafeInteger(issue?.number) && issue.number > 0 && issue.state === 'open' && isText(issue.title)
  && isNullOr(issue.body, (body) => typeof body === 'string') && isText(issue.user?.login);

async function findIssue(context, number) {
  const own = (await readIssues(context, 'all')).filter((issue) => isOwn(context, issue) && hasMarker(issue.body ?? '', markerOf(number)));
  return own.find(({ state }) => state === 'open') ?? own[0];
}

export async function planIssue(context, { number, title, body, head }) {
  const { commitAuthors, commitMessages } = await loadCommitFacts(context.client, { ...context.repo, number, headRef: head.ref });
  if (!dependabotCommitsAreTrusted(commitAuthors, context.config)) return { reason: 'not every commit is proven to be Dependabot\'s, so the sweep links no issue to it' };
  const found = await findIssue(context, number);
  if (found) return found.state === 'open' ? { issue: found.number } : { reason: `its issue #${found.number} is closed: reopen it, or close the PR` };
  return { updateType: dependabotUpdateType(title, body ?? '', commitMessages) };
}

/** Nothing in it comes from the PR but its number and class. */
export function issueFor(number, updateType, { dependency }) {
  const pr = `PR #${number}`;
  const approval = dependency.majorApproval === 'off' ? '' : ' or a major update, or one whose class cannot be read,';
  const body = [
    `## Outcome\nThe dependency update of ${pr} is on \`main\`, or that PR is closed without a merge.`,
    '## Serves',
    `## Scope\nOnly what Dependabot changes in ${pr}. Class when this issue was opened: \`${updateType}\`${updateType === 'major' ? ' (also used when the class cannot be read)' : ''}.`,
    `## Touches\nThe files of ${pr}.`,
    `## Acceptance criteria\n- [ ] AC1 ${pr} is merged with a passed \`Gate\` on its last commit.`,
    `## Verification plan\nAC1: \`node scripts/agent/token.mjs exec -- gh pr view ${number} --json state,statusCheckRollup\``,
    '## Risk\nmedium: a dependency can change behaviour. Back-out: revert the merge.',
    `## Context\n- Do not claim this issue: the work is ${pr}.\n- Review: a second agent reviews the current head, for every class.\n`
      + `- Approval: the owner approves a change of protected files${approval} on the current head.\n- Merge: the sweep merges it once \`Gate\` has passed.`,
  ].join('\n\n');
  return { title: `build(deps): take the update of ${pr}`, body: addMarker(body, markerOf(number)), type: 'Chore', labels: ['size:S'] };
}

async function createIssue(context, number, updateType) {
  const { data } = await context.writer.request('POST', pathOf(context, 'issues'), { body: issueFor(number, updateType, context.config) });
  if (!Number.isSafeInteger(data?.number)) throw new Error('GitHub did not name the new issue');
  return data.number;
}

async function isUntouched(context, { number: issue, title, body }, number) {
  const text = body.replaceAll('\r\n', '\n');
  const isAsWritten = CLASSES.map((type) => issueFor(number, type, context.config)).some((written) => written.title === title && [written.body, written.body.trimEnd()].includes(text));
  if (!isAsWritten) return false;
  const timeline = await context.client.paginate(pathOf(context, 'issues/{number}/timeline', { number: issue }));
  // The keeper creates the issue with a label, so a timeline without any event was not read.
  if (!isList(timeline, (item) => isText(item?.event)) || timeline.length === 0) throw new Error(`the timeline of issue #${issue} is malformed`);
  return timeline.every(({ event, actor, user }) => PASSIVE_EVENTS.includes(event) || sameLogin((actor ?? user)?.login, context.keeper));
}

// Somebody may have pointed the replacement of a closed PR at the same issue. Read afresh, because act asks again before it closes.
async function findCloser(context, issue) {
  const own = `${context.repo.owner}/${context.repo.repo}`;
  const isIssue = ({ owner, repo, number }) => number === issue && (owner === null || sameLogin(`${owner}/${repo}`, own));
  const open = await readOpenPulls(context.client, context.repo);
  // A missing body would read as one that closes nothing; null is an empty one.
  const unread = open.find(({ body }) => body !== null && typeof body !== 'string');
  if (unread) throw new Error(`the body of open PR #${unread.number} cannot be read`);
  return open.find(({ body }) => findClosingRefs(body ?? '').some(isIssue));
}

// A comment without its text or author could be the keeper's own, and a second one would follow. The author is null for a removed account.
// The id is written to, so the comment has to name this issue.
async function findNotice(context, issue) {
  const comments = await context.client.paginate(pathOf(context, 'issues/{number}/comments', { number: issue }));
  const home = pathOf(context, 'issues/{number}', { number: issue }).toLowerCase();
  const isComment = (comment) => Number.isSafeInteger(comment?.id) && comment.id > 0 && isText(comment.issue_url) && comment.issue_url.toLowerCase().endsWith(home)
    && typeof comment.body === 'string' && isNullOr(comment.user, (user) => isText(user?.login));
  if (!isList(comments, isComment)) throw new Error(`the comments of issue #${issue} are malformed`);
  return comments.findLast(({ user, body }) => sameLogin(user?.login, context.keeper) && hasMarker(body, NOTICE));
}

async function keptReason(context, issue, number) {
  const closer = await findCloser(context, issue.number);
  if (closer) return `the open PR #${closer.number} closes it`;
  return await isUntouched(context, issue, number) ? null : `PR #${number} is closed, but somebody else worked on the issue`;
}

/** The first open issue of the keeper whose PR is closed, or the one of the PR `only`. */
export async function findLeftover(context, only) {
  const issues = await readIssues(context, 'open');
  if (!isList(issues, isOpenIssue)) throw new Error('the list of open issues is malformed');
  for (const issue of issues.filter((each) => isOwn(context, each))) {
    const number = Number(MARKED.exec(issue.body ?? '')?.[1]);
    if (!number || (only !== undefined && number !== only)) continue;
    const live = await readPull(context, number);
    if (live.state !== 'closed') continue;
    if (typeof live.merged !== 'boolean') throw new Error(`GitHub did not say whether PR #${number} was merged`);
    const reason = await keptReason(context, issue, number);
    if (!reason) return { live, plan: { leftover: issue.number, isMerged: live.merged, notice: await findNotice(context, issue.number) } };
    context.say(`issue #${issue.number} stays open: ${reason}`);
  }
  return null;
}

const noticeFor = (number, isMerged) => addMarker(`Closed by the sweep, because PR #${number} was ${isMerged ? 'merged' : 'closed without a merge'}.`, NOTICE);

/** Two writes. Between them the whole decision is made again, with the comment in it, so whatever moved keeps the issue open. */
async function closeLeftover(context, number, { leftover, isMerged, notice }) {
  const body = noticeFor(number, isMerged);
  await saveComment({ ...context, client: context.writer }, leftover, { own: notice, body });
  const now = (await findLeftover(context, number))?.plan;
  const isSame = now?.leftover === leftover && now.isMerged === isMerged && now.notice?.body.replaceAll('\r\n', '\n').trimEnd() === body.trimEnd();
  if (!isSame) throw new Error(`issue #${leftover}, its PR or the comment is not as expected after the comment, so the issue is not closed`);
  const reason = isMerged ? 'completed' : 'not_planned';
  await context.writer.request('PATCH', pathOf(context, 'issues/{number}', { number: leftover }), { body: { state: 'closed', state_reason: reason } });
  const closed = await get(context, 'issues/{number}', { number: leftover });
  if (closed?.number !== leftover || closed.state !== 'closed' || closed.state_reason !== reason) throw new Error(`GitHub does not show issue #${leftover} as closed with the reason ${reason}`);
  return `closed its issue #${leftover}`;
}

/** Repeating it is safe: a created issue is found again by its marker. */
export async function writeIssue(context, { number, body }, plan) {
  if (plan.leftover) return closeLeftover(context, number, plan);
  const issue = plan.issue ?? await createIssue(context, number, plan.updateType);
  // On top: below, an unclosed comment or fence of the old text would hide it.
  const linked = `Closes #${issue}\n\n${body ?? ''}`.slice(0, MAX_BODY_LENGTH);
  await context.writer.request('PATCH', pathOf(context, 'pulls/{number}', { number }), { body: { body: linked } });
  const link = await readLink(context, await readPull(context, number));
  if (link.issue !== issue) throw new Error(`the PR does not close only issue #${issue}`);
  return `linked to issue #${issue}`;
}
