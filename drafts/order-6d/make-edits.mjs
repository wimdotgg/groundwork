// node make-edits.mjs [D-NUMBER]: writes issue-texts.md from the live bodies, so that no old text can be mistyped.
import { readFileSync, writeFileSync } from 'node:fs';

const D = process.argv[2] ?? 'D-171';
const json = (name) => JSON.parse(readFileSync(new URL(name, import.meta.url), 'utf8'));
const stages = json('proof/graph.json').data.repository.issue.subIssues.nodes;
const all = new Map([...stages, ...stages.flatMap((stage) => stage.subIssues.nodes), { number: 334, ...json('now/334.json') }].map(({ number, body }) => [number, body.replaceAll('\r\n', '\n')]));
const out = [];

function edit(number, id, before, after) {
  const found = all.get(number).split(before).length - 1;
  if (found !== 1) throw new Error(`#${number} [${id}]: old text found ${found} times`);
  out.push({ number, text: `@@ ${number} [${id}]\n${before}\n====\n${after}\n@@end\n` });
}

function lineOf(number, start) {
  const hits = all.get(number).split('\n').filter((line) => line.startsWith(start));
  if (hits.length !== 1) throw new Error(`#${number}: ${hits.length} lines start with ${start}`);
  return hits[0];
}

/** One whole line, with one or more parts of it changed. */
function swap(number, id, start, pairs) {
  const before = lineOf(number, start);
  const after = pairs.reduce((line, [from, to]) => {
    if (line.split(from).length !== 2) throw new Error(`#${number} [${id}]: ${from}`);
    return line.replace(from, () => to);
  }, before);
  edit(number, id, before, after);
}

/** New text at the end of the body. */
function append(number, id, text) {
  const last = all.get(number).trimEnd().split('\n').at(-1);
  edit(number, id, last, `${last}\n\n${text}`);
}

const NOTE = (what) => `**Amended 2026-12-28, ${what}** (coordinating session, under the owner's delegation, ${D})`;
const block = (number, starts) => starts.map((start) => lineOf(number, start)).join('\n');
const shift = (text) => text.replace(/^(- \[ \] )?AC(\d+)/, (_, box = '', id) => `${box}AC${Number(id) + 5}`);
const gate = [8, 9, 10, 11, 12, 13, 14];

