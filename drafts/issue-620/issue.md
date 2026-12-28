## Outcome
`claim` opens a usable PR and Gate judges it, also in a project that keeps its own PR template. Both read groundwork's own copy, `.github/groundwork/templates/pull-request.md`, and never the project's file.

## Serves
E7 E8

## Scope
In:
- `.github/groundwork/templates/pull-request.md`, equal to `.github/pull_request_template.md`. A test in the control repository fails when the two differ.
- `claim` fills that file. Gate takes the comment lines it accepts around `## Release notes` from it. The next step that `gw status` and the inbox print for a branch without a PR names it.
- A missing file: `claim` stops before it writes anything and names the step. Gate refuses only the rule that needs the file, an Epic landing with `## Release notes`, and names the step.
- The tests that ship to projects read it too: with a project's own template five of them read the wrong file.
- Spec, `AGENTS.md` and `docs/adopt.md` name the file and say how a project adds questions of its own: edit the copy and list it in `.github/groundwork/kept-files.json`.

Out:
- `.github/pull_request_template.md` stays, for people who open a PR on GitHub's page, and stays a kit file. What `gw install` does with a project's own template does not change.
- Joining a project's template with ours. `claim` never reads the project's file, not even when it holds our sections.
- The body of PRs that are already open. `claim` does not rewrite them.

## Touches
- `.github/groundwork/templates/pull-request.md` (new)
- `scripts/agent/claim.mjs`, `scripts/agent/claim.test.mjs`
- `scripts/gate/judge.mjs`, `scripts/gate/judge.test.mjs`, `scripts/gate/landing.mjs`, `scripts/gate/landing.test.mjs`, `scripts/gate/visibility.test.mjs`
- `scripts/human/dead-work.mjs`, `scripts/human/dead-work.test.mjs`
- `scripts/lib/templates.test.mjs`, `scripts/lib/issue-model.test.mjs`
- `scripts/groundwork/install-tree.test.mjs`
- `docs/spec.md`, `docs/adopt.md`, `AGENTS.md`

## Acceptance criteria
- [ ] AC1 In a project whose `.github/pull_request_template.md` is its own, the PR that `claim` opens has `Closes #N`, `## Evidence`, `## State` with checkpoint 0, `## Review log` and the footer with the session, and no text of the project's template.
- [ ] AC2 The metadata check and Gate refuse that body, as a fresh draft, for one thing only: the empty evidence cell of AC1, which the worker fills (as in every project today). Once evidence, risk and State are filled in and the PR is ready, both pass it.
- [ ] AC3 In the same project Gate passes an Epic landing whose body keeps the template's comment line above `## Release notes`.
- [ ] AC4 A test in the control repository fails when `.github/pull_request_template.md` and `.github/groundwork/templates/pull-request.md` differ, and says which file to copy.
- [ ] AC5 An install that keeps the project's own PR template still adds `.github/groundwork/templates/pull-request.md`.
- [ ] AC6 No script or test that ships to projects reads `.github/pull_request_template.md`, and the printed next step for a branch without a PR names the copy.
- [ ] AC7 When the file is missing, `claim` stops before its first request and says in one line what is missing, why it matters and what to do next.
- [ ] AC8 When the file is missing on the branch that Gate runs from, an ordinary PR is judged as before, and an Epic landing with `## Release notes` is refused with the file and the step that brings it back.
- [ ] AC9 In groundwork itself the body that `claim` writes is byte for byte the one from before.

## Verification plan
- AC1: `node --test scripts/agent/claim.test.mjs`, with a temporary project that has a template of its own.
- AC2 and AC3: `node --test scripts/gate/judge.test.mjs`, on the same kind of project.
- AC4 and AC5: `node --test scripts/groundwork/install-tree.test.mjs`; for AC4 change one line of either file and see the test fail.
- AC6: `node --test scripts/human/dead-work.test.mjs`, and `git grep -n pull_request_template -- scripts` lists only `scripts/groundwork/` and the kit list in `scripts/kit-update.mjs`.
- AC7: `node --test scripts/agent/claim.test.mjs`, with a project without the file. AC8: `node --test scripts/gate/judge.test.mjs`, the same way.
- AC9: fill the template of the base commit and the new file with the same values and compare.
- The full suite once on the final code.

## Risk
low. `claim` and Gate read another file with the same text. Way back: revert the one PR; no data or setting changes.

## Context
- Decision D-160 and finding F5 of the trial of stage 6C (`winzelle-projects`, 2026-12-27).
- D-163, order: after #409, before #419, whose small project keeps a PR template of its own and tests exactly this. It has to be in the release of #427. Not chosen: a standalone Bug on `main` (only after #426, so after #419, and one approval more), a part of #419 (its sitting would run on code that has not merged) or of #605 (too few lines free). It sits under #346 only because #437 moved into #436 and freed a place there.
- D-166: `claim` and Gate read `.github/groundwork/templates/pull-request.md` and never a project's own template. A test notices when that file and `.github/pull_request_template.md` differ, and a missing file gives a next step.
- Depends on / unlocks: blocked by #409; unlocks #609, #419 and #427. #609 and #615 also change `docs/adopt.md`.
- Draft, reviewed: `tests.diff`, `change.diff` and `claim-notes.md` in `drafts/issue-620/` on the branch `drafts/334`. 226 changed lines in 16 files. Compare with the drafts of #416 to #615 at the claim.
- `.github/groundwork/templates/` has been on the kit list since v0.7.0, the first release with `kit-update`. So an older installed kit brings the new file in the same update, and the same merge, as the scripts that read it.
- #428 to #431: the project's own questions go into `.github/groundwork/templates/pull-request.md` plus `kept-files.json`; GitHub's template of the project can stay as it is.

## Reproduction
1. In a project that groundwork was installed into with `keep` for `.github/pull_request_template.md`, run `claim N`.
2. Read the body of the draft PR.

Without GitHub: call `fillTemplate` on the project's template with the values of `claim`; `findClosingRefs` finds nothing.

## Expected vs actual
- Expected: the PR closes N and carries Evidence, State, Review log and the footer with the session.
- Actual: the PR holds the project's template. It has no `Closes #N`, no `## State`, no Evidence and no session, so the metadata check and Gate refuse it, and `checkpoint`, `resume` and `release` find no session. Gate also refuses a landing that keeps groundwork's comment line above `## Release notes`, because it looks for that line in the project's template.
