# Rehearsal of the conversion on a copy

Record of [#428](https://github.com/wimdotgg/groundwork/issues/428) (S6C-1). groundwork `v0.12.1` was installed into a throwaway copy of `wianvdm/winzelle-projects`, switched on, tried and taken back on 2026-12-30. **Result: passed.** The drill passed at its second start, and after the way back only the practice's own traces were left. Nothing was written to the real project. All times are UTC.

The copy is deleted. So numbers of its pull requests, issues and rulesets are plain text here, and the outputs stand in two comments of #671: [part 1](https://github.com/wimdotgg/groundwork/pull/671#issuecomment-8230187461), the drills, the way back and all pull requests with their Gate results; [part 2](https://github.com/wimdotgg/groundwork/pull/671#issuecomment-8230317701), everything before the drill.

## Why before `wianvdm/winzelle-projects#129`

The owner decided on 2026-12-30: "We try everything on a throwaway copy now. The real project stays untouched until the 21 parts are done." (D-209, last note of [#428](https://github.com/wimdotgg/groundwork/issues/428)). On that day `wianvdm/winzelle-projects#129` was open with 21 of 21 parts open, last change 2026-11-30. #429 waits for it.

## Entry gate

| Condition | Result |
|---|---|
| Stage before this one | `#344` closed as completed, after `#427` |
| Base | `main` (`6bbedf0a`) is in `epic/334` (`2bc68b80`); `ci` green on the claim commit `a7132d03` |
| `plan-lint 334` | 0 failures, 144 tasks |
| `wianvdm/winzelle-projects#90` | Open. Decision D-5: convert around it. This task did not touch it |
| Look on the real project, twice, `v0.12.1` | Equal bytes. `BLOCKED (5 blockers, 7 unreadable)`: no type Epic, no type Spike, three rulesets with our names |

Compared with the [first Look](look.md) of 2026-12-26 (10 blockers, 5 unreadable): the three false alarms about deploys, the merge queue and the type `Chore` are no blockers any more. Two fields more are unreadable: for `failure-alert.yml` and `release-please.yml` Look no longer says that they deploy, but that it cannot tell. Both do not (B1 and B2 there).

The seven unreadable fields of the real project: installation of the agent App, installation of the release App, `allow_auto_merge`, `allow_squash_merge`, the secrets, and whether `failure-alert.yml` and `release-please.yml` deploy. The owner answers them in #429 and #430.

## The run

Copy: `wianvdm/gw-copy-428`, public, personal account, from the project's `main` at `e1606ee7b75f22cd6adb5bd02bbb8b0cf9569829`; the tree is identical (`eabcf179`). Its nine issues have invented texts. Six workflows were switched off at 15:22, before the install: deploy, rollback, smoke test, release, failure alert and the check of the hosting account. None of them ever ran on the copy, also not in the six minutes between the import and the switch. The copy has no key of the hosting account.

The clicks of the owner were made by an agent in the owner's signed-in browser, on a yes for each visit.

| Step | Time | Result | Evidence |
|---|---|---|---|
| Visit 1: copy, two Apps, environment `main`, settings, the project's three rulesets | 15:09 to 15:24 | Read back; ruleset content equal to the live rules of the project | Part 2 |
| Import of the 191 files | 15:16 | The only merge without checks; the checks are among those files | PR 1, part 1 |
| Look on the copy, twice | 15:30 | Equal. Blocked only by the three ruleset names | Part 2 |
| Install | 15:32 to 15:38 | 24 collisions, each decided; 201 files added, 10 changed; two commits | PR 15, part 1 |
| Installed tests | 15:37 | 2,678 of 2,678; 63 lines "not checked here" | Part 2 |
| Comparison with the export | 15:38 | Old issues, rulesets, settings, releases, deployments equal. New: the setup issue and four labels | Part 2 |
| First task through Gate | 15:39 to 15:44 | `next` left the seven old open issues out. Gate refused for a malformed footer and a missing review, then passed | PR 17, part 1 |
| `gw on` | 15:45 | Three ruleset files, seven labels, nothing else written | Part 2 |
| Visit 2: import, way back tried once, bypass entry, one approval | 16:04 to 16:06 | Six rulesets active | Part 2 |
| Release workflow handed to groundwork's release App | 16:08 | Gate lacked only the owner's approval, and passed 74 seconds after it | PR 19, part 1 |

### What Look could not read on the copy

Before the install four fields, after it eight. Each check that Look asks for was done:

| Field | Answer | From |
|---|---|---|
| Code that `gate.yml`, `gate-sweep.yml` and `gate-sweep-pr.yml` run (3 fields) | The folder `scripts/gate/` of the copy is the kit's: the same Git tree `c1718326` as in `v0.12.1`; the three workflow files are the same Git blobs | Archive of the copy, compared at 18:27 |
| Does `gate-sweep.yml` deploy? | No. Its steps check out, set up Node, make an App token and run `scripts/gate/` | The file |
| Does `failure-alert.yml` deploy? | No. It may only write issues. Off, no run | The file and the list of runs |
| Does `release-please.yml` deploy? | No. It makes an App token and runs release-please; its environment has `deployment: false`. Off, no run | The file and the list of runs |
| Is the release App installed? | Yes, limited to selected repositories, the copy among them. It posted every Gate result | Visit 1, 15:11; part 1 |
| Secrets | None at repository level. One in the environment `main`, limited to the branch `main`: the App's key | Visit 1, 15:21 and 15:22 |

## The drill

**The first drill did not pass.** Five of its six steps were proven. In step 6 both merges went through Gate, but the second one had no text under `## Release notes`, which `docs/adopt.md` asks for, so the drill could not show what such a text leaves in the merge. A merge cannot be undone, so the drill started anew with new issues. **The second drill passed at 17:45**, exit 0: "passed: pull requests from before On may now be taken on, one at a time". It was a slip of the session and a gap in its runbook, no fault of the install, the rules or Gate; so it is no reason for a second rehearsal (D-213).

| Step | First drill, 16:09 to 16:58 | Second drill, 17:00 to 17:45 |
|---|---|---|
| Version tag by the wrong App | Refused | Refused |
| Epic branches | Created as planned | Created as planned |
| Forged Gate | Refused | Refused. GitHub: "Required status check "Gate" was not set by the expected GitHub app. 2 of 2 required status checks are expected." |
| Merge without a signal | Refused; the keeper answered after 30 minutes, in a full sweep started by hand | Refused; the keeper answered again after 30 minutes, in a full sweep started by hand |
| Two merges through Gate | Merged (PR 22, PR 25), **not proven**: no Release notes in the second | Merged (PR 28, PR 30). The text of the second one stands in the merge commit, the first has none, and the test file is gone |

## Pick-up of one old issue

Issue 5 of the copy: open since before the install, with a parent that is no Epic. `gw pick-up` showed a preview, was started again with the fingerprint of that preview, and wrote.

| Looked at | Result |
|---|---|
| Issue 5 | New headings, then the whole original text, last. Label `size:S` added; title, state, parent and its two old labels equal |
| The eight other old issues | Equal in title, text, state, labels and parent; "unexpected: none" |
| `next` | Offered issue 5 as a standalone task and left the six other open old issues out |
| Claim, pull request, Gate | Merged through Gate at 17:52, closed as completed (PR 31). The comparison after it: again only issue 5 differs |

## The way back

The last visit of the owner, again made by an agent on a yes for exactly these steps, 17:59 to 18:14.

| Step | Time | Result |
|---|---|---|
| The three `groundwork-` rulesets to Disabled, the App out of the bypass list of `release-tag-creation`, the variable `GATE_MODE` deleted | 17:59 to 18:02 | Read back; the project's three rulesets stayed active |
| Revert of the release change (PR 33, `2cd90b89`), then of the install (PR 35, `997468f8`) | 18:06, 18:08 | No conflict. Merged by the agent with the project's own checks `Verify` and `PR metadata` green |
| The 11 labels of the run deleted | 18:10 | 35 labels, as before |
| Comparison with the export from before the install | 18:10 | See below |
| Copy out of the lists of both Apps, copy deleted, its key of the release App deleted | 18:13 to 18:14 | Read back; the two older keys stayed |

| Compared | Result |
|---|---|
| Files on `main` | Equal but for `docs/practice-note.md`, the later work of the practice |
| Nine old issues | Eight equal. Issue 5 was picked up on purpose: title, labels and parent equal, its old text whole and last, now closed |
| New issues | 14, 16, 18, 20, 21, 24, 26, 27, 32, 34, all made by the practice |
| Labels, releases, tags, the exported settings, the content of the project's three rulesets | Equal |
| Workflows | The project's equal. `gate-signal` and `groundwork drill` were still listed, because branches of the practice held their files; `main` did not |
| Deployments | 0 before, 84 after. All of environment `main`, written by GitHub for each job of `gate.yml` (28) and `gate-sweep.yml` (56), because these jobs use that environment. Nothing was deployed |

## What the owner sees differently from the page

- GitHub asks once more before it switches a workflow off.
- The bypass list takes an App as soon as it is chosen; there is no "Add selected".
- GitHub adds an empty list `required_reviewers` to a ruleset that is saved on its page. It changes nothing.
- A new repository now has the label `accessibility`. It was removed on the copy, so that the labels equal the project's.

## Found on the way

| Finding | What was done |
|---|---|
| The project's check `Verify` needs the repository variable `VITE_WEB3FORMS_ACCESS_KEY`. Without it nothing can merge in a copy. Seen live on the two pull requests that Dependabot opened before the variable existed | Added to visit 1 with an invented value. The real project has the variable |
| The install alone is red in this project: its format check covers all files. Seen live on the first commit | The second commit, as planned |
| Gate starts by itself after the project's checks, with the workflow renamed to `ci` | Planned; open until now |
| **The issue "Settings drift" is wrong in an adopted project.** The first full sweep opened it. It calls the project's own ruleset `main` drifted and describes how to import ours and delete theirs, reads two of ours as missing although they are live under the names that `gw on` gave them, and wants nine kept labels changed. `docs/adopt.md` says that such things read `not ours`. The report changes nothing by itself | A Bug of its own, repaired in [#673](https://github.com/wimdotgg/groundwork/pull/673), released before #430 (D-214). Compared below |
| **Each Gate job leaves an entry under "Deployments" of the repository,** because it uses the environment `main`. Nobody deploys, but the owner sees a growing list, and a plan that goes back "when a deployment appears that nobody made" would raise a false alarm | A Bug of its own (D-218). Until then only a deployment of another environment counts |
| Look can miss an issue that was created seconds before, because GitHub's list is late | The setup issue comes after Look |

There is one rehearsal and no second one (D-208, D-213).

### The drift report before and after its repair

Before: the text of issue 24 of the copy, written by the sweep of `v0.12.1` at 16:47. After: the comparison of `c031b549`, run against the live copy at 17:55 while all six rulesets were active, with 26 reads, no write and no issue saved.

| | `v0.12.1` | `c031b549` |
|---|---|---|
| Counts | 18 differ, 29 unreadable | 2 differ, 22 unreadable, 6 `maybe yours` |
| The project's ruleset `main` | `differ`, with steps to rename it, import ours and delete it | `not ours`, no step |
| `groundwork-main`, `groundwork-epic-branches`, `groundwork-issue-branches` | `not ours`; two of them `missing` under the plain names | Compared under their own names: every readable part `match` |
| Nine labels that the project kept | `differ` | `not ours` |
| Repository settings of the project that differ | `differ` or `unreadable` | `maybe yours`: "Nothing to do here if they are yours" |
| Environments `release` and `production` | `missing`, set them | Still `missing`, with the note that a project with its own release and deploy workflows leaves them out |

Not proven by it, because the agent App may not read them: the bypass lists of the five rulesets that the report compares, the secret and the variable in the environment `main`, the repository variables, team access, the Actions permissions, and under security the vulnerability alerts, security fixes, code scanning and secret scanning. The run used the token of the agent App. The sweep uses the token of the keeper, which could not read eight merge settings that the agent App reads.

## Commands

From a checkout of `v0.12.1`, or of the copy for the last two, each as `node scripts/agent/token.mjs exec -- ...`:

- `node scripts/look.mjs OWNER/REPO`, twice on the real project and on the copy
- `node scripts/gw.mjs install OWNER/REPO --clone FOLDER --issue 14` with the decision file: preview twice, then with `--write`
- `node scripts/gw.mjs on OWNER/REPO --name release-tag-creation=release-tag-creation --name release-tag-immutability=release-tag-immutability --create-labels`
- `node scripts/gw.mjs drill OWNER/REPO` with the same two `--name`, after every step of the drill
- `node scripts/gw.mjs pick-up --issue 5 --size S --sections FILE`, then again with `--write --seen FINGERPRINT`
- `gh issue list --repo OWNER/REPO --state all --limit 500 --json number,title,body,state,labels,parent`, before and after

## Not proven here

- A real release and its deployment: those workflows are off in the copy.
- What the hosting side does on a push to the project's `main`: the owner looks before the install (#429).
- The bypass lists and the secrets of the project: the agent App cannot read them.
- Behaviour with the 81 issues of the project; the copy has nine.
- That every step works a second time: the way back and the pick-up are shown live once.
- The way back of the real project: there the owner merges the reverts, and the 11 labels stay until the owner says otherwise.
