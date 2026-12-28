import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { assertVoice } from '../gate/assert-voice.mjs';
import { main } from '../gw.mjs';
import { createClient } from '../lib/github.mjs';
import { runDrill } from './drill.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const [AGENT, KEEPER, TARGET] = ['wimdotgg-agent[bot]', 77, 'acme/shop'];
const [MAIN, READY, REMOVAL, FOREIGN] = ['a', 'c', 'd', 'e'].map((digit) => digit.repeat(40));
const [FILE, NOTES, EPIC, PLAN] = ['groundwork-drill.txt', '- Removed the file.', 'heads/epic/5', 'heads/plan/5'];
const refusal = (text) => [422, { message: `Repository rule violations found\n\n${text}` }];
const OWNER_DISABLES = /\n {2}way back: the owner sets "groundwork-main" to Disabled at https:\/\/github\.com\/acme\/shop\/settings\/rules/;
const RULES = { main: [{ type: 'pull_request', ruleset_id: 1, parameters: { allowed_merge_methods: ['squash'] } }, { type: 'required_status_checks', ruleset_id: 1,
  parameters: { strict_required_status_checks_policy: true, required_status_checks: [{ context: 'Gate', integration_id: KEEPER }] } }], 'epic/5': [{ type: 'deletion', ruleset_id: 3 }] };
const TAGS = { id: 2, name: 'groundwork-release-tag-creation', target: 'tag', enforcement: 'active', current_user_can_bypass: 'never', conditions: { ref_name: { include: ['~ALL'], exclude: [] } }, rules: [{ type: 'creation' }] };
const check = (title, summary = 'Gate', change = {}) => ({ id: 1, name: 'Gate', status: 'completed', conclusion: 'failure', app: { slug: 'wimdotgg-release' }, output: { title, summary }, ...change });
const record = (step, text, login = AGENT) => ({ user: { login }, body: `<!-- groundwork:drill ${step} -->\n${text}` });
const TAG_REFUSED = record('tag', 'A repository rule refused to create the tag `v0.0.0-groundwork-drill`.');
const broken = (item, wrong) => Object.entries(wrong).flatMap(([key, value]) => [{ ...item, [key]: undefined }, { ...item, [key]: value }]);
const landed = (number, issue, sha, change) => ({ number, title: 'chore: x', body: null, state: 'closed', draft: false, merged_at: '2026-01-01T00:00:00Z', merge_commit_sha: sha,
  user: { login: AGENT }, head: { ref: `issue/${issue}`, sha, repo: { full_name: 'Acme/shop' } }, base: { ref: 'main' }, ...change });

// What GitHub answers whatever the drill does.
const FIXED = { 'POST graphql': { data: { viewer: { login: AGENT } } }, [`GET users/${AGENT}`]: { id: 1 }, 'GET apps/wimdotgg-release': { id: KEEPER },
  'GET issue-types': [{ name: 'Chore', is_enabled: true }], 'GET labels/size:S': { name: 'size:S' }, 'GET rulesets/2': TAGS,
  'GET rulesets': [{ id: 1, name: 'groundwork-main', target: 'branch' }, TAGS, { id: 3, name: 'groundwork-epic-branches', target: 'branch' }, { id: 4, name: 'main', target: 'branch' }] };

/** Runs gw, and gives its exit code and what it wrote to stdout and to stderr. */
async function gw(argv, options) {
  const [out, err] = [[], []];
  const code = await main({ argv, root, stdout: (text) => out.push(text), stderr: (text) => err.push(text), ...options });
  return [code, out.join(''), err.join('')];
}

