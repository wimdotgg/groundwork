// The second commit of the install PR: what the project's own files need so that both sets of rules can live together.
// Run in a checkout of the target that already has the install commit. Stops when a sentence it replaces is not there.
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
// Usage: node project-commit.mjs TEMPLATE [--merge gate|ask] [--limits LINES/FILES]. Read first, so that a wrong call writes nothing.
const { values, positionals } = parseArgs({ options: { merge: { type: 'string', default: 'gate' }, limits: { type: 'string' } }, allowPositionals: true });
if (positionals.length !== 1) throw new Error(`expected one argument, the pull request template, got ${positionals.length}`);
if (!['gate', 'ask'].includes(values.merge)) throw new Error(`--merge takes gate or ask, not "${values.merge}"`);
const limits = values.limits === undefined ? null : /^(\d+)\/(\d+)$/.exec(values.limits)?.slice(1).map(Number);
if (limits === undefined || limits?.some((number) => !Number.isSafeInteger(number) || number === 0)) throw new Error(`--limits takes LINES/FILES, two whole numbers above 0, not "${values.limits}"`);
const edit = (file, pairs) => {
  let text = readFileSync(file, 'utf8');
  for (const [from, to] of pairs) { if (text.split(from).length !== 2) throw new Error(`${file}: expected exactly once: ${from.slice(0, 60)}`); text = text.replace(from, () => to); }
  writeFileSync(file, text);
};
const KIT = ['.claude/**', '.github/CODEOWNERS', '.github/ISSUE_TEMPLATE/{chore,epic,feature,spike}.yml', '.github/groundwork/**',
  '.github/workflows/{gate,gate-signal,gate-sweep,gate-sweep-pr,issue-format,plan-lint}.yml', '.github/pull_request_template.md', 'AGENTS.md', 'CLAUDE.md', 'docs/README.md',
  'scripts/{admin,agent,ci,gate,human,lib,stubs}/**', 'scripts/{gw,kit-update,look}*.mjs', 'scripts/verify*'];
const CODE = KIT.filter((glob) => glob.startsWith('scripts/') && !glob.includes('verify'));
// 1. format, lint and test stay off groundwork's files
for (const [file, globs] of [['.oxfmtrc.json', KIT], ['.oxlintrc.json', CODE]]) {
  const config = JSON.parse(readFileSync(file, 'utf8')); config.ignorePatterns.push(...globs); writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
}
edit('vitest.config.ts', [["import { defineConfig } from 'vitest/config'", "import { configDefaults, defineConfig } from 'vitest/config'"],
  ["    setupFiles: ['src/test/setup.ts'],\n", `    setupFiles: ['src/test/setup.ts'],\n    // groundwork's own tests run with node --test.\n    exclude: [\n      ...configDefaults.exclude,\n${CODE.map((glob) => `      '${glob}',`).join('\n')}\n    ],\n`]]);
