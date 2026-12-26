# New text for #419

Decision of the coordinating session, 2026-12-26: a small public project without groundwork takes the place of the copy of `epic/334`. Paste each block over the part it names, and the note at the end.

## Outcome

Stage 6A closes with evidence that early Look was read-only, additive adoption preserves existing work, repository-based App lookup supports both account kinds, and a fresh public personal repository without groundwork gives two identical Look reports without an unexplained blocker, takes the additive install, and passes On and the drill without the admin runner.

## AC3

- [ ] AC3 The owner creates a public repository with only a README on the personal account; the agent adds a small project with files that collide with ours. The repository gives two byte-identical read-only Look reports without an unexplained blocker (the best verdict is `NOT PROVEN`; the owner check named for each unreadable field is done and recorded), takes `gw install` with at least one `keep`, `merge` and `add-beside`, and passes owner-guided On import, forbidden merge/tag, missing-signal, forged-Gate, squash-format, and cleanup drills without any admin App/admin environment call. Its real test command and compatible checked release path are named. The old job `Check` of the installed `ci.yml` runs but is not required; `PR metadata` and `pr-size` are not installed. Two more Look runs on `wimdotgg/groundwork-drill`, which holds groundwork's own control files, are byte-identical, and each blocker there is explained.

## AC9

- [ ] AC9 In the fresh repository, whose `config.json` has no `legacyEpics`, the first task can start. An installed project gets no "Project setup" Epic, so the session writes an ordinary one from `scripts/groundwork/stubs/setup/epic.md`. Before the owner has approved its plan, `next` names the step that is missing; after that exact step it offers one of its tasks, and `claim` accepts it. `docs/setup.md` names the step.

## Verification plan, line AC3

AC3: Run `node scripts/agent/token.mjs exec -- node scripts/look.mjs OWNER/REPO` twice against the fresh repository and twice against `wimdotgg/groundwork-drill`, and compare each pair; run `node scripts/agent/token.mjs exec -- gh pr view DRILL_PR --repo OWNER/REPO --json headRefOid,reviews,statusCheckRollup,mergedAt` for each drill. Inspect the install pull request with its decisions and the forbidden-tag and missing/forged-Gate records, confirm that `ci.yml` pins the commit that was installed (the head of `epic/334`, or the recorded commit with separate Apps), and verify that `Check` is not required and that `pr-metadata.yml` does not exist there.

## Context, Owner: steps 1 and 2

1. Make the real agent and release Apps public: each App's settings → **Advanced** → **Make public**. Create a public repository on your personal account with the session-supplied unique name and **Add README** on; do not use **Use this template**. **You see:** a public repository with one file. 2. Install both Apps on this one repository, with the link the session sends. If GitHub does not offer the personal account, use separate personal Apps; the session then sets `apps.agent`, `apps.release` and `accounts.agent` in the groundwork checkout it installs from, because `gw on` refuses when that checkout and the project name different Apps. Never install an admin App.

## Note to add at the end

**Amended 2026-12-26, a project without groundwork** (coordinating session, under the owner's delegation)
- Why: a fixture on `epic/334` db512a5 showed that a copy of `epic/334` can meet neither half of AC3. `gw install` refuses a repository that holds groundwork, and the draft of `gw on` refuses one without `adoption.json`.
- Changed: Outcome, AC3 with its verification, AC9, Owner steps 1 and 2. The owner needs no terminal any more. In the note on the first Look, "a repository seeded from `epic/334`" now means the installed one: until #426 its files show as `differs`.
- Outcome, old text: "a fresh public personal repository seeded from `epic/334` gives two identical Look reports without an unexplained blocker, and passes On and the drill without the admin runner."
- AC3, old text: "The owner creates an empty public repository on the personal account and pushes `epic/334` to its `main`, because a template copy would take the template's `main`. That copy gives two byte-identical read-only Look reports without an unexplained blocker (...), and passes owner-guided On import, forbidden merge/tag, missing-signal, forged-Gate, squash-format, and cleanup drills without any admin App/admin environment call. Its real test command and compatible checked release path are named. The old check jobs are present in the copy but are not required."
- AC9, old text: "In the fresh repository, whose `config.json` has no `legacyEpics`, the first task can start: before the owner has done anything, `next` names the step that is missing for the "Project setup" Epic; after that exact step it offers one of its tasks, and `claim` accepts it. `docs/setup.md` names the step."
