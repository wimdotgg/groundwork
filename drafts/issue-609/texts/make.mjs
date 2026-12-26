import { readFileSync, writeFileSync } from 'node:fs';
import { validateIssueSyntax } from '../../work-609-base/scripts/lib/issue-model.mjs';
const live = (n) => readFileSync(new URL(`live/${n}.md`, import.meta.url), 'utf8').replace(/\r\n/g, '\n').trimEnd();
const swap = (text, pairs) => pairs.reduce((all, [from, to]) => {
  if (all.split(from).length !== 2) throw new Error(`not exactly once: ${from.slice(0, 80)}`);
  return all.replace(from, () => to);
}, text);
const section = (text, name) => { const from = text.indexOf(`## ${name}\n`); const to = text.indexOf('\n## ', from + 4); return text.slice(from + name.length + 4, to < 0 ? undefined : to).trim(); };
const criteria = (text) => section(text, 'Acceptance criteria').split('\n').filter((line) => line.startsWith('- [ ]'));
const save = (name, text) => { const { errors } = validateIssueSyntax({ type: 'Chore', body: text }); if (errors.length) throw new Error(`${name}: ${errors}`); writeFileSync(new URL(name, import.meta.url), `${text}\n`); };

const b609 = live(609);
const ac = criteria(b609);
const DATE = '**Cut 2026-12-26** (coordinating session, under the owner\'s delegation)';

const new609 = swap(b609, [
  ['`node scripts/gw.mjs drill OWNER/REPO` proves that nothing reaches `main` without the keeper\'s Gate, and that a merge leaves the right text there. Only then it says "passed", and only then pull requests from before On are taken on.',
    '`node scripts/gw.mjs drill OWNER/REPO` runs the drill of #605 as a command, proves that the agent App can start an Epic, and that a merge which Gate passed leaves the right text on `main`. It cannot say "passed" yet, because the two forbidden merges, without a Gate result and with a forged one, are proven only by #NEW.'],
  ['- Merge attempts without a Gate result and with a forged one, the keeper\'s answer to a missing signal, the squash texts and the removal of the drill file.', '- The squash texts and the removal of the drill file.'],
  ['- The check of the live rules, the drill issues and the tag: #604 and #605.', '- The check of the live rules, the drill issues and the tag: #604 and #605.\n- Merge attempts without a Gate result and with a forged one, the keeper\'s answer to a missing signal, and the word "passed": #NEW.'],
  ['- `scripts/groundwork/drill.mjs`\n', '- `scripts/groundwork/drill.mjs`\n- `scripts/groundwork/drill.test.mjs`\n'],
  ['- A live run: #428 and #430 rehearse and use it.', '- A live run: #419, #428 and #431.'],
  [`${ac[0]}\n${ac[1]}\n`, ''],
  [ac[4], '- [ ] AC5 The command says "not passed", names what is missing, always the two proofs of #NEW among it, and exits 1; no run of it can print "passed". It never merges a release, never disables a rule and never reports a check it could not make as proven. A failed proof names the exact live ruleset to set to Disabled.'],
  ['AC1 to AC3, AC5 and AC6: `node', 'AC3, AC5 and AC6: `node'],
  ['It asserts every refusal and failure, both squash subjects and bodies, the removal commit, the exit codes, reruns and partial records, both Epic refs at the head of `main`, and the text on what the owner removes.',
    'It asserts both squash subjects and bodies, the removal commit, every failure, the exit codes, reruns and partial records, both Epic refs at the head of `main`, the text on what the owner removes, and that no path prints "passed".'],
  ['the command opens no pull request besides the one with the forged Gate, that', 'the command opens no pull request, that'],
  ['high because the command attempts forbidden merges in a repository of somebody else. It reads the live rules first, and what it could merge by mistake is one text file or a workflow that only starts on a drill branch.',
    'medium: the command writes issues, comments, a refused tag and two branches in a repository of somebody else. It merges nothing.'],
  ['By the first estimate the whole drill is about 790 lines.\n', 'By the first estimate the whole drill is about 790 lines.\n- Measured, this task was 708 changed lines. AC1, AC2 and the word "passed" of AC5 moved to #NEW, word for word; the other criteria keep their numbers.\n'],
  ['- The agent App has no Checks permission (spec 2.2), so the forged Gate comes from a workflow on a drill branch.\n- The sweep runs hourly and holds a missing signal back for 30 minutes, so the drill takes at least two runs.\n', ''],
  ['- Needs #605, and #399, which brings Gate\'s workflows to projects.', '- Needs #605, #399, which brings Gate\'s workflows to projects, and #409, which writes the text in `docs/adopt.md`.'],
  ['- Whoever may skip the rules of `main` is not visible in what the agent App can read, so only the merge attempts here prove that the agent App may not.', `- A finished draft with its tests is saved in \`drafts/issue-609/\`.\n\n${DATE}\n- AC1, old text, now in #NEW: ${ac[0].slice(10)}\n- AC2, old text, now in #NEW: ${ac[1].slice(10)}\n- AC5, old text, now in #NEW: ${ac[4].slice(10)}`],
]);
save('609.md', new609);

