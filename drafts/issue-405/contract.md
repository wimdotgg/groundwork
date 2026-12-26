# Contract #405: the lane `dependency`

Base: epic 632827a + #395 (PR #608) + sweep drafts 1a to 5b (scratch commit 272bb07). Lane is off until #408; nothing acts on a Dependabot PR before #426 (D-98).

## Who does what
| Case | Lane alone | Needs first | Owner |
|---|---|---|---|
| PR by `dependabot[bot]`, open, no draft, base `main`, branch in this repository, no closing reference | creates one Chore issue, puts `Closes #N` on top of the PR body; one PR per run | every commit proven to be Dependabot's (#570 rule, `loadCommitFacts` + `dependabotCommitsAreTrusted`) | nothing |
| the same, linked, current with `main` | squash merge | Gate `passed` from the keeper on this head and a fresh pass of the judge, which includes the second agent's review of this head | `.github/` and other protected files |
| the same, linked, behind | `update-branch`, one at a time with the lane `update` | as above | as above |
| major or unreadable update | the same steps | the same, review included | approval while `dependency.majorApproval` is `on` (Gate asks) |
| conflict with `main` | one stop comment | | Dependabot rebuilds an unedited branch itself; else the owner comments `@dependabot recreate` |
| touches `.github/workflows/` | the issue only; merge and update are skipped, the log says `waits for #401` | | |

## Rules
1. Token: every write uses the keeper token in `act`; every read the built-in token. `choose` writes nothing. New grant for the job's token: `permission-issues: write` (the release App already holds it, `release-please.yml`). Writes: `POST issues`, `PATCH pulls/N` with only `body`, and the two existing PUTs. Never a commit, a review, a label on the PR, a title.
2. Head: as the other lanes: the step carries head SHA and digest, `act` reads all again and writes nothing when they differ.
3. A Dependabot PR is taken only when `dependency` is named, whatever `merge` and `update` say, and `dependency` alone takes no other PR. Merge and update of a run stay one each, over both kinds.
4. Linked = exactly one closing reference (`findClosingRefs`), in this repository, to an open issue of type Chore, written by a trusted author or by the keeper. More, or another one: skipped with the reason; the lane never adds a second reference. The body holds text of strangers (release notes), so a reference there proves nothing by itself.
5. Idempotent: the issue holds the marker `dependency-pr-N`. Before a creation, the issues of the keeper (`creator`, state `all`, author checked again) are searched for it: found open = only link, found closed = skipped with "issue #M is closed". A failed or lost write leaves no stop comment, ends red, and the next run goes on from what is there. Dependabot rewrites the body on a rebase, so linking again is normal.
6. The issue has no text from outside: PR number, class at opening, the review and approval path. It passes `validateTaskBody` as a Chore, has type `Chore`, label `size:S`, title `build(deps): take the update of PR #N`.
7. The new body is `Closes #M`, blank line, old body, cut at 65,535 characters; on top, because an unclosed comment or fence of the old text would hide it below.
8. Trust: the keeper stays no trusted issue author in general, so `next` never offers these issues. `pr-metadata` accepts an issue opened by the keeper App only on a PR whose every commit is proven to be Dependabot's (#570: author, verified signature, pusher), never on the login alone. The same text in an issue by a person or the agent App gains nothing, and an update that somebody pushed to loses the exception. The inbox leaves a keeper issue out of the reports while an open PR closes it.
9. Refused `Gate`: the reason names every `WHAT:` of the posted summary, so the missing review or check is named.
11. Leftovers (overseer, 2026-12-26): when the PR of a keeper issue is closed or replaced, the lane closes that issue with a comment naming the reason. Only when nobody else touched it: title and body are still exactly what the keeper writes, and no comment, label, assignment, reopening or other act by another account is in its timeline. Else it stays open and the inbox lists it.
10. `review-queue`: commits that Gate recomputed as clean updates are left out before authorship and trailers are judged (`withoutUpdates` of judge.mjs, shared). Optional `--session ID` leaves out PRs whose footer names that session.

## What an outsider could try
- Another bot, or a fork with a `dependabot/` branch: author login or head repository differs, `no lane takes its kind or author` or `another repository`.
- A commit pushed to Dependabot's branch, e-mail forged or squash-signed: not proven, so no issue; Gate judges an ordinary PR and refuses.
- `Closes #7` in release notes: rule 4. An issue by a stranger with the marker: author is checked.
- A title or body edit between judging and writing: digest.
- A body edit by Dependabot between the last read and the PATCH: overwritten with the older text. Title, table and trailer then disagree, which Gate takes as major. Known limit.

Decided: Open question 2 as recommended (D-135). Text of an update is outside text: the issue leaves it out.
