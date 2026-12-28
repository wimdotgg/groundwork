// The second commit of the install PR: what the project's own files need so that both sets of rules can live together.
// Run in a checkout of the target that already has the install commit. Stops when a sentence it replaces is not there.
import { readFileSync, writeFileSync } from 'node:fs';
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
const [ours, theirs] = [readFileSync(process.argv[2], 'utf8'), readFileSync('.github/pull_request_template.md', 'utf8')];
const section = (title) => { const match = new RegExp(`## ${title}\\n[\\s\\S]*?(?=\\n## |\\n<!--\\nRules)`).exec(theirs); if (!match) throw new Error(`no section ${title}`); return match[0].trimEnd(); };
const own = ['UI Evidence', 'Deployment & Privacy Impact', 'Rollback Plan'].map(section).join('\n\n');
if (ours.split('\n## State ').length !== 2) throw new Error('no single State in our template');
const COPY = '.github/groundwork/templates/pull-request.md';
writeFileSync(COPY, ours.replace('\n## State ', () => `\n${own}\n\n## State `));
const KEPT = '.github/groundwork/kept-files.json'; const list = JSON.parse(readFileSync(KEPT, 'utf8')); list.kept = [...new Set([...list.kept, COPY])].sort(); writeFileSync(KEPT, `${JSON.stringify(list, null, 2)}\n`);
// 5. which text wins
edit('CLAUDE.md', [['If any file disagrees with this one, this one wins.\n', `If any file disagrees with this one, this one wins, except for groundwork.

**groundwork:** the block in \`AGENTS.md\` between the groundwork markers wins for branch names, issue and pull request texts, labels, reviews and merges, for every change since the adoption. Everything else here stays: the production rules, the secrets, the UI evidence and what agents never do.
`]]);
edit('AGENTS.md', [['This file adds nothing to `CLAUDE.md`. If the two ever disagree, `CLAUDE.md` wins.', 'If the two ever disagree, `CLAUDE.md` wins, except for the groundwork block below, as `CLAUDE.md` says.']]);
// 6. what Gate waits for
const file = '.github/groundwork/config.json'; const config = JSON.parse(readFileSync(file, 'utf8')); config.checks = { required: ['Verify'] }; writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`);
