# Small open points

Known gaps that no draft repairs. "Task" is where the point belongs; a point without a task is a candidate for the closing summary of #440, not a reason to widen a running task. The first rows were checked against the code at badcc58 by reading only; what was settled since then was taken out on 2026-12-26. Open decisions stand in `../RESUME.md`.

| Point | Task |
|---|---|
| `claim` drops the title scope (`feat(docs):` becomes `feat:`); the edit guard's first step does not name the matching template | none |
| `next.mjs:52` has no guard for a `blocked_by` count that is not a number; if GitHub's count lags after a blocker closes, the task stays hidden until it updates (never tested) | none |
| Edit guard: `NotebookEdit` and shell writes are not checked; `GIT_*_PATHSPECS` or `GIT_TRACE` make it warn and pass; a deleted file that is both tracked and ignored passes under the wrong letter case | none, accepted |
| `resolve-thread` trusts the session named in the PR footer; every agent writes under one App identity, so editing the body defeats the check | none, accepted |
| The wrapper reads `origin` of its own checkout (`GITHUB_REPOSITORY` overrides it), so an old worktree runs an old wrapper; a 403 for a rate limit also prints the install advice | none, accepted |
| Settings comparison reads undeclared keys nested in a declared value, or under `conditions`, as a match | none |
| A new public repository has Dependency graph off, so `dependency-review` and `Check` are red until the owner enables it; Look and setup do not say so | #410, #415, #419 |
| A project's first update runs its old `kit-update.mjs`; #427 wrote the steps into `docs/setup.md` on `epic/334` and into the text of `v0.12.0` | done |
| What is left of D-59: `pr-metadata.mjs` does not judge only the text that a reader sees. A change there changes what Gate refuses | a standalone task after #440 (D-205) |
| `review-queue` lists only PRs to the default branch, so hand a PR into `epic/E` to a reviewer by number | none, by design |
| A trusted session could detach a child from an unaccepted epic and run it as a standalone task; name it in the landing review | #426 |
| `resolve-thread` compares repository names case-sensitively | accepted (AC6 of #390) |
| `scripts/lib/markdown.mjs` ends a code span too early at `2.` or a table bar (limit 28 of Gate) | accepted; name it in #390 |
| `kit-update` does not register the edit guard where a project changed `.claude/settings.json`, and does not carry `docs/plans/README.md` | none; #399 only names missing CODEOWNERS lines |
| An undeclared `GATE_MODE` is not reported as settings drift (limit 8) | #425 |
| No script reads `activeWorkers`, `reviewRounds`, `sameFailureAttempts` or `ciReruns`; keep the Gate keys | #423 |
| Older than RESUME.md, which wins (2026-12-26). `findCleanUpdates` stops at a merge of `sync/E`, so the owner has to approve again | no task yet; before #426 (`../RESUME.md`, decision 2) |
| `scripts/agent/token.mjs` follows `GITHUB_API_URL` for every agent script, so a foreign address in the environment receives the App's token; the install refuses it since #415 (D-120) | none |
| Long texts are slow in `scripts/gate/visibility.mjs`: about 3 seconds for a PR text, up to about 45 for 3,000 very long file names, only on the PR that holds them. Repair: count a line over 10,000 characters as hidden (D-125) | with the next change to that file |
| `scripts/owner/steps.test.mjs` takes 7 to 8 minutes and sets the length of every full suite | none |
| (Old; see `HANDOFF.md`, section 6.) Gate judged Dependabot's PR 1 in the practice repository rightly: that repository lacks the label `dependencies`, which an agent creates at the reseed (D-121) | #396 |
| Settled by the landing on 2026-12-29: until then the repository check compared files with the old `main`, but rulesets and labels with its own checkout | #415 pins one version for both |
| `readGateResult` in `scripts/gate/gate-result.mjs` checks the title and summary of a check run, but not whether its `status` and `conclusion` are well-formed, and it skips an empty list that stands in place of a check run. The drill of On (#605, #609, #615, all merged) refuses such answers in its own reads | whoever next changes the sweep or the inbox |
| The briefing of `scripts/agent/resume.mjs` does not name the stop comment of the sweep on a PR, so a session that takes over has to read the comments itself. Found in the drills of #408 (D-179, D-183) | none |
| The sweep writes `Closes #N` back into the text of a Dependabot PR only when the PR is ready. On a draft whose text Dependabot has rewritten the line stays away until the PR is ready again; the inbox no longer trips over it since #636 (D-183) | none, harmless |
| GitHub starts no workflow for a PR in conflict, so the lane's comment on it waits for the next full sweep (D-183) | a session starts one by hand; #427 wrote it into `docs/setup.md` on `epic/334` |
| 18 of groundwork's installed tests fail in a project, 16 because they read its own list of issues or settings and 2 because they expect workflows that no project gets, so `Check` is red in every project that installs it. Found by #419 in `gw-fresh-419`, where `Check` is not required | repaired by #638, merged on 2026-12-30 (D-185, D-187) |
| What did not fit into #638: Gate, `inbox` and `gw status` stop in a project that has its `CODEOWNERS` in the root or in `docs/`; `kit-update` names the wrong file there; Look takes a project's own `release-sweep.yml` for ours; seven more test files take a project's own file for ours. All shown by tests that failed first | repaired by #639, merged on 2026-12-30 (D-188, D-190, D-199) |
| A project with no `CODEOWNERS` in any of the three places: Gate refuses every PR there with a text that says what to add, and the installed tests of `gate/main`, `gw` and `human/status` fail. `gw on` does not look for the file | none; named as out of scope in #639 |
| `kept-files.json` with a path in another letter case: a test helper of #638 compares by letter case, so a test may fail there; Look and `kit-update` ignore the case | none, the install writes the exact paths |
| Not proven by #419 or #428: that GitHub merges a PR without a changed file (AC13), and GitHub's exact words for a merge with a missing signal, which `gw drill` does not print | the first such sync for the file; a later drill for the words: #428 saved only those for a forged Gate |
| In a PR of about 20,000 changed lines or more GitHub sends files without text and with 0 changed lines (46 and 44 of 222 in #642): `test-integrity` names only those with lines and passes the changed ones with 0 lines without a word, and `pr-size` counts too few (28,869 instead of 37,351). | none; the last landing #440 compares the list and runs the check on the complete text |
| The sweep cannot read an update in full when its branch name was used again after the owner approved it (#320); the issue of that update stays open and holds up every later closing until a person closes it. Known limit of #613. | none |
| Not known: whether a closed PR can be merged for good or only for a short time, and whether closing takes the arming off; so disarm with `gh pr merge N --disable-auto`, and turn a PR to draft to stop it. | being tried in the drill repository (D-196) |
| An auto-merge that was armed while a rule blocks does not start when that rule goes: #651 was free from 19:07Z on 2026-12-29 and had not started at 19:17Z (D-151). Disarm it, then merge or arm again; the lane `merge` takes an armed PR too | none, a rule in `how-to-work.md` |
| A full sweep can end as `cancelled` when a PR changes while it runs (seen on 2026-12-29) | none, no fault |
| The way back of the switch has not been run live. Its reads were compared with the live rules, writes held back: two rulesets, the three old checks | none, only if it is needed |
| Not proven in `groundwork`: the lane `sync` with a real landing, and the lane `dependency` opening an issue itself; both ran in the drill | the last landing #440; the next update by Dependabot |
| Not seen yet: the job `act` of `gate-sweep.yml` with `deployment: false` (#676, in `v0.12.3`) | the next merge or update by a lane shows it |
| Runs of the sweep by schedule come far less often than every hour (22:43Z and 03:32Z since the landing). A changed issue or Epic, a crashed judgement and the report on settings wait for one | none; a session starts a full sweep by hand |
| GitHub reads `CODEOWNERS` in any letter case (D-199). The installer knows only the exact names: the preview does not warn about the file that GitHub reads, and an adoption would put ours in front of it unnoticed (`install-preview.mjs`, `bootstrap-repo.mjs`) | repaired by #662, merged on 2026-12-30 (D-201, D-204) |
| Not measured: what GitHub reads when `CODEOWNERS` or its folder is a link, or when one place holds two spellings. Gate refuses both; `kit-update` refuses the two spellings and passes over a linked `docs` | none, fails closed |
| Gate refused PR #657 once because checks that were green "have no run on the current head", and advised to close, reopen and push, which would cost the review and the approval. Likely a list from GitHub that was short for a moment; not proven | repaired by #665, merged on 2026-12-30: Gate itself asks for a new judgement first (D-202, D-204) |
| `inbox` asks for `accepted` on a new Epic with an approved plan (`ACCEPT_STEP`), although nothing that decides in `groundwork` needs it since the switch | done on `epic/334` by #397; reaches `main` with #440 |
| GitHub counts a list itself (`total_count`), and `paginate` did not compare, so a list without its newest run could have let an older pass count. Never seen live | repaired by #667, merged on 2026-12-30 (D-206). Left: a list whose count is just as short is not noticed; lists of filtered workflow runs end at 1,000 |
| `epic/334` has no jobs for the old checks since #397, but a new project still starts with them as its required checks until #436 | nobody makes a project from `epic/334` before #436; releases are cut from `main` |
| The entry of stage 6B in `docs/overhaul/log.md` says that `release` is still to be named and that the release may go. Both are done since 2026-12-30, 10:31Z to 10:39Z; it points to #427, which has the links | whoever writes the next entry of the log, #431 |
| The way back of the landing after a release: the squash of the release stays (D-207). What `release-please` does after such a revert is not tried | none, only if it is needed |
| After #436 the way back behind the landing #426 needs an import of the old rulesets by the owner, not tried (D-207). The repository has the old file of `main` only (`9fde843e^`), none for `epic-branches` | #440 names the files |
| A pass of Gate can be out of date: about a minute after an event of the PR, until the next full sweep after a change of the issue, of its Epic or of a required check outside `ci` (D-196). Seen on #648, run 52569246388: GitHub's list of runs was some seconds behind. In theory a list that also leaves out a red run after its end lets a wrong pass stand until the next full sweep | #636 wrote it into the spec; an `issues` trigger for Gate would close the longest window, not designed |

## Texts and steps that are still owed

"Check" means: read the live issue first, it may have been done since.

- #408 has merged with its spec sentences; what it had no room for is in #427, #389 and #419 (D-180).
- #390: the two notes for known limits in `../issue-390/README.md`; #572: deleted runs.
- Done, in the text of `v0.12.0`: #427 and its release notes: copy the new update script first (D-83), the new CODEOWNERS lines (#399), and the ruleset hold-back (#564, #578).
- #428 AC6: a pick-up also sets type and size when they are missing. Check.
- #334: decisions from D-89 on, D-85 corrected by D-95. Check: #334 was being updated at the same time as this file.
- `apply-settings` runs on `groundwork` only in visit 1 of #389, as the switch, done on 2026-12-29; another run is the way back and needs the owner. The older reason, that `main` did not declare `epic-branches`, is gone since the landing.
- #389: the bypass lists are read in the log of the green `check`, not by the owner (D-172); `require_extra_approval_for_unattributed_changes` is declared since #370 and was read back live there, `true` on `main` and `epic-branches`.

> **Old; see `HANDOFF.md`, section 6**, and section 7 for what is not proven.

Not run live yet: `claim` takeover, `release --decision` and fork PRs with the new footer rule; a declared sync conflict on a GitHub runner; `resolve-thread` on a landing PR; an explicit squash text with auto-merge armed before the approval; release-please on a real landing; an update of a real project; the wrapper's token on a personal account; anything on macOS by hand.

Platform facts to record when a probe shows them: `workflow_run` after a `merge_group` signal; approvals and check runs across a base change; importing a ruleset over an existing name (A19, answered in #396: refused, D-153); a required check bound to an App that never posted (#401); the merge queue on a Free organization.

## The practice repository, 2026-12-25

> **Old; see `HANDOFF.md`, section 6.**

`wimdotgg/groundwork-drill`: `main` is 86e7b1e1. Rulesets `main` (30509851) and `epic-branches` (30426354) are Active and match the committed files; the live `main` rules also want a CodeQL result, so look for it on a landing PR before asking the owner. Open: PR 53 (db0b09b2), 55 (94c00b7f), 57 (b1118293), 58 (f2593b1b, to be closed), Dependabot PR 1; issues 52, 54, 56 (probe tasks), Epics 2 and 35 (left open on purpose). Agents never push to its `main`. Its README and `docs/setup.md` miss some stage 3 lines, and `docs/drill-epic.md` names plan version 3 after #45 and says the landing is ready after reviews; do not use those lines as a guide. The owner deletes it, and `wianvdm/gw-probe-personal`, at the end of the epic.
