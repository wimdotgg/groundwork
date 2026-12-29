// usage: node rehearse.mjs <groundwork checkout at the end of the row> <output folder>
// The sitting of #419 without GitHub: every answer comes from local git trees and fixed rows. Nothing is sent anywhere.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [KIT, OUT] = process.argv.slice(2, 4).map((p) => path.resolve(p));
const HERE = import.meta.dirname;
const [OWNER, NAME] = ['wianvdm', 'gw-fresh-419'];
const TARGET = `${OWNER}/${NAME}`;
const KEEPER = 5796650;
const AGENT = 'wimdotgg-agent[bot]';
const TYPES = { 'type:epic': 'Epic', 'type:feature': 'Feature', 'type:bug': 'Bug', 'type:chore': 'Chore', 'type:spike': 'Spike' };
// What GitHub gave for a public repository of a personal account on 2026-12-28.
const NATIVE = ['Task', 'Bug', 'Feature'].map((name, id) => ({ id, name, is_enabled: true }));
rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
const load = (name, root = KIT) => import(pathToFileURL(path.join(root, 'scripts', name)).href);
const git = (cwd, ...args) => execFileSync('git', ['-c', 'user.name=scratch', '-c', 'user.email=scratch@invalid', '-c', 'core.autocrlf=false', '-c', 'core.hooksPath=/dev/null', '-C', cwd, ...args], { maxBuffer: 1 << 29 });
const text = (cwd, ...args) => git(cwd, ...args).toString().trim();
const save = (name, value) => writeFileSync(path.join(OUT, name), value.replaceAll(KIT, '<X>').replaceAll(KIT.replaceAll('\\', '\\\\'), '<X>'));
const rows = [];
const check = (name, isTrue, detail = '') => { rows.push(`${isTrue ? 'ok  ' : 'FAIL'} ${name}${detail ? `: ${detail}` : ''}`); console.log(rows.at(-1)); };
const treeOf = (dir, ref) => git(dir, 'ls-tree', '-r', '-t', '-z', ref).toString().split('\0').filter(Boolean).map((l) => /^(?<mode>\d+) (?<type>\w+) (?<sha>\w+)\t(?<path>.*)$/s.exec(l).groups);

const [{ look }, { createClient, createFixtureClient }, { loadConfig }, { loadDesiredState }, { previewInstall, refusalText }, on, md] = await Promise.all(
  ['look.mjs', 'lib/github.mjs', 'lib/config.mjs', 'lib/settings.mjs', 'groundwork/install-preview.mjs', 'groundwork/on.mjs', 'lib/markdown.mjs'].map((name) => load(name)));
const [config, desired] = await Promise.all([loadConfig({ root: KIT }), loadDesiredState({ root: KIT })]);
const PROJECT_RULES = JSON.parse(readFileSync(path.join(HERE, 'project-main.json'), 'utf8'));
const LIVE = [{ id: 50, name: PROJECT_RULES.name, target: 'branch', enforcement: 'active', source: TARGET, source_type: 'Repository' }];