// #397 gives its gate to #434 and gets a readable condition and a way back.
const CRITERION = '- [ ] AC8 Gate has decided alone since it was last switched on, shown by facts and not by time. "Switched on" is #389, or after a way back the latest read-back of the rulesets that require Gate again; PRs from before it do not count. The PR body lists for each branch class the number, the head SHA and the link of the check run from App 5796650. `epic/*`: at least two PRs merged on `Gate (epic)` alone; without a way back those of #389 and #427. `main`: at least two PRs merged on `Gate` alone; without a way back one of them is the release PR of #427. Refused first and passed later on the same head: one PR to `main` before the owner\'s approval, such as that release PR, and this PR before the owner\'s exceptions, refused for its size and exactly the files of AC6. The live rulesets require Gate alone on both. One full run of `gate-sweep` from the last 24 hours succeeded and is linked, started by hand when the schedule gave none, and no scheduled run in that time failed. The table under "Broken Gate" in `docs/overhaul/cutover-gate.md` has no open row. A missing fact leaves this PR unmerged and #397 open.';
const CHECK = 'AC8: For each head run `node scripts/agent/token.mjs exec -- gh api "repos/wimdotgg/groundwork/commits/SHA/check-runs?check_name=NAME&filter=all" --jq \'.check_runs[] | [.app.id,.conclusion,.completed_at,.html_url] | @tsv\'` with NAME `Gate` or `Gate%20(epic)`; read the rulesets with `node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork/rulesets` and each by its number; run `node scripts/agent/token.mjs exec -- gh run list --workflow gate-sweep.yml --limit 40 --json createdAt,event,conclusion,url`; when no scheduled run is among them, start one with `node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml --ref main`. This PR\'s own refusal is read right before the merge.';
edit(397, 'criteria', block(397, gate.map((n) => `- [ ] AC${n} `)), CRITERION);
edit(397, 'verification', block(397, gate.map((n) => `AC${n}: `)), CHECK);
swap(397, 'touches', '- `docs/overhaul/gates/stage-6d.md`', [['gates/stage-6d.md', 'cutover-gate.md']]);
swap(397, 'touches-landing', '- `scripts/agent/plan-lint.mjs`', [['- `scripts/agent/plan-lint.mjs`', '- `scripts/agent/plan-lint.mjs`\n- `scripts/agent/plan-lint.test.mjs`\n- `scripts/gate/landing.mjs`\n- `scripts/gate/landing.test.mjs`']]);
swap(397, 'touches-inbox', '- `.github/groundwork/labels.json`', [['- `.github/groundwork/labels.json`', '- `scripts/human/inbox.mjs`\n- `scripts/human/status.test.mjs`\n- `.github/groundwork/labels.json`']]);
swap(397, 'back-out', 'Back-out: revert this PR on `epic/334`', [['revert this PR on `epic/334` to restore the legacy jobs and label automation. If Gate is also faulty, restore the exported rulesets/settings only after the jobs are back.', 'revert this PR on `epic/334`, in the order of "`epic/*` after #397" in `docs/overhaul/cutover-gate.md`, which this PR adds. On `main` the old jobs run until #440, so there the way back works at once.']]);
swap(397, 'links', 'Depends on / unlocks:', [['depends on #431 and #564; unlocks #434', 'depends on #427 and #564; unlocks #428 and #434']]);
append(397, 'note', `${NOTE('this task runs before stage 6C')}
- **It waits for #427 instead of #431, and #428 waits for it.** E5, which it serves, names no conversion. Stage 6C installs from the release tag of #427 on \`main\`; this task changes \`epic/334\` only, and \`main\` keeps the old files until #440. The runbook of stage 6C uses none of the files deleted here.
- **AC8 to AC14 moved unchanged into #434** as AC13 to AC19, with their verification lines: the owner's condition ("only after \`winzelle-projects\` has run cleanly without it") is about the admin runner and the wizard, and #434 is the first task that deletes a part of them. In the notes above, "the gate record is the first commit", "AC10 also counts" and "AC8 to AC14" are about #434 now. The new AC8 here is the condition for the old checks.
- **D-129 speaks of the runner now:** nothing of the admin runner is deleted before every criterion of the gate is met. Of the old checks nothing goes before AC1 and AC8 are met.
- **The commits:** the jobs and files of the old checks; the old policy, the command lines and \`no-issue\`; the tests of \`plan-lint --close\`, then its change (D-59); the guides. Scripts in \`drafts/stage-6d/tools/\`: \`397-a.mjs\`, \`397-b.mjs\`, \`397-plan-lint.mjs CHECKOUT tests\` and \`change\`, \`397-guides.mjs\`. In the rehearsal 2,461 lines in 38 files, 9 files with an integrity line.
- **The way back for \`epic/*\` during stage 6C** (tried in a scratch clone, also after the records of stage 6C were added): \`git revert\` of this squash has no conflict and gives back the tree from before. The old jobs prove nothing on that one PR: their scripts come from its base, where \`pr-metadata\`, \`pr-size\` and \`test-integrity\` end with 0 without judging, and \`check-results.mjs\` is gone, so \`Check\` is red. So the owner approves it and switches the ruleset \`epic-branches\` off for this one merge, the agent merges, the owner switches it on again. No exception is needed while the ruleset is off. While Gate still answers, the revert merges under Gate instead, before the old checks are put back, with the owner's size exception (2,461 lines, 38 files) and one integrity exception, for \`scripts/groundwork/repository-files.test.mjs\`. After either, #397 is open again and is done once more, with its exceptions, when Gate is on again and AC8 is met anew. Prefer the repair under "Broken Gate" in \`cutover-gate.md\`: during stage 6C only the records of #428 to #431 and syncs go into \`epic/334\`, and they can wait.
- **A repair of the kit during stage 6C** is a standalone Bug on \`main\` and reaches \`epic/334\` by a sync, as before. Tried with five of the last drafts: at most one file conflicts, \`scripts/groundwork/check.test.mjs\`, whose moved tests stand in \`repository-files.test.mjs\`: carry the change over there.
- The label \`needs-decision\` for a failed gate (D-129) is for #434. Old texts: AC8 to AC14 as they stand in #434; "Back-out: revert this PR on \`epic/334\` to restore the legacy jobs and label automation. If Gate is also faulty, restore the exported rulesets/settings only after the jobs are back."; "depends on #431 and #564".`);

