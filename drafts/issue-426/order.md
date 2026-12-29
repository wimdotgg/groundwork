# Order: #426, #389, #613, #427

> 2026-12-28, D-172: #613 moves behind the switch and becomes its first proof on `main`. The issues and links say so since that day (`issue-texts.md`).

| Task | Needs from before | Gives to the next |
|---|---|---|
| #426 landing | Every task before it closed: stages 5 and 6A, #620, #425. A practice PR with the final tree that passed CodeQL. No other PR open into `epic/334` | `LANDING_SHA`, the sync, `GATE_MODE` = `shadow` (the owner, in the same visit) |
| #389 switch, claimed right after the sync | In `shadow`, with the App's key: a right pass and a right refusal, for `main` and for `epic/*` (`389/claim-notes.md`, 3). The PR of #613 open and ready before that; #333 updated, linked and reviewed | Gate decides; its PR merges on `Gate (epic)`; the task stays open |
| #613, another session | #426 merged. Claimed beside #389, ready before the clean sweep in `shadow` | The first merge to `main` on Gate alone, then a sync into `epic/334` |
| #389, the rest | #613 merged | Lanes `merge`, `update`, `sync`, `dependency` on, or named as off; the task closes |
| #636, a Bug on `main` (D-180), another session | #389 has switched, #613 has merged. No protected path, so no approval of the owner | Merged and synced into `epic/334` before the work on #427, the sync after #389 has closed |
| #427 closing | #389 closed, #613 and #636 synced | Its PR merges, "release may go", the owner names `release` and approves the release PR. After it comes #397, before stage 6C (D-171) |

**Release hold.** The merge of #426 opens a release PR by itself, and every later merge to `main` renews it. No rule stops the owner from merging it early; the page says so. It stays unmerged until #427 has merged.

**PRs to `main` between #426 and the switch:** #599, or a small docs Chore in its place, gives the pass in `shadow` and stays open until visit 2; #613 and #333 stay open too. Nothing else.

**PRs into `epic/334`** from the claim of #426 until #389 closes: only the sync after #426, the PR of #389, and after that one the sync after #613. The sync after #636 waits until #389 has closed.

**A revert of the landing is never synced into `epic/334`:** it would take the product out there.

## The merge queue

groundwork's `main` has a merge queue today (read 2026-12-28), and keeps it through #426 and up to the switch. **It never meets a result of the release App:**
- `rulesets/main.json` has no queue since #598, and wants branches up to date. `apply-settings` writes the whole ruleset in one PUT (`applyRulesets`), so Gate becomes required in the same moment in which the queue goes.
- Before that moment the queue asks for the three old checks, whatever Gate posts. #426 goes through it, and nothing has to after that.
- The way back (`{"requiredChecks":"old"}`) replaces only the checks: `main` stays strict and gets no queue back.
- Each lane that writes to `main` refuses to work while a queue is there (`readRules` in `lanes.mjs`).

So #389 needs nobody to test a queue, and the open point in the epic falls away. What follows for it: no PR may be armed or queued when the apply runs, and from then on every PR has to be up to date before it merges.
**Only the live step shows:** that GitHub takes the queue out with that PUT. The `check` at the end of the same run fails if a `merge_queue` rule is left (`extra`), so a wrong answer cannot pass unseen. The drill imported its queue-free `main` instead.

## Visits and clicks

Counted from the pages, not clicked through. Opening a link counts as one.

| Before | Clicks | Now | Clicks |
|---|---|---|---|
| Landing | 15 | Landing, and at its end `shadow` | 12 |
| #613 and `shadow` | 10 | | |
| `active` and a comment on #333 | 6 | The switch: `active`, two approvals, #613 | 15 |
| The switch | 23 | | |
| Helpers, four visits | 20 | The helpers in one visit, with #333 | 14 |
| Release | 6 | The release: the lane, then the approval | 9 |
| The lane `release` | 4 | | |
| **10 visits** | **84** | **4 visits** | **50** |

No safe stop is lost: every step waits for the agent's answer, and says how things stand if the owner stops there and how to go back. When the lane `release` stays off, the release takes 7 clicks and the owner merges by hand.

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
| Approve #613, #333 | Owner only: `/scripts/gate/`, `/.github/` | Stay |
| Merge the release PR | The lane `release`, once named; agents never merge a release PR | Off the page |

**Joined:** `shadow` with the landing, after its merge, so AC7 of #426 holds. `active` with the switch. The four helpers in one visit, still one after the other (D-168). The lane `release` with the approval of the release: the owner names it after #427 has merged, so the hold is kept, and the first real release proves the lane.
**Not joined:** the landing and the switch, because a clean trial run and the review of #613 lie between them. The helpers and the release, because #427 has to merge in between.
