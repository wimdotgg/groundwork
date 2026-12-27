// The choice of the sweep (spec 7.2): which PR to `main` could be merged now, and why no other. It only reads.
import path from 'node:path';
import { setTimeout as waitDefault } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { loadConfig, repoRoot } from '../lib/config.mjs';
import { apiPath, createClient as createClientDefault, repoFromEnv } from '../lib/github.mjs';
import { isTrustedAuthor, sameLogin } from '../lib/trust.mjs';
import { isList, isText, isTime } from './facts.mjs';
import { readGateResult } from './gate-result.mjs';
import { quote } from './guidance.mjs';
import { judgePull } from './judge.mjs';
import { parseMode, renderCrash } from './main.mjs';
import { TITLES, inert, readPull } from './post.mjs';
import { readOpenPulls } from './read-pr.mjs';
import { pullKind } from './requirements.mjs';

const LANES = ['merge'];
const EPIC_HEAD = 'epic/';
const LANDING = 'it is a landing, which this lane does not merge yet (#590). With the approval of the owner a session runs';
const WRAPPER = 'node scripts/agent/token.mjs exec --';
const WORKFLOWS = '.github/workflows/';
const PAUSE_MS = 5000;
const OTHER_LANES = { dependabot: 'a dependency update waits for lane `dependency` (#405)', release: 'a release PR waits for lane `release` (#406)' };
const COMMANDS = { choose };

const pathOf = ({ repo }, template, values) => apiPath(`/repos/{owner}/{repo}/${template}`, { ...values, ...repo });
const get = async (context, template, values) => (await context.client.request('GET', pathOf(context, template, values))).data;
/** A read that fails is a reason to do nothing, like any other. */
const orReason = (read) => read().catch((error) => ({ reason: `a read failed: ${quote(error.message)}` }));

async function readBehind(context, base, head) {
  const behind = (await get(context, 'compare/{base}...{head}', { base, head }))?.behind_by;
  if (!Number.isSafeInteger(behind)) throw new Error('GitHub did not say how far a branch is behind');
  return behind;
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
  const reason = await gateProblem(context, live);
  if (reason) return { reason };
  if (await readBehind(context, 'main', live.head.sha) > 0) return { reason: `it is behind \`main\` and waits for ${updaterOf(live)}` };
  return { live, lane: 'merge' };
}

const LANE_PROBLEMS = {
  merge({ number, head, auto_merge: armed, mergeable_state: state }) {
    // GitHub does not start an auto-merge that was armed while a rule blocked, so an armed PR is taken like any other.
    if (armed === undefined) return 'GitHub did not say whether its auto-merge is armed';
    if (state !== 'clean') return `GitHub gives its merge state as ${quote(state)}`;
    return head.ref.startsWith(EPIC_HEAD) ? `${LANDING} \`${WRAPPER} gh pr merge ${number} --auto --squash --subject "<title> (#${number})" --body "<release notes or empty>"\`` : null;
  },
};

const isWorkflow = ({ filename, previous_filename: previous }) => [filename, previous].some((name) => name?.startsWith(WORKFLOWS));

async function touchesWorkflows(context, { live }) {
  const own = await context.client.paginate(pathOf(context, 'pulls/{number}/files', { number: live.number }));
  if (!isList(own, (file) => isText(file?.filename))) throw new Error('GitHub returned a malformed file');
  const isWhole = own.length >= live.changed_files;
  return !isWhole || own.some(isWorkflow);
}

async function workflowProblem(context, found) {
  const problem = `it touches \`${WORKFLOWS}\` or its files are not all known, which waits for #401`;
  try {
    return await touchesWorkflows(context, found) ? problem : null;
  } catch (error) {
    return `${problem}: ${quote(error.message)}`;
  }
}

/** Everything a step needs besides a fresh judgement. */
async function prepare(context, found) {
  const { live, lane } = found;
  const reason = LANE_PROBLEMS[lane](live) ?? await workflowProblem(context, found);
  if (reason) return { reason };
  return { step: { lane, number: live.number } };
}

async function decide(context, { live, lane }) {
  const ready = await prepare(context, { live, lane });
  if (ready.reason) return ready;
  const { result, failures = [] } = await context.judge(context, { live, openPulls: context.openPulls }, context.rules);
  return result === 'pass' ? ready : { reason: `a fresh judgement gives ${quote(result)}: ${quote(failures[0]?.what)}` };
}

const describeChoice = ({ live, lane }) => `chosen for lane \`${lane}\` at ${live.head.sha}`;

/** Offers a lane to its PRs, oldest first, until one takes it. */
async function takeLane(context, offers) {
  let taken;
  for (const offer of offers) {
    const next = taken ? { reason: `lane \`${taken.lane}\` goes to #${taken.number} in this run` } : await orReason(() => decide(context, offer));
    taken ??= next.step;
    context.say(`#${offer.live.number}: ${next.reason ? `skipped, ${next.reason}` : describeChoice(offer)}`);
  }
}

// An unreadable time is a skip, so here it only must not disturb the order of the others.
const createdAt = ({ created_at: time }) => (isTime(time) ? Date.parse(time) : 0);
const byAge = (a, b) => createdAt(a) - createdAt(b) || a.number - b.number;

async function choose(input) {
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
  await takeLane(context, offers.merge);
  context.say('Nothing was written: this job only reads.');
  return 0;
}

export async function run(name, { env, createClient = createClientDefault, wait = waitDefault,
  stdout = (text) => process.stdout.write(text), evaluators: { judgePull: judge = judgePull, ...rules } = {} }) {
  if (!Object.hasOwn(COMMANDS, name)) throw new Error(`the lanes take one of ${Object.keys(COMMANDS).join(', ')}`);
  const mode = parseMode(env.GATE_MODE);
  const named = (env.GATE_SWEEP_LANES ?? '').split(',').map((lane) => lane.trim());
  const lanes = LANES.filter((lane) => named.includes(lane));
  if (mode === 'off' || lanes.length === 0) {
    stdout(`Nothing to do: Gate is ${mode}, and GATE_SWEEP_LANES turns on ${lanes.join(' and ') || 'no lane'}.\n`);
    return 0;
  }
  const root = repoRoot(import.meta.url), config = await loadConfig({ root });
  return COMMANDS[name]({ env, rules, judge, root, config, wait, client: createClient({ env }), repo: repoFromEnv(env),
    repoUrl: `${env.GITHUB_SERVER_URL ?? 'https://github.com'}/${env.GITHUB_REPOSITORY}`, say: (line) => stdout(inert([line])) });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    process.exitCode = await run(process.argv[2], { env: process.env });
  } catch (error) {
    process.stderr.write(renderCrash(error, process.env));
    process.exitCode = 1;
  }
}