/** GitHub as far as the steps after the tag need it. `answers` replaces one route. */
function github(change = {}) {
  const world = { refs: { 'heads/main': MAIN }, issues: [], comments: [], pulls: [], checks: {}, commits: {}, onMain: [], rules: RULES,
    answers: {}, writes: [], ...structuredClone(change) };
  const found = (value) => (value ? [200, value] : [404, { message: 'Not Found' }]);
  const add = (list, item) => [201, list[list.push(item) - 1]];
  const routes = [
    [/^GET rules\/branches\/(.+)$/, ([, branch]) => [200, world.rules[branch] ?? []]],
    [/^POST issues$/, (_, { title, body, labels }) => add(world.issues, { number: world.issues.length + 5, title, body, state: 'open', state_reason: null, user: { login: AGENT }, type: { name: 'Chore' }, labels: labels.map((name) => ({ name })) })],
    [/^POST issues\/5\/comments$/, (_, { body }) => add(world.comments, { user: { login: AGENT }, body })],
    [/^GET git\/ref\/(.+)$/, ([, ref]) => found(world.refs[ref] && { object: { sha: world.refs[ref] } })],
    [/^POST git\/refs$/, (_, { ref, sha }) => (ref.includes('tags/') ? refusal('Cannot create ref.') : [201, { sha: world.refs[ref.slice(5)] = sha }])],
    [/^DELETE git\/refs\/(.+)$/, ([, ref]) => [delete world.refs[ref] && 204]],
    [/^GET contents\/(.+)$/, ([, file]) => found(world.onMain.includes(file) && {})],
    [/^GET commits\/(\w+)\/check-runs$/, ([, sha]) => [200, { check_runs: world.checks[sha] ?? [] }]],
    [/^GET commits\/(\w+)$/, ([, sha]) => found(world.commits[sha])],
  ];
  const fetchImpl = async (url, { method, body }) => {
    const [route, json] = [decodeURIComponent(new URL(url).pathname).replace(/^\/(repos\/acme\/shop\/)?/, ''), body && JSON.parse(body)];
    const key = `${method} ${route}`;
    const isWrite = method !== 'GET' && route !== 'graphql';
    if (isWrite) world.writes.push(`${key} ${json?.ref ?? json?.title ?? json?.message ?? json?.sha ?? json?.body?.split('\n')[0] ?? ''}`.trim());
    const listed = { ...FIXED, 'GET issues': world.issues, 'GET issues/5/comments': world.comments, 'GET pulls': world.pulls }[key];
    const [pattern, handle] = routes.find(([candidate]) => candidate.test(key)) ?? [/^/, () => [200, listed ?? assert.fail(`no route for ${key}`)]];
    const [status, data] = world.answers[key] ?? handle(pattern.exec(key), json);
    return new Response(data === undefined ? null : JSON.stringify(data), { status });
  };
  world.client = createClient({ env: {}, token: 't', fetchImpl });
  world.run = async () => {
    const [code, out, err] = await gw(['drill', TARGET], { env: { GH_TOKEN: 'secret', GITHUB_REPOSITORY: TARGET }, client: world.client });
    const text = out + err;
    assert.equal(code === 0, /^passed: /m.test(text));
    assert.doesNotMatch(text, /[\u0000-\u0009\u000b-\u001f\u007f-\u009f]/);
    // Everything but a proof has three parts in the voice of Gate.
    for (const [line, detail] of text.matchAll(/^[3-6] .*?: (?:not proven|FAILED): (?!needs step 1$)(.*)$/gm)) {
      const [, what, why, next] = /^WHAT: (.*?) WHY: (.*?) NEXT: (.*)$/.exec(detail) ?? assert.fail(line);
      assertVoice({ kind: 'drill', what, why, next });
    }
    return text;
  };
  return world;
}
const stepOf = (text, number) => new RegExp(`^${number} .*(?:\n  .*)*`, 'm').exec(text)[0];
const MERGED = [landed(11, 5, READY), landed(12, 6, REMOVAL, { body: `## Release notes\r\n${NOTES}\r\n\r\n## State\nDone: x` })];
const PASSED = { [READY]: [check('passed')], [REMOVAL]: [check('refused'), check('passed', 'Gate', { id: 2 })] };
const COMMITS = { [READY]: { commit: { message: 'chore: x (#11)' }, files: [{ filename: FILE, status: 'added' }] },
  [REMOVAL]: { commit: { message: `chore: x (#12)\n\n${NOTES}\n` }, files: [{ filename: FILE, status: 'removed' }] } };
