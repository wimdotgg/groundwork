// Usage: trial-checks.mjs CHECKER_TREE LANDING_TREE BASE HEAD [--issue]   GET requests only.
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const [checker, landing, base, head] = process.argv.slice(2);
const load = (file) => import(pathToFileURL(path.resolve(checker, file)).href);
const git = (...args) => execFileSync('git', ['-C', landing, ...args], { encoding: 'utf8', maxBuffer: 1 << 28 });
const { loadConfig } = await load('scripts/lib/config.mjs');
const config = await loadConfig({ root: path.resolve(checker) });
const status = { A: 'added', M: 'modified', D: 'removed', R: 'renamed' };
const files = git('diff', '--no-renames', '--name-status', base, head).trim().split('\n').map((line) => {
  const [code, filename] = line.split('\t');
  const text = git('diff', '--no-renames', '-U3', base, head, '--', filename);
  const at = text.search(/^@@/m);
  const patch = at < 0 ? '' : text.slice(at);
  const count = (sign) => patch.split('\n').filter((entry) => entry.startsWith(sign)).length;
  return { filename, previousFilename: null, status: status[code[0]], additions: count('+'), deletions: count('-'), patch, patchSource: 'github' };
});
const show = (title, result) => console.log(`\n## ${title}\n${result.conclusion}\nerrors ${result.errors.length}\n${result.errors.map((e) => `- ${e}`).join('\n')}\nwarnings ${result.warnings.length}\n${result.warnings.map((e) => `- ${e}`).join('\n')}\n${result.details.slice(0, 400)}`);
const event = 'pull_request';
const size = await load('scripts/ci/pr-size.mjs');
for (const labels of [[], ['size-exception']]) show(`pr-size, labels [${labels}]`, size.evaluate({ eventName: event, author: 'wimdotgg-agent[bot]', validLabels: labels, files }, config));
const integrity = await load('scripts/ci/test-integrity.mjs');
const omitted = files.map((file) => (file.filename === 'docs/spec.md' ? { ...file, patch: null } : file));
show('test-integrity, complete patches', integrity.evaluate({ eventName: event, validLabels: [], files }, config));
show('test-integrity, spec.md patch omitted', integrity.evaluate({ eventName: event, validLabels: [], files: omitted }, config));
show('test-integrity, spec.md omitted, integrity-exception', integrity.evaluate({ eventName: event, validLabels: ['integrity-exception'], files: omitted }, config));
const settings = await load('scripts/lib/settings.mjs');
try { await settings.loadDesiredState({ root: path.resolve(landing) }); console.log('\n## settings loader of the checker on the landing tree\nok'); } catch (error) { console.log('\n## settings loader of the checker on the landing tree\nFAIL', error.message); }
if (process.argv.includes('--issue')) {
  const { createClient } = await load('scripts/lib/github.mjs');
  const model = await load('scripts/lib/issue-model.mjs');
  const issue = await model.loadIssueFacts(createClient({ env: process.env }), { owner: 'wimdotgg', repo: 'groundwork', number: 426 }, { config });
  console.log('\n#426 ancestors', JSON.stringify(issue.ancestors.map((a) => [a.number, a.type, a.validLabels])), 'blockedBy', JSON.stringify(issue.blockedBy), 'labels', issue.labels);
  const metadata = await load('scripts/ci/pr-metadata.mjs');
  const body = await readFile(process.argv[process.argv.indexOf('--issue') + 1], 'utf8');
  const { findClosingRefs } = await load('scripts/lib/markdown.mjs');
  const stateTemplate = await readFile(path.join(checker, '.github/groundwork/templates/state-section.md'), 'utf8');
  const pr = { number: 0, title: 'feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install', body, draft: false, author: 'wimdotgg-agent[bot]', headRef: 'issue/426', headRepo: 'wimdotgg/groundwork', headSha: 'x', labels: [], validLabels: [] };
  const facts = { eventName: event, action: 'opened', repo: 'wimdotgg/groundwork', pr, closingRefs: findClosingRefs(body), issue, noIssueLabeledAt: null, headArrivedAt: null, files: [], stateTemplate, commitAuthors: [], renamedBy: [] };
  show('pr-metadata, today', metadata.evaluate(facts, config));
  show('pr-metadata, blockers closed', metadata.evaluate({ ...facts, issue: { ...issue, blockedBy: [] } }, config));
}