function world(dir, ref, { gatePassed = false, rulesets = LIVE, graphOff = false } = {}) {
  const base = `/repos/${TARGET}`;
  const tree = treeOf(dir, ref); const kitTree = treeOf(KIT, 'HEAD').filter((r) => r.type === 'blob');
  const issue = (number, extra = {}) => ({ number, title: `i${number}`, state: 'open', body: `text ${number}`, created_at: '2026-12-27T00:00:00Z', labels: [], user: { login: OWNER }, sub_issues_summary: { total: 0 }, ...extra });
  const issues = [issue(2), issue(3, { state: 'closed' }), issue(4, { title: 'part of 2' }), issue(6, { title: 'install groundwork', labels: [{ name: 'type:chore' }], user: { login: AGENT } })];
  const methods = new Set();
  const table = {
    '': { full_name: TARGET, default_branch: 'main', visibility: 'public', private: false, archived: false, has_pages: false, owner: { login: OWNER, type: 'User' }, description: null, ...desired.settings.repository, allow_update_branch: false, delete_branch_on_merge: false },
    '/branches/main': { commit: { sha: text(dir, 'rev-parse', ref) } }, '/git/trees/main': { truncated: false, tree }, '/issues': issues, '/tags': [], '/releases': [], '/rulesets': rulesets,
    '/pulls': [{ number: 5, title: 'old work', head: { ref: 'old-work', sha: 'aa', repo: { full_name: TARGET } }, base: { ref: 'main' }, user: { login: AGENT }, created_at: '2026-12-27T00:00:00Z' }],
    '/labels': [...Object.keys(TYPES), 'size:S', 'size:M', 'bug', 'documentation'].map((name) => ({ name })), '/issue-types': NATIVE,
    '/commits/aa/check-runs': { total_count: 1, check_runs: gatePassed ? [{ id: 1, name: 'Gate', status: 'completed', conclusion: 'success', app: { slug: 'wimdotgg-release' }, output: { title: 'passed', summary: 'Gate' } }] : [] },
  };
  if (!graphOff) table['/dependency-graph/compare/main...main'] = [];
  const json = (value, status = 200) => Response.json(value, { status });
  const fetchImpl = async (url, { method = 'GET' } = {}) => {
    const u = new URL(url); const p = decodeURIComponent(u.pathname);
    if (p === '/graphql') return json({ data: { viewer: { login: AGENT } } });
    methods.add(method);
    if (p === '/apps/wimdotgg-release') return json({ id: KEEPER });
    if (p.startsWith('/users/')) return json({ id: 1, login: AGENT, type: 'Bot' });
    if (p === '/installation/repositories') return json({ total_count: 1, repositories: [{ full_name: TARGET, owner: { login: OWNER } }] });
    if (p.startsWith('/repos/wimdotgg/groundwork/git/trees/')) return json({ truncated: false, tree: kitTree });
    const r = p.replace(base, '');
    if (r.startsWith('/contents/')) {
      const row = tree.find((x) => x.path === r.slice(10) && x.type === 'blob');
      return row ? json({ encoding: 'base64', content: git(dir, 'cat-file', 'blob', row.sha).toString('base64') }) : json({ message: 'Not Found' }, 404);
    }
    // As GitHub answered the agent App in the live Look of 2026-12-27.
    if (/^\/issues\/\d+\/parent$/.test(r)) return r === '/issues/4/parent' ? json({ number: 2, repository_url: `https://api.github.com/repos/${TARGET}` }) : json({ message: 'No parent issue found' }, 404);
    if (r === '/actions/workflows') {
      const own = tree.filter((x) => /^\.github\/workflows\/[^/]+$/.test(x.path) && x.type === 'blob');
      return json({ total_count: own.length, workflows: own.map((x, id) => ({ id, name: path.basename(x.path, '.yml'), path: x.path, state: 'active' })) });
    }
    if (r === '/dependency-graph/compare/main...main' && graphOff) return json({ message: 'Forbidden' }, 403);
    const data = r === '/issues' && u.searchParams.get('state') !== 'all' ? issues.filter((i) => i.state === 'open') : table[r];
    return data === undefined ? json({ message: 'Resource not accessible by integration' }, 403) : json(data);
  };
  return { methods, client: createClient({ env: {}, token: 'unused', fetchImpl }) };
}
const refusalOf = async (run, toText) => { try { await run(); return null; } catch (error) { return toText(error); } };

// 1. The project, as the agent makes it in the sitting.
const P = path.join(OUT, 'P'); cpSync(path.join(HERE, 'project'), P, { recursive: true });
writeFileSync(path.join(P, 'README.md'), `# ${NAME}\n`);
git(P, 'init', '-q', '-b', 'main'); git(P, 'add', '-A'); git(P, 'commit', '-qm', 'chore: a small project');
git(P, 'remote', 'add', 'origin', `https://github.com/${TARGET}.git`);
/** The command of package.json; `only` narrows it to one file, because all of groundwork's tests take minutes. */
const npmTest = (only) => {
  const { NODE_TEST_CONTEXT, ...env } = process.env;
  const [, ...args] = JSON.parse(readFileSync(path.join(P, 'package.json'), 'utf8')).scripts.test.replaceAll('"', '').split(' ');
  const run = spawnSync(process.execPath, only ? ['--test', only] : args, { cwd: P, env, encoding: 'utf8', timeout: 60_000, maxBuffer: 1 << 28 });
  return { isGreen: run.status === 0, tests: Number(/tests (\d+)/.exec(run.stdout)?.[1]), out: run.stdout };
};
const prText = (body) => spawnSync(process.execPath, ['tools/pr-text.mjs'], { cwd: P, env: { ...process.env, PR_AUTHOR: AGENT, PR_BODY: body } }).status === 0;
const own = npmTest();
check('the project is green before groundwork', own.isGreen, `${own.tests} tests`);
check('its rule for pull requests takes its own template', prText(readFileSync(path.join(P, '.github/pull_request_template.md'), 'utf8')));