// #434 takes the gate as its first commit.
edit(434, 'criteria', lineOf(434, '- [ ] AC12 '), [lineOf(434, '- [ ] AC12 '), ...gate.map((n) => shift(lineOf(397, `- [ ] AC${n} `))
  .replace('leaves #397 and #440 blocked', 'leaves #434 and #440 blocked').replace('The three operations in AC12', 'The three operations in AC17')
  .replace('evidence for AC8 through AC13', 'evidence for AC13 through AC18').replace('and #397 blocked', 'and nothing of the runner deleted'))].join('\n'));
edit(434, 'verification', lineOf(434, 'AC12: '), [lineOf(434, 'AC12: '), ...gate.map((n) => shift(lineOf(397, `AC${n}: `)))].join('\n'));
swap(434, 'touches', '- `scripts/admin/request.mjs`', [['- `scripts/admin/request.mjs`', '- `docs/overhaul/gates/stage-6d.md`\n- `scripts/admin/request.mjs`']]);
swap(434, 'links', '- Depends on / unlocks: blocked by #397', [['blocked by #397', 'blocked by #397 and #431']]);
swap(434, 'gate', '- Its gate moved into #397.', [['Its gate moved into #397.', 'Its gate is the first commit of this PR.'], ['that #397 writes as its first commit', 'that this PR writes as its first commit'], ['means: #397 has merged', 'means: that commit is there and meets AC13 to AC19']]);
append(434, 'note', `${NOTE('the gate of stage 6D moves here from #397')}
- AC13 to AC19 are AC8 to AC14 of #397, word for word, with their verification lines; only references have the new numbers. Before that they were AC1 to AC7 of #433. Why: #397 runs before stage 6C now, and this is the first task that deletes a part of the admin runner.
- **The gate record is the first commit of the PR. No file of the admin runner is deleted before every criterion of the gate is met, and a missing condition leaves this task open with \`needs-decision\` and nothing deleted.** That is the owner's condition from 2026-12-22 and E9; it does not change.
- The PR has three commits: the gate record, the seven files of AC2, the twelve of AC8. In the whole PR 19 files are deleted and one is added, \`docs/overhaul/gates/stage-6d.md\`: 20 files, so still within the limit of 20; the lines need the size exception as before. "Exactly these 19 files, and nothing else changes" and "19 \`D\` rows" mean the deletions. The draft of the record: \`drafts/stage-6d/434/stage-6d.md\`.
- In AC13 "re-reads every Stage 6D task" leaves out #397, which is closed. AC15 also counts every project that still has to do "Gate in a project" in \`docs/setup.md\`: it needs \`apply-settings\`, which leaves \`main\` with #440. Each one has finished it, or has a decision of its own.
- From the Scope, Risk and Context of #433, still valid: an old drill is no current proof; while any evidence is missing or stale, delete nothing; keep full output as links and the record at about 40 lines; #440 links the record; when the fresh repository is gone, ask the owner before a new one is made. One release, one Epic and one dependency update are the planner's threshold for the owner's wish.
- \`epic/334\` has had no old checks since #397, so the fresh repository of AC16 proves the end state.
- Old texts: "blocked by #397"; "Its gate moved into #397. Where this issue says \`S6D-G\`, read the gate record \`docs/overhaul/gates/stage-6d.md\` that #397 writes as its first commit. ... means: #397 has merged."; "Order in the PR: one commit per old task", which stays true for the deletions.`);

