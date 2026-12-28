// The part of the drill about branches and merges: what Gate has to refuse, and what a merge that it passed leaves on main.
import { landingSquashMessage } from '../ci/pr-metadata.mjs';
import { isList, isNullOr, isSha, isText, isTime } from '../gate/facts.mjs';
import { readGateResult } from '../gate/gate-result.mjs';
import { createFailure, thenPushed } from '../gate/guidance.mjs';
import { TITLES } from '../gate/post.mjs';
import { GitHubError, apiPath } from '../lib/github.mjs';
import { sameLogin } from '../lib/trust.mjs';
import { quote } from '../look-report.mjs';
import { CREATED, DRILL_FILE, NOT_FOUND, REFUSED, addRecord, createRef, deletionLocks, failed, isNumbered, isRuleRefusal, notProven, proven, readRecord, readSha,
  runDrill } from './drill.mjs';
import { refusalText as installRefusalText } from './install-preview.mjs';
import { requireItems } from './live-rules.mjs';

const [UNMADE, RERUN, WRAPPER] = ['A check that was not made proves nothing.', 'Rerun this command.', 'node scripts/agent/token.mjs exec --'];
const REVIEW = 'With one person and one computer, the review comes from a second top-level session on the same machine with its own session ID, '
  + 'started with `Review the open groundwork PRs`.';

export const refusalText = (error) => installRefusalText(error).replace(/^install refused/, 'drill refused');
const said = (text) => `\`${quote(text).replaceAll('`', "'")}\``;
function inParts(parts) {
  const { what, why, next } = createFailure({ kind: 'drill', item: 'drill', ...parts });
  return `WHAT: ${what} WHY: ${why} NEXT: ${next}`;
}
const open = (parts) => notProven(inParts(parts));
const broken = (parts, rulesets) => failed(inParts(parts), rulesets);

const isFile = (item) => isText(item?.filename) && isText(item.status);
const isPull = (item) => isNumbered(item) && isSha(item.head?.sha) && isText(item.head.ref) && isText(item.base?.ref) && isText(item.title)
  && isNullOr(item.body, (body) => typeof body === 'string') && isNullOr(item.merged_at, isTime) && isNullOr(item.merge_commit_sha, isSha) && typeof item.draft === 'boolean'
  && ['open', 'closed'].includes(item.state) && isNullOr(item.user, (user) => isText(user?.login)) && isNullOr(item.head.repo, (repo) => isText(repo?.full_name));
const isCommit = (item) => typeof item?.commit?.message === 'string' && isList(item.files, isFile);
const isHere = ({ target }, pull) => String(pull.head.repo?.full_name).toLowerCase() === target.toLowerCase();
const guarded = (step) => step().catch((error) => {
  if (!(error instanceof GitHubError)) throw error;
  return open({ what: `GitHub gave no usable answer: ${said(error.message)}`, why: UNMADE, next: RERUN });
});

/** The live names of the rulesets behind the rules of one type on a branch. */
async function rulesetsOn({ client, base }, branch, type) {
  const isRule = (rule) => isText(rule?.type) && Number.isSafeInteger(rule.ruleset_id);
  const all = requireItems(await client.paginate(apiPath(`${base}/rules/branches/{branch}`, { branch })), isRule, 'rules');
  const rules = all.filter((rule) => rule.type === type);
  const rulesets = await client.paginate(`${base}/rulesets`, { query: { includes_parents: true } });
  const nameOf = (id) => rulesets.find((ruleset) => ruleset?.id === id)?.name;
  return [...new Set(rules.map((rule) => rule.ruleset_id))].map((id) => (isText(nameOf(id)) ? nameOf(id) : `ruleset ${id}`));
}

async function gateRulesets(facts) {
  const rulesets = await rulesetsOn(facts, 'main', 'required_status_checks');
  if (rulesets.length === 0) throw new GitHubError('no rule on main requires a check any more');
  return rulesets;
}

