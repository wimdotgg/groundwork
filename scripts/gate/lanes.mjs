// The lane `merge` of the sweep (spec 7.2, #404). `choose` judges and writes nothing; `act` holds the keeper token and judges nothing.
import { createHash } from 'node:crypto';
import { appendFile as appendFileDefault } from 'node:fs/promises';
import path from 'node:path';
import { setTimeout as waitDefault } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { loadConfig, repoRoot } from '../lib/config.mjs';
import { apiPath, createClient as createClientDefault, repoFromEnv } from '../lib/github.mjs';
import { addMarker } from '../lib/markdown.mjs';
import { isTrustedAuthor, resolveActor, sameLogin } from '../lib/trust.mjs';
import { isList, isSha, isText, isTime } from './facts.mjs';
import { readGateResult } from './gate-result.mjs';
import { createFailure, quote, renderFailure } from './guidance.mjs';
import { judgePull } from './judge.mjs';
import { parseMode, renderCrash } from './main.mjs';
import { TITLES, findOwnComment, inert, readPull, saveComment } from './post.mjs';
import { readOpenPulls, readPullEvidence } from './read-pr.mjs';
import { pullKind } from './requirements.mjs';

const LANES = ['merge'];
const MARKER = 'gate-lanes';
const STOP_WHY = 'The sweep does not try this commit again, because a session has to remove the cause first.';
const EPIC_HEAD = 'epic/';
const LANDING = 'it is a landing, which this lane does not merge yet (#590). With the approval of the owner a session runs';
const WRAPPER = 'node scripts/agent/token.mjs exec --';
const PAUSE_MS = 5000;
const DIGEST = /^[0-9a-f]{64}$/;
const CO_AUTHOR = 'co-authored-by: ';
const OTHER_LANES = { dependabot: 'a dependency update waits for lane `dependency` (#405)', release: 'a release PR waits for lane `release` (#406)' };
const COMMANDS = { choose, act };

const pathOf = ({ repo }, template, values) => apiPath(`/repos/{owner}/{repo}/${template}`, { ...values, ...repo });
const get = async (context, template, values) => (await context.client.request('GET', pathOf(context, template, values))).data;
const put = (context, template, { number, body }) => context.writer.request('PUT', pathOf(context, template, { number }), { body });
/** A read that fails is a reason to do nothing, like any other. */
const orReason = (read) => read().catch((error) => ({ reason: `a read failed: ${quote(error.message)}` }));

async function readBehind(context, base, head) {
  const behind = (await get(context, 'compare/{base}...{head}', { base, head }))?.behind_by;
  if (!Number.isSafeInteger(behind)) throw new Error('GitHub did not say how far a branch is behind');
  return behind;
}

async function readCommit(context, sha) {
  const { author, parents, commit } = (await get(context, 'commits/{sha}', { sha })) ?? {};
  if (!isList(parents, (parent) => isSha(parent?.sha)) || !isText(commit?.message)) throw new Error(`commit ${sha} is malformed`);
  return { author: author?.login, parents: parents.map((parent) => parent.sha), message: commit.message.replaceAll('\r\n', '\n') };
}

async function readRules(context) {
  const rules = await context.client.paginate(pathOf(context, 'rules/branches/main'));
  if (!isList(rules, (rule) => isText(rule?.type))) throw new Error('the rules of main are malformed');
  if (rules.some((rule) => rule.type === 'merge_queue')) return { reason: '`main` has a merge queue' };
  const strict = rules.filter((rule) => rule.type === 'required_status_checks' && rule.parameters?.strict_required_status_checks_policy === true);
  if (strict.length === 0) return { reason: '`main` does not require an up-to-date branch' };
  const gate = strict.flatMap((rule) => rule.parameters.required_status_checks ?? []).find((check) => check.context === 'Gate');
  return Number.isSafeInteger(gate?.integration_id) ? { gateApp: gate.integration_id } : { reason: '`main` does not require `Gate` from an App' };
}

