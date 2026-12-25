Closes #379

## Summary
- Problem: stage 3 has no closing evidence, `docs/spec.md` still words its repairs as coming changes, and a project with a glob hotspot gets no warning before its kit update.
- Change: the repair contracts read as present rules with their limits, `docs/adopt.md` and `docs/setup.md` cover glob hotspots, and `docs/overhaul/log.md` gets the stage 3 closing entry.
<!-- Only plan/E and epic/E PRs may fill the next line; other PRs leave it empty. -->
- Epic plan:

## Evidence
| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | #377 is closed as completed (2026-12-25T11:25:24Z, PR #476). This PR targets `epic/334`. #333 was last updated 2026-12-21T12:36:57Z, before that |
| AC2 | #333 is open, head `78a32fb75bd10c58f2e8b443d3c03a13011be023`, unchanged. Log answer 7 records it: “waits for #426, recovered in #389” |
| AC3 | `docs/spec.md`, `docs/adopt.md` (exact and prefix hotspot paths) and `docs/setup.md` (glob replacement). The Git Bash wording merged with #376. The log table gives failing-first and after-fix evidence for the nine Bugs; five failures were shown only locally, and the table says so |
| AC4 | Log entry "stage 3", answers 1 to 7 |
| AC5 | Happens after the merge: this session then closes issue 339 as completed. No release is affected |
| AC6 | #370 merged as ead3e32b and closed as completed on 2026-12-25T19:36:02Z; #338 closed as completed on 2026-12-25T19:36:37Z, stage 2 answers: entry "stage 2 closing" in `docs/overhaul/log.md`. The log entry records it |

## Executed checks
- [x] `git revert --no-edit` of the ten stage 3 commits in a throwaway clone at `f0bdd61d`: tree `288282c3`, equal to `6e9d371d`
- [x] `git grep -n GATE_MODE origin/epic/334 -- scripts .github`: no output, exit 1
- [x] `git diff --stat 6e9d371d f0bdd61d -- .github .claude`: only `.claude/settings.json`, 18 insertions
- [ ] `node --test "scripts/**/*.test.mjs"`: GAP_SUITE
- [ ] `git diff --check`: GAP_DIFFCHECK

## Unexecuted checks
- [ ] A live takeover and `release --decision`, the hooks inside Claude Code without credentials, macOS, a real kit update: this PR changes documents only; the log lists them as unproven
- [ ] Bypass actors, Actions permissions and policies: the agent cannot read them; the owner does at #389

## Risk and rollback
- Risk: medium. A false repair or #333 record could misdirect the later recovery.
- Rollback: revert this commit on `epic/334` and reopen issue 339 if its evidence was incomplete. Leave #333 open and blocked.

<!-- Only plan/E and epic/E PRs use this section; other PRs leave it empty. An empty section keeps the squash body empty. -->
## Release notes

## State  (checkpoint GAP_CHECKPOINT · GAP_TIME · claude-opus-5-6/claude-code · session GAP_SESSION)
Done:        GAP_DONE
In progress: GAP_IN_PROGRESS
Next:        GAP_NEXT
Proven:      GAP_PROVEN
Unproven:    GAP_UNPROVEN
Rejected:    GAP_REJECTED
Gotchas:     GAP_GOTCHAS
Open:        GAP_OPEN

## Review log
- Look at this diff: GAP_FINAL_REVIEW

---
Agent: claude-opus-5-6/claude-code · session GAP_SESSION