save('new.md', `## Outcome

\`node scripts/gw.mjs drill OWNER/REPO\` proves that nothing reaches \`main\` without the keeper's Gate: a merge without a Gate result and one with a forged Gate are refused. With that the drill can say "passed", and only then pull requests from before On are taken on.

## Serves

E7

## Scope

In:
- Merge attempts without a Gate result and with a forged one, and the keeper's answer to a missing signal.
- The word "passed" and exit code 0, once every proof of #605, #609 and this task holds.
- The text about these steps in the guide.

Out:
- The command, the Epic branches, the squash texts and the removal of the drill file: #609.
- Code that makes, reviews or lands the two drill pull requests that are merged: the ordinary worker loop does that.
- A live run: #419, #428 and #431.

## Touches

- \`scripts/groundwork/drill-merges.mjs\`
- \`scripts/groundwork/drill-merges.test.mjs\`
- \`docs/adopt.md\`

## Acceptance criteria

${ac[0]}
${ac[1]}
${ac[4].replace('AC5', 'AC3').replace('of #605 and of this task holds', 'of #605, of #609 and of this task holds')}

## Verification plan

AC1 to AC3: \`node --test scripts/groundwork/drill-merges.test.mjs scripts/groundwork/drill.test.mjs scripts/gw.test.mjs\` with the stateful stand-in for GitHub of #609. It asserts the full path up to "passed" and that a rerun writes nothing; a run that breaks off after each single write; every refusal that does not name Gate; a merge that got through; a foreign branch, PR head or record; a read that is denied or malformed; and that no pull request is tried but the exact one the step waits for. Full suite: \`node --test "scripts/**/*.test.mjs"\`.

## Risk

high because the command attempts forbidden merges in a repository of somebody else. It reads the live rules first, and what it could merge by mistake is one text file or a workflow that only starts on a drill branch.

Back-out: revert this child; \`gw drill\` then says "not passed" again. In a project: the owner sets the groundwork rulesets to **Disabled**; the drill's branches, issues and file are named in its output.

## Context

- Cut out of #609 for size: AC1 and AC2 are its old AC1 and AC2, AC3 is its old AC5 with #609 named in the list of proofs.
- The agent App has no Checks permission (spec 2.2), so the forged Gate comes from a workflow on a drill branch.
- The sweep runs hourly and holds a missing signal back for 30 minutes, so the drill takes several runs.
- Needs #609 (the command and the shared code) and through it #605, #399 and #409. Blocks #419, #428 and #431, which run the drill for real.
- Whoever may skip the rules of \`main\` is not visible in what the agent App can read, so only the merge attempts here prove that the agent App may not.
- Not known before the first live run: the exact words of GitHub's refusal. When a project requires a second check, GitHub may answer with a number and no name; AC1 can then not be proven there.
- A finished draft with its tests is saved in \`drafts/issue-609/\`.`);

