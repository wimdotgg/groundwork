// Usage: node edit.mjs <checkout>. Stops when an old text is not there exactly once.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const root = process.argv[2];
const issue = (n) => `[#${n}](https://github.com/wimdotgg/groundwork/issues/${n})`;
const pr = (n) => `[#${n}](https://github.com/wimdotgg/groundwork/pull/${n})`;
function edit(file, pairs) {
  const target = path.join(root, file);
  let text = readFileSync(target, 'utf8');
  for (const [from, to] of pairs) {
    const count = text.split(from).length - 1;
    if (count !== 1) throw new Error(`${file}: ${count} times: ${from.slice(0, 80)}`);
    text = text.replace(from, () => to);
  }
  writeFileSync(target, text);
}

edit('docs/spec.md', [
  ['| D5 | You accept once per epic | The planner posts the epic with its plan and sub-issues first; applying `accepted` then authorizes that decomposition. |',
    '| D5 | You approve each plan version of an epic | The planner posts the epic, its sub-issues and a `plan/E` PR; your approval of that PR authorizes the decomposition (7.1). An Epic in `legacyEpics` keeps its `accepted` label instead. |'],
  ['- Sub-issue order under the parent is execution priority within that epic.',
    '- The order in the approved plan is execution priority within an epic; sub-issue order decides for issues that the plan does not list.'],
  ['| proposed | epic or child without a valid `accepted`, or a parentless task that fails the standalone rules |',
    '| proposed | epic or child whose nearest Epic is closed or has no approved plan (7.1; for `legacyEpics`: no valid `accepted`), or a parentless task that fails the standalone rules |'],
  ['| ready | accepted ancestor, hotfix lane or standalone task; not blocked; no `issue/N` ref |',
    '| ready | nearest Epic open and approved, hotfix lane or standalone task; not blocked; no `issue/N` ref |'],
  ['An Epic carrying a valid `accepted` is never `proposed`: it is `blocked` or `ready`. `next` excludes Epics from claim candidates. Only ancestors of type Epic supply `accepted`.',
    'An open Epic with an approved plan, or a listed one with a valid `accepted`, is never `proposed`: it is `blocked` or `ready`. `next` excludes Epics from claim candidates. Only the nearest Epic counts.'],
  ['- Accepted ancestor epic, hotfix lane, or standalone task\n',
    '- Nearest Epic open with an approved plan (for `legacyEpics`: a valid `accepted`), hotfix lane, or standalone task\n'],
  ['| `accepted` | you only | Epic authorized; for an `epic/E` landing, you read the merged `docs/plans/E.md` before applying it (7.1) |',
    '| `accepted` | you only | Readiness of an Epic in `legacyEpics`. While `PR metadata` is a required check (here until #389), it asks for the label on every Epic as well |'],
  ['| `priority:p0` ... `priority:p3` | you only | Epic priority; tasks inherit |',
    '| `priority:p0` ... `priority:p3` | you only | Epic priority; tasks inherit. Epics listed in one approved plan keep its order, and an earlier one takes over the urgency of a later one (6.3) |'],
  ['then epic priority (ties by epic number), then sub-issue order.',
    'then epic priority (ties by epic number; Epics listed in one approved plan keep its order; contradicting plans count for none), then the order in the approved plan, then sub-issue order.'],
  ['the task stays out of `next` until you apply `accepted` to its epic.', 'the task stays out of `next` until its epic has an approved plan (for `legacyEpics`: a valid `accepted`).'],
  ['capped at 400 lines and 20 files; needs E\'s own `accepted`; no closing keyword.', 'capped at 400 lines and 20 files; while `PR metadata` is required, needs E\'s own `accepted`; no closing keyword.'],
  ['one `Epic: #E` line; needs E\'s own `accepted`; no closing keyword; exempt from the size cap', 'one `Epic: #E` line; while `PR metadata` is required, needs E\'s own `accepted`; no closing keyword; exempt from the size cap'],
  ['A sync needs `accepted`, so an Epic whose branch is older than the change is accepted first and synced before its first child.', 'While `PR metadata` is required, a sync needs `accepted`, so an Epic whose branch is older than the change is accepted first and synced before its first child. Under Gate the approved plan counts instead, and `accepted` only for `legacyEpics` (7.2).'],
  ['`accepted` not yet needed | Squash | Green checks; you then read the merged plan and apply `accepted` | Now |',
    '`accepted` not yet needed | Squash | Green checks and your approval of its current head | Now |'],
  ['anyone with write access can create `epic/E`. Only your `accepted` label approves an Epic.',
    'anyone with write access can create `epic/E`. Only your approval of the `plan/E` PR approves an Epic; for `legacyEpics`, your `accepted` label. While `PR metadata` is a required check, an Epic with an approved plan needs that label too, or its children, syncs and landing stay red.'],
  ['opens the ready `plan/E` PR; that PR merges; you read the plan and apply `accepted`; the planner session opens the draft landing PR',
    'opens the ready `plan/E` PR; you approve its current head; it is squashed; the planner session opens the draft landing PR'],
  ['`main` never holds half an Epic. A later plan version goes through a new `plan/E` PR. A change of order needs no new acceptance. A change of goal, children or criteria does: the children it affects wait until you have read the new version, removed `accepted` and applied it again. No script checks this. This holds until readiness comes from the approved `plan/E` PR (#398).',
    '`main` never holds half an Epic. The plan counts while the newest merged `plan/E` PR has your approval on its final head and `docs/plans/E.md` on `epic/E` is that version. Every later version goes through a new `plan/E` PR with your approval; while it is open no child starts, unless it only moves whole items inside the same list. `next` and the inbox name the missing step.'],
  ['# plan/50 PR #53 changes only docs/plans/50.md and has no closing keyword.\n',
    '# plan/50 PR #53 changes only docs/plans/50.md and has no closing keyword. You approve its current head.\n'],
  ['# You read the merged plan and apply accepted; the planner opens draft PR #55.',
    '# The planner opens draft PR #55. While PR metadata is required, you also apply accepted to #50.'],
  ['Gate is one check that judges a PR against this contract. It is being built beside today\'s checks (#340). The ruleset files require it alone (#395); the live rulesets still require the three old checks until the owner\'s apply in #389.',
    'Gate is one check that judges a PR against this contract. It is built and was drilled in the drill repository (#396) [GAP-29 confirm: #396 closed as completed, drill passed]; here it is off, and the three old checks decide. The ruleset files require it alone (#395); the live rulesets still require the three old checks until the owner\'s apply in #389. #397 then removes the old jobs and the protected-label automation; the project\'s own checks stay.'],
  ['and only a later task sets it. Unset is off.', 'and only you set it, here in #389. Unset is off.'],
  ['and ask the owner with `needs-decision` when work waits on it; nothing merges meanwhile.',
    'and ask the owner with `needs-decision` when work waits on it; nothing merges meanwhile. A Gate that keeps refusing PRs that follow the rules is broken: the [runbook](overhaul/cutover-gate.md) has the way back to the old checks and, under "Broken Gate", the repair with one ruleset off.'],
]);