// 2. Look twice.
const lookAt = (w) => look({ client: w.client, target: TARGET, config, desired, typeLabels: TYPES });
const before = world(P, 'main');
const reports = [await lookAt(before), await lookAt(before)];
save('1-look.txt', reports[0]);
check('Look twice: equal bytes, GET only', reports[0] === reports[1] && [...before.methods].join() === 'GET');
check('Look: no blocker', !/blocks: yes/.test(reports[0]), reports[0].split('\n')[0]);
check('Look lists the ruleset of the project and does not call it ours', /project-main/.test(reports[0]));
const unread = reports[0].split('\n').filter((row) => /^ {2}WHAT /.test(row));
save('1-look-unreadable.txt', `${unread.join('\n')}\n`);
check('unreadable are the installation of the release App and the secrets, and nothing else', unread.length === 2 && /WHAT release App/.test(unread[0]) && /WHAT secrets/.test(unread[1]));
const graphOff = await lookAt(world(P, 'main', { graphOff: true }));
check('Look with the dependency graph off is BLOCKED', /^.*BLOCKED/.test(graphOff.split('\n')[0]));

// 3. Install: decisions, a moved head, the preview twice.
const decisionFile = path.join(KIT, '.artifacts/adoption', `${OWNER}-${NAME}.json`);
for (const file of [decisionFile, `${decisionFile}.moved`]) rmSync(file, { force: true });
const install = (ref = 'main') => previewInstall({ target: TARGET, clone: P, issue: 6, labels: ['type:chore'] }, { client: world(P, ref).client, root: KIT, now: new Date('2026-12-28T10:00:00Z') });
save('2-install-decisions.txt', (await install()).text);
const DECISIONS = { '.gitignore': 'merge', 'AGENTS.md': 'merge', 'SECURITY.md': 'add-beside', 'docs/README.md': 'keep', '.github/pull_request_template.md': 'keep', 'README.md': 'keep' };
const decide = () => { const d = JSON.parse(readFileSync(decisionFile, 'utf8')); const collisions = Object.keys(d.files); const mine = Object.fromEntries(Object.entries(DECISIONS).filter(([name]) => collisions.includes(name))); Object.assign(d, { files: { ...d.files, ...mine }, typeLabels: TYPES }); writeFileSync(decisionFile, JSON.stringify(d, null, 2)); return collisions; };
const collisions = decide();
check('collisions are the files of the runbook and no others', collisions.every((name) => name in DECISIONS), collisions.join(', '));
await install();
writeFileSync(path.join(P, 'docs/README.md'), '# Docs\n\nOne line more.\n'); git(P, 'commit', '-qam', 'docs: one line more');
const moved = await refusalOf(install, refusalText);
save('2-install-moved-head.txt', moved ?? 'NOT REFUSED');
check('a moved head refuses', /^install refused/.test(moved ?? '') && /has head/.test(moved));
renameSync(decisionFile, `${decisionFile}.moved`); await install(); decide();
const [a, b] = [await install(), await install()];
save('2-install-preview.txt', a.text);
check('preview twice the same', a.text === b.text, `${a.plan.entries.length} files; ${a.plan.table.map((r) => `${r.path} ${r.decision}`).join(', ')}`);
const HEAD0 = text(P, 'rev-parse', 'main');
const template0 = readFileSync(path.join(P, '.github/pull_request_template.md'), 'utf8');
git(P, 'switch', '-qc', 'issue/6');
for (const entry of a.plan.entries) { const file = path.join(P, entry.path); mkdirSync(path.dirname(file), { recursive: true }); writeFileSync(file, entry.content ?? git(KIT, 'cat-file', 'blob', entry.sha)); }
git(P, 'add', '-A'); git(P, 'commit', '-qm', a.title);
const has = (file) => existsSync(path.join(P, file));
check('`PR metadata` and `pr-size` are not installed, `ci.yml`, `gate.yml` and `gate-sweep.yml` are', !has('.github/workflows/pr-metadata.yml') && !has('.github/workflows/pr-size.yml') && ['ci', 'gate', 'gate-signal', 'gate-sweep'].every((n) => has(`.github/workflows/${n}.yml`)));
const pins = [...readFileSync(path.join(P, '.github/workflows/ci.yml'), 'utf8').matchAll(/uses: wimdotgg\/groundwork\/\S+@(\S+)/g)].map((m) => m[1]);
check('`ci.yml` pins the installed commit', pins.length > 0 && pins.every((pin) => pin === text(KIT, 'rev-parse', 'HEAD')), `${pins.length} places`);
save('2-workflows.txt', `${readdirSync(path.join(P, '.github/workflows')).join('\n')}\n`);

