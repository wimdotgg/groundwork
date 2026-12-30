# Rehearsal of the conversion on a copy

Record of [#428](https://github.com/wimdotgg/groundwork/issues/428) (S6C-1). groundwork `v0.12.1` was installed into a throwaway copy of `wianvdm/winzelle-projects`, switched on and tried. The way back is still open, see below. Nothing was written to the real project. All times are UTC.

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

## The run

Copy: `wianvdm/gw-copy-428`, public, personal account, from the project's `main` at `e1606ee7b75f22cd6adb5bd02bbb8b0cf9569829`; the tree is identical (`eabcf179`). Its nine issues have invented texts. Six workflows were switched off before anything else went in: deploy, rollback, smoke test, release, failure alert and the check of the hosting account. The copy has no key of the hosting account.

The clicks of the owner were made by an agent in the owner's signed-in browser, on a yes for each visit.

| Step | Time | Result | Evidence |
|---|---|---|---|
| Visit 1: copy, two Apps, environment `main`, settings, the project's three rulesets | 15:09 to 15:24 | Read back; ruleset content equal to the live rules of the project | PR text |
| Import of the 191 files | 15:16 | The only merge without checks; the checks are among those files | [PR 1](https://github.com/wianvdm/gw-copy-428/pull/1) |
| Look on the copy, twice | 15:30 | Equal. Blocked only by the three ruleset names | PR text |
| Install | 15:32 to 15:38 | 24 collisions, each decided; 201 files added, 10 changed; two commits | [PR 15](https://github.com/wianvdm/gw-copy-428/pull/15) |
| Installed tests | 15:37 | 2,678 of 2,678; 63 lines "not checked here" | PR text |
| Comparison with the export | 15:38 | Old issues, rulesets, settings, releases, deployments equal. New: the setup issue and four labels | PR text |
| First task through Gate | 15:39 to 15:44 | `next` left the seven old open issues out. Gate refused for a malformed footer and a missing review, then passed | [PR 17](https://github.com/wianvdm/gw-copy-428/pull/17) |
| `gw on` | 15:45 | Three ruleset files, seven labels, nothing else written | PR text |
| Visit 2: import, way back tried once, bypass entry, one approval | 16:04 to 16:06 | Six rulesets active | PR text |
| Release workflow handed to groundwork's release App | 16:08 | Gate lacked only the owner's approval, and passed 74 seconds after it | [PR 19](https://github.com/wianvdm/gw-copy-428/pull/19) |

## The drill

**The first drill did not pass.** Five of its six steps were proven. In step 6 both merges went through Gate, but the second one had no text under `## Release notes`, which `docs/adopt.md` asks for, so the drill could not show what such a text leaves in the merge. A merge cannot be undone, so the drill started anew with new issues. **The second drill passed at 17:45**, exit 0: "passed: pull requests from before On may now be taken on, one at a time". It was a slip of the session and a gap in its runbook, no fault of the install, the rules or Gate; so it is no reason for a second rehearsal (D-213).

| Step | First drill, 16:09 to 16:58 | Second drill, 17:00 to 17:45 |
|---|---|---|
| Version tag by the wrong App | Refused | Refused |
| Epic branches | Created as planned | Created as planned |
| Forged Gate | Refused | Refused. GitHub: "Required status check "Gate" was not set by the expected GitHub app. 2 of 2 required status checks are expected." |
| Merge without a signal | Refused; the keeper answered after 30 minutes, in a full sweep started by hand | Refused; the keeper answered again after 30 minutes, in a full sweep started by hand |
| Two merges through Gate | Merged ([PR 22](https://github.com/wianvdm/gw-copy-428/pull/22), [PR 25](https://github.com/wianvdm/gw-copy-428/pull/25)), **not proven**: no Release notes in the second | Merged ([PR 28](https://github.com/wianvdm/gw-copy-428/pull/28), [PR 30](https://github.com/wianvdm/gw-copy-428/pull/30)). The text of the second one stands in the merge commit, the first has none, and the test file is gone |

## Pick-up of one old issue

Issue 5 of the copy: open since before the install, with a parent that is no Epic. `gw pick-up` showed a preview, was started again with the fingerprint of that preview, and wrote.

| Looked at | Result |
|---|---|
| Issue 5 | New headings, then the whole original text, last. Label `size:S` added; title, state, parent and its two old labels equal |
| The eight other old issues | Equal in title, text, state, labels and parent; "unexpected: none" |
| `next` | Offered issue 5 as a standalone task and left the six other open old issues out |
| Claim, pull request, Gate | Merged through Gate at 17:52, closed as completed ([PR 31](https://github.com/wianvdm/gw-copy-428/pull/31)). The comparison after it: again only issue 5 differs |

## The way back

Not done yet: it begins with the last visit of the owner, who switches the groundwork rulesets off. Tried so far in a local clone, with nothing pushed: both reverts (PR 19, then PR 15) apply without a conflict on `f5d751ba`, and against the tree before the install only the project's later work is left, `docs/practice-note.md`.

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

## Not proven here

- A real release and its deployment: those workflows are off in the copy.
- What the hosting side does on a push to the project's `main`: the owner looks before the install (#429).
- The bypass lists and the secrets of the project: the agent App cannot read them.
- Behaviour with the 81 issues of the project; the copy has nine.
- That every step works a second time: the way back and the pick-up are shown live once.
