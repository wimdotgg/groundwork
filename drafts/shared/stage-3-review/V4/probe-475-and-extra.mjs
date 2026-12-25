import { mkdtemp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadConfig } from '../../../scripts/lib/config.mjs';
import { createFixtureClient } from '../../../scripts/lib/github.mjs';
import { evaluate as evaluateSettingsPlan } from '../../../scripts/ci/settings-plan.mjs';
import {
  PROTECTED_LABELS_EVENT_POLICY,
  loadDesiredState,
  readLiveState,
  compareStates,
} from '../../../scripts/lib/settings.mjs';
import { runCheck } from '../../../scripts/groundwork/check.mjs';
import { applySections } from '../../../scripts/groundwork/apply-settings.mjs';
import { STEPS, main as setupMain } from '../../../scripts/owner/setup.mjs';
import { runCheckpoint } from '../../../scripts/agent/checkpoint.mjs';
import { release } from '../../../scripts/agent/release.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const config = await loadConfig({ root: ROOT });
const handoverTemplate = await readFile(path.join(ROOT, '.github/groundwork/templates/handover-comment.md'), 'utf8');

const out = [];
const log = (name, value) => out.push({ name, value });

// 1. Full #475 end-to-end simulation on a project (`repo: 'widget'`, `org: 'wimdotgg'`)
const tempDir = await mkdtemp(path.join(os.tmpdir(), 'v4-475-full-'));
try {
  const realSettings = JSON.parse(await readFile(path.join(ROOT, '.github/groundwork/settings.json'), 'utf8'));
  const realLabels = JSON.parse(await readFile(path.join(ROOT, '.github/groundwork/labels.json'), 'utf8'));
  const mainRuleset = JSON.parse(await readFile(path.join(ROOT, '.github/groundwork/rulesets/main.json'), 'utf8'));

  async function makeProjectRoot(mutator) {
    const dir = await mkdtemp(path.join(tempDir, 'proj-'));
    const gw = path.join(dir, '.github', 'groundwork');
    await mkdir(path.join(gw, 'rulesets'), { recursive: true });
    const s = structuredClone(realSettings);
    delete s.controlRepository;
    s.repository.allow_merge_commit = false;
    mutator(s);
    await writeFile(path.join(gw, 'settings.json'), JSON.stringify(s));
    await writeFile(path.join(gw, 'labels.json'), JSON.stringify(realLabels));
    await writeFile(path.join(gw, 'rulesets', 'main.json'), JSON.stringify(mainRuleset));
    return { dir, settings: s };
  }

  const R = '/repos/wimdotgg/widget';
  const ok = (data) => ({ status: 200, data });

  function projectLiveRoutes(settings, labels) {
    return {
      [`GET ${R}/contents/.github/CODEOWNERS`]: ok({
        encoding: 'base64',
        content: Buffer.from('/.github/ @wianvdm\n', 'utf8').toString('base64'),
      }),
      [`GET ${R}/contents/.github/groundwork/kit-version.txt`]: ok({ content: 'djAuMTEuMQo=' }),
      [`GET ${R}`]: ok({ ...settings.repository, name: 'widget' }),
      [`GET ${R}/teams?per_page=100`]: ok([]),
      [`GET ${R}/private-vulnerability-reporting`]: ok({ enabled: true }),
      [`GET ${R}/vulnerability-alerts`]: { status: 204 },
      [`GET ${R}/automated-security-fixes`]: ok({ enabled: true, paused: false }),
      [`GET ${R}/code-scanning/default-setup`]: ok({ state: 'configured' }),
      [`GET ${R}/actions/permissions`]: ok(settings.actions?.permissions ?? {}),
      [`GET ${R}/actions/permissions/workflow`]: ok(settings.actions?.workflow ?? {}),
      [`GET ${R}/actions/permissions/fork-pr-contributor-approval`]: ok(settings.actions?.fork_pr_contributor_approval ?? {}),
      [`GET ${R}/actions/variables?per_page=100`]: ok({
        variables: [{ name: 'GROUNDWORK_READY', value: 'true' }, { name: 'DEPLOY_ENABLED', value: 'true' }],
      }),
      [`GET ${R}/environments?per_page=100`]: ok({
        environments: [
          { name: 'release', can_admins_bypass: true, deployment_branch_policy: { protected_branches: false, custom_branch_policies: true }, protection_rules: [] },
          { name: 'production', can_admins_bypass: false, deployment_branch_policy: { protected_branches: false, custom_branch_policies: true }, protection_rules: [{ type: 'required_reviewers', prevent_self_review: false, reviewers: [{ type: 'User', reviewer: { login: 'wianvdm' } }] }] },
        ],
      }),
      [`GET ${R}/environments/release/deployment-branch-policies?per_page=100`]: ok({ branch_policies: [{ id: 1, name: 'main', type: 'branch' }] }),
      [`GET ${R}/environments/release/secrets?per_page=100`]: ok({ secrets: [{ name: 'RELEASE_APP_KEY' }] }),
      [`GET ${R}/environments/release/variables?per_page=100`]: ok({ variables: [{ name: 'RELEASE_APP_CLIENT_ID' }] }),
      [`GET ${R}/environments/production/deployment-branch-policies?per_page=100`]: ok({ branch_policies: [{ id: 2, name: 'v*', type: 'tag' }] }),
      [`GET ${R}/environments/production/secrets?per_page=100`]: ok({ secrets: [] }),
      [`GET ${R}/environments/production/variables?per_page=100`]: ok({ variables: [] }),
      [`GET ${R}/labels?per_page=100`]: ok(labels.labels),
      [`GET ${R}/rulesets?includes_parents=false&per_page=100`]: ok([{ id: 1, name: 'main', target: 'branch' }]),
      [`GET ${R}/rulesets/1`]: ok({ id: 1, ...mainRuleset, bypass_actors: [{ actor_type: 'OrganizationAdmin', actor_id: null, bypass_mode: 'pull_request' }] }),
    };
  }

  for (const [caseName, mutator] of [
    ['without actions.eventPolicies', (s) => { delete s.actions.eventPolicies; }],
    ['with empty actions.eventPolicies: []', (s) => { s.actions.eventPolicies = []; }],
    ['with partial actions (permissions only, no workflow/fork_pr/eventPolicies)', (s) => { s.actions = { permissions: s.actions.permissions }; }],
    ['without actions section at all', (s) => { delete s.actions; }],
  ]) {
    const { dir, settings } = await makeProjectRoot(mutator);
    const calls = [];
    // Note: NO `/actions/policies` route in projectLiveRoutes — any call to `/actions/policies` would throw!
    const client = createFixtureClient(projectLiveRoutes(settings, realLabels), { onCall: (c) => calls.push(`${c.method} ${c.path}`) });
    const projectConfig = { ...config, deploy: 'scripts' };
    const checkRes = await runCheck({ client, token: 'tok', org: 'wimdotgg', repo: 'widget', settingsRoot: dir, config: projectConfig, env: {}, log: () => {} });

    // Also test applySections(['settings']) — again with NO `/actions/policies` route!
    const applyRoutes = {
      ...projectLiveRoutes(settings, realLabels),
      [`PATCH ${R}`]: ok({}),
      [`PUT ${R}/private-vulnerability-reporting`]: ok({}),
      [`PUT ${R}/vulnerability-alerts`]: ok({}),
      [`PUT ${R}/automated-security-fixes`]: ok({}),
      [`PUT ${R}/actions/permissions`]: ok({}),
      [`PUT ${R}/actions/permissions/workflow`]: ok({}),
      [`PUT ${R}/actions/permissions/fork-pr-contributor-approval`]: ok({}),
      'GET /users/wianvdm': ok({ id: 11 }),
      [`PUT ${R}/environments/release`]: ok({}),
      [`PUT ${R}/environments/production`]: ok({}),
    };
    const applyCalls = [];
    const applyClient = createFixtureClient(applyRoutes, { onCall: (c) => applyCalls.push(`${c.method} ${c.path}`) });
    const applyRes = await applySections({
      client: applyClient, token: 'tok', org: 'wimdotgg', repo: 'widget', settingsRoot: dir,
      config: projectConfig, env: { RELEASE_APP_KEY: 'k', RELEASE_APP_CLIENT_ID: 'c' }, log: () => {},
    }, ['settings'], { spawnGh: async () => ({ code: 0, stderr: '' }) });

    // Also test settings-plan evaluate
    const desired = await loadDesiredState({ root: dir });
    const live = await readLiveState(createFixtureClient(projectLiveRoutes(settings, realLabels)), { owner: 'wimdotgg', repo: 'widget' });
    const planRes = evaluateSettingsPlan({
      eventName: 'pull_request', touched: true, repoKind: 'project', desired, loadError: null,
      live, signals: { kitInstalled: true, codeScanningConfigured: true, pass2Ran: true }, baseSettings: realSettings,
    }, projectConfig);

    log(`475-sim: ${caseName}`, {
      checkOk: checkRes.ok,
      policyCallsInCheck: calls.filter((c) => c.includes('/actions/policies')),
      policyRowsInCheck: checkRes.rows.filter((r) => r.key.startsWith('eventPolicies.')),
      applyOk: applyRes.ok,
      policyCallsInApply: applyCalls.filter((c) => c.includes('/actions/policies')),
      settingsPlanConclusion: planRes.conclusion,
    });
  }

  // Test partial eventPolicies through setup.mjs main()
  const settingsPath = path.resolve(ROOT, '.github/groundwork/settings.json');
  const before = STEPS.slice(0, STEPS.findIndex((step) => step.id === 'apply-settings'));
  const steps = Object.fromEntries(before.map((step) => [step.id, { status: 'done', updatedAt: '2026-12-25T00:00:00Z', note: '' }]));
  const state = {
    schemaVersion: 1, org: 'wimdotgg',
    consent: { answer: 'B', classes: ['wizard'], answeredAt: '2026-12-25T00:00:00Z', endedAt: null },
    steps,
  };
  const output = [];
  const io = {
    env: { GROUNDWORK_SETUP_STATE_FILE: '/state.json' }, platform: 'linux', stdinTTY: true, stdoutTTY: true,
    output, now: () => '2026-12-25T00:00:00Z', print: (line) => output.push(line),
    ask: async () => 'n', checkInterrupt: async () => {}, clearInterrupt: () => {},
    readText: (f) => {
      if (f === '/state.json') return JSON.stringify(state);
      if (f === settingsPath) return JSON.stringify({ ...realSettings, actions: { eventPolicies: [{ name: 'protected-labels-events' }] } });
      return null;
    },
    writeText: () => {}, openUrl: () => {},
    capture: (cmd, args) => cmd === 'gh'
      ? { status: 0, stdout: "github.com\n  - Token scopes: 'repo'\n", stderr: '' }
      : { status: 0, stdout: { config: 'core.bare\n', remote: 'origin\n', 'rev-parse': 'abc123\n', status: '', diff: '' }[args[0]] ?? '', stderr: '' },
    attach: () => ({ status: 0 }),
  };
  const setupExit = await setupMain(io, []);
  log('475-setup-partial-eventPolicy', { setupExit, output });
} finally {
  await rm(tempDir, { recursive: true, force: true });
}

