# Order: #426, #389, #613, #427

> **2026-12-30, 11:17Z: done, this file is history.** #427 merged at 10:20:24Z (PR #661, 887fd457). In the release visit `release` joined the lanes (read back 10:31:32Z), #645 was approved at 10:37:23Z and merged by the lane `release` at 10:39:09Z (2021b727), and `v0.12.0` was published at 10:39:56Z. Since the lane `release` is on, every approval of a release PR is a release: an agent gives one only on the owner's yes for that very version. This note wins over the text below.

> **2026-12-30, 10:03Z: nothing stands before #427 any more.** #639 merged at 09:19:34Z (6508ae7d) and #658, the wrong texts on `main` (D-200), at 09:36:37Z (bba6a6db), each approved by an agent on the owner's conditional yes, 3 clicks. The one sync is in: PR #660, c2eb066b, 09:41:35Z. #427 is claimed (PR #661). Left: the release, one visit, 8 clicks. One yes is open, until 2026-12-30, 21:00Z, for the release visit alone (D-203): only `p426-1` uses it, and only after the "go" of the coordinating session. During it every other PR to `main` is a draft. **Exceptions are lines in the approving review since the switch, not labels;** where the text below speaks of the owner's labels, it speaks of the landing #426, which the old checks judged. This note wins over the text below.

> **2026-12-30, 07:20Z: #389 is closed, visit 2 is done.** `merge` took #599 (48550467), `update` and `merge` #636 (1af743aa), `dependency` #333 (26ce6fea); `sync` had nothing to do. Visit 1 took 11 clicks and visit 2 took 11. #638 merged at 07:31:31Z (da239175). Left: #639, 3 clicks, after its repair and a new yes of the owner (D-198); what D-197 brings; one sync; then #427 and the release, one visit, 8 clicks. **Any PR to `main` that is ready, green and up to date now merges within minutes: one that must wait stays a draft, and during the release visit every other one is a draft.** This note wins over the text below.

> **2026-12-29, 19:21Z: visit 1 of #389 is done.** Gate decides alone since 19:06:50Z; the queue left `main` with the apply. #613 merged on it at 19:18:00Z (58698055), the PR of #389 at 19:21:24Z (6fcd89e3), and the sync after #613 is in (PR #654). #650, armed before the switch, did not start by itself and was merged by hand at 19:27:20Z (ec2cfdb8). Two visits with 29 clicks are left: visit 2 of #389 (21) and the release (8). #636 is claimed and is the PR for the lane `update`. **To `main` until visit 2 is over: only #599 and #636 by the lanes, and #333.** Where the text below speaks of the queue or of the time before the switch, this note wins.

> **2026-12-29, 16:30Z: #426 has landed** (PR #642), is synced (PR #646), and `GATE_MODE` is `shadow`. Its row and its visit are done; three visits with 44 clicks are left. One more PR to `main` joins: #650, the fixed action versions in a test (D-194). It takes the place of the docs PR of D-183: the session of #389 arms it before the switch (D-195), and it merges after the switch, before #333. A pass of Gate can be out of date for a short time: a known limit, the switch does not wait for it (D-196).

> 2026-12-29, D-187 and D-190: two Bugs join. #638 is blocked by #599, which merges in step 2.2, so its approval is step 2.6; #639 is blocked by #638, so its approval is step 2.7, the last of visit 2: 21 clicks instead of 13.

> 2026-12-28, D-172: #613 moves behind the switch and becomes its first proof on `main`. The issues and links say so since that day (`issue-texts.md`).

