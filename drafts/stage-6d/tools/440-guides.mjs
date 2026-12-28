// node 440-guides.mjs CHECKOUT: #440, the guides without `accepted` and `legacyEpics`. After 440.mjs, 440-tests.mjs, 397-guides.mjs and the text of #438.
// #408 changes the lines of the triage skill before (D-86): a place that no longer fits is named, nothing is written then.
import { Tree } from './lib.mjs';

const tree = new Tree(process.argv[2], '440 guides');
const edit = (file) => (before, after) => tree.replace(file, before, after);
const line = (file, start, after) => {
  const hits = tree.text(file).split('\n').filter((text) => text.startsWith(start));
  if (hits.length !== 1) tree.problems.push(`${file}: ${hits.length} lines start with ${JSON.stringify(start.slice(0, 100))}`);
  else tree.replace(file, `${hits[0]}\n`, after === null ? '' : `${after}\n`);
};

const agents = edit('AGENTS.md');
agents('Never implements, never applies `accepted`.', 'Never implements, never applies a label reserved for the owner.');
agents('nearest Epic open with an approved plan (7.1), or with a valid `accepted` when it is in `legacyEpics` (#334); hotfix lane', 'nearest Epic open with an approved plan (7.1); hotfix lane');
agents('- Owner only: `accepted`, `priority:*`', '- Owner only: `priority:*`');
agents('stays on `main`; #334 collects on `epic/334`, has no `docs/plans/334.md`, lands through #426 and #440, and syncs through `sync/334`.', 'stays on `main`.');
agents(' `accepted` counts for readiness only on an Epic in `legacyEpics` (#334).', '');

edit('docs/workflow.md')(' An Epic in `legacyEpics` (here #334) has no plan file: its `accepted` label is the approval.', '');
const plans = edit('docs/plans/README.md');
plans('An Epic outside `legacyEpics` needs the file', 'An Epic needs the file');
plans('Overhaul Epic #334 predates plan files and has no `docs/plans/334.md`. Overhaul logs', 'Overhaul Epic #334 predated plan files and has none. Its logs');

const planner = edit('.claude/skills/groundwork-planner/SKILL.md');
planner('- Apply `accepted`, `priority:*`,', '- Apply `priority:*`,');
planner("every accepted epic's success criteria", "the success criteria of every epic with an approved plan");
const triage = edit('.claude/skills/groundwork-triage/SKILL.md');
triage('`accepted`, `priority:*`, `size:*` and `needs-format` are never yours', '`priority:*`, `size:*` and `needs-format` are never yours');
const TRIAGE = '.claude/skills/groundwork-triage/SKILL.md';
const PLAN_CHECK = '`node scripts/agent/token.mjs exec -- gh pr list --state merged --base epic/<epic> --head plan/<epic> --json number`: a merged plan PR rules the Epic out. If it cannot be read, do not use that Epic.';
if (tree.text(TRIAGE).includes('neither accepted by its label')) {
  // The words of #408, which merges before.
  triage('under an epic that is accepted or has an approved plan', 'under an epic with an approved plan');
  triage('an open Epic that is neither accepted by its label nor has an approved plan (', 'an open Epic without an approved plan (');
  triage('Check both, the labels with `node scripts/agent/token.mjs exec -- gh issue view <epic> --json labels,state` and the plan with ', 'Check the plan with ');
  triage('If either cannot be read', 'If it cannot be read');
} else {
  triage('under an accepted epic, a task', 'under an epic with an approved plan, a task');
  triage('an open epic with no `accepted` label, found with', 'an open Epic without an approved plan (`docs/plans/E.md` on `epic/E`, from a merged `plan/E` PR). Find it with');
  triage(' and checked with `node scripts/agent/token.mjs exec -- gh issue view <epic> --json labels,state`.', `. Check the plan with ${PLAN_CHECK}`);
}