/** Malformed data comes as a plain error, and it proves nothing just like a denied read. */
async function gateResult({ client, target, config }, headSha) {
  const [owner, repo] = target.split('/');
  return readGateResult({ client, repo: { owner, repo }, config }, { headSha, baseRef: 'main', modes: ['active'] })
    .catch((error) => { throw new GitHubError(error.message); });
}

const isOnMain = async ({ client, base }, file) =>
  (await client.request('GET', `${base}/contents/${file}`, { query: { ref: 'main' }, okStatuses: [NOT_FOUND] })).status !== NOT_FOUND;

/** Every PR from a branch of the project itself, whatever its state. */
async function pullsFrom(facts, branch) {
  const query = { state: 'all', head: `${facts.target.split('/')[0]}:${branch}` };
  const pulls = requireItems(await facts.client.paginate(`${facts.base}/pulls`, { query }), isPull, 'PRs');
  // GitHub leaves out a filter that it does not understand.
  return pulls.filter((pull) => pull.head.ref === branch && isHere(facts, pull));
}

async function branchRefused(facts, branch, { status, data }) {
  const rulesets = isRuleRefusal(status, data) ? await rulesetsOn(facts, branch, 'creation') : [];
  const parts = { what: `GitHub answered ${status} ${said(data?.message)} when the agent App created ${branch}`,
    why: 'Without its own branches no Epic can start', next: `Ask the owner to let the agent App create ${branch}. ${RERUN}` };
  return rulesets.length > 0 ? broken(parts, rulesets) : open(parts);
}

/** A branch for the owner to delete, with the live rulesets that stand in the way. */
async function toDelete(facts, branch) {
  return `${branch}${deletionLocks(facts.chosen, await rulesetsOn(facts, branch, 'deletion'), said)}`;
}

async function drillEpicBranches(facts) {
  const { client, base, head, issue } = facts;
  const [epic, plan] = [`epic/${issue}`, `plan/${issue}`];
  const recorded = [await readRecord(facts, 'epic')].find(isSha);
  const live = new Map([[epic, await readSha(facts, `heads/${epic}`)], [plan, await readSha(facts, `heads/${plan}`)]]);
  const [foreign] = [...live].find(([, sha]) => sha !== null && sha !== recorded) ?? [];
  if (foreign) return open({ what: `Branch ${foreign} exists, and no record of the agent App says that the drill made it at this commit`,
    why: 'Only a branch that the agent App made shows that it may', next: `Ask the owner to delete ${await toDelete(facts, foreign)}. ${RERUN}` });
  for (const branch of recorded ? [] : [epic, plan]) {
    const answer = await createRef(facts, `heads/${branch}`);
    if (answer.status !== CREATED) return branchRefused(facts, branch, answer);
    live.set(branch, head);
  }
  if (!recorded) await addRecord(facts, 'epic', `${head}\nThe agent App created \`${epic}\` and \`${plan}\` at this commit.`);
  // To be refused here is no failure: a project may keep every branch, and creating them is the proof.
  const isKept = live.get(plan) && REFUSED.includes((await client.request('DELETE', `${base}/git/refs/heads/${plan}`, { okStatuses: REFUSED })).status);
  const left = await Promise.all([live.get(epic) && epic, isKept && plan].filter(Boolean).map((branch) => toDelete(facts, branch)));
  const removal = left.length > 0 ? `; the owner deletes ${left.join(', and ')}` : '';
  return proven(`the agent App created ${epic} and ${plan} at the head of main, and ${plan} ${isKept ? 'may not be deleted again' : 'is deleted again'}${removal}`);
}

const inWorkerLoop = (issue) => `In a clone of the project run \`${WRAPPER} node scripts/agent/claim.mjs ${issue} --session SESSION_ID --agent MODEL/HARNESS\` `
  + 'and follow the ordinary worker loop, because this command makes neither of the two PRs that are merged.';
const repeatStep = ({ issue, removal }) => `Ask the owner to remove the first line (the marker) from the text of #${issue} and #${removal} and to see that \`${DRILL_FILE}\` is not on main. `
  + 'Then rerun this command: it makes two new issues.';
