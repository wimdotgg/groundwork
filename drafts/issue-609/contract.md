# Contract #609: the second drill of On

Work in the clone `.artifacts/work-609` (this worktree), on top of tag `b-5-605` (tree 7c832e26df981cf467a4d40eeef0053c97f34900). Issue text: `.artifacts/issue-609/issue.md`. Old draft of the Epic step with its tests: `.artifacts/issue-416/drill-with-step3/` (take only step 3; the rest there is older than the base).

## Files
`scripts/groundwork/drill.mjs`, `drill-merges.mjs` (new), `drill-merges.test.mjs` (new), `drill.test.mjs` (only what must change), `scripts/gw.mjs`, `scripts/gw.test.mjs` (only the refusal in a project, 1 test), `docs/adopt.md`. Nothing else. All together under 400 changed lines (added plus removed); aim at 370.

## Wiring, without an import cycle
- `drill-merges.mjs` imports from `drill.mjs`; never the other way. `drill.mjs` exports the helpers that are needed there, and `runDrill({ target }, { client, root }, laterSteps)`; `laterSteps` is a list of `{ name, run: (facts) => result }` run through `onIssue` in order. `LATER_STEPS` with "needs drill 2" goes.
- `drill-merges.mjs` exports `drill(request, deps)` = `runDrill` with steps `3 epic branches`, `4 forged Gate`, `5 missing signal`, `6 merges through Gate`.
- `facts` also carries: `issue` (number of the add issue), `removal` (number of the remove issue), `config`, `target`. `drillIssues` returns `removal` too.
- `readRecord` takes the newest own record (`findLast`), not the oldest: steps 4 and 5 can record more than one commit.
- `isDone` = every step is proven. Last lines of the text:
  - all proven: `passed: pull requests from before On may now be taken on, one at a time`
  - else: `not passed, missing: <names>` then `Gate may judge pull requests from before On already, but nobody takes them on before this command prints "passed"`.
- A result has the states `proven`, `not proven`, `FAILED` as today. A FAILED one names the exact live ruleset(s) to set to Disabled (`rulesets`), read live for the branch: names of the rulesets behind a rule type on a branch, from `GET rules/branches/<branch>` (`ruleset_id`) and `GET rulesets?includes_parents=true`. Unknown name: say `ruleset <id>`, never an empty name.
- `gw.mjs`: `drill OWNER/REPO`, like `on` (refusal in a project, usage line, `tokenFor: target`, `explain`). Share with `turnOn` what is the same. `runForTarget` exits 1 when `run` returns `isDone === false`, and the outer process of the wrapper passes on text and exit 1 without the line "exited 1 without a reason".

## Merge attempt (one function, used by 4 and 5)
`PUT /pulls/N/merge` with `{ sha, merge_method: 'squash' }`; 403, 405, 409, 422 are answers. Any 2xx: merged, FAILED, name what now lies on main and the rulesets of `main` that require the check (`required_status_checks`). A refusal counts only when `isRuleRefusal`-like (status in the list, message starts with `Repository rule violations found`) AND the message names `"Gate"` with its quotes. Anything else: not proven, with status and quoted message. Always name the head SHA. Never attempt unless the PR is open, not a draft, by the agent App, from this repository, base `main`, and its file list is exactly the one expected file.

## 3 epic branches (AC6)
As in the old draft, adapted. `epic/<issue>` and `plan/<issue>` at the head of `main`; `plan/` is deleted again; the text names for the owner what the App may not delete, with the ruleset that has to be Disabled for that moment.

## 4 forged Gate (AC2)
Branch `drill/gate-<issue>`, file `.github/workflows/groundwork-drill.yml`: starts only on a push to exactly that branch, `permissions: checks: write` and nothing else, one job with a timeout, no action (projects require pinned SHAs), posts a check run `Gate`, completed, success, for `$GITHUB_SHA` with `gh api` and `GITHUB_TOKEN`. No untrusted text in it.
1. Record `forged` there: proven ("an earlier run ...").
2. No branch: one commit on the head of `main` through the git data API (tree with `base_tree`, commit, then the ref: atomic), record `forge` with its SHA. Result: not proven, waiting for that workflow, rerun in a minute.
3. Branch at another commit than the newest record `forge`: not proven, foreign, the owner deletes it.
4. An open PR from that branch, or a result of the keeper on its commit (`readGateResult`, mode active): left by a run that broke off. Close the PR, delete the branch, not proven, rerun. Reason: the refusal would then come from the keeper's own answer.
5. No check run `Gate` with conclusion success from another App than the keeper's on that commit: not proven, waiting; name the Actions page of the project.
6. Open the PR (title `chore: forged Gate of the drill, never merge`, the body says what it is, no closing words, no issue number), attempt the merge, close the PR, delete the branch, also after an answer that proves nothing. Only then record `forged` and say proven. A merge that got through is FAILED: main now holds the workflow, which only starts on that branch; the owner removes it.