/** Why the sweep has no lane for a PR, from the PR alone. */
function passedOver({ config, repo }, { state, created_at: createdAt, base, head, draft, user }) {
  const own = `${repo.owner}/${repo.repo}`;
  if (state !== 'open') return 'it is not open';
  if (!isTime(createdAt)) return 'its creation time cannot be read';
  if (base?.ref !== 'main') return 'its base is not `main`, so its session merges it and hands over';
  if (draft !== false) return 'it is a draft';
  if (!sameLogin(head.repo?.full_name, own)) return 'its branch is in another repository';
  const kind = pullKind({ author: user?.login, headRef: head.ref, headRepo: own, baseRef: base.ref, repo: own }, config);
  if (Object.hasOwn(OTHER_LANES, kind)) return OTHER_LANES[kind];
  return kind === 'main' && isTrustedAuthor({ login: user.login, kind: 'pull-request' }, config) ? null : 'no lane takes its kind or author';
}

// GitHub works out mergeable after the first request for it.
async function readSettled(context, number) {
  const live = await readPull(context, number);
  if (typeof live.mergeable === 'boolean') return live;
  await context.wait(PAUSE_MS);
  return readPull(context, number);
}

const readPosted = (context, { head, base }) => readGateResult(context, { headSha: head.sha, baseRef: base.ref, modes: ['active'] });

async function gateProblem(context, live) {
  const posted = await readPosted(context, live);
  if (posted?.title !== TITLES.pass) return `its \`Gate\` is ${posted ? quote(posted.title) : 'missing'}`;
  if (posted.hasUnfinished) return 'its `Gate` passed, but an older check of it is unfinished, which may block the PR until the sweep closes it';
  const path = pathOf(context, 'commits/{sha}/check-runs', { sha: live.head.sha });
  const runs = await context.client.paginate(path, { query: { check_name: 'Gate' }, itemsKey: 'check_runs' });
  const isRequired = runs.some((run) => run?.app?.id === context.gateApp && run.app.slug === context.config.apps.release);
  return isRequired ? null : '`main` requires `Gate` from another App than the keeper';
}

const updaterOf = ({ head }) => (head.ref.startsWith(EPIC_HEAD) ? `${quote(`sync/${head.ref.slice(EPIC_HEAD.length)}`)} (#590)` : 'lane `update`');

/** The lane of a PR, or the first reason against any. */
async function place(context, number) {
  const live = await readSettled(context, number);
  const passed = passedOver(context, live);
  if (passed) return { reason: passed };
  const stopped = await findOwnComment(context, number, MARKER);
  if (stopped?.body.includes(live.head.sha)) return { reason: 'the keeper stopped at this head, as its comment says' };
  const reason = await gateProblem(context, live);
  if (reason) return { reason };
  if (await readBehind(context, 'main', live.head.sha) > 0) return { reason: `it is behind \`main\` and waits for ${updaterOf(live)}` };
  return { live, lane: 'merge' };
}

const LANE_PROBLEMS = {
  merge({ number, head, auto_merge: armed, mergeable_state: state }) {
    // GitHub does not start an auto-merge that was armed while a rule blocked, so an armed PR is taken like any other.
    if (armed === undefined) return 'GitHub did not say whether its auto-merge is armed';
    if (!['clean', 'unstable'].includes(state)) return `GitHub gives its merge state as ${quote(state)}`;
    return head.ref.startsWith(EPIC_HEAD) ? `${LANDING} \`${WRAPPER} gh pr merge ${number} --auto --squash --subject "<title> (#${number})" --body "<release notes or empty>"\`` : null;
  },
};

async function digestOf(context, live) {
  const evidence = await readPullEvidence(context.client, context.repo, live);
  if (evidence.unread.length > 0) throw new Error(`${evidence.unread[0].fact}: ${evidence.unread[0].message}`);
  const { state, head, base, title, body, draft, auto_merge: armed } = live;
  const facts = [state, head.sha, head.ref, base.ref, title, body, draft, armed !== null, evidence, await readPosted(context, live)];
  return createHash('sha256').update(JSON.stringify(facts)).digest('hex');
}