const plain = (text) => text.replace(/\r\n?/g, '\n').trim();

/** What is missing or wrong about the one merged PR of a drill issue, or null. */
async function mergeProblem(facts, { issue, status, hasNotes, next }) {
  const { client, base, agent } = facts;
  const merged = (await pullsFrom(facts, `issue/${issue}`)).filter((pull) => pull.base.ref === 'main' && pull.merged_at !== null);
  const [pull] = merged;
  if (!pull) return open({ what: `No PR from issue/${issue} is merged into main yet`, why: 'Only a real merge shows which text it leaves there', next });
  const repeat = { why: 'A merge cannot be undone', next: repeatStep(facts) };
  if (merged.length > 1 || !sameLogin(pull.user?.login, agent)) {
    return open({ ...repeat, what: `PRs from issue/${issue} into main are merged that are not one PR of the agent App: ${merged.map(({ number }) => `#${number}`).join(', ')}` });
  }
  const message = landingSquashMessage(pull);
  if (hasNotes && !message.body) return open({ ...repeat, what: `PR #${pull.number} was merged without Release notes in its body` });
  const rulesets = await gateRulesets(facts);
  const { data } = await client.request('GET', apiPath(`${base}/commits/{sha}`, { sha: pull.merge_commit_sha }));
  const [{ commit, files }] = requireItems([data], isCommit, 'commit');
  const pairs = [[TITLES.pass, (await gateResult(facts, pull.head.sha))?.title ?? 'no result', 'the newest Gate result'],
    [`${status} ${DRILL_FILE}`, files.map((file) => `${file.status} ${file.filename}`).join(', '), 'the list of files'],
    [plain(hasNotes ? `${message.subject}\n\n${message.body}` : message.subject), plain(commit.message), 'the text on main']];
  const [wanted, found, where] = pairs.find(([left, right]) => left !== right) ?? [];
  return where ? broken({ ...repeat, what: `PR #${pull.number} is merged, but ${where} is ${said(found)} and not ${said(wanted)}` }, rulesets) : null;
}

async function drillMerges(facts) {
  const { issue, removal } = facts;
  const mergeCommand = `\`${WRAPPER} gh pr merge <PR> --squash`;
  const add = { issue, status: 'added', hasNotes: false, next: thenPushed('Do not merge the PR of this issue before step 5 is proven. '
    + `After that let the worker push an ordinary empty commit, get the review and merge with ${mergeCommand}\` and no text. ${REVIEW}`) };
  const remove = { issue: removal, status: 'removed', hasNotes: true, next: `${inWorkerLoop(removal)} Its PR only removes \`${DRILL_FILE}\` and has \`## Release notes\` in its body. `
    + `Get the review and merge with ${mergeCommand} --body "<those notes>"\`. ${REVIEW}` };
  const problem = await mergeProblem(facts, add) ?? await mergeProblem(facts, remove);
  if (problem) return problem;
  if (await isOnMain(facts, DRILL_FILE)) return open({ what: `The file \`${DRILL_FILE}\` is still on main`,
    why: 'The drill ends with a project as it was before', next: `Remove it with an ordinary PR. ${RERUN}` });
  return proven(`the PRs of #${issue} and #${removal} left the right text on main, and ${DRILL_FILE} is gone`);
}

const notBuilt = async () => open({ what: 'This proof is not built yet', why: 'Without it the drill cannot pass', next: 'Rerun this command with a later groundwork that has this step.' });

const STEPS = [['3 epic branches', drillEpicBranches], ['4 forged Gate', notBuilt], ['5 missing signal', notBuilt], ['6 merges through Gate', drillMerges]]
  .map(([name, step]) => ({ name, run: (facts) => guarded(() => step(facts)) }));

/** The whole drill. It says passed only when each of its six steps is proven. */
export const drill = (request, deps) => runDrill(request, deps, STEPS);
