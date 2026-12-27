# Drill run of #399 (AC6), after #396

Nothing for the owner. A reseed of the drill's `main` would need their approval, because `scripts/gate/`, `scripts/lib/` and `.github/` have an owner there. So this task's code runs from the branch `probe/399`, as #395 did. The branch gets no PR.

`R` below is `wimdotgg/groundwork-drill`: write it out in every command. No variable, alias or timeout in front of a command.

**Why two PRs.** On the drill's `main` the event judge posts first. For a PR it has judged, a sweep from `probe/399` ends with "the posted result still says the same" and skips `post`: green, and no proof that this task's code can post. Tried on 2026-12-27 with `dry.mjs`, reads only: #93, #95 and #101 all end that way. PR B conflicts with `main`, GitHub starts no signal for it, and the sweep has to post.

## What it needs from the drill as #396 leaves it
| Need | On 2026-12-27, 00:20Z |
|---|---|
| `main` runs Gate in `active`, with `gate-sweep.yml` startable by hand | yes, 991156d; its three Gate workflows and `config.json` equal `drill-399.diff` but for the four lines that let a branch start the sweep and check itself out |
| `main` requires `Gate` alone, `epic/*` requires `Gate (epic)` alone, both from App 15368 | **not yet**: the owner imports them in visit 3. Live are 30509851 (`main`) and 30426354 (`epic-branches`) with the old checks |
| No `drill-wrong-app` ruleset and no second ruleset of one name | read after visit 3 |
| `docs/drill-399/` does not exist | yes |
| The practice PRs of #396 closed (#97, #99, #101, #102) | not yet. Not required: the sweep judges them too and posts only what changed |

#401 may work in the drill at the same time. This drill runs before the setup PR S of #401 merges and before visit 2 of #401 (D-150). If #401 has already moved the rules to the release App (5796650), a result from App 15368 counts for nothing and this drill waits or runs before that step. The sweep also judges the open PRs of #401.

## Sessions
- S1: the session of #399. It pushes `probe/399`, starts the sweeps, reviews PR A. It cannot claim in the drill while it holds the PR of #399.
- S2: another top-level session, which claims A and B and pushes them. It is the session that did the drill tasks for p396-1 (D-150). Without S2 there is no review from another session.

## Steps
All from a clone of the drill, whose `origin` decides the repository.

1. S1 reads the state and stops when a row of the table differs:
   ```sh
   node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork-drill/commits/main --jq .sha
   node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork-drill/rulesets --jq '.[]|[.id,.name,.enforcement]|@tsv'
   node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork-drill/rulesets/ID --jq '.rules[]|select(.type=="required_status_checks").parameters'
   ```
2. S1 builds and pushes the probe, from the worktree of #399 (`PATCH` is the absolute path of `drill-399.diff`):
   ```sh
   git clone -q --branch issue/399 . .artifacts/issue-399/drill/live
   cd .artifacts/issue-399/drill/live
   git switch -c probe/399
   git remote set-url origin https://github.com/wimdotgg/groundwork-drill.git
   git apply --index PATCH
   node scripts/agent/token.mjs exec -- git commit -m "chore: probe Gate with the kit change of #399"
   git log -1 --format='%an %ae | %cn %ce'
   node scripts/agent/token.mjs exec -- git push origin probe/399
   ```
   Author and committer are the agent App, or stop before the push.
3. S2 creates both issues, claims A, adds `docs/drill-399/note.md` with the line `practice file a`, fills the PR body and marks it ready. Then the same for B with the line `practice file b`. Both branch from the same `main`; B is claimed before A merges.
   ```sh
   node scripts/agent/token.mjs exec -- gh issue create -R wimdotgg/groundwork-drill --type Chore --label size:S --title "chore: add the practice file of the kit change" --body-file issue-a.md
   node scripts/agent/token.mjs exec -- gh issue create -R wimdotgg/groundwork-drill --type Chore --label size:S --title "chore: add a practice file that conflicts" --body-file issue-b.md
   ```