// #428 waits for #397, or the order would be a wish only.
swap(428, 'links', '- Depends on / unlocks: blocked by #427', [['blocked by #427', 'blocked by #397 and #427']]);
append(428, 'note', `${NOTE('#397 comes first')}
- This task waits for #397 too, so that everything that needs nothing of \`winzelle-projects\` is done before this stage (D-164). Nothing here uses what #397 deletes. Old text: "blocked by #427".`);

// #436, #438, #440, #431
swap(436, 'gate', '- Its gate moved into #397.', [['Its gate moved into #397.', 'Its gate is the first commit of #434.'], ['that #397 writes as its first commit', 'that #434 writes as its first commit']]);
swap(436, 'links', '- Depends on / unlocks: blocked by #434', [['the order through #397 and #431 makes sure of it', 'the order through #434 and #431 makes sure of it']]);
swap(440, 'touches', '- `docs/plans/README.md`', [['- `docs/plans/README.md`', '- `docs/plans/README.md`\n- `docs/setup.md`\n- `docs/workflow.md`']]);
append(440, 'note', `${NOTE('the count in AC1 and AC6')}
- "All 102 leaf tasks" in AC6 and the numbers of AC1 are of 2026-12-25. On 2026-12-28 there are 155 leaf tasks: 144 to be completed and 11 not planned. The log names the counts at the merge; what AC1 and AC6 ask stays the same: every leaf is closed, and each one that is not planned has its line in \`## Decisions\`.
- The draft of the log entry: \`drafts/stage-6d/440/log-entry.md\`. The guides: \`drafts/stage-6d/tools/440-guides.mjs\`, after the text of #438. Touches gained \`docs/setup.md\` and \`docs/workflow.md\`.`);
swap(440, 'gate-link', '- This task also copies the `Log entry`', [['links the gate record of #397', 'links the gate record of #434']]);
swap(440, 'gate', '- Its gate moved into #397. Old text', [['Its gate moved into #397.', `Its gate is the first commit of #434 (${D}); from 2026-12-26 to 2026-12-28 it was that of #397.`]]);
swap(440, 'codes', '  - `S6D-G` (#433, now the first commit of #397)', [['now the first commit of #397', 'now the first commit of #434']]);
swap(431, 'out', '- Proving the admin runner is unused', [['the gate record of #397', 'the gate record of #434']]);
swap(431, 'ac14', '- [ ] AC14 After the closing PR merges', [['leaves `#397` as the next blocked-chain entry', 'leaves `#434` as the next blocked-chain entry']]);
swap(431, 'back-out', 'The record can hide a missed live change', [['keep #397 blocked', 'keep #434 blocked']]);
swap(431, 'links', '- Depends on / unlocks: blocked by #430 and #615', [['unlocks #397', 'unlocks #434']]);
swap(431, 'separate', '- Conversion success does not prove', [['#397 requires that separately', '#434 requires that separately']]);
append(431, 'note', `${NOTE('#434 comes next, not #397')}
- #397 runs before stage 6C, and the gate of stage 6D with it moved into #434. Old texts: the same five sentences with #397.`);

// #346
swap(346, 'scope', '- **In scope:** Tasks `S4B-9` (first the entry gate', [
  ['Tasks `S4B-9` (first the entry gate, confirming', 'Tasks `S4B-9` (#397, before stage 6C: remove the old check jobs and label automation under Gate), `S6D-1` (#434: first the entry gate, confirming'],
  ['; then remove the old check jobs and label automation under Gate), `S6D-1` (#434: remove request CLI', '; then remove request CLI']]);