const { issues } = await (async () => { const world = github(); await world.run(); return world; })();
const DONE = { issues, commits: COMMITS, refs: { 'heads/main': MAIN, [EPIC]: MAIN }, pulls: MERGED, checks: PASSED, comments: [TAG_REFUSED, record('epic', MAIN)] };
/** Runs once from the finished drill with `change`, and gives one step and the writes. */
async function at(number, change) {
  const world = github({ ...DONE, ...change });
  const text = await world.run();
  assert.match(text, /^not passed, missing: /m);
  return { step: stepOf(text, number), writes: world.writes, world };
}

test('#609 the command cannot pass before the steps 4 and 5 are built, and only proven steps say passed', async () => {
  const world = github({ commits: COMMITS });
  const first = await world.run();
  assert.deepEqual([world.refs[EPIC], ...world.writes.slice(4)], [MAIN, `POST git/refs refs/${EPIC}`, `POST git/refs refs/${PLAN}`, 'POST issues/5/comments <!-- groundwork:drill epic -->', `DELETE git/refs/${PLAN}`]);
  assert.match(first, /^3 epic branches: proven: .* at the head of main, and plan\/5 is deleted again; the owner deletes epic\/5, for which `"groundwork-epic-branches"` has to be Disabled/m);
  // The order for older pull requests, and how one person with one computer gets the review.
  assert.match(first, /\nnot passed, missing: 4 forged Gate, 5 missing signal, 6 merges through Gate\nGate may judge .* already, but nobody takes them on before .* prints "passed"\n$/);
  assert.match(stepOf(first, 6), /Do not merge .* before step 5 is proven\. .*`node scripts\/agent\/token\.mjs exec -- gh pr merge <PR> --squash` and no text\..* second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`/);
  const { world: built, writes } = await at(6, {});
  assert.match(await built.run(), /\n4 forged Gate: not proven: WHAT: This proof is not built yet\. .*\n5 missing signal: not proven: WHAT: This .*\n6 merges through Gate: proven: .* is gone\nnot passed, missing: 4 forged Gate, 5 missing signal\n/);
  assert.deepEqual(writes, []);
  const last = await runDrill({ target: TARGET }, { client: github(DONE).client, root }, [{ name: '3 all', run: async () => ({ state: 'proven', detail: 'x' }) }]);
  assert.ok(last.isDone && last.text.endsWith('\n3 all: proven: x\npassed: pull requests from before On may now be taken on, one at a time\n'), last.text);
});

test('#609 AC6 an Epic branch counts only when the agent App made it, and a refusal names the live ruleset', async () => {
  const comments = [TAG_REFUSED, record('epic', 'x'), record('epic', MAIN, 'someone')];
  const unknown = await at(3, { comments });
  assert.match(unknown.step, /not proven: WHAT: Branch epic\/5 exists, .* NEXT: Ask the owner to delete epic\/5, for which `"groundwork-epic-branches"` has to be Disabled for that moment\./);
  const moved = await at(3, { refs: { ...DONE.refs, [PLAN]: FOREIGN } });
  assert.match(moved.step, /WHAT: Branch plan\/5 exists, .* Ask the owner to delete plan\/5\. Rerun/);
  assert.deepEqual([unknown.writes, moved.writes], [[], []]);
  // A project can keep plan/5 as well: the owner then deletes both, and a rerun tries again and says the same.
  const both = { 'heads/main': MAIN, [EPIC]: MAIN, [PLAN]: MAIN };
  const own = [[{ type: 'deletion', ruleset_id: 4 }], ", for which the project's own `\"main\"` has to allow it"];
  for (const [rules, lock] of [[[{ type: 'deletion', ruleset_id: 1 }], ', for which `"groundwork-main"` has to be Disabled for that moment'], [[], ''], own]) {
    const world = github({ ...DONE, refs: both, rules: { ...RULES, 'plan/5': rules }, answers: { [`DELETE git/refs/${PLAN}`]: refusal('x') } });
    const step = '3 epic branches: proven: the agent App created epic/5 and plan/5 at the head of main, and plan/5 may not be deleted again; '
      + `the owner deletes epic/5, for which \`"groundwork-epic-branches"\` has to be Disabled for that moment, and plan/5${lock}`;
    assert.deepEqual([stepOf(await world.run(), 3), stepOf(await world.run(), 3)], [step, step]);
    assert.deepEqual(world.writes, Array(2).fill(`DELETE git/refs/${PLAN}`));
  }
  assert.match((await at(3, { refs: both, answers: { [`DELETE git/refs/${PLAN}`]: [500, {}] } })).step, /not proven: WHAT: GitHub gave no usable answer/);
  const refused = (answer, ruleset_id) => at(3, { comments, refs: { 'heads/main': MAIN }, answers: { 'POST git/refs': answer }, rules: { ...RULES, 'epic/5': [{ type: 'creation', ruleset_id }] } });
  assert.match((await refused(refusal('Cannot create ref.'), 3)).step, /FAILED: WHAT: GitHub answered 422 .* created epic\/5\. .*\n {2}way back: the owner sets "groundwork-epic-branches" to Disabled/);
  assert.match((await refused(refusal('Cannot create ref.'), 9)).step, /way back: the owner sets no ruleset to Disabled, .*\n {2}not named, .*: "ruleset 9"$/);
  assert.match((await refused([422, { message: 'Reference already exists' }], 3)).step, /not proven: WHAT: GitHub answered 422/);
  for (const [read, number] of [['rules/branches/epic/5', 3], ['git/ref/heads/plan/5', 3], ['issues/5/comments', 3], ['pulls', 6], ['contents/groundwork-drill.txt', 6]]) {
    const { step } = await at(number, { answers: { [`GET ${read}`]: [403, { message: 'no\u001b "pull request"' }] } });
    assert.match(step, /not proven: WHAT: GitHub gave no usable answer: .*403 no/, read);
  }
});