/** Everything a step needs besides a fresh judgement. act repeats it before its write. */
async function prepare(context, found) {
  const { live, lane } = found;
  const reason = LANE_PROBLEMS[lane](live);
  if (reason) return { reason };
  return { live, step: { lane, number: live.number, headSha: live.head.sha, digest: await digestOf(context, live) } };
}

async function decide(context, { live, lane }) {
  const ready = await prepare(context, { live, lane });
  if (ready.reason) return ready;
  // After the digest, so that a change between the two makes act refuse.
  const { result, failures = [] } = await context.judge(context, { live, openPulls: context.openPulls }, context.rules);
  return result === 'pass' ? ready : { reason: `a fresh judgement gives ${quote(result)}: ${quote(failures[0]?.what)}` };
}

const describeChoice = ({ live, lane }) => `chosen for lane \`${lane}\` at ${live.head.sha}${live.mergeable_state === 'unstable' ? ', beside a check that does not decide and is not green' : ''}`;

/** Offers a lane to its PRs, oldest first, until one takes it. */
async function takeLane(context, offers) {
  let taken;
  for (const offer of offers) {
    const next = taken ? { reason: `lane \`${taken.lane}\` goes to #${taken.number} in this run` } : await orReason(() => decide(context, offer));
    taken ??= next.step;
    context.say(`#${offer.live.number}: ${next.reason ? `skipped, ${next.reason}` : describeChoice(offer)}`);
  }
  return taken;
}

// An unreadable time is a skip, so here it only must not disturb the order of the others.
const createdAt = ({ created_at: time }) => (isTime(time) ? Date.parse(time) : 0);
const byAge = (a, b) => createdAt(a) - createdAt(b) || a.number - b.number;

async function choose({ appendFile, ...input }) {
  const { reason, gateApp } = await readRules(input);
  if (reason) {
    input.say(`No lane works in this run: ${reason}.`);
    return 0;
  }
  const openPulls = (await readOpenPulls(input.client, input.repo)).toSorted(byAge);
  const context = { ...input, gateApp, openPulls };
  const offers = { merge: [] };
  for (const pull of openPulls) {
    const passed = passedOver(context, pull);
    const found = passed ? { reason: passed } : await orReason(() => place(context, pull.number));
    if (found.reason) context.say(`#${pull.number}: skipped, ${found.reason}`);
    else offers[found.lane].push(found);
  }
  const steps = [await takeLane(context, offers.merge)].filter(Boolean);
  if (steps.length > 0 && context.mode === 'active') await appendFile(context.env.GITHUB_OUTPUT, `steps=${JSON.stringify(steps)}\n`);
  if (context.mode === 'shadow') context.say('Nothing was written, because Gate is in mode `shadow`.');
  return 0;
}

const isStep = (step) => isDeepStrictEqual(Object.keys(step ?? {}).sort(), ['digest', 'headSha', 'lane', 'number']) && LANES.includes(step.lane)
  && Number.isSafeInteger(step.number) && step.number > 0 && isSha(step.headSha) && DIGEST.test(step.digest);

function readSteps(text) {
  const steps = JSON.parse(text);
  if (!isList(steps, isStep) || steps.length !== 1) throw new Error('the steps are malformed');
  return steps;
}

async function lookAgain(context, step) {
  const { reason, gateApp } = await readRules(context);
  if (reason) return { reason };
  const now = { ...context, gateApp };
  const found = await place(now, step.number);
  const ready = found.reason ? found : await prepare(now, found);
  return ready.reason || isDeepStrictEqual(ready.step, step) ? ready : { reason: 'it is not what was judged any more' };
}

// GitHub adds the Co-authored-by lines itself.
function isMessage(message, subject) {
  const [first, ...rest] = message.split('\n');
  return first === subject && rest.every((line) => line === '' || line.toLowerCase().startsWith(CO_AUTHOR));
}