| Task | Needs from before | Gives to the next |
|---|---|---|
| #426 landing, **done** | Every task before it closed. A practice PR with the final tree that passed CodeQL. No other PR open into `epic/334` | `LANDING_SHA`, the sync, `GATE_MODE` = `shadow` (the owner, in the same visit) |
| #389 switch, claimed right after the sync | In `shadow`, with the App's key: a right pass and a right refusal, for `main` and for `epic/*` (`389/claim-notes.md`, 3). The PR of #613 open and ready before that; #333 updated, linked and reviewed | Gate decides; its PR merges on `Gate (epic)`; the task stays open |
| #613, another session | #426 merged. Claimed beside #389, ready before the clean sweep in `shadow` | The first merge to `main` on Gate alone, then a sync into `epic/334` |
| #389, the rest | #613 merged | Lanes `merge`, `update`, `sync`, `dependency` on, or named as off; the task closes |
| #636, a Bug on `main` (D-180), another session | #389 has switched, #613 has merged. No protected path, so no approval of the owner | Merged and synced into `epic/334` before the work on #427, the sync after #389 has closed |
| #638, a Bug on `main` (D-187), another session | #613 and #599 merged, the second in step 2.2. **Built, tested and reviewed on the patch of #599 before visit 2 starts;** `claim 638` works only after 2.2 | Up to date with `main` before the owner's approval in 2.6. Merged and synced into `epic/334` before the work on #427, the sync after #389 has closed; one sync can bring #636 too |
| #639, a Bug on `main` (D-190), the session of #638 | #638 merged, in or after step 2.6. **Built, tested and reviewed on the patches of #599 and #638 before visit 2 starts;** `claim 639` works only after that merge | Up to date with `main` before the owner's approval in 2.7. Merged and synced into `epic/334` before the work on #427, the sync after #389 has closed; one sync can bring #636, #638 and #639 |
| #427 closing | #389 closed, #613, #636, #638 and #639 synced | Its PR merges, "release may go", the owner names `release` and approves the release PR. After it comes #397, before stage 6C (D-171) |

**Release hold.** The merge of #426 opens a release PR by itself, and every later merge to `main` renews it. No rule stops the owner from merging it early; the page says so. It stays unmerged until #427 has merged.

**PRs to `main` between #426 and the switch:** #599, or a small docs Chore in its place, gives the pass in `shadow`, and stays open until visit 2; #613 and #333 stay open too, and #650 is the armed PR of D-183 (D-195). Nothing else, and nobody touches the release PR #645.

**PRs into `epic/334`** from the claim of #426 until #389 closes: only the sync after #426, the PR of #389, and after that one the sync after #613. The sync after #636, #638 and #639 waits until #389 has closed.

**A revert of the landing is never synced into `epic/334`:** it would take the product out there.

## The merge queue

groundwork's `main` has a merge queue today (read 2026-12-29), and keeps it through #426 and up to the switch. **It never meets a result of the release App:**
- `rulesets/main.json` has no queue since #598, and wants branches up to date. `apply-settings` writes the whole ruleset in one PUT (`applyRulesets`), so Gate becomes required in the same moment in which the queue goes.
- Before that moment the queue asks for the three old checks, whatever Gate posts. #426 goes through it, and nothing has to after that.
- The way back (`{"requiredChecks":"old"}`) replaces only the checks: `main` stays strict and gets no queue back.
- Each lane that writes to `main` refuses to work while a queue is there (`readRules` in `lanes.mjs`).

So #389 needs nobody to test a queue, and the open point in the epic falls away. What follows for it: no PR may be queued or armed when the apply runs, but the PR of #650 (D-183, D-195), which an old check blocks; and from then on every PR has to be up to date before it merges.
**Only the live step shows:** that GitHub takes the queue out with that PUT. The `check` at the end of the same run fails if a `merge_queue` rule is left (`extra`), so a wrong answer cannot pass unseen. The drill imported its queue-free `main` instead.

## Visits and clicks

Counted from the pages, not clicked through. Opening a link counts as one.

| Before | Clicks | Now | Clicks |
|---|---|---|---|
| Landing | 15 | A look at two settings pages, the landing, `shadow` | 14 |
| #613 and `shadow` | 10 | | |
| `active` and a comment on #333 | 6 | The switch: `active`, two approvals, #613 | 15 |
| The switch | 23 | | |
| Helpers, four visits | 20 | The helpers in one visit, with #333 and, at its end, #638 and #639 | 21 |
| Release | 6 | The release: the lane, then the approval | 8 |
| The lane `release` | 4 | | |
| **10 visits** | **84** | **4 visits** | **58** |