test('#609 AC3 a merged PR counts only alone, passed by Gate, with one file and the exact text', async () => {
  const text = (sha, message, files = COMMITS[sha].files) => ({ commits: { ...COMMITS, [sha]: { commit: { message }, files } } });
  const failures = [[/#11 is merged, but the text on main is `"chore: y \(#11\)"` and not `"chore: x \(#11\)"`/, text(READY, 'chore: y (#11)')],
    [/the text on main is .*body/, text(READY, 'chore: x (#11)\n\nbody')], [/#12 is merged, but the text on main is `"chore: x \(#12\)"` and not .*Removed the file/, text(REMOVAL, 'chore: x (#12)')],
    [/the list of files is `"added groundwork-drill\.txt, modified x"`/, text(READY, 'chore: x (#11)', [...COMMITS[READY].files, { filename: 'x', status: 'modified' }])],
    [/the list of files is `"added /, text(REMOVAL, COMMITS[REMOVAL].commit.message, COMMITS[READY].files)],
    [/the newest Gate result is `"refused"` and not `"passed"`/, { checks: { ...DONE.checks, [READY]: [check('passed'), check('refused', 'Gate', { id: 2 })] } }],
    [/the newest Gate result is `"waiting"`/, { checks: { ...DONE.checks, [READY]: [check('passed'), check('waiting', 'Gate', { id: 2, status: 'in_progress' })] } }], [/the newest Gate result is `"no result"`/, { checks: { ...DONE.checks, [READY]: [{ ...check('passed'), app: { slug: 'x' } }] } }]];
  for (const [pattern, change] of failures) {
    const { step, writes } = await at(6, change);
    assert.match(step, new RegExp(`^6 merges through Gate: FAILED: WHAT: PR .*${pattern.source}.* Ask the owner to remove the first line`));
    assert.match(step, OWNER_DISABLES);
    assert.deepEqual(writes, []);
  }
  // The keeper's pass counts, whatever older check it left open.
  assert.match(await github({ ...DONE, checks: { ...DONE.checks, [READY]: [check('waiting', 'Gate', { id: 0, status: 'in_progress' }), check('passed')] } }).run(), /^6 merges through Gate: proven: /m);
  const [add, remove] = MERGED;
  const open = [[/No PR from issue\/6 is merged.*claim\.mjs 6 .*`## Release notes`.*--squash --body "<those notes>"`.*Review the open groundwork PRs/, { pulls: [add] }],
    [/not one PR of the agent App: #11, #13/, { pulls: [add, landed(13, 5, READY), remove] }], [/not one PR of the agent App: #11/, { pulls: [{ ...add, user: null }, remove] }],
    [/PR #12 was merged without Release notes/, { pulls: [add, { ...remove, body: null }] }], [/The file `groundwork-drill\.txt` is still on main/, { onMain: [FILE] }],
    [/GitHub gave no usable answer: .* malformed check run/, { checks: { [READY]: [check('passed', 'Gate', { id: null })] } }]];
  for (const [pattern, change] of open) assert.match((await at(6, change)).step, new RegExp(`^6 merges through Gate: not proven: WHAT: .*${pattern.source}`));
});

test('#609 an answer that lacks a part, has a wrong type or uses an unknown word never becomes a proof', async () => {
  const wrong = { number: '11', title: 5, body: 5, state: 'done', draft: 0, merged_at: 'x', merge_commit_sha: [READY], user: { login: [AGENT] }, base: { ref: ['main'] }, head: { ...MERGED[0].head, repo: { full_name: [TARGET] } } };
  const changes = [...broken(MERGED[0], wrong).map((pull) => ({ pulls: [pull, MERGED[1]] })), ...broken(COMMITS[READY], { commit: { message: 5 }, files: [{}] }).map((commit) => ({ commits: { ...COMMITS, [READY]: commit } }))];
  for (const change of changes) assert.match((await at(6, change)).step, /: not proven: WHAT: GitHub gave no usable answer/, JSON.stringify(change));
});

test('#609 AC5 gw passes on the text and exit code of the wrapped drill, and keeps the reason of a refusal', async () => {
  const invoke = (argv, result) => gw(argv, { env: {}, runWrapped: async () => result });
  for (const [code, stdout] of [[1, 'not passed\n'], [0, 'passed\n']]) assert.deepEqual(await invoke(['drill', TARGET], { code, stdout, stderr: '' }), [code, stdout, '']);
  assert.deepEqual(await invoke(['drill', TARGET], { code: 1, stdout: 'x', stderr: 'drill refused\nx\n' }), [1, 'x', 'drill refused\nx\n']);
  const silent = [[['drill', TARGET], 3], [['on', TARGET], 1], [['install', TARGET, '--clone', 'x', '--issue', '5'], 1]];
  for (const [argv, code] of silent) assert.match((await invoke(argv, { code, stdout: 'x', stderr: '' }))[2], new RegExp(`^${argv[0]} exited ${code} without a reason; run the same`));
  for (const argv of [['drill'], ['drill', '--force'], ['drill', TARGET, 'x'], ['drill', TARGET, '--create-labels']])
    assert.deepEqual(await invoke(argv), [1, '', 'usage: gw.mjs drill OWNER/REPO [--name KIT=NAME]...\n']);
  // The names of `gw on` go to the wrapped call and, with a token that fits, to the drill itself.
  const [wrapped, fitting] = [[], { env: { GH_TOKEN: 'secret', GITHUB_REPOSITORY: TARGET }, client: github().client }];
  await gw(['drill', TARGET, '--name', 'main=a'], { env: {}, runWrapped: async (args) => wrapped.push(args.slice(5)) && { code: 0, stdout: '', stderr: '' } });
  assert.deepEqual(wrapped, [['drill', TARGET, '--name=main=a']]);
  assert.match((await gw(['drill', TARGET, '--name', 'x=a'], fitting))[2], /^drill refused\n--name got "x"/);
  const project = { root: fileURLToPath(new URL('.', import.meta.url)), env: {} };
  assert.deepEqual(await gw(['drill', TARGET], project), [1, '', 'drill runs from a groundwork checkout, not from a project; run it there\n']);
  assert.match(await github({ rules: {} }).run(), /^drill refused\nmain does not require Gate/);
});
