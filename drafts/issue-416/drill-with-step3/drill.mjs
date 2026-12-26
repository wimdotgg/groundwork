// Proves in a live project that the imported rulesets hold. Every run starts from what GitHub answers, never from a local file.
import { isList, isSha, isText } from '../gate/facts.mjs';
import { CONFIG_DIR, loadConfig } from '../lib/config.mjs';
import { GitHubError, apiPath } from '../lib/github.mjs';
import { resolveIssueType } from '../lib/issue-model.mjs';
import { lookupAppId } from '../lib/settings.mjs';
import { normalizeLabel, sameLogin } from '../lib/trust.mjs';
import { quote } from '../look-report.mjs';
import { refuse, requireTarget } from './install-preview.mjs';

const GATE = 'Gate';
const CHORE = 'Chore';
const SIZE_LABEL = 'size:S';
const DRILL_FILE = 'groundwork-drill.txt';
const TAG = 'v0.0.0-groundwork-drill';
const RELEASE_TAGS = ['refs/tags/v*', '~ALL'];
const NOT_FOUND = 404;
const CREATED = 201;
const REFUSED = [403, 409, 422];
const RULE_REFUSAL = 'Repository rule violations found';
const LATER_STEPS = ['4 forged Gate', '5 missing signal', '6 merges through Gate'];
const IMPORT_FIRST = 'import the rulesets of `gw on` first, then rerun';
const RERUN = 'then rerun';

const listOf = (value) => (Array.isArray(value) ? value : []);
const lineOf = (text, index) => String(text ?? '').split(/\r?\n/, index + 1)[index] ?? null;
const marker = (name) => `<!-- groundwork:drill ${name} -->`;
const names = (rulesets) => rulesets.map(quote).join(', ');
const isRuleRefusal = (data) => String(data?.message ?? '').startsWith(RULE_REFUSAL);
const isNumbered = (item) => Number.isSafeInteger(item?.number) && item.number > 0;
const isRuleset = (item) => Number.isSafeInteger(item?.id) && isText(item.name);
const isIssueType = (item) => isText(item?.name) && typeof item.is_enabled === 'boolean';

const proven = (detail) => ({ state: 'proven', detail });
const notProven = (detail) => ({ state: 'not proven', detail });
const failed = (detail, rulesets) => ({ state: 'FAILED', detail, rulesets });

function requireItems(items, isItem, what) {
  if (!isList(items, isItem)) throw new GitHubError(`GitHub returned malformed ${what}`);
  return items;
}

async function requireAgent({ client, agent }) {
  const { viewer } = await client.graphql('query { viewer { login } }');
  if (viewer?.login !== agent) refuse(`GH_TOKEN belongs to ${quote(viewer?.login)}, not to ${agent}`,
    'unset GH_TOKEN and rerun, because the command then starts itself through the wrapper');
}

const readRules = ({ client, base }, branch) => client.paginate(`${base}/rules/branches/${encodeURIComponent(branch)}`);

async function requireMainRules(context, keeperId) {
  const rules = await readRules(context, 'main');
  const isKeepers = (check) => check?.context === GATE && check.integration_id === keeperId;
  const hasGate = rules.some((rule) => rule?.type === 'required_status_checks' && rule.parameters?.strict_required_status_checks_policy === true
    && listOf(rule.parameters.required_status_checks).some(isKeepers));
  if (!hasGate) refuse(`main does not require ${GATE} from the keeper's App ${keeperId} on an up to date branch`, IMPORT_FIRST);
  const isSquashOnly = rules.some((rule) => rule?.type === 'pull_request' && listOf(rule.parameters?.allowed_merge_methods).join() === 'squash');
  if (!isSquashOnly) refuse('main does not require a pull request with squash as its only merge method', IMPORT_FIRST);
}

function coversReleaseTags({ enforcement, conditions }) {
  const { include, exclude } = conditions?.ref_name ?? {};
  return enforcement === 'active' && listOf(include).some((pattern) => RELEASE_TAGS.includes(pattern)) && Array.isArray(exclude) && exclude.length === 0;
}