// 2. Test checkpoint.mjs and release.mjs (--decision and Epic --merged) with fork PR shadowing!
let checkpointForkOutcome;
try {
  checkpointForkOutcome = await runCheckpoint({
    options: { session: 's1', input: '.artifacts/nonexistent.json', auto: true },
    root: ROOT,
    repo: { owner: 'wimdotgg', repo: 'groundwork' },
    git: async (args) => ({ code: 0, stdout: args[0] === 'rev-parse' ? 'issue/60\n' : '', stderr: '' }),
    client: createFixtureClient({
      'GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg%3Aissue%2F60&state=open': {
        status: 200,
        data: [
          {
            number: 101, state: 'open', draft: true,
            head: { ref: 'issue/60', repo: { full_name: 'evil-fork/groundwork' } },
            base: { ref: 'epic/50' },
            body: 'fork PR\n\n---\nAgent: evil/bot · session evil-session\n',
          },
          {
            number: 100, state: 'open', draft: true,
            head: { ref: 'issue/60', repo: { full_name: 'wimdotgg/groundwork' } },
            base: { ref: 'epic/50' },
            body: 'real PR\n\n## State  (checkpoint 1 · 2026-12-25 10:00 · a/b · session s1)\nDone: x\n\n---\nAgent: a/b · session s1\n',
          },
        ],
      },
    }),
  });
} catch (error) {
  checkpointForkOutcome = { threw: error.constructor.name, message: error.message, exitCode: error.exitCode };
}
log('checkpoint-fork-shadow', checkpointForkOutcome);

