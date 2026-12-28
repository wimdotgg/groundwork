// Prints the issue or PR text of one drill fixture.
// node texts.mjs issue KEY | pr KEY --issue N | epic KEY | plan KEY --epic E --child C | landing KEY --epic E
//   --session ID --agent MODEL/HARNESS (every kind but issue and epic)
import { pathToFileURL } from 'node:url';

export const FIXTURES = {
  S: { type: 'Chore', title: 'ci(probes): let the keeper post Gate and add the probe workflows', does: 'The keeper App posts Gate in this drill, and three probe workflows can be started by hand.', files: '`.github/workflows/`, `.github/probes/`, `.github/groundwork/config.json`, `release-please-config.json`' },
  F0: { type: 'Chore', title: 'docs(probes): show that a foreign Gate does not count', does: '`docs/probe-401-foreign.md` exists.', files: '`docs/probe-401-foreign.md`' },
  F1: { type: 'Chore', title: 'docs(probes): correct the pull request template comment', does: 'The comment above Release notes in the template reads correctly.', files: '`.github/pull_request_template.md`' },
  F2: { type: 'Chore', title: 'docs(probes): move main with an armed PR', does: '`docs/probe-401-line.md` holds the line of the armed PR.', files: '`docs/probe-401-line.md`' },
  F3: { type: 'Chore', title: 'docs(probes): take a workflow change from main', does: '`docs/probe-401-base.md` exists.', files: '`docs/probe-401-base.md`' },
  F4: { type: 'Bug', title: 'fix(probes): add the missing patch release note', does: '`docs/probe-401-patch.md` exists.', files: '`docs/probe-401-patch.md`' },
  F5: { type: 'Chore', title: 'build(deps): bump actions/setup-node in issue-format', does: '`issue-format.yml` uses actions/setup-node v7.2.0 by SHA.', files: '`.github/workflows/issue-format.yml`' },
  F6: { type: 'Chore', title: 'ci(probes): show a missing signal to the sweep', does: 'The branch has no `gate-signal.yml`.', files: '`.github/workflows/gate-signal.yml`' },
  F7: { type: 'Chore', title: 'docs(probes): conflict with main', does: '`docs/probe-401-line.md` holds another line than `main`.', files: '`docs/probe-401-line.md`' },
  X1: { type: 'Chore', serves: 'E1', title: 'docs(probes): add the armed Epic note', does: '`docs/probe-401-armed-epic.md` exists.', files: '`docs/probe-401-armed-epic.md`' },
  Y1: { type: 'Feature', serves: 'E1', title: 'feat(probes): add the release Epic note', does: '`docs/probe-401-release-epic.md` exists.', files: '`docs/probe-401-release-epic.md`' },
};
export const EPICS = {
  X: { title: 'Probe Epic: armed landing', goal: 'Show that an armed landing merges after a sync.', landing: 'docs(probes): land the armed probe Epic', notes: '' },
  Y: { title: 'Probe Epic: keeper release', goal: 'Show that the keeper merges a landing and releases it.', landing: 'feat(probes): land the release probe Epic', notes: '- The drill has a note that shows an Epic release.' },
};
const TASK = 'wimdotgg/groundwork#401';

export function issueText(key) {
  const { type, does, files, serves = '' } = FIXTURES[key];
  const bug = type === 'Bug' ? '\n## Reproduction\nOpen `docs/probe-401-patch.md` on `main`.\n\n## Expected vs actual\nExpected: a note about the patch release. Actual: the file is missing.\n' : '';
  return `## Outcome\n${does}\n\n## Serves\n${serves}\n\n## Scope\nOnly the files below. Fixture ${key} of ${TASK}.\n\n## Touches\n${files}\n\n## Acceptance criteria\n- [ ] AC1 ${does}\n\n## Verification plan\nAC1: read the diff of the PR.\n\n## Risk\nlow: a disposable repository. Rollback: revert the squash commit.\n\n## Context\nThe procedure and the results are in ${TASK}.\n${bug}`;
}

export const epicText = (key) => `## Goal\n${EPICS[key].goal}\n\n## Success criteria\n- [ ] E1 The landing is on \`main\` as one squash commit.\n\n## Constraints\nOnly this disposable repository, for ${TASK}.\n\n## Plan\nOne child, then the landing.\n\n## Decisions\nNone.\n\n## Open questions\nNone.\n`;

export const planText = (key, { epic, child }) => `# Plan of Epic #${epic}\n\nGoal: ${EPICS[key].goal} Covers E1.\n\n- #${child} the only child\n\nRisk: low, a disposable repository. Way back: revert the landing.\n`;

function body({ first, plan, change, criterion, notes, session, agent, time }) {
  return `${first}\n\n## Summary\n- Problem: ${TASK} needs a real pull request to observe.\n- Change: ${change}\n- Epic plan: ${plan}\n\n## Evidence\n| Criterion | Evidence (test name, command output, run link, screenshot link) |\n|---|---|\n| ${criterion} | The diff of this PR shows it: ${change} |\n\n## Executed checks\n- [x] \`git diff --check origin/main...HEAD\`: no output\n\n## Unexecuted checks\n- [ ] Full suite locally: CI runs it on this PR\n\n## Risk and rollback\n- Risk: low\n- Rollback: revert the squash commit\n\n## Release notes\n${notes}\n\n## State  (checkpoint 1 · ${time} · ${agent} · session ${session})\nDone:        ${criterion}\nIn progress: none\nNext:        the probe step in ${TASK}\nProven:      ${criterion} by the diff\nUnproven:    none\nRejected:    none\nGotchas:     change nothing here outside the probe steps\nOpen:        none\n\n## Review log\n- none\n\n---\nAgent: ${agent} · session ${session}\n`;
}

export const prText = (key, { issue, ...who }) => body({ first: `Closes #${issue}`, plan: '', change: FIXTURES[key].does, criterion: 'AC1', notes: '', ...who });
export const planPrText = (key, { epic, ...who }) => body({ first: `Epic: #${epic}`, plan: `docs/plans/${epic}.md`, change: `Add the plan of Epic #${epic}.`, criterion: 'E1', notes: '', ...who });
export const landingText = (key, { epic, ...who }) => body({ first: `Epic: #${epic}`, plan: `docs/plans/${epic}.md`, change: EPICS[key].goal, criterion: 'E1', notes: EPICS[key].notes, ...who });

function options(args) {
  const found = {};
  for (let index = 0; index < args.length; index += 2) found[args[index].replace(/^--/, '')] = args[index + 1];
  return { time: new Date().toISOString().slice(0, 16).replace('T', ' ').concat('Z'), ...found };
}

const KINDS = { issue: issueText, epic: epicText, plan: planText, pr: prText, 'plan-pr': planPrText, landing: landingText };
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const [kind, key, ...rest] = process.argv.slice(2);
  if (!Object.hasOwn(KINDS, kind) || !(key in FIXTURES || key in EPICS)) throw new Error('usage: see the top of this file');
  process.stdout.write(KINDS[kind](key, options(rest)));
}