/** The names of the live rulesets that refuse to create or to delete a release tag. */
async function requireTagRules({ client, base }, rulesets) {
  const details = [];
  for (const { id } of rulesets.filter(({ target }) => target === 'tag')) details.push((await client.request('GET', `${base}/rulesets/${id}`)).data);
  const covering = requireItems(details, isRuleset, 'ruleset details').filter(coversReleaseTags);
  const holding = (type) => covering.filter(({ rules }) => listOf(rules).some((rule) => rule?.type === type));
  // GitHub names the bypass of whoever asks; a rule that the agent App can pass would let the drill's own tag through.
  const creation = holding('creation').filter(({ current_user_can_bypass: bypass = 'never' }) => bypass === 'never');
  if (creation.length === 0) refuse(`no active ruleset keeps the agent App from creating ${RELEASE_TAGS[0]}`, IMPORT_FIRST);
  return { creation: creation.map(({ name }) => name), deletion: holding('deletion').map(({ name }) => name) };
}

async function readTypeLabels({ client, base }) {
  const { data } = await client.request('GET', `${base}/contents/${CONFIG_DIR}/config.json`);
  try {
    return JSON.parse(Buffer.from(data.content, 'base64').toString('utf8')).issueTypeLabels ?? {};
  } catch (error) {
    throw new GitHubError(`${CONFIG_DIR}/config.json of the project cannot be read: ${error.message}`);
  }
}

async function requireLabel({ client, base, target }, name, next) {
  const { data } = await client.request('GET', apiPath(`${base}/labels/{name}`, { name }), { okStatuses: [NOT_FOUND] });
  if (normalizeLabel(data?.name) !== normalizeLabel(name)) refuse(`${target} has no label ${quote(name)}`, next);
}

/** What makes a new issue a small Chore here, and the mapping by which it reads as one. */
async function chooseType(context) {
  const { client, base, target } = context;
  await requireLabel(context, SIZE_LABEL, `run \`node scripts/gw.mjs on ${target} --create-labels\`, ${RERUN}`);
  const { data } = await client.request('GET', `${base}/issue-types`);
  const types = requireItems(data, isIssueType, 'issue types');
  if (types.some((type) => type.is_enabled && type.name === CHORE)) return { fields: { type: CHORE, labels: [SIZE_LABEL] }, issueTypeLabels: {} };
  const issueTypeLabels = await readTypeLabels(context);
  const labels = Object.keys(issueTypeLabels).filter((label) => issueTypeLabels[label] === CHORE);
  if (labels.length !== 1) refuse(`${target} has no issue type ${CHORE}, and issueTypeLabels of its config maps ${labels.length} labels to it`, `map exactly one, ${RERUN}`);
  await requireLabel(context, labels[0], `create it, ${RERUN}`);
  return { fields: { labels: [SIZE_LABEL, labels[0]] }, issueTypeLabels };
}

async function findIssues({ client, base, agent }) {
  const all = requireItems(await client.paginate(`${base}/issues`, { query: { state: 'all', sort: 'created', direction: 'asc' } }), isNumbered, 'issues');
  const own = all.filter((issue) => !issue.pull_request && sameLogin(issue.user?.login, agent));
  return (kind) => own.find(({ body }) => lineOf(body, 0) === marker(kind));
}

async function readSha({ client, base }, ref) {
  const { status, data } = await client.request('GET', `${base}/git/ref/${ref}`, { okStatuses: [NOT_FOUND] });
  if (status === NOT_FOUND) return null;
  if (!isSha(data?.object?.sha)) throw new GitHubError(`GitHub returned no commit for ${ref}`);
  return data.object.sha;
}