async function merge(context, live) {
  const { number, head, title } = live;
  const subject = `${title} (#${number})`;
  // GitHub takes no base with this request, so one that changed since the last read can only be noticed below, not prevented.
  await put(context, 'pulls/{number}/merge', { number, body: { sha: head.sha, merge_method: 'squash', commit_title: subject, commit_message: '' } });
  const merged = await readPull(context, number);
  if (merged.merged !== true || merged.head.sha !== head.sha) throw new Error('GitHub does not show the PR as merged at this head');
  const { parents, message } = await readCommit(context, merged.merge_commit_sha);
  if (parents.length !== 1 || !isMessage(message, subject)) throw new Error(`merge commit ${merged.merge_commit_sha} has another parent or message than asked for`);
  if (await readBehind(context, merged.merge_commit_sha, 'main') !== 0) throw new Error(`merge commit ${merged.merge_commit_sha} is not on main`);
  return `merged as ${merged.merge_commit_sha}`;
}

async function stop(context, { number, headSha, cause }) {
  const failure = createFailure({ kind: 'lane-stop', what: `The sweep stopped at commit ${headSha}: ${cause}`, why: STOP_WHY,
    next: `Have a session repair it: \`say: continue #${number}\``, item: `${context.repoUrl}/pull/${number}` });
  const body = addMarker(renderFailure(failure), MARKER);
  try {
    const own = await findOwnComment(context, number, MARKER);
    await saveComment({ ...context, client: context.writer }, number, { own, body });
    return { code: 1, line: `stopped, ${cause}` };
  } catch (error) {
    return { code: 1, line: `stopped, ${cause}; the comment about it was not written: ${quote(error.message)}` };
  }
}

async function carryOut(context, step) {
  const { reason, live } = await orReason(() => lookAgain(context, step));
  if (reason) return { code: 0, line: `skipped, ${reason}` };
  try {
    return { code: 0, line: await merge(context, live) };
  } catch (error) {
    return stop(context, { ...step, cause: `the merge failed: ${quote(error.message)}` });
  }
}

async function act(input) {
  const [step] = readSteps(input.env.STEPS);
  // An absent token would make the client fall back to GITHUB_TOKEN, so it is passed as empty and refused.
  const context = { ...input, writer: input.createClient({ env: input.env, token: input.env.KEEPER_TOKEN ?? '' }) };
  const { code, line } = await carryOut(context, step);
  context.say(`#${step.number}: ${line}`);
  return code;
}

export async function run(name, { env, appendFile = appendFileDefault, createClient = createClientDefault, wait = waitDefault,
  stdout = (text) => process.stdout.write(text), evaluators: { judgePull: judge = judgePull, ...rules } = {} }) {
  if (!Object.hasOwn(COMMANDS, name)) throw new Error(`the lanes take one of ${Object.keys(COMMANDS).join(', ')}`);
  const mode = parseMode(env.GATE_MODE);
  const named = (env.GATE_SWEEP_LANES ?? '').split(',').map((lane) => lane.trim());
  const lanes = LANES.filter((lane) => named.includes(lane));
  if (mode === 'off' || lanes.length === 0 || (name === 'act' && mode !== 'active')) {
    stdout(`Nothing to do: Gate is ${mode}, and GATE_SWEEP_LANES turns on ${lanes.join(' and ') || 'no lane'}.\n`);
    return 0;
  }
  const root = repoRoot(import.meta.url), config = await loadConfig({ root });
  return COMMANDS[name]({ env, mode, rules, judge, root, config, appendFile, createClient, wait, client: createClient({ env }), repo: repoFromEnv(env),
    repoUrl: `${env.GITHUB_SERVER_URL ?? 'https://github.com'}/${env.GITHUB_REPOSITORY}`, keeper: resolveActor('app:release', config), say: (line) => stdout(inert([line])) });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = await run(process.argv[2], { env: process.env });
  } catch (error) {
    process.stderr.write(renderCrash(error, process.env));
    process.exitCode = 1;
  }
}
