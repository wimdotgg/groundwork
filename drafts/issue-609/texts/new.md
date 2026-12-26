## Outcome

`node scripts/gw.mjs drill OWNER/REPO` proves that nothing reaches `main` without the keeper's Gate: a merge without a Gate result and one with a forged Gate are refused. With that the drill can say "passed", and only then pull requests from before On are taken on.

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

- `scripts/groundwork/drill-merges.mjs`
- `scripts/groundwork/drill-merges.test.mjs`
- `docs/adopt.md`

## Acceptance criteria

- [ ] AC1 A merge attempt on a drill pull request without any Gate result is refused, and it counts as proven only when GitHub names the missing `Gate` as the reason. The keeper's own answer to the missing signal carries WHAT, WHY and NEXT.
- [ ] AC2 A `Gate` that a workflow token posted on a drill branch does not allow the merge. The command opens a third pull request for this, because its workflow file must never reach `main`; it closes no issue, is closed unmerged, and its branch is deleted.
- [ ] AC3 The command says "passed" and exits 0 only when every proof of #605, of #609 and of this task holds; otherwise it says "not passed", names what is missing and exits 1. It never merges a release, never disables a rule and never reports a check it could not make as proven. A failed proof names the exact live ruleset to set to Disabled.

## Verification plan

AC1 to AC3: `node --test scripts/groundwork/drill-merges.test.mjs scripts/groundwork/drill.test.mjs scripts/gw.test.mjs` with the stateful stand-in for GitHub of #609. It asserts the full path up to "passed" and that a rerun writes nothing; a run that breaks off after each single write; every refusal that does not name Gate; a merge that got through; a foreign branch, PR head or record; a read that is denied or malformed; and that no pull request is tried but the exact one the step waits for. Full suite: `node --test "scripts/**/*.test.mjs"`.

## Risk

high because the command attempts forbidden merges in a repository of somebody else. It reads the live rules first, and what it could merge by mistake is one text file or a workflow that only starts on a drill branch.

Back-out: revert this child; `gw drill` then says "not passed" again. In a project: the owner sets the groundwork rulesets to **Disabled**; the drill's branches, issues and file are named in its output.

## Context

- Cut out of #609 for size: AC1 and AC2 are its old AC1 and AC2, AC3 is its old AC5 with #609 named in the list of proofs.
- The agent App has no Checks permission (spec 2.2), so the forged Gate comes from a workflow on a drill branch.
- The sweep runs hourly and holds a missing signal back for 30 minutes, so the drill takes several runs.
- Needs #609 (the command and the shared code) and through it #605, #399 and #409. Blocks #419, #428 and #431, which run the drill for real.
- Whoever may skip the rules of `main` is not visible in what the agent App can read, so only the merge attempts here prove that the agent App may not.
- Not known before the first live run: the exact words of GitHub's refusal. When a project requires a second check, GitHub may answer with a number and no name; AC1 can then not be proven there.
- A finished draft with its tests is saved in `drafts/issue-609/`.