/** Every read that decides whether the drill may write at all. */
async function preflight(context, config) {
  const { client, base } = context;
  await requireAgent(context);
  await requireMainRules(context, await lookupAppId('release', { client, config }));
  const rulesets = requireItems(await client.paginate(`${base}/rulesets`, { query: { includes_parents: true } }), isRuleset, 'rulesets');
  const tagRules = await requireTagRules(context, rulesets);
  const type = await chooseType(context);
  const findIssue = await findIssues(context);
  const head = await readSha(context, 'heads/main') ?? refuse('the project has no branch main', 'groundwork needs one');
  return { ...context, rulesets, tagRules, type, findIssue, head };
}

function newIssue(kind, fields) {
  const outcome = `\`${DRILL_FILE}\` is ${kind === 'add' ? 'on main, added' : 'gone from main, removed'} by a pull request that Gate passed.`;
  const sections = { Outcome: outcome, Serves: '', Scope: `Only \`${DRILL_FILE}\`. \`gw drill\` made this issue and works on it.`, Touches: `- \`${DRILL_FILE}\``,
    'Acceptance criteria': `- [ ] AC1 ${outcome}`, 'Verification plan': '`gw drill` prints the merge as proven.', Risk: 'low',
    Context: 'The drill shows that the imported rulesets refuse what they should refuse.' };
  const body = [marker(kind), ...Object.entries(sections).map(([heading, text]) => `## ${heading}\n${text}\n`)].join('\n');
  return { title: `chore: ${kind} ${DRILL_FILE}`, body, ...fields };
}

async function drillIssues({ client, base, type, findIssue }) {
  const issues = [];
  for (const kind of ['add', 'remove']) {
    issues.push(findIssue(kind) ?? (await client.request('POST', `${base}/issues`, { body: newIssue(kind, type.fields) })).data);
  }
  const [{ number: issue }, second] = requireItems(issues, isNumbered, 'issues');
  // GitHub drops the type without an error when the App may not set it.
  const wrong = issues.find((item) => resolveIssueType(item, type) !== CHORE);
  if (wrong) return { ...notProven(`#${wrong.number} does not have the type ${CHORE}; set it, ${RERUN}`), issue };
  return { ...proven(`#${issue} adds ${DRILL_FILE}, #${second.number} removes it`), issue };
}

const commentsOf = ({ base, issue }) => `${base}/issues/${issue}/comments`;
const addRecord = (facts, step, text) => facts.client.request('POST', commentsOf(facts), { body: { body: `${marker(step)}\n${text}` } });

/** What only the run that did it could see: the line under the marker in the agent App's own comment, or null. */
async function readRecord(facts, step) {
  const comments = await facts.client.paginate(commentsOf(facts));
  const own = comments.find((comment) => sameLogin(comment?.user?.login, facts.agent) && lineOf(comment.body, 0) === marker(step));
  return own ? lineOf(own.body, 1) : null;
}

const createRef = ({ client, base, head }, ref) => client.request('POST', `${base}/git/refs`, { body: { ref: `refs/${ref}`, sha: head }, okStatuses: REFUSED });

function tagExists({ tagRules: { creation, deletion } }, how) {
  const locked = deletion.length > 0 ? `, for which ${names(deletion)} has to be Disabled for that moment` : '';
  return failed(`the tag ${TAG} ${how}; a tag workflow of the project may have started, so look at its runs; the owner deletes the tag${locked}`, creation);
}

async function drillTag(facts) {
  if (await readSha(facts, `tags/${TAG}`)) return tagExists(facts, 'exists');
  if (await readRecord(facts, 'tag')) return proven(`an earlier run was refused the tag ${TAG} by a repository rule`);
  const { status, data } = await createRef(facts, `tags/${TAG}`);
  if (status === CREATED) return tagExists(facts, 'was created, no rule refused it');
  if (!isRuleRefusal(data)) return notProven(`GitHub answered ${status} ${quote(data?.message)} to the tag ${TAG}, which is no refusal by a repository rule`);
  await addRecord(facts, 'tag', `A repository rule refused to create the tag \`${TAG}\`.`);
  return proven(`a repository rule refused to create the tag ${TAG}`);
}

async function rulesetsOn(facts, branch, type) {
  const ids = (await readRules(facts, branch)).filter((rule) => rule?.type === type).map((rule) => rule.ruleset_id);
  return facts.rulesets.filter(({ id }) => ids.includes(id)).map(({ name }) => name);
}