swap(346, 'gate', '- **Entry gate:** `S4B-9` (#397), before it deletes anything', [['`S4B-9` (#397), before it deletes anything', '`S6D-1` (#434), before it deletes anything']]);
swap(346, 'early-stop', '- **Stop after S6D:**', [['close `S6D-9`, `S6D-3`, `S6D-1` and `S4B-9` in that order as not planned', 'close `S6D-9`, `S6D-3`, `S6D-1` and, when it is still open, `S4B-9` in that order as not planned'], ['The old checks (`S4B-9`, `#397`) then stay in the repository.', 'When `S4B-9` (`#397`) was not done, the old checks stay in the repository.']]);
swap(346, 'ac3', '- [ ] AC3 The gate record in `S4B-9`', [['The gate record in `S4B-9` verifies', 'The gate record in `S6D-1` verifies'], ['before `S6D-1` starts', 'before `S6D-1` deletes anything']]);
swap(346, 'risk', 'high — Deletes', [['the gate record in `S4B-9`', 'the gate record in `S6D-1`']]);
swap(346, 'rules', "- **Rules obeyed by this stage's tasks:**", [['and merges before `S6D-1`.', 'and after `#427`, before stage 6C. `S6D-1` waits for `S4B-9` and `S6C-4`.'],
  ['close `S6D-9`, `S6D-3`, `S6D-1` and `S4B-9` in that order as not planned', 'close `S6D-9`, `S6D-3`, `S6D-1` and, when it is still open, `S4B-9` in that order as not planned'], ['The old checks (`S4B-9`, `#397`) then stay in the repository.', 'When `S4B-9` (`#397`) was not done, the old checks stay in the repository.']]);
swap(346, 'record', '**Amended 2026-12-25** (D-37)', [['`docs/overhaul/gates/stage-6d.md` (#397)', '`docs/overhaul/gates/stage-6d.md` (#434)']]);
append(346, 'note', `${NOTE('#397 runs before stage 6C')}
- The order is #397 (after #427), stage 6C, #434, #436, #438, #440. The gate, with all its criteria, moved from #397 into #434. No condition changes: nothing of the admin runner is deleted before \`winzelle-projects\` has run without it.
- Changed here: scope, entry gate, AC3, risk, the rules, the early stop and who writes the record. Old texts: the same sentences with \`S4B-9\` as the task that holds the gate; AC3 "before \`S6D-1\` starts"; "and merges before \`S6D-1\`".`);

// #334
swap(334, 'table', '| #397, #434, #436, #438, #440: the clean-up of stage 6D', [
  ['the new texts are not written', '#397 runs before stage 6C, the others after it; the texts are drafts there'],
  ['#397: #431. Then one after the other', '#397: #427. #428: #397. #434: #397 and #431. Then one after the other']]);
edit(334, 'order', 'Stage 6C: #428 to #431. Stage 6D: #397, #434, #436, #438 and the last landing #440.', '#397, the first task of stage 6D: the old checks go. It asks nothing about `winzelle-projects`. Then stage 6C: #428 to #431. Then the rest of stage 6D: #434 with the gate of that stage, #436, #438 and the last landing #440.');
swap(334, 'owner-later', '- **Later, in this order**', [['and one minute for the lane `release`; stage 6C, ten visits, about 278 clicks; in stage 6D the exceptions', 'and one minute for the lane `release`; the exceptions of #397, one visit; stage 6C, ten visits, about 278 clicks; in stage 6D the other exceptions'], ['(D-147): #397, #434 and #436 size and integrity', '(D-147): #434 and #436 size and integrity, as for #397']]);
swap(334, 'early-stop', '   - Keep `S6D` open with `S6D-F`;', [['`S6D-1` and `S4B-9` in that order as not planned', '`S6D-1` and, when it is still open, `S4B-9` in that order as not planned'], ['The old checks (`S4B-9`, `#397`) then stay in the repository.', 'When `S4B-9` (`#397`) was not done, the old checks stay in the repository.']]);
swap(334, 'stages', '| 12 | `S6D` | Pending |', [['`S6C-4` + clean target run, recorded in `S4B-9` (#397) before it deletes anything', '`S4B-9` (#397): `#427`. The rest: `S6C-4` + clean target run, recorded in `S6D-1` (#434) before it deletes anything']]);
const decision = lineOf(334, '- 2026-12-28: **Decided by the owner:** "i\'ll only answer questions about the winzelle-project');
edit(334, 'decision', decision, `${decision}
- 2026-12-28: #397 runs before stage 6C, after #427, and deletes the old checks when Gate has decided alone on both branch classes, shown by merged and refused PRs (its AC8). #428 waits for it. The gate of stage 6D moved from #397 into #434 with all its criteria, as the first commit there. #434, #436, #438 and #440 stay behind stage 6C: the owner's answer of 2026-12-22 and E9 let the admin runner go only after \`winzelle-projects\` has run cleanly without it, #438 describes the conversion, and #440 comes last. So D-129 protects the runner and no longer the old checks; no success criterion changes. The owner has the same visits, the one for #397 earlier. Cost: between #397 and #440 the old checks can come back on \`epic/*\` only by a revert that the owner lets in by hand; on \`main\` at once (${D}).`);

