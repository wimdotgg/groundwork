import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../../../scripts/lib/config.mjs';
import { stripCommentsAndFences, findClosingRefs, parseSections, firstHiddenLine, unclosedComment } from '../../../scripts/lib/markdown.mjs';
import { evaluate as evaluateMetadata } from '../../../scripts/ci/pr-metadata.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const config = await loadConfig({ root: ROOT });
const stateTemplate = await readFile(path.join(ROOT, '.github/groundwork/templates/state-section.md'), 'utf8');

// Test 1: `<!-->` followed later by any `<!-- ... -->` (such as the standard PR template comments!)
const smuggledClosingBody = [
  'Closes #5',
  '<!-->',
  'Closes #999',
  '',
  '## Summary',
  '- Problem: p',
  '- Change: c',
  '<!-- Only plan/E and epic/E PRs may fill the next line; other PRs leave it empty. -->',
  '- Epic plan:',
  '',
  '## Evidence',
  '| Criterion | Evidence |',
  '|---|---|',
  '| AC1 | test pass |',
  '',
  '## State  (checkpoint 1 · 2026-12-25 10:00 · claude/claude-code · session s1)',
  'Done: AC1',
  'In progress: none',
  'Next: merge',
  'Proven: AC1',
  'Unproven: none',
  'Rejected: none',
  'Gotchas: none',
  'Open: none',
].join('\n');

const issue5 = {
  number: 5, title: 'Fix bug', type: 'Bug', state: 'open', stateReason: null,
  author: 'wimdotgg-agent[bot]',
  body: '## Outcome\no\n## Serves\n\n## Scope\ns\n## Touches\na\n## Acceptance criteria\n- [ ] AC1 x\n## Verification plan\nv\n## Risk\nr\n## Context\nc\n## Reproduction\nr\n## Expected vs actual\ne',
  labels: ['size:S'], validLabels: ['size:S'], subIssueCount: 0,
  ancestors: [], blockedBy: [], branch: { exists: true, sha: 's' }, claimCommentAt: null, claimCommitAt: null, pr: null,
};

const prFacts = {
  eventName: 'pull_request', action: 'opened', repo: 'wimdotgg/groundwork',
  pr: {
    number: 7, title: 'fix: bug 5', body: smuggledClosingBody, draft: false,
    author: 'wimdotgg-agent[bot]', headRef: 'issue/5', headRepo: 'wimdotgg/groundwork',
    headSha: 'abc', baseRef: 'main', labels: [], validLabels: [],
  },
  closingRefs: findClosingRefs(smuggledClosingBody),
  issue: issue5, pair: null, expectedBase: null, noIssueLabeledAt: null, headArrivedAt: null,
  files: [], stateTemplate, commitAuthors: [], commitMessages: [], renamedBy: [],
};

console.log(JSON.stringify({
  closingRefsFoundByMarkdown: findClosingRefs(smuggledClosingBody),
  prMetadataVerdict: evaluateMetadata(prFacts, config),
  strippedPreview: stripCommentsAndFences('before\n<!-->\nLIVE_IN_COMMONMARK_AND_GITHUB\n<!-- real comment -->\nafter'),
}, null, 2));