edit('docs/setup.md', [
  ['1. #396: both files are imported and drilled in the drill repository.',
    '1. #396: both files were imported and drilled in the drill repository [GAP-29 confirm: #396 closed as completed, drill passed]. The [runbook](overhaul/cutover-gate.md) holds the result, every step of item 3 with its way back, and the repair of a broken Gate.'],
]);

edit('docs/workflow.md', [
  ['Its merge authorizes the children; standalone tasks need no plan. Until #389, also apply the `accepted` label to the Epic, because `PR metadata` still asks for it.',
    'With your approval its merge authorizes the children; standalone tasks need no plan. Until #389, also apply the `accepted` label to the Epic, because `PR metadata` still asks for it. An Epic in `legacyEpics` (here #334) has no plan file: its `accepted` label is the approval.'],
  ['- Approve kit updates: `kit-update` PRs touch `.github/`, so they need your approval.',
    '- Approve kit updates: `kit-update` PRs touch `.github/`, so they need your approval. [GAP-01 from #399, as merged: when an update refuses to delete kit files, and the explicit choice that allows it after the project\'s own switch to Gate; link to spec 13.1]'],
  ['Gate, one check that will replace `Check`, `PR metadata` and `pr-size`, has its code and workflows in the repository and is off by default. It judges only when the repository variable `GATE_MODE` is `shadow` or `active`; in `shadow` it reports and can neither allow nor block a merge. No session sets that variable: the next tasks are [#588](https://github.com/wimdotgg/groundwork/issues/588) and then [#393](https://github.com/wimdotgg/groundwork/issues/393), [#396](https://github.com/wimdotgg/groundwork/issues/396) writes the gate record of stage 4B, and the switch belongs to [#389](https://github.com/wimdotgg/groundwork/issues/389). Contract: [spec 7.2](spec.md#72-gate).',
    `Gate, one check that will replace \`Check\`, \`PR metadata\` and \`pr-size\`, is built, was drilled in the drill repository (${issue(396)}) [GAP-29 confirm: #396 closed as completed, drill passed] and is off here. It judges only when the repository variable \`GATE_MODE\` is \`shadow\` or \`active\`; in \`shadow\` it reports and can neither allow nor block a merge. No session sets that variable: you switch Gate on in ${issue(389)}, after the landing ${issue(426)}, along the [runbook](overhaul/cutover-gate.md). ${issue(397)} then removes the three old jobs and the protected-label automation. The project's own checks stay: Gate reads their names from \`checks.required\` and passes only when each has passed.

When Gate refuses a PR, its comment says what is wrong and the next step. When it refuses PRs that follow the rules and a rerun does not help, use "Broken Gate" in the runbook. Contract: [spec 7.2](spec.md#72-gate).`],
]);