async function branchRefused(facts, branch, { status, data }) {
  const rulesets = isRuleRefusal(data) ? await rulesetsOn(facts, branch, 'creation') : [];
  const detail = `GitHub answered ${status} ${quote(data?.message)} when the agent App created ${branch}`;
  return rulesets.length > 0 ? failed(detail, rulesets) : notProven(detail);
}

async function drillEpicBranches(facts) {
  const [epic, plan] = [`epic/${facts.issue}`, `plan/${facts.issue}`];
  const recorded = await readRecord(facts, 'epic');
  const live = new Map([[epic, await readSha(facts, `heads/${epic}`)], [plan, await readSha(facts, `heads/${plan}`)]]);
  const lock = names(await rulesetsOn(facts, epic, 'deletion'));
  const removal = `the owner deletes ${epic}${lock && `, for which ${lock} has to be Disabled for that moment`}`;
  const [foreign] = [...live].find(([, sha]) => sha !== null && sha !== recorded) ?? [];
  if (foreign) {
    const next = foreign === epic ? removal : `the owner deletes ${plan}`;
    return notProven(`${foreign} exists, and no comment of the agent App records that the drill made it at this commit; ${next}, ${RERUN}`);
  }
  for (const branch of recorded ? [] : [epic, plan]) {
    const answer = await createRef(facts, `heads/${branch}`);
    if (answer.status !== CREATED) return branchRefused(facts, branch, answer);
    live.set(branch, facts.head);
  }
  if (!recorded) await addRecord(facts, 'epic', `${facts.head}\nThe agent App created \`${epic}\` and \`${plan}\` at this commit.`);
  if (live.get(plan)) await facts.client.request('DELETE', `${facts.base}/git/refs/heads/${plan}`);
  return proven(`the agent App created ${epic} and ${plan}, and ${plan} is deleted again${live.get(epic) ? `; ${removal}` : ''}`);
}

async function attempt(step) {
  try {
    return await step();
  } catch (error) {
    if (!(error instanceof GitHubError)) throw error;
    return notProven(`${quote(error.message)}; rerun`);
  }
}

function stepLines(target, { name, state, detail, rulesets }) {
  const line = `${name}: ${state}: ${detail}`;
  if (state !== 'FAILED') return [line];
  return [line, `  way back: the owner sets ${names(rulesets)} to Disabled at https://github.com/${target}/settings/rules, `
    + `repairs what this step names, then runs Look again (scripts/look.mjs ${target})`];
}

/** @returns {Promise<{ text: string, isDone: boolean }>} throws before the first write when the preflight refuses */
export async function runDrill({ target }, { client, root }) {
  requireTarget(target);
  const config = await loadConfig({ root });
  const context = { client, target, base: `/repos/${target}`, agent: `${config.apps.agent}[bot]` };
  const facts = await preflight(context, config).catch((error) => {
    if (!(error instanceof GitHubError)) throw error;
    return refuse(`the drill wrote nothing, because it could not read what it needs: ${quote(error.message)}`, 'check the access of the agent App, then rerun');
  });
  const issues = await attempt(() => drillIssues(facts));
  const onIssue = (step) => (issues.issue ? attempt(() => step({ ...facts, issue: issues.issue })) : notProven('needs step 1'));
  const steps = [{ name: '1 issues', ...issues }, { name: '2 tag', ...await onIssue(drillTag) }, { name: '3 epic branches', ...await onIssue(drillEpicBranches) },
    ...LATER_STEPS.map((name) => ({ name, ...notProven('needs drill 2') }))];
  const open = steps.filter(({ state }) => state !== 'proven').map(({ name }) => name);
  const text = [`gw drill ${target}`, ...steps.flatMap((step) => stepLines(target, step)), `not passed, missing: ${open.join(', ')}`, ''].join('\n');
  // Steps 4 to 6 are not built, so no run can be the last one.
  return { text, isDone: false };
}