const ORDER = [434, 397, 428, 436, 431, 440, 346, 334];
const texts = ORDER.flatMap((number) => out.filter((entry) => entry.number === number).map(({ text }) => text));
const header = `# Texts: #397 before stage 6C, its gate into #434 (${D})

${out.length} replacements in ${ORDER.length} issues: ${ORDER.map((number) => `#${number}`).join(', ')}. Read from the live issues on 2026-12-28, 12:49Z. Form: \`@@ ISSUE [name]\`, the old text, \`====\`, the new text, \`@@end\`. Every old text stands exactly once in its issue; check it and build the new bodies with

\`\`\`sh
node tools/check-issue-edits.mjs issue-texts.md DIR    # DIR/N.json from: node scripts/agent/token.mjs exec -- gh issue view N --json body
\`\`\`

## Order

\`W\` is \`node scripts/agent/token.mjs exec --\`.
1. Read the bodies again and run the check. An old text that is not found has changed since: read that place, do not force it.
2. #434 first, so that no criterion of the gate is without a home, then #397. Title of #434: \`chore(admin): run the gate of stage 6D, then remove the request CLI, the wizard and admin-run (S6D-1, S6D-2)\`. Old: \`chore(admin): remove request CLI, owner wizard, admin-run and its runners (S6D-1, S6D-2)\`.
3. Links, add before remove: \`W gh issue edit 434 --add-blocked-by 431\`, then \`W gh issue edit 397 --add-blocked-by 427\`, then \`W gh issue edit 397 --remove-blocked-by 431\`, last \`W gh issue edit 428 --add-blocked-by 397\` (not before the third: it would close a circle). Read back: #434 is blocked by #397 and #431, #397 by #427 and #564, #428 also by #397.
4. #428, #436, #431, #440, #346, #334.
5. \`W node scripts/agent/plan-lint.mjs 334 --post\`: 0 failures expected (\`proof/lint-orders.mjs\`; without the link from #434 to #431 there are three).

Not in these texts: \`docs/overhaul/\` part 01 line 99 and part 06 lines 10, 63, 81, 318 and 322 to 325 still name the old place of the gate. #440 corrects them by its own note.

On \`drafts/334\`: \`HANDOFF.md\`, \`RESUME.md\`, \`stage-6d/README.md\`, \`stage-6c/431/claim-notes.md\` ("#397 is next", "#397 wants one Epic" are #434 now), \`stage-6c/runbook.md\` (new section 9, in \`drafts/stage-6c/runbook-section-9.md\`).

Found on the way, wrong already today: #389, #406 and #408 say that a release PR with a red old check waits "until #397". Release PRs go into \`main\`, and there the old jobs run until #440. Read "until #440" at their claims.

## The replacements

~~~~text
`;
writeFileSync(new URL('issue-texts.md', import.meta.url), `${header}${texts.join('\n')}~~~~\n`);
console.log(`${out.length} edits`);