edit('docs/overhaul/06-stages-and-changeover.md', [
  ['- **Gate duties** (`S1B-1`, `S3-1`, `S4B-G`, `S6A-1`', '- **Gate duties** (`S1B-1`, `S3-1`, `S4B-A`, `S6A-1`'],
  ['append a dated entry to `docs/overhaul/log.md` verifying that (1)', 'append a dated entry to `docs/overhaul/log.md` (`S4B-A`: to its record `docs/overhaul/gates/stage-4b.md`) verifying that (1)'],
  ['No other PR is open into `epic/334` from `#426` until `#389` closes | `S4B-A`, `S4B-G` |', 'No other PR is open into `epic/334` from `#426` until `#389` closes | `S4B-A` |'],
  ['| `S4B-G` | Stage 4B gate | Chore S | 40 | `S4A-C` | `docs/overhaul/log.md` | Gate (records widened keeper permissions) | `main` |',
    '| `S4B-G` | Stage 4B gate (#391), not planned: `S4B-A` (#396) writes the gate record, `S5-P` (#401) widens the release App | Chore S | 0 | none | none | Gate | none |'],
  ['| `S4B-6` | Keeper setup and shadow | Feature M | 360 | `S4B-G` |', '| `S4B-6` | Keeper setup and shadow | Feature M | 360 | `S4A-5` |'],
  ['| `S4B-A` | Owner apply, read-back, and drill | Chore S | 80 | `S4B-8` | `docs/overhaul/cutover-gate.md` |',
    '| `S4B-A` | Gate record, owner apply, read-back, and drill | Chore S | 80 | `S4B-8` | `docs/overhaul/cutover-gate.md`, `docs/overhaul/gates/stage-4b.md` |'],
  ['The owner widens the release App into the keeper App in `S4B-G`. After `S4B-6` merges, the owner sets `GATE_MODE=shadow` in the drill repository and reads it back. `S4B-8` records the clean shadow run and read-back before changing any drill ruleset. `S4B-A` then performs the manual import,',
    'After `S4B-6` merges, the drill repository runs the sweep in `shadow`, with the mode written in its own copy. `S4B-8` records the clean shadow run before it changes a ruleset file. `S4B-A` writes the gate record, then performs the manual import,'],
  ['and writes the runbook for `#389`. No live apply happens here;', 'and writes the runbook for `#389`. A `GITHUB_TOKEN` stand-in posts Gate there: the owner widens the release App into the keeper App in `S5-P` (#401). No live apply happens here;'],
]);

