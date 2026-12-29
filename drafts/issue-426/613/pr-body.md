Closes #613

## Summary
- Problem: the sweep opens a Chore issue for a Dependabot PR (#405). When that PR is closed or replaced by a newer one, the issue stays open until a person closes it.
- Change: the lane `dependency` closes that issue, one per run and only when no open update waits for its issue. A comment gives the reason: PR merged (closed as completed) or closed without a merge (closed as not planned).
- Change: it closes only an issue that the release App opened, whose title and text are still exactly what the sweep writes, and on whose timeline no other account did anything but mention it. It keeps an issue that any open PR of this repository closes. An issue that a person wrote is never closed.
- Change: an answer of GitHub that misses a part or has the wrong type closes nothing.
- The lane stays off: nothing here sets `GATE_SWEEP_LANES`.
- Epic plan:

## Evidence
Tests are in `scripts/gate/lanes.test.mjs`. They run the real client against a recording stand-in for GitHub. "The first test" is "#405: the issue of a closed update is closed with its reason and once, and never when somebody else touched it".

| Criterion | Evidence (test name, command output, run link, screenshot link) |
|---|---|
| AC1 | The first test: after a merge one comment and `completed`, without a merge one comment and `not_planned`, nothing on the second run. An open PR keeps its issue. An open PR whose text closes the issue keeps it open; a plain mention, or the same number in another repository, does not. "#613: whatever moves or cannot be understood, before choose, before act or while the comment is written, closes no issue": 44 changes and malformed answers, 126 cases, among them such a PR that appears at each of the three moments. "#613: a closing that GitHub shows otherwise ends red, and a merge during the comment is told right by the next run" |
| AC2 | The first test: a changed title, a changed text and nine kinds of acts by another account keep the issue open, and the log says so; a mention, a cross-reference and a subscription do not. The table test: the same for an edit or an act while the comment is written |
| AC3 | The first test: a lost answer at each of the two writes gives one comment and a closed issue after the next run; a failed read of the timeline, the PRs or the issues closes nothing. The table test: comments that cannot be read lead to no write. "#613: an entry of the issue list that is not understood stops only this step, with one line, and the next sweep closes" |
| AC4 | The first test: `GATE_SWEEP_LANES` unset, empty, `dependencies` and `merge, update, sync` write nothing |

## Executed checks
- [x] Failing tests first: with only the test file changed, 5 of 37 fail in `lanes.test.mjs`
- [x] `node --test scripts/gate/lanes.test.mjs`: 37 of 37
- [x] Full suite, every `scripts/**/*.test.mjs`: 3,410 of 3,410 locally on Windows (1,679 and 1,720 side by side, `edit-guard.test.mjs` alone 11), on the tree of the draft; repeat on the live head
- [x] `choose` read-only on live PRs that are closed, with an invented issue of the release App: #14 and #330 (merged), #322 and #332 (closed without a merge), all with a deleted branch, are chosen; the open #333 is not
- [x] `git diff --check`: clean

## Unexecuted checks
- [ ] The closing on GitHub itself: no issue of the release App exists here before #389 names the lane `dependency`. The first update that is closed after that shows it

## Risk and rollback
- Risk: medium. A wrong match closes an issue that is still needed.
- Rollback: reopen the issue and revert this PR. The sweep does not close an issue again once another account has reopened it.

Known limits:
- A change of `dependency.majorApproval` changes the text that the sweep writes, so older issues count as edited and stay open.
- A change right after the comment keeps the issue open, but the comment already says that it was closed. A change while that last check reads, or right after it, is not seen, because GitHub has no conditional write for an issue.
- One unreadable answer stops the closing of every leftover issue in that run, not only of its own.

<!-- Only plan/E and epic/E PRs use this section; other PRs leave it empty. An empty section keeps the squash body empty. -->
## Release notes

## State  (checkpoint 1 · 2026-12-30 08:00 · claude-opus-5-6/claude-code · session author-session)
Done:        AC1 to AC4 built and tested; findings of four review rounds on the draft repaired
In progress: none
Next:        review of the closing step by another vendor from another session, then the owner's approval, merge on Gate
Proven:      AC1 to AC4 by the tests under Evidence
Unproven:    the closing on GitHub itself; the repair after the fourth round is reviewed with this PR
Rejected:    closing an issue that a person edited or linked by hand
Gotchas:     whoever points another PR at the old issue has to name that PR in it as PR #N; the issue then stays open
Open:        none

## Review log
- Kimi k3.1-pro, four rounds on the draft of this code, each FAIL, every finding repaired with a test that failed first: the open PRs, the issue and the comment are read again between the comment and the closing; the closing is read back with its reason; a malformed answer, also one entry of a list, closes nothing.
- <review of the live PR by another vendor, with the closing step as a whole>

---
Agent: claude-opus-5-6/claude-code · session author-session