// 2. Verify also runs for pull requests into an Epic branch, and Gate looks again when the workflow ends
edit('.github/workflows/ci.yml', [['name: CI\n', '# gate.yml waits for the workflow named ci.\nname: ci\n'], ['  pull_request:\n    branches:\n      - main\n', "  pull_request:\n    branches:\n      - main\n      - 'epic/*'\n"]]);
const { accounts, apps } = JSON.parse(readFileSync('.github/groundwork/config.json', 'utf8'));
const BOTS = [accounts.agent, `${apps.release}[bot]`];
// 3. the project's PR check leaves the PRs of groundwork's two Apps to Gate
edit('scripts/pr-metadata.mjs', [["export const AUTOMATION_LOGINS = ['winzelle-release[bot]']\n", `export const AUTOMATION_LOGINS = ['winzelle-release[bot]']
// Gate judges the pull requests of these two Apps by groundwork's rules.
export const GATE_JUDGED_LOGINS = [
${BOTS.map((name) => `  '${name}',`).join('\n')}
]
`], ['export function evaluatePrMetadata(input) {\n', 'export function evaluatePrMetadata(input) {\n  if (includesLogin(GATE_JUDGED_LOGINS, input.authorLogin))\n    return { ok: true, errors: [] }\n\n']]);
edit('scripts/pr-metadata.test.ts', [["describe('evaluatePrMetadata decision matrix', () => {\n", `describe('evaluatePrMetadata decision matrix', () => {
  it("leaves the PRs of groundwork's Apps to Gate, and nobody else's", () => {
    const bare = { labels: [], closingIssues: [] }
    for (const authorLogin of [${BOTS.map((name) => `'${name}'`).join(', ')}])
      expect(
        evaluatePrMetadata(validInput({ ...bare, authorLogin })).ok,
      ).toBe(true)
    for (const authorLogin of ['${BOTS[0].replace('[bot]', '')}', 'WianVDM', 'someone[bot]'])
      expect(
        evaluatePrMetadata(validInput({ ...bare, authorLogin })).ok,
      ).toBe(false)
  })

`]]);
// 4. the copy that claim fills, with the project's three own questions; the project's own template for GitHub's page stays
const [ours, theirs] = [readFileSync(positionals[0], 'utf8'), readFileSync('.github/pull_request_template.md', 'utf8')];
const section = (title) => { const match = new RegExp(`## ${title}\\n[\\s\\S]*?(?=\\n## |\\n<!--\\nRules)`).exec(theirs); if (!match) throw new Error(`no section ${title}`); return match[0].trimEnd(); };
// Prompts written as <…> read as open HTML to Gate, which then counts everything below them as hidden.
const PROMPTS = ['screenshots/recording for UI changes, otherwise N/A', 'migrations/config/env or None', 'data/PII/security impact or None', 'revert/recovery procedure and limitations'];
for (const prompt of PROMPTS) if (theirs.split(`<${prompt}>`).length !== 2) throw new Error(`the project's template changed: <${prompt}>`);
const own = PROMPTS.reduce((text, prompt) => text.replace(`<${prompt}>`, () => `(${prompt})`), ['UI Evidence', 'Deployment & Privacy Impact', 'Rollback Plan'].map(section).join('\n\n'));
if (/<(?!!--)/.test(own)) throw new Error('the three questions hold a "<" that this script does not know');
if (ours.split('\n## State ').length !== 2) throw new Error('no single State in our template');
const COPY = '.github/groundwork/templates/pull-request.md';
writeFileSync(COPY, ours.replace('\n## State ', () => `\n${own}\n\n## State `));
const KEPT = '.github/groundwork/kept-files.json'; const list = JSON.parse(readFileSync(KEPT, 'utf8')); list.kept = [...new Set([...list.kept, COPY])].sort(); writeFileSync(KEPT, `${JSON.stringify(list, null, 2)}\n`);
// 5. which text wins
const ask = values.merge === 'ask';
const wins = [`**groundwork:** the block in \`AGENTS.md\` between the groundwork markers wins for branch names, issue and pull request texts, ${ask ? 'labels and reviews' : 'labels, reviews and merges'}, for every change since the adoption. Everything else here stays: the production rules, the secrets, the UI evidence and what agents never do${ask ? '' : ', except that they merge what Gate has passed; release pull requests stay with the maintainer'}.`,
  ask && 'Merges stay with "Merge authority and agent prohibitions" below: an agent asks the maintainer before each merge, also when Gate has passed.',
  limits && `The size limit of a pull request here is ${limits.map((number) => number.toLocaleString('en-US')).join(' changed lines and ')} files, as \`limits\` in \`.github/groundwork/config.json\` says; other numbers in the block do not count.`].filter(Boolean).join(' ');
edit('CLAUDE.md', [['If any file disagrees with this one, this one wins.\n', `If any file disagrees with this one, this one wins, except for groundwork.\n\n${wins}\n`]]);
edit('AGENTS.md', [['This file adds nothing to `CLAUDE.md`. If the two ever disagree, `CLAUDE.md` wins.', 'If the two ever disagree, `CLAUDE.md` wins, except for the groundwork block below, as `CLAUDE.md` says.']]);
// 6. what Gate waits for
const file = '.github/groundwork/config.json'; const config = JSON.parse(readFileSync(file, 'utf8')); config.checks = { required: ['Verify'] }; if (limits) [config.limits.prChangedLines, config.limits.prFiles] = limits; writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
