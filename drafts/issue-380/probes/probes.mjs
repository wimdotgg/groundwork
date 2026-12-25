import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export const REPO = 'wimdotgg/groundwork-drill';
const DRILL = '.artifacts/drill';
const EVIDENCE = '.artifacts/issue-380/evidence';
const RULES_FILE = '.artifacts/s4a-prep/rulesets/probe-main.json';
const KEEPER_SLUG = 'wimdotgg-test-keeper';
const PRS = {fixture: 53, queue: 55, update: 57, epic: 58};
const ISSUES = {fixture: 52, queue: 54, fallback: 56};
const WRITING_COMMANDS = new Set(['fill-app-id', 'a7-main', 'a7-own-diff', 'a9-update', 'a9-queue', 'a6-merge-group', 'a7-sync', 'a6-epic', 'a12-env', 'a6-no-signal', 'cleanup']);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function validateAppId(value) {
  if (!/^\d+$/.test(String(value))) throw new Error('numeric App ID required');
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id <= 0) throw new Error('numeric App ID required');
  return id;
}

export function comparePermissions(actual = {}) {
  const expected = {contents: 'write', issues: 'write', pull_requests: 'write', checks: 'write', actions: 'read', metadata: 'read'};
  const grants = Object.fromEntries(Object.entries(actual).filter(([, level]) => level !== 'none'));
  const missing = Object.entries(expected).filter(([name, level]) => grants[name] !== level).map(([name, level]) => `${name}:${level}`);
  const unexpected = Object.keys(grants).filter(name => !(name in expected));
  return {ok: missing.length === 0 && unexpected.length === 0, expected, actual: grants, missing, unexpected};
}

export function classifyGate({signal = [], judge = [], gates = [], rules = [], appSlug = KEEPER_SLUG} = {}) {
  if (signal.length === 0) return {result: 'no-signal', action: 'request owner step 5'};
  const failedJudge = judge.find(run => run.conclusion === 'failure');
  if (failedJudge) return {result: 'judge-token-failure', action: 'owner replaces key or Client ID, then repeats step 2b to d', runId: failedJudge.databaseId};
  const wrongApp = gates.find(run => run.app?.slug !== appSlug);
  if (wrongApp) return {result: 'wrong-app', action: 'read ruleset integration_id before opening fallback', checkRunId: wrongApp.id};
  const integrationIds = rules.flatMap(rule => rule.rules ?? []).filter(rule => rule.type === 'required_status_checks').flatMap(rule => rule.parameters?.required_status_checks ?? []).filter(check => check.context === 'Gate').map(check => check.integration_id);
  if (gates.length > 0 && integrationIds.some(id => id === null || id === undefined || id === 'FILL_KEEPER_APP_ID')) return {result: 'missing-integration-id', action: 'read ruleset integration_id; fallback may be required'};
  if (judge.some(run => run.conclusion === 'success') && gates.length === 0) return {result: 'missing-integration-id', action: 'green judge but no Gate; read ruleset integration_id'};
  if (gates.some(run => run.app?.slug === appSlug && run.status === 'completed' && run.conclusion === 'success')) return {result: 'success', action: 'first result classified; owner can leave'};
  return {result: 'pending', action: 'wait up to 5 minutes, reading every 15 seconds'};
}

export function isAllowedWrite(command, args) {
  if (command === 'git') {
    if (args[0] !== '-C' || args[1] !== DRILL) return false;
    const gitArgs = args.slice(2);
    if (gitArgs.includes('--force') || gitArgs.includes('-f') || gitArgs.some(arg => arg.startsWith('--force='))) return false;
    if (gitArgs[0] === 'push') return gitArgs.length === 4 && gitArgs[1] === '-u' && gitArgs[2] === 'origin' && /^probe\/380-[a-z-]+$/.test(gitArgs[3]) || gitArgs.length === 3 && gitArgs[1] === 'origin' && /^probe\/380-[a-z-]+$/.test(gitArgs[2]);
    return ['merge', 'switch', 'add', 'commit', 'rm', 'fetch'].includes(gitArgs[0]);
  }
  if (command !== 'gh') return false;
  const [kind, action] = args;
  if (kind === 'pr' && action === 'create') return true;
  if (kind === 'pr' && action === 'edit') return args.includes('--base');
  if (kind === 'pr' && action === 'close') return true;
  if (kind === 'issue' && action === 'close') return true;
  if (kind === 'pr' && action === 'merge') {
    if (args[2] === String(PRS.queue)) return args.includes('--auto') && args.includes('--squash') && !args.includes('--merge');
    return args.includes('--merge') && !args.includes('--auto') && !args.includes('--squash');
  }
  return false;
}