No safe stop is lost: every step waits for the agent's answer, and says how things stand if the owner stops there and how to go back. When the lane `release` stays off, the release takes 7 clicks and the owner merges by hand.

**Who can do a click.** On the owner's word for the named steps (D-155) an agent can do all 58 in the browser of T3 Code that the owner has signed in to. Three things stay the owner's:
- **The judgement** behind an approval or a label: the landing with its two labels, the apply run, #613, #333, #638, #639, the release. The question names it as theirs.
- **GitHub's confirmation of identity** (password, passkey). It counts only in T3 Code's own browser, so it has to happen there.
- **A change of a setting** that the reading in the landing finds: one question for each.

Everything else in the runbooks an agent does with its own App. No agent App can set a label of the owner, approve for the owner, write a variable or read the settings of step 2 of the landing.

### Every click, asked again

| Step | Who can do it | Result |
|---|---|---|
| Read the App's permissions | Agent: `W gh api apps/wimdotgg-release --jq .permissions` (tried 2026-12-28: exactly the six) | Off the page |
| Read that the installation accepted them | Agent: the App posted checks in the drill with that one installation, which covers all repositories (#401) | Off the page |
| Read the environment `main` | Agent: branch rule by API (tried: only `main`). The names of secret and variable: record of #401; the first shadow sweep proves both work | Off the page |
| Read that `GATE_MODE` and `GATE_SWEEP_LANES` are absent | `GATE_MODE`: the owner sees the same list when they add it; the log of `gate` proves it for the landing. `GATE_SWEEP_LANES`: the log of the job `choose` prints its step environment | Off the page |
| Labels, approvals | Owner only: `labelActors`, CODEOWNERS | Stay |
| `GATE_MODE`, `GATE_SWEEP_LANES` | Owner only: the agent App has no Variables or Environments permission. `apply-settings` could write a declared variable, but each value would need a PR with approval and a run with approval | Stay |
| Comment `@dependabot rebase` on #333 | Not needed: an agent updates the PR (`gh pr update-branch`). Gate recomputes a clean update and leaves its commit out (#570, test "also under a clean base update") | Off the page |
| Approve `check` and `apply-settings` | Owner only: environment `admin` has one reviewer. An import file cannot replace it: it covers two rulesets, not the policy and the other settings, and takes more clicks | Stay |
| Compare the list of changes; read five bypass lists | Agent: `admin-run` prints the whole summary into its log. A green `check` has read every bypass list; the one of 2026-11-22 had 88 rows and 0 `unreadable` (`evidence/check-2026-11-22.txt`) | Off the page, kept under "If something goes wrong" |
| Close "Settings drift" | Agent: the report looks only at whether the issue is closed. The green `check` has compared the `unreadable` rows | Off the page |
| Approve #613, #333, #638, #639 | Owner only: `/scripts/gate/`, `/.github/`, and for #638 and #639 also `/scripts/lib/`, `/scripts/ci/`, `/scripts/agent/token*`, `/scripts/groundwork/` | Stay |
| Read Dependabot alerts, security updates, secret and push protection, and whether workflows may approve | No agent App: 403, `administration=read` (tried 2026-12-29 on the alerts). The admin App reads all of them in `check`, first in visit 1 of the switch, and the apply sets them | New in the landing visit, two pages, before the approval (D-183); no condition of it |
| Open the environment `main` from the list | The direct link saves a click: `settings/environments/32310914723/edit` | Off the page |
| Merge the release PR | The lane `release`, once named; agents never merge a release PR | Off the page |

**Joined:** `shadow` with the landing, after its merge, so AC7 of #426 holds. `active` with the switch. The four helpers in one visit, still one after the other (D-168). The lane `release` with the approval of the release: the owner names it after #427 has merged, so the hold is kept, and the first real release proves the lane.
**Not joined:** the landing and the switch, because the clean trial run lies between them, with the right pass for `epic/*` that is still to come. The helpers and the release, because #427 has to merge in between. The approval of #638 with that of #613: #638 waits for #599, which merges only in visit 2. The approval of #639 with that of #638: it rests on the merged #638. The approval of #639 with the release: #427 waits for #639, and that visit comes after the merge of #427.
