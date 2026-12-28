// Writes issue-corrections.md. Every old text has to stand exactly once in the live text of the issue that was read.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const HERE = path.resolve(import.meta.dirname, '..');
const body = (n) => JSON.parse(readFileSync(path.join(HERE, `src/i${n}.json`), 'utf8')).body.replaceAll('\r\n', '\n');
const S = {
  428: [
    ['AC5: three blockers stay for good, because the project keeps its rulesets. The verdict can never be `NOT PROVEN` there.',
      'without an unexplained blocker (the best verdict is `NOT PROVEN`; the owner check named for each unreadable field is done and recorded)',
      'whose only blockers are the three rulesets with our names, which stay and which `gw on` passes over (so the verdict stays `BLOCKED`; the owner check named for each unreadable field is done and recorded)'],
    ['AC7: nothing is overwritten, so nothing is restored; it is compared.',
      'restores the exported rulesets, labels, and settings, and proves the post-rollback issue export byte-identical for every issue except the deliberately picked-up sample.',
      'removes the labels it added, and proves by comparison with the exports that rulesets (apart from the disabled groundwork ones), labels, settings, and every issue that existed before the run except the deliberately picked-up sample are unchanged.'],
    ['Verification of AC7: a plain diff fails as soon as the setup issue exists.',
      'AC7: Run `git diff --no-index --exit-code issues-before.json issues-after-rollback.json` for the untouched-issue exports',
      'AC7: Compare the two issue exports by issue number, with new issues listed apart (`compare-issues.mjs` in `drafts/stage-6c/`), for the untouched issues'],
    ['Scope: the rehearsal needs the decisions that S6C-2 records only later.',
      '- Per-item live conversion decisions and exports; `S6C-2` owns them.',
      '- The final per-item decisions and the live exports; `S6C-2` owns them. The rehearsal uses the choices recorded before it; a row that the owner changes in `S6C-2` is rehearsed again.'],
    ['Note from #464: the expectation cannot be met by a project that keeps its own files. See `428/claim-notes.md` for the list.',
      '- The rehearsal runs the shipped tests in the customized project and expects none of the five files listed in #424\'s note from #464 to fail.',
      '@@SHIPPED@@'],
    ['Size: the owner has five visits here, and two full runs.', '- Size: about 250 changed lines in 2 files.', '- Size: about 250 changed lines in 1 file (the log left Touches with D-37).'],
  ],
  429: [
    ['AC1: the issue texts there hold contact details, so the exports stay off GitHub.',
      '`decisions.md` links dated, complete exports of all issues,',
      '`decisions.md` names the date, the row counts and the SHA-256 of complete exports, kept outside GitHub, of all issues,'],
    ['AC2: the list misses the other files that exist on both sides, and the project files that have to change.',
      'labels; Dependabot configuration; and release configuration.',
      'labels; Dependabot configuration; release configuration; every other file that `gw install` lists as a collision (`.gitignore`, `.gitattributes`, `SECURITY.md`, `LICENSE`, `README.md`, `CHANGELOG.md`); every kit file that is left out; and every project file that the install has to change so that both sets of checks work.'],
    ['AC3: no setting tells the project\'s `priority:*` labels from groundwork\'s. An issue on the list of old ones is not judged; once picked up, its label counts.',
      'treats existing `priority:*` labels as project labels rather than groundwork priority,',
      'leaves existing `priority:*` labels as they are and says that they count as groundwork priority once an issue is picked up,'],
    ['AC4: `release.mode` exists in no code.',
      'uses `release.mode: existing-pr` where the current install contract supports it, and never calls',
      'keeps the project\'s release files, names the App whose release PRs Gate accepts after On, and never calls'],
    ['Verification of AC4, same reason.',
      'if `release.mode: existing-pr` is not a current supported key, stop and correct the install contract rather than writing an unknown setting.',
      'show with a release PR of the chosen App in Gate\'s tests that Gate takes it for a release.'],
    ['Context, same reason.',
      'Confirm the current install contract supports `release.mode: existing-pr`; otherwise record the supported equivalent or stop.',
      'There is no key `release.mode`: Gate accepts release PRs only from `apps.release`.'],
    ['Item 6 of the added list: with the recommended choice the project could not release after On (F3).',
      'Recommendation: keep the project\'s own release App and its ruleset, and do not add ours.',
      'Corrected 2026-12-27: Gate refuses release PRs of the project\'s own App. Recommendation: keep the project\'s ruleset, do not add ours, let groundwork\'s release App make the releases and add it to the bypass list. The other way, a second trusted release App in Gate, needs a new task.'],
  ],
  430: [
    ['Outcome: contradicts AC4 as corrected below.',
      'moved any repository-level Actions secrets into the protected `main` environment,',
      'moved each repository-level Actions secret that exists into the environment of the workflow that uses it,'],
    ['AC2: the installer\'s commit alone cannot pass the project\'s own checks (F1, F4, F5, F6).',
      'The install PR contains only the approved additive files and hand-merged content.',
      'The install PR contains two commits: the one of `gw install`, and one with the changes to the project\'s own files that the decision table names, so that the project\'s required checks pass and `claim` works.'],
    ['AC3: the fallback needs the names in the groundwork checkout too; `gw on` compares them.',
      'then the install PR sets `apps.agent`, `apps.keeper`, and `accounts.agent` in the target\'s own `.github/groundwork/config.json`, never in groundwork\'s)',
      'then install, On and drill run from the checkout that names them, as `drafts/issue-419/runbook.md` describes, and nothing of it lands on groundwork\'s `main`)'],
    ['AC4: GitHub refuses secret names to the agent App, so Look names none.',
      'Every repository-level Actions secret named privately by Look is moved by the owner to the `main`-only environment before On.',
      'The owner has read the page of repository-level Actions secrets, which Look cannot read, and has moved each one that exists to the environment of the workflow that uses it before On; a new environment is limited to `main`.'],
    ['AC5: `GATE_MODE` has to be active before On, and then Gate writes to open PRs.',
      'and leaves `wianvdm/winzelle-projects#154`, `wianvdm/winzelle-projects#155`, and all existing issues unchanged.',
      'and leaves `wianvdm/winzelle-projects#154`, `wianvdm/winzelle-projects#155`, and all existing issues unchanged. After that comparison the owner sets `GATE_MODE` to `active`; from then on Gate writes a check and a comment on open pull requests, and nothing else about them changes.'],
    ['Context: contradicts AC3 as corrected, and `AGENTS.md` wants the wrapper in full, with nothing in front.',
      'From the groundwork checkout, prefix each wrapped write to the target with `GITHUB_REPOSITORY=wianvdm/winzelle-projects` and pass `--repo wianvdm/winzelle-projects` to `gh`. If the separate-Apps fallback applies, run the wrapper from a target checkout whose config names those Apps, because the wrapper reads the App name from its own checkout.',
      'Run every wrapped write from a scratch checkout of groundwork at the release tag whose `origin` is the target, as in `drafts/stage-6c/runbook.md` 0.3; the wrapper then takes the installation of the target. If the separate-Apps fallback applies, that checkout stands on the commit that names those Apps (`drafts/issue-419/runbook.md`).'],
    ['Verification of AC4, same reason.',
      'compare repository-level secret names privately with the Look report and record only their disposition.',
      'record the owner\'s answer about repository-level secrets as a number, without names.'],
    ['Verification of AC6: a plain diff fails, because the setup issue is new.',
      '`git diff --no-index --exit-code issues-before.json issues-after-install.json`; both must pass for their respective unchanged sets.',
      'the comparison by issue number of `compare-issues.mjs` in `drafts/stage-6c/`; both must pass for their respective unchanged sets.'],
    ['Scope: four labels have to exist early.',
      '- Preserve every unselected project file and all pre-existing issue data.',
      '- Create the approved labels `type:epic`, `type:spike`, `size:S` and `size:M` first; without the first two `gw install` refuses the type mapping, and `gw on` creates labels only after Gate has passed a pull request.\n- Preserve every unselected project file and all pre-existing issue data.'],
  ],
  431: [
    ['AC1: `gw on` refuses before Gate has passed a PR there.',
      'and the install merge and rollback evidence from `S6C-3` are present.',
      'the install merge and rollback evidence from `S6C-3` are present, `GATE_MODE` is `active`, and Gate has passed one pull request there, because `gw on` refuses before that.'],
    ['AC3: the drill tries the tag as the agent App only. The project\'s own release App may keep its place.',
      'only the keeper can create protected tags,',
      'the agent App cannot create a protected tag (the owner reads from the bypass list who can),'],
    ['AC5: after #129 is closed only #90 (a parent) and #103 (no code) are open.',
      'The session proposes two or three small existing baselined issues with a reason each, and the owner selects one as the only baselined issue picked up.',
      'The session proposes the small existing baselined issues that need a code change, up to three, with a reason each, and one of them is the only baselined issue picked up. If none is left once `wianvdm/winzelle-projects#129` is closed, the owner writes one before the install.'],
    ['Verification of AC4: `parent` was missing, although AC5 and AC9 promise it.',
      '--limit 500 --json number,title,body,state,labels` into a fresh export',
      '--limit 500 --json number,title,body,state,labels,parent` into a fresh export'],
    ['Verification of AC10, same.',
      '--limit 500 --json number,title,body,state,labels`, compare pre-existing numbers',
      '--limit 500 --json number,title,body,state,labels,parent`, compare pre-existing numbers'],
    ['Risk: the messages of `gw on` and the drill can name the project\'s own rulesets (F7).',
      'Do not disable the project\'s pre-existing rulesets to escape a failed drill.',
      'Do not disable the project\'s pre-existing rulesets to escape a failed drill, also when the output of `gw on` or `gw drill` names them: only names that begin with `groundwork-` may be disabled.'],
  ],
  345: [
    ['The sentence on the seven invariants and the visits stay; only the plan of the sittings is old.',
      '- **Sitting 3 (`S6C-3` + `S6C-4`, ~7 steps, ~30 minutes):** Install the agent and keeper Apps on `winzelle-projects`, move any repo-level secrets, merge install PR under existing rules, store keeper key in `main` environment, import `On` rulesets, watch drill, and verify untouched issues.',
      '- **Sitting 3 (`S6C-3` + `S6C-4`):** four short visits, because Gate has to pass a pull request between the install and the import: Apps, keeper key and merge settings; merge of the install PR and `GATE_MODE`; import, bypass entry and one approval; clean-up after the drill. All ten visits of the stage: `drafts/stage-6c/visits.md` on the branch `drafts/334`.'],
  ],
};
const NOTES = {
  428: "**Added 2026-12-27** (from the papers for stage 6C)\n- Papers: `drafts/stage-6c/` on the branch `drafts/334`. Start with its `README.md`. The owner's steps are in `visits.md`, visits 1 to 5; where the Owner line above differs, they win.\n- On the copy the agent merges the install PR and its revert. On the real project the owner does.\n- The rehearsal needs the repaired drill of #615: GitHub answers \"3 of 3 required status checks are expected\" in a project that requires checks of its own.\n- Before run 2 the marker lines of the drill issues of run 1 are removed, or the drill passes without testing.",
  429: "**Added 2026-12-27** (from the papers for stage 6C)\n- `drafts/stage-6c/decisions.md` holds every row with a recommendation. Q1 to Q4 and Q8 are the owner's.\n- Look gives 5 blockers now, 3 once the labels `type:epic` and `type:spike` exist; those 3 are the rulesets that stay.\n- `wianvdm/winzelle-projects#129` was open on 2026-12-27 with 21 of 21 sub-issues open.",
  430: "**Added 2026-12-27** (from the papers for stage 6C)\n- Order: Apps, environment and merge settings (visit 7); labels, setup issue, install PR with its second commit; merge, comparison, `GATE_MODE` (visit 8). The second commit is `drafts/stage-6c/tools/project-commit.mjs`; it stops when the project's text has changed.\n- `gw start --type Chore` does not work in this project, because it has no such native type: create the setup issue with its labels.",
  431: "**Added 2026-12-27** (from the papers for stage 6C)\n- Three rulesets are imported, not five: `gw on` gets `--name` for both tag rulesets, because the project's own stay.\n- Only if the owner chose groundwork's release App (Q2): the pull request that hands it the releases merges after the import and before the drill.\n- The drill leaves `epic/<issue>` for the owner to delete (visit 10).",
  615: "**Added 2026-12-27, before the claim** (from the papers for stage 6C)\n- In a project whose `main` requires checks of its own, GitHub does not name `Gate`. Real answer, `docs/overhaul/log.md`: \"3 of 3 required status checks are expected.\" Then neither AC1 nor AC2 can ever be proven there, and `winzelle-projects` is such a project.\n- Proposal: the answer \"N of N required status checks are expected\" counts too, when both numbers are equal and equal the number of different checks (name and App) that the live rules of `main` require, `Gate` of the keeper among them. Rules that cannot be read prove nothing. Then the keeper's `Gate` is one of the missing ones. Any other wording stays \"not proven\".\n- A test with 1, 3 and 4 required checks, with \"2 of 3\", and with a list of rules that cannot be read.\n- `FAILED` names every ruleset that requires a check on `main`, also the project's own. Name only those that require the keeper's `Gate`.",
  419: "**Added 2026-12-27** (from the papers for stage 6C)\n- The small project gets three things that `winzelle-projects` has, so that faults show before the release. Change them in `drafts/issue-419/` before visit 1: `runbook.md` 1.3 (the files that collide, and the trigger of `test.yml`), 3.5 (the PR template is joined in the second commit, beside `checks.required`) and 6.4, and `sitting.md` 3.2 (a sixth import, first in the list, its bypass list empty; six rulesets at the end, five of them `groundwork-`; about 5 clicks more): a ruleset of its own that requires `test`, imported in visit 3; a PR template of its own among the files that collide; and `test` running only for pull requests into `main`.\n- `docs/adopt.md` says in three sentences: a project whose format, lint or test command covers all files has to skip our folders; its required checks have to run for `epic/*` too; its own check on pull requests has to accept ours.\n- `docs/adopt.md`, \"Common blockers\", says that Look names a repository-level secret. GitHub refuses that list to the agent App (403), so the sentence becomes: the owner reads that page.",
};
const shipped = process.argv[2] ? readFileSync(process.argv[2], 'utf8').trim() : '@@SHIPPED@@';
const out = ['# Corrections for the issues of stage 6C', '', 'Read live on 2026-12-27, 20:06Z. Nothing is written to GitHub; `rec-1` writes after the coordinating session has read this. Every old text stands exactly once in its issue, checked by `tools/corrections.mjs`. Touches: #428, #429, #430 and #431 are right, apart from the count in the size line of #428. Sizes and labels stay. Links: none is missing; #428 already waits for #615, which carries the repair F2.', ''];
for (const n of [345, 428, 429, 430, 431]) {
  out.push(`## #${n}`, '');
  for (const [why, old, next] of S[n]) {
    const count = body(n).split(old).length - 1; if (count !== 1) throw new Error(`#${n}: ${count} times: ${old.slice(0, 80)}`);
    out.push(`**${why}**`, '', 'Old:', '```text', old, '```', 'New:', '```text', next.replace('@@SHIPPED@@', shipped), '```', '');
  }
  if (NOTES[n]) out.push('**Note at the end of the text:**', '```markdown', NOTES[n], '```', '');
}
for (const n of [615, 419]) out.push(`## #${n}`, '', '**Note at the end of the text:**', '```markdown', NOTES[n], '```', '');
writeFileSync(path.join(HERE, 'papers/issue-corrections.md'), out.join('\n')); console.log('ok', out.length);