function printable(command, args) {
  return [command, ...args].map(value => /[^\w./:=@+-]/.test(value) ? JSON.stringify(value) : value).join(' ');
}

export function isReadOnly(command, args) {
  if (command === 'git') return ['status', 'log', 'rev-parse', 'branch', 'show'].includes(args[2]);
  if (command !== 'gh') return false;
  if (args[0] === 'api') return !args.some(arg => ['-X', '--method', '-f', '-F', '--field', '--raw-field', '--input'].includes(arg));
  return (args[0] === 'pr' && ['view', 'list'].includes(args[1])) ||
    (args[0] === 'issue' && ['view', 'list'].includes(args[1])) ||
    (args[0] === 'run' && ['list', 'view'].includes(args[1]));
}

function execute(command, args, {dryRun = false, allowFailure = false} = {}) {
  const write = isAllowedWrite(command, args);
  const readOnly = isReadOnly(command, args);
  if (['git', 'gh'].includes(command) && !write && !readOnly) throw new Error(`write guard refused: ${printable(command, args)}`);
  if ((write || !readOnly) && dryRun) {
    console.log(printable(command, args));
    return '';
  }
  if (write && !process.env.GH_TOKEN) throw new Error('writing commands require token.mjs exec');
  try {
    return execFileSync(command, args, {encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 100 * 1024 * 1024}).trim();
  } catch (error) {
    if (allowFailure) return '';
    const message = `${error.stderr || error.message}`.trim();
    throw new Error(`${printable(command, args)} failed: ${message}`);
  }
}

async function read(command, args, {dryRun = false, json = true, allowFailure = false} = {}) {
  if (dryRun) {
    if (['git', 'gh'].includes(command) && !isAllowedWrite(command, args) && !isReadOnly(command, args)) throw new Error(`write guard refused: ${printable(command, args)}`);
    console.log(printable(command, args));
    return json ? null : '';
  }
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const output = execute(command, args, {allowFailure});
      if (!json) return output;
      return output ? JSON.parse(output) : null;
    } catch (error) {
      lastError = error;
      if (allowFailure || !/connect|TLS|timeout|ECONNRESET|ETIMEDOUT|EAI_AGAIN/i.test(error.message) || attempt === 3) break;
      await sleep(1000);
    }
  }
  if (allowFailure) return json ? null : '';
  throw lastError;
}

const gh = (args, options) => read('gh', args, options);
const git = (args, options) => read('git', ['-C', DRILL, ...args], {...options, json: false});
const api = (endpoint, options = {}) => gh(['api', endpoint, ...(options.paginate ? ['--paginate'] : [])], options);
const prView = (number, fields, options = {}) => gh(['pr', 'view', String(number), '--repo', REPO, '--json', fields.join(',')], options);
const reviews = (number, options = {}) => api(`repos/${REPO}/pulls/${number}/reviews`, options);
const checkRuns = (sha, options = {}) => api(`repos/${REPO}/commits/${sha}/check-runs`, options);
const runs = (workflow, options = {}) => gh(['run', 'list', '--repo', REPO, '--workflow', workflow, '--limit', '20', '--json', 'databaseId,event,headSha,status,conclusion,url,displayTitle,name,createdAt'], options);
const rulesets = (options = {}) => api(`repos/${REPO}/rulesets`, options);

async function rulesDetails(options = {}) {
  const list = await rulesets(options) ?? [];
  return Promise.all(list.map(rule => api(`repos/${REPO}/rulesets/${rule.id}`, options)));
}