const c432 = criteria(live(432));
const renumbered = c432.map((line, index) => line.replace(`AC${index + 1} `, `AC${index + 8} `));
renumbered[0] = swap(renumbered[0], [['`#428` through `#431` are closed as completed, with their PRs', '`#428` through `#430` are closed as completed and AC1 to AC7 of this task are done, with their PRs']]);
const plan432 = section(live(432), 'Verification plan').split('\n').map((line) => line.replace(/^AC(\d)/, (_, n) => `AC${Number(n) + 7}`));
plan432[0] = swap(plan432[0], [['for the four child tasks', 'for `#428`, `#429` and `#430`'], ['require four `completed` task closures', 'require three `completed` task closures and the evidence of AC1 to AC7 in `on.md`']]);
plan432[3] = swap(plan432[3], [['against AC2 and AC3', 'against AC9 and AC10']]);
plan432[6] = swap(plan432[6], [['release.mjs 432 ', 'release.mjs 431 ']]);
const b431 = live(431);
const last431 = criteria(b431).at(-1);
const plan431 = section(b431, 'Verification plan');
save('431.md', swap(b431, [
  ['Open dependency PRs remain separate owner decisions.', 'Open dependency PRs remain separate owner decisions. After that, one public evidence record proves the additive conversion, all seven stage invariants, and a safe end to the release hold, and the session closes Stage 6C as completed after this task merges.'],
  ['## Serves\n\nE8\n', '## Serves\n\nE8 E10\n'],
  ['In:\n- Read back', 'In, first the live steps:\n- Read back'],
  ['only when asked.\n', 'only when asked.\n\nIn, last the record:\n- Consolidate links to the gate, rehearsal, decisions, install, On drill, first picked-up issue, and rollback evidence.\n- Update the adoption guide with the verified personal-account conversion behavior and its remaining limits.\n- Answer the seven invariant questions and close Stage 6C after merge.\n'],
  ['- Closing Stage 6C and recording its seven invariant answers; `S6C-C` owns that.', '- Further live conversion changes or dependency merges after AC1 to AC7; later individual issues own them.\n- Proving the admin runner is unused; the gate record of #397 owns that separate threshold.\n- Closing the overhaul epic; `S6D-F` and the owner own final completion.'],
  ['- `docs/overhaul/conversion/on.md`\n\n', '- `docs/overhaul/conversion/on.md`\n- `docs/adopt.md`\n- `docs/overhaul/log.md`\n\n'],
  [last431, `${last431}\n${renumbered.join('\n')}`],
  [plan431, `${plan431}\n${plan432.join('\n')}`],
  ['Do not disable the project\'s pre-existing rulesets to escape a failed drill.', 'Do not disable the project\'s pre-existing rulesets to escape a failed drill.\n\nThe record can hide a missed live change or close the stage before its evidence is complete. Back-out: before merge, correct the record and rerun any missing comparison. After merge but before stage close, repair the record through a new Chore and keep #397 blocked if evidence is invalid; do not alter historical issue data to make the comparison pass.'],
  ['This groundwork PR contains only the conversion record.', 'This groundwork PR contains only the conversion record and the closing record of the stage. It is the closing PR of Stage 6C, with separate-session review; it stays a draft until AC1 to AC7 are done.'],
  ['blocked by #430; unlocks #432.', 'blocked by #430 and #NEW (the drill can say "passed" only with it); unlocks #397.'],
  ['- Size: about 200 changed lines in 1 file.', '- Size: about 320 changed lines in 3 files (200 for the live record, 120 for the closing record).'],
]) + `

**#432 moved into this task, 2026-12-26** (coordinating session, under the owner's delegation), to free a place for #NEW
- AC8 to AC14 are AC1 to AC7 of #432 (\`S6C-C\`). Only AC8 changed its words: it named \`#428\` through \`#431\` as closed, and this task is now the closer itself.
- Order: the live steps (AC1 to AC7) first, the record (AC8 to AC13) last, AC14 after the merge. The release hold ends only when this PR merges.
- Re-check before the record: the live Stage 6C issue states, the latest target export, the current \`docs/adopt.md\`, the active release-please behavior and any urgent release since \`S6C-1\`. If the target changed outside this conversion, name that separately and claim no byte equality for it. If evidence exceeds the limit, keep hashes and links in the log and attach full exports.
- Code at ea45538, for the record: \`docs/adopt.md:5\` says the old adoption flow had not run live; \`docs/overhaul/log.md\` holds the stage's evidence.
- This task also copies the \`Log entry\` text from the PRs of #428 to #430 into the log, with its own.
- Conversion success does not prove that the legacy admin runner can retire: #397 requires that separately in \`docs/overhaul/gates/stage-6d.md\`.
- Where the text says \`S6C-C\`, read the second half of this task.`);
