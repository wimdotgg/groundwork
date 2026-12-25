# V2 findings: agent scripts, dff2bcf

Verdict: pass. No finding blocks closing the stage. F1 to F3 are worth a small repair before #379.
Everything was run with `V2/probe.mjs` (real modules, fixture client) unless marked "read".

## F1, medium: a State field that mentions the released marker gives the live claim away
- Where: `scripts/lib/issue-model.mjs:539`, `scripts/agent/claim.mjs:102`, `:136`, `:187`, `scripts/agent/release.mjs:86`. `hasMarker` (`scripts/lib/markdown.mjs:417`) is a raw substring search. `scripts/agent/checkpoint.mjs:52` lets the field through; #377 AC6 names a marker in backticks as allowed.
- Input: `checkpoint` with Gotchas holding `<!-- groundwork:released -->` in backticks. Separately, the same mention on a draft PR held by s0 with an agent comment from this minute.
- Actual: `checkpoint` accepts the field and the new body counts as released. `leaseState` gives `{ expired: false, released: true }`. `claim 87` by s1 exits 0 with mode `takeover`, moves the ref and patches the PR body. The holder can also claim a second task, because the held-draft check skips "released" PRs. `release --decision` answers `changed: false` without placing the marker.
- Expected: spec 6.4, a takeover needs an expired lease or the marker that `release` places above the footer break.
- Age: the substring search is older than the stage. #377 moved the footer to visible text and declared the triggering input valid, but left the marker on raw text.
- Smallest repair: count `released` only as a whole line outside fences, in every reader above. A refusal in `checkpoint` alone leaves hand-edited bodies open.
- Blocks: no. Belongs: repair before #379.

## F2, medium: claim does not follow the new footer rule
- Where: `scripts/agent/claim.mjs:102-104`, `:136`, `:232`.
- Input: draft PR #5 for #87 with two visible footers, s0 then s1, fresh lease, caller s1. The old parser took the last footer, s1 (read).
- Actual A: `claim 87` exits 3 with `issue/87 is held by another session`: no session named, no next step. `checkpoint` on the same body names the two footers and the repair command.
- Actual B: `claim 88` exits 0 and opens PR #6. With one footer it exits 1, `session s1 already holds draft PR #5; finish or release it first`. The one-task limit is skipped.
- Expected: #377 AC7 (the refusal says which case it is and the next step; its verification plan lists `claim` as a reader) and `limits.tasksPerWorker`.
- Smallest repair: for A, return `footerRefusal` when the open PR's footer does not parse and the PR is no takeover candidate. For B, refuse the second claim when an unreleased agent draft has an unreadable footer that names this session.
- Blocks: no. Belongs: repair before #379. PR #476 left `claim.mjs` out of scope.

## F3, low: an unreadable footer lets a session's own review clear the queue
- Where: `scripts/agent/review-queue.mjs:63-68`.
- Input: ready PR with two visible footers (s0, then s1) and one review on the current head by `Reviewer: a/b · session s1`.
- Actual: `review` is empty. With the single footer s1 the PR stays listed. `PR metadata` does not check the session footer (read), so it does not report this either.
- Expected: spec 13, a PR leaves the queue on another session's review. A footer-less PR counting any reviewer is tested behaviour (`review-queue.test.mjs:72`); #377 moved bodies that used to name a session into that case.
- Smallest repair: keep an agent-account PR listed when its footer is unreadable, and print `footerRefusal`.
- Blocks: no. Belongs: with F2.

## F4, low: next steps on plan/E, sync/E and landing PRs that cannot be carried out
- Where: `scripts/agent/resolve-thread.mjs:49`, `:71`, `:72`, `scripts/lib/issue-model.mjs:248`.
- a) `sync/50` into `main`: `retarget with gh pr edit 7 --base epic/50`. `.claude/settings.json:17` denies bare `gh`, so the command fails as printed. `scripts/ci/pr-metadata.mjs:592` and `:815` print the same form (read).
- b) Two footers on `plan/50`: `keep the footer of the session named in the newest claim or takeover comment on the PR`. Only `claim` posts those comments, for `issue/N` only (read), so these PRs have none. #467 admitted the heads, #377 wrote the text.
- c) Footer s0, caller s1 on `sync/50`: exit 3, `PR #7 footer names session s0, not s1`, no next step. `claim` cannot take these PRs over (read), so once the opening session has ended the message leads nowhere.
- Expected: the owner's principle that a refusal guides to a next step.
- Smallest repair: put the wrapper in (a); word (b) and (c) separately for heads other than `issue/N`.
- Blocks: no. Belongs: (a) and (b) before #379; (c) needs a decision on who may adopt such a PR.

## F5, low: a hotspot held by a landing skips a p0 hotfix without a next step
- Where: `scripts/agent/next.mjs:235-238`.
- Input: `chooseNext` with one ranked task on base `main` that touches `src/core`, and landing PR #55 from `epic/50` holding that hotspot. `chooseNext` has no exemption for a p0 (read).
- Actual: `next: null`, `hotspot core is held by PR #55`. The landing opens as a draft before the children merge (spec 7.1 step 4), so this can last most of the Epic.
- Expected: the hold follows spec 6.2 ("it holds it for every other task"). Only the next step is missing; `claim N` does not check hotspots.
- Smallest repair: name that way out in the reason. Exempting p0 would change the spec.
- Blocks: no. Belongs: a later task or an accepted limit.

## F6, nit: one unreadable footer, two exit codes
- Where: `scripts/agent/release.mjs:76`.
- Input: two footers. `release --decision` exits 3 with `session: null`; `checkpoint` and `resolve-thread` exit 1; `resume` exits 1 (read).
- Expected: spec 13, exit 3 when the footer names another session. The exit code is older than the stage; #377 changed only the message.
- Smallest repair: `EXIT_REFUSED` when `holder === null`. Belongs: with F2.

## Clean
- `token.mjs`: the skip needs exactly the hook's four arguments (read). Client ID alone, key alone and neither all count as missing, as spec 13 says. The existing tests for broken credentials and near-miss commands pass. Both hook commands match the shape. No explicit command that can be skipped was found.
- `review-queue` compares with the repository's own `default_branch` and needs no `epic/*` (read).
- `next`: only children of the landing's own Epic are exempt, takeovers included; fork landings hold (existing tests).
- `release --merged` for children and landings: no contradiction with 7.1 found (read).
- The seven test files in scope: 186 pass, 0 fail.

## Not covered
- The hooks inside a live Claude Code session; macOS and Linux credential sources.
- Running `kit-update`.
- Slow inputs to `parseFooter`. The stale `parseFooter` spec row is already left to #379.
- `V2/in.json` is a leftover scratch input of the probe.