const tasks = [
  [517, 529, '744b9d15', '51881886009/job/160403067791'],
  [394, 541, 'e2b15e54', '51888416767/job/160424084136'],
  [398, 547, '6d5e3f53', '51890223592/job/160429990969'],
  [542, 553, '4bf8360b', '51911724793/job/160498483301'],
  [392, 587, '854c73a8', '51946465645/job/160608643969'],
  [393, 603, '5dc2efb7', '51970054985/job/160682856161'],
  [559, 606, '2484b014', '51972358334/job/160690149033'],
  [395, 608, '4c963b56', '51982286350/job/160721507410'],
  [564, 612, 'e0a73bfd', '51985542017/job/160731862527'],
  [578, 614, 'db512a58', '51987803017/job/160739040632'],
];
const rows = tasks.map(([n, p, sha, run]) => `| ${issue(n)} | ${pr(p)} | \`${sha}\` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/${run}) |`);
const entry = `
## GAP-02 time of this entry, UTC: stage 4B closing

Gate is built, drilled in \`wimdotgg/groundwork-drill\` [GAP-29 confirm: #396 closed as completed, drill passed] and off here: the three old checks decide until ${issue(389)}. This entry belongs to S4B-C ${issue(400)}, PR [GAP-03 number and link]. ${issue(341)} closes after it merges. Entry conditions: [gate record](gates/stage-4b.md). Drill and live steps: [runbook and drill record](cutover-gate.md).

### Tasks

| Task | PR | Squash | Evidence |
|---|---|---|---|
${rows.join('\n')}
| ${issue(396)} | ${pr(611)} | [GAP-04 squash] | [GAP-04 Check; closed as completed at] |
| ${issue(399)} | [GAP-05 PR] | [GAP-05 squash] | [GAP-05 Check; closed as completed at] |

The ten merged PRs went into \`epic/334\`, their ten issues are closed as completed, and each PR passed \`Check\`, \`PR metadata\` and \`pr-size\` on its final head. For #396 and #399: [GAP-22 base, final head, three checks]. ${issue(484)}, ${issue(485)}, ${issue(496)} and ${issue(500)} belong to this stage and stand in the table of stage 4A. ${issue(391)} was closed as not planned; ${issue(396)} took its criteria. None of the ten merged PRs carries a \`Log entry\`, so the lines here come from the PRs themselves; from #396 and #399: [GAP-06 their \`Log entry\`, or none]. **Final run** on [GAP-07 sha]: [GAP-07 passed of total, files, skipped]; \`actionlint\` and \`zizmor\`: [GAP-07 jobs].

### Drill of the switch (AC2)

[GAP-30 from the drill record of #396: who posted Gate there and with which App ID, what the drill proved of the rules, the order and the refusals, and what it did not prove, with the task that takes it over]

| Reading | Evidence |
|---|---|
| Clean shadow sweep and one event judgement on \`main\` | [GAP-08 both runs and their commit] |
| Only \`Gate\` required on \`main\`, only \`Gate (epic)\` on \`epic/*\`, every other field as in the files | [GAP-09 read-back, time] |
| A PR to \`main\` and a child of an Epic merge on Gate alone, project checks green | [GAP-10 both PRs] |
| \`Gate\` from the wrong App and a missing result refused | [GAP-11 both PRs] |
| A PR to \`main\` without a review of its current head by another session refused, then passed | [GAP-12 PR] |
| Dependabot needs that review, a release PR only the owner | [GAP-13 what was live and what was replayed from fixtures] |
| Size and integrity exceptions count only for the exact head and items | [GAP-14 PRs] |
| Import over an existing name (A19) | [GAP-15 outcome] |
| Way back: old rules imported, read back, new ones imported again | [GAP-16 times] |
| Gate drill repeated with the kit change of #399 | [GAP-17 run] |
| Smoke drill repeated for this entry on the drill's current head | [GAP-18 run, commit] |

### Stage 5 tasks read again (AC6, B21)

[GAP-19 time] against \`epic/334\` at [GAP-19 sha]: [GAP-19 the open tasks and what was corrected in each]. \`plan-lint 334\`: [GAP-20 exit code, tasks, time].

### Review of the stage as one piece

[GAP-21 reviewer, commit range, findings and where each went]

### Seven invariant answers

1. **Traceability:** [GAP-04, GAP-05 yes, once both rows are filled]. For the ten merged tasks the table maps each to its PR and squash on \`epic/334\`.
2. **Current checks:** [GAP-22 yes, with #396, #399 and this PR]. On the final head of each of the ten merged PRs the three required checks succeeded. Earlier runs on nine of those heads failed or were cancelled: \`PR metadata\` on all nine, \`pr-size\` cancelled on #541, #547, #553 and #612, and \`Check\` failed once, on [#547](https://github.com/wimdotgg/groundwork/pull/547). The live rules of \`epic/334\` require a branch that is up to date.
3. **Actionable blocks:** [GAP-23 yes, or the exceptions the drill found]. Every refusal names WHAT, WHY and NEXT; ${pr(607)} and ${pr(610)} made each next step lead past its refusal. The sweep reports a PR without a result (${pr(603)}), and the inbox and \`gw status\` show Gate's state and a sweep that is down (${pr(606)}).
4. **One merge authority:** [GAP-24 yes, after the reading in the drill]. Here \`Check\`, \`PR metadata\` and \`pr-size\` decide, and no Gate workflow is on \`main\`, so none can start. In the drill: [GAP-24 the old three until the import, Gate alone after it: time of the import, and the merges on each side of it].
5. **Approvals, permissions and rulesets:** [GAP-25 yes, after a reading at the claim: the five rulesets with their \`updated_at\`, the environments, the newest \`admin-run\`]. The files on \`epic/334\` require Gate from App ID 5796650; nothing was applied. The agent App has no right to change rules or settings. It cannot read bypass lists: the owner reads them in #389.
6. **Restoration:** [GAP-16, GAP-26 yes, once both are filled]. The rules: [GAP-16 the walk back in the drill, by hand]; \`apply-settings\` with \`{"requiredChecks":"old"}\` does it in one approval (${issue(564)}), proven by tests only. It works because the old jobs run until ${issue(397)}. The code: in a throwaway clone at \`db512a58\`, reverting all 50 squashes back to \`744b9d15\` ([#529](https://github.com/wimdotgg/groundwork/pull/529)), newest first, gave tree \`b0bd15bb\`, the tree before the first commit of this stage. They include tasks of other stages that merged in between. [GAP-26 the same at the final head]
7. **Generated projects and PR #333:** nothing reaches a project before a release, and \`main\` holds no change of this stage. A kit update holds \`epic-branches.json\` back until the project's own \`main\` rules require Gate (${issue(578)}), and \`apply-settings\` keeps the old checks until Gate has passed a PR there (${issue(564)}). [GAP-27 from #399: what an update carries and what it refuses to delete]. ${pr(333)} is untouched; it waits for ${issue(426)} and is recovered in ${issue(389)}.

**Holds that remain:** no release may carry ${issue(395)} without ${issue(564)}, ${issue(578)} and ${issue(399)}; one landing brings them all. The release PR stays unmerged from the merge of ${issue(426)} until ${issue(427)} has merged. No session updates, enqueues or merges a Dependabot PR before #426, and none runs \`apply-settings\` here before it. **Next live action:** ${issue(389)}, after #426 and ${issue(613)}. **Next tasks:** [GAP-28 what \`next\` offers after #341 closed]. **Owner steps:** none for this entry; the protected diff is reviewed at #426. **Release:** none affected.
`;
const log = path.join(root, 'docs/overhaul/log.md');
const old = readFileSync(log, 'utf8');
if (old.includes('stage 4B closing')) throw new Error('log.md already has the entry');
writeFileSync(log, old.replace(/\n*$/, '\n') + entry);