const SPEC = 'docs/spec.md';
const spec = edit(SPEC);
spec(' An Epic in `legacyEpics` keeps its `accepted` label instead. |', ' |');
spec('approved through its `plan/E` PR (7.1) or, in `legacyEpics`, by `accepted`.', 'approved through its `plan/E` PR (7.1).');
spec('has no approved plan (7.1; for `legacyEpics`: no valid `accepted`), or a parentless task', 'has no approved plan (7.1), or a parentless task');
spec('An open Epic with an approved plan, or a listed one with a valid `accepted`, is never', 'An open Epic with an approved plan is never');
spec('- Nearest Epic open with an approved plan (for `legacyEpics`: a valid `accepted`), hotfix lane', '- Nearest Epic open with an approved plan, hotfix lane');
line(SPEC, '| `accepted` | you only |', null);
spec('(13.1): `accepted`, `priority:*`,', '(13.1): `priority:*`,');
spec('| Starts implementation; applies `accepted` |', '| Starts implementation; applies a label reserved for you |');
spec('(no approved plan; for `legacyEpics`: no valid `accepted`)', '(no approved plan)');
spec('until its epic has an approved plan (for `legacyEpics`: a valid `accepted`).', 'until its epic has an approved plan.');
spec('no closing keyword; `accepted` not yet needed |', 'no closing keyword |');
spec(' approves an Epic; for `legacyEpics`, your `accepted` label.', ' approves an Epic.');
line(SPEC, '3. **Availability:** every row is usable.', '3. **Availability:** every row is usable. An approved Epic without `epic/E` keeps working on `main`. The overhaul Epic #334 was the one exception: older than plan files, approved by a label, and landed twice through the tasks #426 and #440. Its bridge left with #440.');
spec(' The approved plan counts, and `accepted` only for `legacyEpics` (7.2).', '');
line(SPEC, 'A listed Epic (`legacyEpics`) with a branch', null);
spec('**Epic plan.** An Epic that is not listed needs its plan PR merged', '**Epic plan.** An Epic needs its plan PR merged');
spec(' A listed Epic has no plan and skips this.', '');
line(SPEC, '| `legacyEpics` | `[]` |', null);
spec('under an Epic with an approved plan (or a valid `accepted` when it is in `legacyEpics`), a hotfix', 'under an Epic with an approved plan, a hotfix');
spec("Epics in `legacyEpics` keep valid owner `accepted` ancestry and are exempt from open `epic/E`/`plan/E` checks on PRs into `epic/E`; unlisted Epics require an owner-approved merged plan", 'An Epic requires an owner-approved merged plan');
spec(' A listed Epic with branch `epic/E` also allows an open, unblocked descendant `issue/L` with visible `lands epic/E` in `## Touches` to target `main` when current-head `size` and `integrity` owner exceptions are recorded.', '');
spec(' `accepted` holds until #440.', '');
spec(' *   legacyEpics: number[], checks:', ' *   checks:');
spec("The Gate keys that are groundwork's own (`legacyEpics`, `checks`)", "The keys that are groundwork's own (`issueTypeLabels`, `checks`)");
spec('so an Epic with an approved plan needs no `accepted` label for them, while any other error', 'while any other error');
edit('docs/setup.md')(" Remove groundwork's own `legacyEpics`; keep `checks.required`", ' Keep `checks.required`');

const overhaul = edit('docs/overhaul/README.md');
overhaul('# Overhaul context\n', `# Overhaul context

**Finished.** The overhaul is on \`main\` since [GAP 440-1: date, landing PR of #440 and its squash]. groundwork runs with two Apps, the agent and the keeper. Gate alone decides merges, the owner sets settings by hand and imports the rulesets, and the drift report shows what differs. The admin App, its runner, the wizard, the three old checks, the label automation, \`accepted\` and \`legacyEpics\` are gone. The last entry of the [log](log.md) names every bridge and where it went. From here on \`docs/spec.md\` and the code count; these files are history.
`);
overhaul('Since 2026-12-23 every task collects on `epic/334`.', 'From 2026-12-23 to the last landing every task collected on `epic/334`.');

tree.finish({ pattern: /legacyEpics|`accepted`/, known: [[/^docs\/(?:runs|overhaul|decisions)|^CHANGELOG/, 'history'], [/^(?!docs\/|AGENTS|README|\.claude)/, 'code and test data'], [/^docs\/spec\.md: (?:- 20|\| [VD]\d|\d+[.:] |Status: )/, 'history'], [/needs no `accepted` label/, 'about the size cap']] });
