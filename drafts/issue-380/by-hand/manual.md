# After the approvals: by hand (D-57)

`visit.mjs run` is not used. Read-only tools: `visit.mjs check`, `r2/read.mjs LABEL PR...`, `r2/sha.mjs LABEL SHA|merge_group:PR`.
W = node scripts/agent/token.mjs exec --   REPO = wimdotgg/groundwork-drill   DRILL = .artifacts/drill

## Rules for every step
- One line = one write. After it: read until the awaited thing is there and every check on the head is finished, save the reading under the label, then the next line.
- Compare check IDs with the reading before. New IDs prove the rerun; time does not.
- A write that timed out: read first. If it landed, go on with its reading. If not, do it once more.
- Limits: signal or Gate 5 minutes, checks 10, a merge 15. Not there by then, or refused: save the reading, write down the outcome, STOP and think before the next write. Only 12b expects an absence.
- After each line marked [A]: note for 55 and 57 "alive" (review APPROVED) or "void" (DISMISSED), and the review's commit_id. A later reading without a living approval is marked "without approval" in the record, with what it leaves unproven.
- Local Git work in DRILL (fetch, switch, merge, commit) is no write; a push is.

## Steps
0.   Read `check`: three approvals on 576ca39e, 94c00b7f, be983193. Save `h0` of 53 55 57 66 71. One missing: stop, tell the coordinating session.
1.   Merge 53: `gh pr merge 53 --repo REPO --auto --squash`. Wait MERGED. `h1` of 53 55 57. Fetch main.
2a.  Push probe/380-gate-epic (origin/main merged in). `h2a` by SHA.
2b.  Create its PR into epic/21. Wait for checks. `h2b`.
2c.  Push probe/380-no-signal (from origin/main, signal.yml removed). `h2c` by SHA.
2d.  Create its PR into main. Note the time. `h2d`.
3.   Comment review on 55. Wait for signal (pull_request_review) and Gate on its head. `h3`.
4.   Base of 55 -> probe/380-base. Wait for new PR metadata and pr-size. `h4`. [A]
5.   Base of 55 -> main. Same wait. `h5`. [A]
6.   Comment review on 57. Wait for signal and Gate. `h6`.
7.   Push probe/380-update (origin/main merged in). Wait for new Check, CodeQL, PR metadata, pr-size, Gate. `h7`. [A]
8.   Merge 66: `--auto --squash`. Read signal merge_group and Gate on the group commit: `sha.mjs h8-group merge_group:66`. Wait MERGED. `h8`. Fetch main.
9a.  Push probe/380-sync (from origin/probe/380-update, origin/main merged in). `h9a` by SHA.
9b.  Create the PR into probe/380-update. `h9b`.
9c.  Merge it: `gh pr merge N --repo REPO --merge`. Wait for the new head of 57 and its checks. `h9c` of 57 and N. [A]
10.  Merge 71: `--auto --squash`. Wait MERGED. `h10` of 57 55 71. Fetch main.
11.  Order: 55 alive after step 5 -> A, then B. 55 void -> B, then A.
 A1. Base of 57 -> probe/380-base. Wait as in 4. `h11a1`. [A]
 A2. Base of 57 -> main. Same wait. `h11a2`. [A]
 B.  Which approval is alive now?
     57 alive -> B3 on 57.
     only 55 alive -> B1, then look again.
     none -> no push. Record AC7 as unproven; #485 treats commit_id as no proof.
 B1. Push issue/54 with a clean merge of origin/main~1. Wait as in 7. `h11b1`. [A]
     55 alive -> B3 on 55. 55 void -> no hidden edit; record "a clean pushed merge voided it" and AC7 unproven.
 B3. Local: merge --no-ff --no-commit origin/main, add one line (57: docs/probe-380-update.md; 55: a comment line in .github/workflows/failure-alert.yml), git add, commit --no-edit. Check before the push: the diff between `git merge-tree --write-tree HEAD^1 HEAD^2` and HEAD is exactly that file. Then push. Wait as in 7. `h11b3`. [A]
12a. No write. Gate on the epic PR: `h12a`.
12b. No write, at least 5 minutes after 2d: no signal run, no Gate on the no-signal PR. `h12b`.
13.  Both records are written and committed first. Then one close per line, each read back: PR 55, PR 57, epic PR, no-signal PR, issue 54, issue 56. `h13` lists what is still open. 52, 65 and 70 close with their merges; check them.