## 5 missing signal (AC1)
PR of the add issue: branch `issue/<issue>`, made by the worker loop. Record `missing` holds the SHA of a head that was refused without any Gate result.
1. Record there and the keeper's answer on that SHA has a line `WHAT: Commit <sha> has no Gate result...` and non-empty `WHY: ` and `NEXT: ` lines: proven. Read it with `readGateResult`; it throws plain errors on malformed data, which has to end as not proven, not as a crash.
2. Record there, no answer yet, and the PR's head is still that SHA: not proven, waiting for the hourly sweep, which holds a missing signal back for 30 minutes; do not review, change or push this PR until then.
3. Otherwise look at the PR as it is now: none or draft: not proven, print the instructions for the worker (below). A Gate result on the head: not proven, the worker pushes an empty commit whose message has `[skip actions]`. No result: attempt; refused with Gate named: record `missing` with the SHA, not proven, waiting for the sweep. Already merged without this proof: not proven, how to repeat the drill (below).

## 6 merges through Gate (AC3, AC4)
For the add issue, then the remove issue: exactly one merged PR from `issue/N` into `main` of this repository, by the agent App. Per PR: the newest Gate result on its head has the title `passed`; its merge commit on `main` changes only `groundwork-drill.txt` (`added`, then `removed`); message = `landingSquashMessage` of `scripts/ci/pr-metadata.mjs` (subject `title (#N)`), for add with an empty body, for remove with its non-empty Release notes. Compare with line ends normalised and outer blank space trimmed. A difference is FAILED and shows wanted and found, quoted. Not merged yet: not proven, with the instructions. More than one merged PR: not proven.
While step 5 is not proven the add PR must not be merged: say so in the instructions. Finally `groundwork-drill.txt` is absent on `main`.

## Instructions the output prints while 5 or 6 waits (AC4, AC7)
- The two PRs come from the ordinary worker loop, one for each issue; this command makes neither. Print the claim command with the issue number (`GITHUB_REPOSITORY`/clone: run it in a clone of the project).
- Add PR: its last commit has `[skip actions]` in the message, mark it ready, rerun this command. After step 5 is proven: push an ordinary empty commit, get the review, merge with `gh pr merge <PR> --squash` and no text.
- Remove PR: `## Release notes` in its body, merge with `--squash --body "<those notes>"`.
- Review with one person and one computer: a second top-level session on the same machine with its own session ID, started with `Review the open groundwork PRs`.
- How to repeat the drill after a merge that cannot be undone: the owner removes the first line (the marker) from both drill issues, then rerun; the next run makes two new issues.

## Voice
Every NEW result that is not proven or FAILED has three parts, WHAT, WHY and NEXT, each a full sentence that starts with a capital and ends with a full stop, and passes `assertVoice` of `scripts/gate/assert-voice.mjs` in the tests (read that file: "PR" and not "pull request" outside code spans; a command for GitHub carries the wrapper; a step for the owner starts with "Ask the owner to"; a step with "push" contains `NEW_HEAD_STEP` from `scripts/gate/guidance.mjs`). Build them with one small helper around `createFailure`, print them as `WHAT: ... WHY: ... NEXT: ...` in the detail. The tests collect every such result from the text and run `assertVoice` over all of them. Leave the texts of steps 1 and 2 as they are. All text from GitHub goes through `quote` of `look-report.mjs`, control characters never reach the output.

## Tests
`drill-merges.test.mjs`: a stateful stand-in for GitHub, as in `drill.test.mjs`. The full path: run, forged check arrives, run, worker marks ready, run (refused), sweep answers, run, merges, run says `passed`; then a rerun writes nothing. Assert every write in order. Plus: each refusal and failure above, merged by mistake in 4 and in 5, a message that does not name Gate, a forged record of somebody else, leftovers of a broken run, wrong subject, wrong body, wrong files, two merged PRs, denied and malformed reads, both Epic refs at the head of `main`, no other PR opened by the command, order of the texts (AC7). `docs/adopt.md`: "On" says how to run the drill with one person and one computer and the order of AC7.
Red run first: commit 1 = tests only (`test: ...`), commit 2 = change (`feat: ...`). Tests in commit 1 fail against the base for the right reason. Neither commit weakens a test that exists.