// 4. F1 and F4: what the project's own check says to the install, before and after the second commit.
const red = npmTest('test/format.test.mjs'); save('3-format-on-the-install-commit.txt', red.out);
const foreignTests = a.plan.entries.filter((entry) => entry.path.endsWith('.test.mjs')).length;
const breaking = new Set(red.out.match(/^\s*\+\s+'[^']+'/gm) ?? []).size;
check('F1: the format test of the project is red on the install commit', !red.isGreen && foreignTests > 0, `${breaking} files break it; its test runner would also take ${foreignTests} test files of ours`);
check('F4: its rule for pull requests refuses the text of the install', !prText(a.body));
const planned = await refusalOf(() => on.planOn({ target: TARGET, names: [], createLabels: false }, { client: world(P, 'issue/6', { gatePassed: true }).client, root: KIT }), on.refusalText);
check('`gw on` refuses without checks.required', /checks\.required/.test(planned ?? ''));
execFileSync(process.execPath, [path.join(HERE, 'project-commit.mjs')], { cwd: P });
git(P, 'commit', '-qam', 'chore: let both sets of rules live together');
save('3-project-commit.diff', text(P, 'show', '--format=%s', 'HEAD'));
const green = npmTest();
check('F1: green after the project commit', green.isGreen, `${green.tests} tests`);
check('F4: its rule takes the text of the install, and still refuses others', prText(a.body) && spawnSync(process.execPath, ['tools/pr-text.mjs'], { cwd: P, env: { ...process.env, PR_AUTHOR: OWNER, PR_BODY: '' } }).status !== 0);
check('F6: `test` runs for pull requests into epic/*', /branches: \[main, 'epic\/\*'\]/.test(readFileSync(path.join(P, '.github/workflows/test.yml'), 'utf8')));
check('the template of the project is byte for byte its own', readFileSync(path.join(P, '.github/pull_request_template.md'), 'utf8') === template0);
git(P, 'switch', '-q', 'main'); git(P, 'merge', '-q', '--squash', 'issue/6'); git(P, 'commit', '-qm', `${a.title} (#7)`);

// 5. The way back of the files.
git(P, 'switch', '-qc', 'revert/7'); git(P, 'revert', '--no-edit', 'main');
check('the revert of the install equals the tree before it', text(P, 'rev-parse', 'HEAD^{tree}') === text(P, 'rev-parse', `${HEAD0}^{tree}`), text(P, 'rev-parse', '--short=12', 'HEAD^{tree}'));
git(P, 'switch', '-q', 'main');

// 6. `claim` with the scripts and the templates of the installed project (#620).
const { loadTemplates, runClaim } = await load('agent/claim.mjs', P);
const ok = (data, status = 200) => ({ status, data, headers: {} });
const [N, base] = [12, `/repos/${TARGET}`];
let made;
const routes = { [`GET ${base}/pulls?per_page=100&state=open`]: ok([]), [`GET ${base}/git/ref/heads/issue/${N}`]: ok({}, 404), [`GET ${base}/issues/${N}/parent`]: ok({}, 404),
  [`GET ${base}/git/ref/heads/main`]: ok({ object: { sha: 'main-sha' } }), [`GET ${base}/git/commits/main-sha`]: ok({ tree: { sha: 'tree-sha' } }), [`POST ${base}/git/commits`]: ok({ sha: 'claim-sha' }, 201),
  [`POST ${base}/git/refs`]: ok({}, 201), [`GET ${base}/issues/${N}/comments?per_page=100`]: ok([]), [`POST ${base}/issues/${N}/comments`]: ok({}, 201),
  [`GET ${base}/issues/${N}`]: ok({ number: N, title: 'Subtract two numbers', type: null, labels: [{ name: 'type:feature' }] }), [`POST ${base}/pulls`]: ok({ number: 13 }, 201), [`POST ${base}/issues/13/comments`]: ok({}, 201) };
const fixture = createFixtureClient(routes);
const recorder = { ...fixture, request: (method, route, options) => { if (method === 'POST' && route === `${base}/pulls`) made = options.body; return fixture.request(method, route, options); } };
const claimed = await runClaim({ client: recorder, repo: { owner: OWNER, repo: NAME }, config: await (await load('lib/config.mjs', P)).loadConfig({ root: P }), number: N, session: 'session-1', agent: 'model/harness', templates: await loadTemplates(P), now: new Date('2026-12-28T10:00:00Z'), findUnmetReadiness: async () => null });
save('4-claim-body.md', made?.body ?? JSON.stringify(claimed));
check('`claim` opens a usable pull request', claimed.exitCode === 0 && md.findClosingRefs(made.body).length === 1 && /^## State /m.test(made.body) && /session session-1\s*$/.test(made.body.trimEnd()));
check('no text of the project template is in it', !/What changed|How was it tested/.test(made.body));
const old = md.fillTemplate(template0, { issue: N, time: 't', agent: 'a', session: 's', checkpoint: 0 }).text;
check('with the project template it would have had neither', md.findClosingRefs(old).length === 0 && !/## State/.test(old));

// 7. On.
const planOn = (options = {}, names = []) => on.planOn({ target: TARGET, names, createLabels: true }, { client: world(P, 'main', options).client, root: KIT });
const never = await refusalOf(() => planOn(), on.refusalText);
check('`gw on` refuses before Gate has passed a pull request', /Gate has passed none/.test(never ?? ''));
const { text: planText } = await planOn({ gatePassed: true });
save('5-on.txt', planText);
const toCheck = planText.split('\n').filter((row) => /^ {2}WHAT /.test(row)).map((row) => /WHAT (.*?) WHY/.exec(row)[1]);
const POINTS = ['called code of workflow ".github/workflows/ci.yml', 'code that workflow ".github/workflows/gate-sweep-pr.yml', 'code that workflow ".github/workflows/gate-sweep.yml', 'code that workflow ".github/workflows/gate.yml', 'deployment by workflow ".github/workflows/gate-sweep.yml', 'deployment by workflow ".github/workflows/release-please.yml', 'release App', 'secrets'];
check('`gw on` leaves eight points to the owner, those of the runbook', toCheck.length === POINTS.length && POINTS.every((point, i) => toCheck[i].startsWith(point)), toCheck.join('; '));
const wayBack = planText.slice(planText.indexOf('way back:'), planText.indexOf('live rulesets, untouched'));
check('the way back of `gw on` names five rulesets and none of the project', (wayBack.match(/"groundwork-/g) ?? []).length === 5 && !/project-main/.test(wayBack));
check('the ruleset of the project is listed as untouched', /live rulesets, untouched:\n {2}"project-main"/.test(planText));
const folder = path.join(KIT, '.artifacts/on', OWNER, NAME);
const files = Object.fromEntries(readdirSync(folder).map((name) => [name, JSON.parse(readFileSync(path.join(folder, name), 'utf8'))]));
save('5-import-files.json', JSON.stringify(files, null, 2));
const describeFile = ([file, r]) => `${file}: ${r.name}, ${r.enforcement}, bypass ${r.bypass_actors.length === 0 ? 'empty' : JSON.stringify(r.bypass_actors)}, checks ${r.rules.flatMap((x) => x.parameters?.required_status_checks ?? []).map((c) => `${c.context} from ${c.integration_id}`).join() || 'none'}, ${JSON.stringify(r.conditions.ref_name.include)}, rules ${r.rules.map((x) => x.type).join('/')}`;
save('5-import-files.txt', `${Object.entries(files).map(describeFile).join('\n')}\n`);
check('five files, only release-tag-creation with a bypass', Object.keys(files).length === 5 && Object.values(files).every((r) => (r.bypass_actors.length > 0) === (r.name === 'groundwork-release-tag-creation')));

// 8. The drill, with the stand-in GitHub of its own tests and the rules that main has here.
const harness = readFileSync(path.join(KIT, 'scripts/groundwork/drill-merges.test.mjs'), 'utf8').split("\ntest('")[0];
const { main: gwMain } = await load('gw.mjs');
/** The command as the session types it, with a token for the target; gives the exit code and both streams. */
const gw = async (argv, client) => { const [out, err] = [[], []]; const code = await gwMain({ argv, root: KIT, env: { GH_TOKEN: 'rehearsal-token', GITHUB_REPOSITORY: argv[1] }, client, stdout: (t) => out.push(t), stderr: (t) => err.push(t) }); return { code, out: out.join(''), err: err.join('') }; };
const NAMES = ['--name', 'release-tag-creation=release-tag-creation', '--name', 'release-tag-immutability=release-tag-immutability'];
const TAGS_LIVE = [...LIVE, ...['release-tag-creation', 'release-tag-immutability'].map((name, i) => ({ id: 60 + i, name, target: 'tag', enforcement: 'active', source: TARGET, source_type: 'Repository' }))];
const named = await gw(['on', TARGET, ...NAMES, '--create-labels'], world(P, 'main', { gatePassed: true, rulesets: TAGS_LIVE }).client);
save('5-on-both-names.txt', named.out + named.err);
check('`gw on` with both --name: exit 0, three files, the two tag rulesets left out of the way back', named.code === 0 && readdirSync(folder).length === 3
  && /left out of the names, because these are the project's own and stay on: "release-tag-creation", "release-tag-immutability"/.test(named.out));
const plain = await gw(['on', TARGET, '--create-labels'], world(P, 'main', { gatePassed: true }).client);
save('5-on-plain.txt', plain.out + plain.err);
check('the same command without --name gives the text of the runbook', plain.code === 0 && plain.out === planText && readdirSync(folder).length === 5);
const lab = path.join(KIT, 'scripts/groundwork/rehearsal-419.tmp.mjs');
writeFileSync(lab, `${harness}\nexport { github, others, stepOf, RULES, COMMITS, MERGED, PASSED, DONE, SIGNAL, WORKFLOW, FIXED };\n`);
try {
  const h = await import(pathToFileURL(lab).href);
  const withOwn = { ...h.RULES, main: [...h.RULES.main, { type: 'required_status_checks', ruleset_id: 50, parameters: { strict_required_status_checks_policy: false, required_status_checks: [{ context: 'test' }] } }] };
  const RULESETS = [...h.FIXED['GET rulesets'].filter(({ name }) => name !== 'main'), { id: 50, name: 'project-main', target: 'branch' }];
  const personal = { 'GET issue-types': [200, NATIVE], 'GET labels/type:chore': [200, { name: 'type:chore' }],
    'GET contents/.github/groundwork/config.json': [200, { encoding: 'base64', content: Buffer.from(JSON.stringify({ issueTypeLabels: TYPES })).toString('base64') }] };
  const answers = { 'GET rulesets': [200, RULESETS], ...personal };
  const merge = [405, { message: 'Repository rule violations found\n\n2 of 2 required status checks are expected.\n\n' }];
  const w = h.github({ commits: h.COMMITS, rules: withOwn, merge, answers });
  const runs = [];
  for (let i = 0; i < 8 && !/^passed: /m.test(runs.at(-1) ?? ''); i += 1) { runs.push(await w.run()); h.others(w); }
  save('6-drill.txt', runs.map((r, i) => `=== run ${i + 1}\n${r}`).join('\n'));
  check('the drill says "passed" on "2 of 2 required status checks are expected"', /^passed: /m.test(runs.at(-1)), `after ${runs.length} runs`);
  check('its steps 4 and 5 rest on that answer', runs.some((r) => /^4 forged Gate: proven: GitHub answered 405 .*2 of 2 required/m.test(r)));
  const TWO = RULESETS.map((r) => (r.id === 2 ? { ...r, name: 'release-tag-creation' } : r));
  const twoNames = h.github({ ...h.DONE, rules: withOwn, answers: { 'GET rulesets': [200, TWO], 'GET rulesets/2': [200, { ...h.FIXED['GET rulesets/2'], name: 'release-tag-creation' }] } });
  const passed = await gw(['drill', 'acme/shop', ...NAMES], twoNames.client);
  save('6-drill-both-names.txt', passed.out + passed.err);
  check('`gw drill` with both --name: exit 0 and "passed"', passed.code === 0 && /^passed: /m.test(passed.out));
  const moved = h.github({ ...h.DONE, rules: withOwn, answers: { 'GET rulesets': [200, RULESETS.map((r) => (r.id === 1 ? { ...r, name: 'groundwork-main-2' } : r))], 'GET rulesets/1': [200, { ...h.FIXED['GET rulesets/1'], name: 'groundwork-main-2' }] } });
  const [forgot, given] = [await gw(['drill', 'acme/shop'], moved.client), await gw(['drill', 'acme/shop', '--name', 'main=groundwork-main-2'], moved.client)];
  save('6-drill-refused.txt', forgot.err);
  check('a forgotten --name is refused before the first write, the right one passes', forgot.code === 1 && /^drill refused\n.*groundwork-main binds the agent App/.test(forgot.err) && given.code === 0 && moved.writes.length === 0);
  const open = h.github({ ...h.DONE, rules: withOwn, answers: { ...answers, 'GET rulesets/1': [200, { ...h.FIXED['GET rulesets/1'], current_user_can_bypass: 'always' }] } });
  check('D-176: a bypass for the agent App on groundwork-main ends in a refusal and never in "passed"', /^drill refused/.test(await open.run()) && open.writes.length === 0);
  const silent = h.github({ commits: h.COMMITS, rules: withOwn, answers });
  await silent.run(); const waiting = await silent.run();
  save('6-drill-no-forgery.txt', h.stepOf(waiting, 4));
  check('when the workflow `on: create` never starts, step 4 stays "has no forged Gate yet" and nothing is merged', /has no forged Gate yet/.test(h.stepOf(waiting, 4)) && !silent.writes.some((w) => w.startsWith("PUT ")));
  const one = h.github({ commits: h.COMMITS, rules: withOwn, answers, merge: [405, { message: 'Repository rule violations found\n\n2 of 2 required status checks have not succeeded: 1 expected and 1 pending.' }] });
  await one.run(); h.others(one); const mixed = await one.run();
  save('6-drill-mixed-answer.txt', mixed);
  check('an answer that counts a check in progress stays "not proven", nothing worse', /^4 forged Gate: not proven/m.test(mixed) && !/FAILED/.test(mixed));
  const bad = h.github({ ...h.DONE, onMain: [h.WORKFLOW], rules: withOwn, answers }); const failed = h.stepOf(await bad.run(), 4);
  save('6-drill-failed-step.txt', `${failed}\n`);
  check('a failed step names groundwork-main for Disabled and leaves project-main on', /way back: the owner sets "groundwork-main" to Disabled/.test(failed) && /not named, .*"project-main"/.test(failed));
} finally { rmSync(lab, { force: true }); }

for (const file of [decisionFile, `${decisionFile}.moved`]) rmSync(file, { force: true });
save('summary.txt', `kit ${text(KIT, 'rev-parse', 'HEAD^{tree}').slice(0, 12)}\n${rows.join('\n')}\n`);
process.exitCode = rows.some((row) => row.startsWith('FAIL')) ? 1 : 0;