let releaseEpicForkOutcome;
try {
  releaseEpicForkOutcome = await release({
    client: createFixtureClient({
      'GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg%3Aissue%2F50&per_page=100&state=all': { status: 200, data: [] },
      'GET /repos/wimdotgg/groundwork/issues/50': { status: 200, data: { number: 50, type: { name: 'Epic' }, state: 'open', repository_url: 'https://api.github.com/repos/wimdotgg/groundwork' } },
      'GET /repos/wimdotgg/groundwork/pulls?head=wimdotgg%3Aepic%2F50&per_page=100&state=all': {
        status: 200,
        data: [
          { number: 201, state: 'open', merged_at: null, created_at: '2026-12-25T10:00:00Z', head: { ref: 'epic/50', repo: { full_name: 'evil-fork/groundwork' } }, base: { ref: 'main' } },
          { number: 200, state: 'closed', merged_at: '2026-12-25T09:00:00Z', merge_commit_sha: 'sha200', created_at: '2026-12-25T08:00:00Z', head: { ref: 'epic/50', repo: { full_name: 'wimdotgg/groundwork' } }, base: { ref: 'main' } },
        ],
      },
    }),
    repo: { owner: 'wimdotgg', repo: 'groundwork' },
    config,
    handoverTemplate,
  }, { number: 50, mode: 'merged', session: 's1' });
} catch (error) {
  releaseEpicForkOutcome = { threw: error.name, message: error.message, exitCode: error.exitCode };
}
log('release-epic-fork-shadow', releaseEpicForkOutcome);

console.log(JSON.stringify(out, null, 2));
