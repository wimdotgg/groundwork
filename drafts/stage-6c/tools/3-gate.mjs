// What the project's own PR check says about groundwork's PRs, and what Gate says about the project's own release PR.
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { HERE, load } from './standin.mjs';
const { evaluatePrMetadata } = await import(pathToFileURL(path.join(HERE, 'scratch/target/scripts/pr-metadata.mjs')).href);
const issue = (number, extra = {}) => ({ number, missing: false, state: 'open', isPullRequest: false, hasSubIssues: false, ...extra });
const noIssue = { appliedBy: null, appliedAfterLatestCommit: false };
const agent = 'wimdotgg-agent[bot]';
const cases = {
  'install PR, with the two labels of the preview': { title: 'chore(adopt): install groundwork v0.12.0', labels: ['type:maintenance', 'area:repo'], authorLogin: agent, closingIssues: [issue(900)] },
  'task PR as claim opens it (no labels)': { title: 'feat: x', labels: [], authorLogin: agent, closingIssues: [issue(133)] },
  'drill PR of the forged Gate (no issue, no labels)': { title: 'chore: forged Gate of the drill, never merge', labels: [], authorLogin: agent, closingIssues: [] },
  'Epic landing, labelled by hand (body has "Epic: #E", closes nothing)': { title: 'feat: x', labels: ['type:feature', 'area:repo'], authorLogin: agent, closingIssues: [] },
  'spike PR with type:spike': { title: 'docs(spike): x', labels: ['type:spike', 'area:repo'], authorLogin: agent, closingIssues: [issue(133)] },
};
console.log('# The project check "PR metadata", from its own code');
for (const [name, input] of Object.entries(cases)) { const { ok, errors } = evaluatePrMetadata({ noIssue, ...input }); console.log(`- ${name}: ${ok ? 'PASS' : 'FAIL'}${errors.map((e) => `\n    ${e}`).join('')}`); }

const { pullKind, neededApprovals } = await load('gate/requirements.mjs');
const { loadConfig } = await load('lib/config.mjs');
const { KIT } = await import('./standin.mjs');
const config = await loadConfig({ root: KIT });
const { isReleasePull } = await load('ci/pr-metadata.mjs');
const pull = { headRef: 'release-please--branches--main--components--winzelle', headRepo: 'wianvdm/winzelle-projects', baseRef: 'main', repo: 'wianvdm/winzelle-projects' };
console.log('\n# Kind of a release PR in Gate, by author');
for (const author of ['winzelle-release[bot]', 'wimdotgg-release[bot]']) console.log(`- ${author}: ${pullKind({ ...pull, author }, config)} (isReleasePull: ${isReleasePull({ ...pull, author }, config)})`);
const { isTrustedAuthor } = await load('lib/trust.mjs');
console.log('- winzelle-release[bot] a trusted author of PRs:', isTrustedAuthor({ login: 'winzelle-release[bot]', kind: 'pull-request' }, config));

console.log('\n# What the drill counts as a refusal for want of Gate, in a project whose main requires 3 checks (v0.12.0 code)');
const { isForWantOfGate } = await load('groundwork/drill.mjs');
for (const text of ['Required status check "Gate" is expected.', '3 of 3 required status checks are expected.', 'Repository rule violations found\n\n3 of 3 required status checks are expected.\n', '2 of 3 required status checks are expected.', '3 of 3 required status checks have not succeeded: 3 expected.', 'Required status check "Verify" is expected.']) console.log(`- ${JSON.stringify(text)} -> ${isForWantOfGate(text, 3) ? 'proves' : 'does not prove'}`);