async function prReading(number, options = {}) {
  const pr = await prView(number, ['number', 'url', 'headRefName', 'baseRefName', 'headRefOid', 'mergeStateStatus', 'mergeable', 'isDraft', 'autoMergeRequest', 'statusCheckRollup'], options);
  const reviewRows = await reviews(number, options) ?? [];
  return {pr, reviews: reviewRows.map(({id, state, commit_id, submitted_at}) => ({id, state, commit_id, submitted_at}))};
}

function save(command, data, dryRun) {
  if (dryRun) return;
  const evidence = {command, recordedAt: new Date().toISOString(), repo: REPO, ...data};
  fs.mkdirSync(EVIDENCE, {recursive: true});
  fs.writeFileSync(path.join(EVIDENCE, `${command}.json`), `${JSON.stringify(evidence, null, 2)}\n`);
}

function note(message) {
  console.log(message);
}

async function preflight(dryRun) {
  const [rules, main, issue43, ...prs] = await Promise.all([
    rulesDetails({dryRun}),
    api(`repos/${REPO}/branches/main`, {dryRun}),
    gh(['issue', 'view', '43', '--repo', REPO, '--json', 'state,stateReason,url'], {dryRun}),
    ...Object.values(PRS).map(number => prReading(number, {dryRun}))
  ]);
  const branches = dryRun ? null : await api(`repos/${REPO}/branches?per_page=100`, {dryRun});
  save('preflight', {rulesets: rules, main, issue43, branches, prs}, dryRun);
  note(dryRun ? 'preflight dry run complete' : `main ${main?.commit?.sha}; #43 ${issue43?.state}; PRs ${prs.map(row => `#${row.pr.number} ${row.pr.mergeStateStatus}${row.pr.autoMergeRequest ? ' ARMED' : ''}`).join('; ')}`);
}

async function fillAppId(idText, dryRun) {
  const id = validateAppId(idText);
  if (dryRun) {
    note(`write ${RULES_FILE} integration_id=${id}; validate numeric integration_id`);
    return;
  }
  const rules = JSON.parse(fs.readFileSync(RULES_FILE, 'utf8'));
  const check = rules.rules.find(rule => rule.type === 'required_status_checks')?.parameters?.required_status_checks?.find(item => item.context === 'Gate');
  if (!check) throw new Error('Gate required_status_check not found');
  check.integration_id = id;
  if (!Number.isSafeInteger(check.integration_id)) throw new Error('unfilled App ID');
  fs.writeFileSync(RULES_FILE, `${JSON.stringify(rules, null, 2)}\n`);
  const verified = JSON.parse(fs.readFileSync(RULES_FILE, 'utf8'));
  const savedId = verified.rules.find(rule => rule.type === 'required_status_checks').parameters.required_status_checks.find(item => item.context === 'Gate').integration_id;
  if (savedId !== id) throw new Error('App ID validation failed');
  save('fill-app-id', {appId: id, file: RULES_FILE, validated: true}, false);
  note(`integration_id ${id} saved and validated`);
}

async function keeperPermissions(slug, dryRun) {
  const result = await gh(['api', `apps/${slug}`, '--jq', '{permissions}'], {dryRun, allowFailure: true});
  if (dryRun) return;
  if (!result) {
    save('keeper-permissions', {slug, status: 'not-readable', message: `keeper App ${slug} does not exist yet or is not readable; use the owner permission check`}, false);
    note(`keeper App ${slug} does not exist yet or is not readable; no crash, owner step 1a is the record`);
    return;
  }
  const comparison = comparePermissions(result.permissions);
  save('keeper-permissions', {slug, status: 'read', ...comparison}, false);
  note(comparison.ok ? `${slug}: six expected grants, no others` : `${slug}: permission drift; missing ${comparison.missing.join(',') || 'none'}; unexpected ${comparison.unexpected.join(',') || 'none'}`);
  if (!comparison.ok) throw new Error('keeper permission drift');
}

async function rulesReadback(dryRun) {
  const rules = await rulesDetails({dryRun});
  save('rules-readback', {rulesets: rules}, dryRun);
  if (!dryRun) for (const rule of rules) {
    const wait = rule.rules?.find(item => item.type === 'merge_queue')?.parameters?.min_entries_to_merge_wait_minutes;
    const approvals = rule.rules?.find(item => item.type === 'pull_request')?.parameters?.required_approving_review_count;
    const checks = rule.rules?.filter(item => item.type === 'required_status_checks').flatMap(item => item.parameters.required_status_checks.map(check => `${check.context}:${check.integration_id}`)).join(',');
    note(`${rule.id} ${rule.name} ${rule.enforcement} wait=${wait ?? 'none'} approvals=${approvals ?? 'none'} checks=${checks || 'none'}`);
  }
}

async function firstGate(dryRun) {
  const before = {};
  for (const [name, number] of Object.entries({queue: PRS.queue, update: PRS.update, epic: PRS.epic})) before[name] = await prReading(number, {dryRun});
  const [signal, judge, rules] = await Promise.all([runs('signal.yml', {dryRun}), runs('judge.yml', {dryRun}), rulesDetails({dryRun})]);
  const classifications = {};
  for (const [name, reading] of Object.entries(before)) {
    const sha = reading?.pr?.headRefOid;
    const checks = dryRun ? null : await checkRuns(sha, {dryRun});
    const gates = checks?.check_runs?.filter(run => run.name === 'Gate').map(({id, head_sha, app, status, conclusion, output, html_url}) => ({id, head_sha, app: app?.slug, status, conclusion, output, url: html_url})) ?? [];
    const matchingSignal = signal?.filter(run => run.headSha === sha) ?? [];
    const signalIds = new Set(matchingSignal.map(run => run.databaseId));
    const matchingJudge = judge?.filter(run => signalIds.has(run.databaseId) || run.headSha === sha) ?? [];
    classifications[name] = classifyGate({signal: matchingSignal, judge: matchingJudge, gates, rules});
    if (reading) Object.assign(reading, {signal: matchingSignal, judge: matchingJudge, gates, classification: classifications[name]});
    if (!dryRun) note(`${name} #${reading.pr.number} ${classifications[name].result}: ${classifications[name].action}`);
  }
  save('first-gate', {appSlug: KEEPER_SLUG, prs: before}, dryRun);
}

async function updateOwnDiff(dryRun, ownDiff) {
  const before = await prReading(PRS.update, {dryRun});
  if (dryRun) {
    await git(['fetch', 'origin'], {dryRun: true});
    await git(['switch', 'probe/380-update'], {dryRun: true});
    if (!ownDiff) await git(['merge', 'origin/main'], {dryRun: true});
    else note('append one UTC probe line to docs/probe-380-update.md in the drill clone');
    await git(['push', 'origin', 'probe/380-update'], {dryRun: true});
  } else {
    await git(['fetch', 'origin']);
    await git(['switch', 'probe/380-update']);
    if (!ownDiff) await git(['merge', 'origin/main']);
    else {
      const file = path.join(DRILL, 'docs/probe-380-update.md');
      if (!fs.existsSync(file)) throw new Error(`${file} is missing`);
      fs.appendFileSync(file, `\nOwn-diff probe ${new Date().toISOString()}\n`);
      await git(['add', 'docs/probe-380-update.md']);
      await git(['commit', '-m', 'chore(probes): update own diff']);
    }
    await git(['push', 'origin', 'probe/380-update']);
  }
  const after = await prReading(PRS.update, {dryRun});
  const command = ownDiff ? 'a7-own-diff' : 'a7-main';
  save(command, {before, after}, dryRun);
  if (!dryRun) note(`${command}: ${before.pr.headRefOid} -> ${after.pr.headRefOid}; reviews ${after.reviews.map(review => `${review.state}@${review.commit_id}`).join(',') || 'none'}`);
}

async function retarget(number, command, dryRun) {
  const before = await prReading(number, {dryRun});
  const head = before?.pr?.headRefOid ?? 'HEAD_SHA';
  const checksBefore = dryRun ? null : await checkRuns(head, {dryRun});
  await gh(['pr', 'edit', String(number), '--repo', REPO, '--base', 'probe/380-base'], {dryRun});
  const base = await prReading(number, {dryRun});
  const baseChecks = dryRun ? null : await checkRuns(base.pr.headRefOid, {dryRun});
  await gh(['pr', 'edit', String(number), '--repo', REPO, '--base', 'main'], {dryRun});
  const after = await prReading(number, {dryRun});
  const afterChecks = dryRun ? null : await checkRuns(after.pr.headRefOid, {dryRun});
  const timeline = dryRun ? null : await api(`repos/${REPO}/issues/${number}/timeline`, {dryRun, paginate: true});
  save(command, {before: {...before, checkRuns: checksBefore}, probeBase: {...base, checkRuns: baseChecks}, main: {...after, checkRuns: afterChecks}, timeline}, dryRun);
  if (!dryRun) note(`${command}: reviews on main ${after.reviews.map(review => `${review.state}@${review.commit_id}`).join(',') || 'none'}`);
}

async function mergeGroup(dryRun) {
  const before = await prReading(PRS.queue, {dryRun});
  await gh(['pr', 'merge', String(PRS.queue), '--repo', REPO, '--auto', '--squash'], {dryRun});
  if (dryRun) {
    note('poll signal.yml, judge.yml and Gate on merge_group head SHA every 15 seconds for at most 5 minutes');
    return;
  }
  const result = await waitForGate(before.pr.headRefOid, 'merge_group');
  const after = await prReading(PRS.queue, {dryRun});
  save('a6-merge-group', {before, ...result, after}, false);
  note(`merge_group: ${result.classification.result}; PR state ${after.pr.mergeStateStatus}`);
}

async function waitForGate(originalSha, event) {
  const deadline = Date.now() + 5 * 60 * 1000;
  let latest = {};
  while (Date.now() <= deadline) {
    const [signal, judge, pr] = await Promise.all([runs('signal.yml'), runs('judge.yml'), prView(PRS.queue, ['headRefOid', 'mergeStateStatus', 'statusCheckRollup'])]);
    const candidates = signal.filter(run => run.event === event);
    const shas = [...new Set([...candidates.map(run => run.headSha), pr.headRefOid])];
    const checks = await Promise.all(shas.map(checkRuns));
    const gates = checks.flatMap(item => item.check_runs ?? []).filter(run => run.name === 'Gate').map(run => ({id: run.id, head_sha: run.head_sha, app: run.app?.slug, status: run.status, conclusion: run.conclusion, output: run.output, url: run.html_url}));
    latest = {signal: candidates, judge, gates, mergeStateStatus: pr.mergeStateStatus};
    const classification = classifyGate({...latest, rules: await rulesDetails()});
    if (classification.result !== 'pending') return {...latest, classification};
    await sleep(15000);
  }
  return {...latest, classification: {result: 'none within 5 minutes', action: 'record and stop this wait'}};
}

async function syncProbe(dryRun) {
  const before = await prReading(PRS.epic, {dryRun});
  if (dryRun) {
    await git(['fetch', 'origin'], {dryRun: true});
    await git(['switch', '-c', 'probe/380-sync', 'probe/380-epic'], {dryRun: true});
    await git(['merge', 'origin/main'], {dryRun: true});
    await git(['push', '-u', 'origin', 'probe/380-sync'], {dryRun: true});
    await gh(['pr', 'create', '--repo', REPO, '--base', 'probe/380-epic', '--head', 'probe/380-sync', '--title', 'chore(probes): sync Epic stand-in', '--body', 'Probe A7 sync stand-in. Merge into probe/380-epic only.'], {dryRun: true});
    note('gh pr merge SYNC_PR --repo wimdotgg/groundwork-drill --merge');
  } else {
    const existing = await gh(['pr', 'list', '--repo', REPO, '--state', 'all', '--head', 'probe/380-sync', '--json', 'number,state,url'], {});
    await git(['fetch', 'origin']);
    await git(['switch', '-c', 'probe/380-sync', 'probe/380-epic']);
    await git(['merge', 'origin/main']);
    await git(['push', '-u', 'origin', 'probe/380-sync']);
    const created = existing?.length ? existing[0] : {number: Number((await gh(['pr', 'create', '--repo', REPO, '--base', 'probe/380-epic', '--head', 'probe/380-sync', '--title', 'chore(probes): sync Epic stand-in', '--body', 'Probe A7 sync stand-in. Merge into probe/380-epic only.'], {json: false})).split('/').pop())};
    const syncPr = await prView(created.number, ['baseRefName', 'state', 'mergedAt']);
    if (syncPr.baseRefName !== 'probe/380-epic') throw new Error('sync PR base guard failed');
    if (syncPr.state === 'OPEN' && !syncPr.mergedAt) await gh(['pr', 'merge', String(created.number), '--repo', REPO, '--merge'], {json: false});
    save('a7-sync', {before, syncPr: created, after: await prReading(PRS.epic)}, false);
  }
  if (dryRun) return;
  note('a7-sync: sync PR merged; PR_EPIC reviews and head saved');
}

async function epicProbe(dryRun) {
  if (dryRun) {
    await git(['fetch', 'origin'], {dryRun: true});
    await git(['switch', '-c', 'probe/380-gate-epic', 'origin/main'], {dryRun: true});
    note('create docs/probe-380-gate-epic.md');
    await git(['add', 'docs/probe-380-gate-epic.md'], {dryRun: true});
    await git(['commit', '-m', 'chore(probes): add Epic Gate fixture'], {dryRun: true});
    await git(['push', '-u', 'origin', 'probe/380-gate-epic'], {dryRun: true});
    await gh(['pr', 'create', '--repo', REPO, '--base', 'epic/21', '--head', 'probe/380-gate-epic', '--title', 'chore(probes): probe Epic Gate', '--body', 'Probe A6 on an Epic base. Close without merging.'], {dryRun: true});
    note('read Gate for up to 5 minutes, then gh pr close GATE_EPIC_PR --repo wimdotgg/groundwork-drill');
    return;
  }
  await git(['fetch', 'origin']);
  await git(['switch', '-c', 'probe/380-gate-epic', 'origin/main']);
  fs.writeFileSync(path.join(DRILL, 'docs/probe-380-gate-epic.md'), 'probe\n');
  await git(['add', 'docs/probe-380-gate-epic.md']);
  await git(['commit', '-m', 'chore(probes): add Epic Gate fixture']);
  await git(['push', '-u', 'origin', 'probe/380-gate-epic']);
  const number = Number((await gh(['pr', 'create', '--repo', REPO, '--base', 'epic/21', '--head', 'probe/380-gate-epic', '--title', 'chore(probes): probe Epic Gate', '--body', 'Probe A6 on an Epic base. Close without merging.'], {json: false})).split('/').pop());
  const pr = await prReading(number);
  const result = await waitForPrGate(number, pr.pr.headRefOid);
  await gh(['pr', 'close', String(number), '--repo', REPO], {json: false});
  save('a6-epic', {pr, ...result, closed: true}, false);
  note(`a6-epic: ${result.classification.result}; PR #${number} closed unmerged`);
}

async function waitForPrGate(number, sha) {
  const deadline = Date.now() + 5 * 60 * 1000;
  while (Date.now() <= deadline) {
    const [checks, signal, judge] = await Promise.all([checkRuns(sha), runs('signal.yml'), runs('judge.yml')]);
    const gates = checks.check_runs.filter(run => run.name === 'Gate').map(run => ({id: run.id, head_sha: run.head_sha, app: run.app?.slug, status: run.status, conclusion: run.conclusion, output: run.output, url: run.html_url}));
    const matchingSignal = signal.filter(run => run.headSha === sha);
    const matchingJudge = judge.filter(run => run.headSha === sha);
    const classification = classifyGate({signal: matchingSignal, judge: matchingJudge, gates, rules: await rulesDetails()});
    if (classification.result !== 'pending') return {signal: matchingSignal, judge: matchingJudge, gates, classification};
    await sleep(15000);
  }
  return {signal: [], judge: [], gates: [], classification: {result: 'none within 5 minutes', action: 'record and stop this wait'}};
}

async function isolation(dryRun) {
  const signal = await runs('signal.yml', {dryRun});
  const run = signal?.find(item => item.event === 'pull_request') ?? signal?.[0];
  const log = dryRun || !run ? '' : await gh(['run', 'view', String(run.databaseId), '--repo', REPO, '--log'], {json: false, allowFailure: true});
  const eventLines = log.split('\n').filter(line => /EVENT_NAME|EVENT_REF|pull_request|merge_group/.test(line));
  save('a6-isolation', {run, eventLines, interpretation: 'event and number only; no environment or secret values requested'}, dryRun);
  if (!dryRun) note(run ? `signal run ${run.databaseId} ${run.url}; ${eventLines.length} event lines saved` : 'no signal run found');
}

async function envAccess(dryRun) {
  if (dryRun) {
    await git(['switch', '-c', 'probe/380-env-access'], {dryRun: true});
    note('copy .artifacts/s4a-prep/workflows/env-access.yml to drill .github/workflows/env-access.yml');
    await git(['add', '.github/workflows/env-access.yml'], {dryRun: true});
    await git(['commit', '-m', 'chore(probes): check environment refusal'], {dryRun: true});
    await git(['push', '-u', 'origin', 'probe/380-env-access'], {dryRun: true});
    note('poll env-access runs every 15 seconds for at most 5 minutes; expected refusal before job starts');
    return;
  }
  await git(['switch', '-c', 'probe/380-env-access']);
  fs.mkdirSync(path.join(DRILL, '.github/workflows'), {recursive: true});
  fs.copyFileSync('.artifacts/s4a-prep/workflows/env-access.yml', path.join(DRILL, '.github/workflows/env-access.yml'));
  await git(['add', '.github/workflows/env-access.yml']);
  await git(['commit', '-m', 'chore(probes): check environment refusal']);
  await git(['push', '-u', 'origin', 'probe/380-env-access']);
  const deadline = Date.now() + 5 * 60 * 1000;
  let matching = [];
  while (Date.now() <= deadline) {
    const list = await runs('env-access.yml');
    matching = list.filter(run => run.event === 'push');
    if (matching.some(run => run.status === 'completed')) break;
    await sleep(15000);
  }
  save('a12-env', {runs: matching, result: matching.length ? matching[0].conclusion : 'none within 5 minutes', expected: 'refusal before job starts'}, false);
  note(`a12-env: ${matching.length ? `${matching[0].conclusion} ${matching[0].url}` : 'none within 5 minutes'}`);
}

async function noSignal(dryRun) {
  if (dryRun) {
    await git(['switch', '-c', 'probe/380-no-signal', 'origin/main'], {dryRun: true});
    await git(['rm', '.github/workflows/signal.yml'], {dryRun: true});
    await git(['commit', '-m', 'chore(probes): remove signal'], {dryRun: true});
    await git(['push', '-u', 'origin', 'probe/380-no-signal'], {dryRun: true});
    await gh(['pr', 'create', '--repo', REPO, '--base', 'main', '--head', 'probe/380-no-signal', '--title', 'chore(probes): probe missing signal', '--body', 'Probe A6 missing signal. Never merge.'], {dryRun: true});
    note('poll signal and Gate every 15 seconds for at most 5 minutes; leave PR open for cleanup');
    return;
  }
  await git(['switch', '-c', 'probe/380-no-signal', 'origin/main']);
  await git(['rm', '.github/workflows/signal.yml']);
  await git(['commit', '-m', 'chore(probes): remove signal']);
  await git(['push', '-u', 'origin', 'probe/380-no-signal']);
  const number = Number((await gh(['pr', 'create', '--repo', REPO, '--base', 'main', '--head', 'probe/380-no-signal', '--title', 'chore(probes): probe missing signal', '--body', 'Probe A6 missing signal. Never merge.'], {json: false})).split('/').pop());
  const pr = await prReading(number);
  const result = await waitForPrGate(number, pr.pr.headRefOid);
  save('a6-no-signal', {pr, ...result, fallbackCaveat: 'with pull_request_target fallback, main still supplies signal; #393 must prove deletion separately'}, false);
  note(`a6-no-signal: ${result.classification.result}; PR #${number} remains unmerged`);
}

async function cleanup(dryRun) {
  const open = await gh(['pr', 'list', '--repo', REPO, '--state', 'open', '--json', 'number,headRefName,baseRefName,mergedAt,url'], {dryRun});
  const fixtures = open?.filter(pr => [PRS.queue, PRS.update, PRS.epic].includes(pr.number) || pr.headRefName.startsWith('probe/380-')) ?? [];
  if (dryRun) {
    note('gh pr close each unmerged fixture PR --repo wimdotgg/groundwork-drill');
    note('gh issue close 52, 54 and 56 only when open --repo wimdotgg/groundwork-drill');
    return;
  }
  const closed = [];
  for (const pr of fixtures) {
    await gh(['pr', 'close', String(pr.number), '--repo', REPO], {json: false});
    closed.push(pr.number);
  }
  const issues = [];
  for (const number of Object.values(ISSUES)) {
    const issue = await gh(['issue', 'view', String(number), '--repo', REPO, '--json', 'state,url']);
    if (issue.state === 'OPEN') {
      await gh(['issue', 'close', String(number), '--repo', REPO], {json: false});
      issues.push(number);
    }
  }
  save('cleanup', {closedPrs: closed, closedIssues: issues, kept: 'App, environment and probe ruleset'}, false);
  note(`cleanup: closed PRs ${closed.join(',') || 'none'}; issues ${issues.join(',') || 'none'}`);
}

function allParallel(dryRun) {
  const order = [
    '1. a7-main, then a7-own-diff (same PR; sequential)',
    '2. a9-update, then a9-queue (retargets change queue state; sequential)',
    '3. a6-merge-group (only after a9-queue)',
    '4. a7-sync (independent of a7-main/a9-update; do not run beside a6-merge-group)',
    '5. a6-epic, a6-isolation and a12-env may run together after the fixture merge',
    '6. a6-no-signal (independent reads, but keep its PR unmerged)',
    '7. cleanup last, alone',
    'Expected: about 25 minutes sequential; parallel independent probes save 5 to 10 minutes'
  ];
  save('all-parallel', {order}, dryRun);
  for (const line of order) note(line);
}

export async function main(argv = process.argv.slice(2)) {
  const dryRun = argv.includes('--dry-run');
  const args = argv.filter(arg => arg !== '--dry-run');
  const [command, value] = args;
  if (WRITING_COMMANDS.has(command) && dryRun) note(`DRY RUN ${command}: no writes`);
  switch (command) {
    case 'preflight': await preflight(dryRun); break;
    case 'fill-app-id': await fillAppId(value, dryRun); break;
    case 'keeper-permissions': if (!value) throw new Error('keeper-permissions requires an App slug'); await keeperPermissions(value, dryRun); break;
    case 'rules-readback': await rulesReadback(dryRun); break;
    case 'first-gate': await firstGate(dryRun); break;
    case 'a7-main': await updateOwnDiff(dryRun, false); break;
    case 'a7-own-diff': await updateOwnDiff(dryRun, true); break;
    case 'a9-update': await retarget(PRS.update, command, dryRun); break;
    case 'a9-queue': await retarget(PRS.queue, command, dryRun); break;
    case 'a6-merge-group': await mergeGroup(dryRun); break;
    case 'a7-sync': await syncProbe(dryRun); break;
    case 'a6-epic': await epicProbe(dryRun); break;
    case 'a6-isolation': await isolation(dryRun); break;
    case 'a12-env': await envAccess(dryRun); break;
    case 'a6-no-signal': await noSignal(dryRun); break;
    case 'cleanup': await cleanup(dryRun); break;
    case 'all-parallel': allParallel(dryRun); break;
    default: throw new Error('usage: probes.mjs <preflight|fill-app-id|keeper-permissions|rules-readback|first-gate|a7-main|a7-own-diff|a9-update|a9-queue|a6-merge-group|a7-sync|a6-epic|a6-isolation|a12-env|a6-no-signal|cleanup|all-parallel> [--dry-run]');
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