4. A before its review: `Gate` from the event judge is `failure`. S1 tries the merge without `--auto`, because `--auto` would only arm it:
   ```sh
   node scripts/agent/token.mjs exec -- gh api "repos/wimdotgg/groundwork-drill/commits/HEAD_A/check-runs?per_page=100" --jq '.check_runs[]|select(.name=="Gate")|[.id,.app.id,.conclusion,.started_at,.output.title]|@tsv'
   node scripts/agent/token.mjs exec -- gh pr merge A -R wimdotgg/groundwork-drill --squash --match-head-commit HEAD_A
   ```
   Expected: refused. Take the exact command and message from the record of #396, step 21, if they differ.
5. Sweep 1:
   ```sh
   node scripts/agent/token.mjs exec -- gh workflow run gate-sweep.yml -R wimdotgg/groundwork-drill --ref probe/399
   node scripts/agent/token.mjs exec -- gh run list -R wimdotgg/groundwork-drill --workflow gate-sweep.yml --branch probe/399 --limit 1 --json databaseId,createdAt,headSha,status,conclusion,url
   node scripts/agent/token.mjs exec -- gh run view RUN -R wimdotgg/groundwork-drill --json jobs --jq '.jobs[]|[.name,.conclusion]|@tsv'
   ```
   The run appears some seconds after the start. Take only a run whose `createdAt` is later than the start of this sweep, never the one of an earlier sweep; none yet: list once more.
   Expected for A: `judge` green with "the posted result still says the same: refused", `post` skipped. This shows that the new code judges as the old one does, nothing more.
6. S1 reviews A. The first line of FILE is `Reviewer: MODEL/HARNESS · session SESSION_ID`. `Gate` turns to `success`.
   ```sh
   node scripts/agent/token.mjs exec -- gh pr review A -R wimdotgg/groundwork-drill --comment --body-file FILE
   ```
7. S1 enqueues A. It merges on `Gate` alone.
   ```sh
   node scripts/agent/token.mjs exec -- gh pr merge A -R wimdotgg/groundwork-drill --auto --squash
   ```
8. S2 pushes one more commit to B, a second line in the same file. B now conflicts with `main`: `mergeable` is `CONFLICTING`, and the new head has no run of `gate-signal`.
   ```sh
   node scripts/agent/token.mjs exec -- gh pr view B -R wimdotgg/groundwork-drill --json mergeable,headRefOid
   node scripts/agent/token.mjs exec -- gh run list -R wimdotgg/groundwork-drill --workflow gate-signal.yml --commit HEAD_B --json databaseId,event,conclusion
   ```
9. Sweep 2, as in step 5. Expected for B: `judge` hands over a refusal, **`post` is green**, and `HEAD_B` has `Gate` from App 15368 with `failure`. Its text says "has no Gate result and no run of the gate-signal workflow: GitHub starts none for a PR with conflicts". If `mergeable` was still unknown, `judge` says "one can still come": start the sweep again.
10. The merge of B is refused, as in step 4.
11. Clean up: S2 closes B and its issue and hands A over. S1 deletes the branch once the evidence is posted, from the clone of step 2.
   ```sh
   node scripts/agent/token.mjs exec -- gh pr close B -R wimdotgg/groundwork-drill
   node scripts/agent/token.mjs exec -- gh issue close ISSUE_B -R wimdotgg/groundwork-drill --reason "not planned"
   node scripts/agent/token.mjs exec -- node scripts/agent/release.mjs ISSUE_A --merged --session SESSION_ID
   node scripts/agent/token.mjs exec -- git push origin --delete probe/399
   ```
12. No GitHub write, from the root of the worktree of #399 and not from the drill clone: `node .artifacts/issue-399/proof2/run.mjs changed`. In an updated project Gate stays off.

Between steps wait for the event or the run once; no polling loop.

## Evidence for the PR of #399
Drill `main` and `probe/399` commits; both sweep runs; for A the refusal, the review, the pass, the refused and the real merge; for B the head, the green `post`, the check with its App and text, the refused merge. One sentence says that the code came from `probe/399`.

## Not proven by it
- The event judge (`gate.yml`) with this task's code on a default branch. The only Gate line this task changes for a live run is `config: config ?? await loadConfig(...)` in `scripts/gate/main.mjs`; the sweep passes no `config`, so it runs the same fallback. #389 runs both on `main`.
- The keeper key: the drill posts with `GITHUB_TOKEN`.
- A pass posted by this task's code: the pass of A comes from the event judge on the drill's `main`.

**If the overseer wants it on the drill's `main` instead:** one reseed PR and one approval by the owner, as in visit 1 of #396.
