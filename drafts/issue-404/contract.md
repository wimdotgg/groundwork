CHECKPOINT s5-3: contract of #404 (paused after this; no code, no child, no claim, no GitHub write)

**Decisions I need, with my recommendation**
1. Size: about 600 lines for all of #404, so it does not fit. Update, merge, switches, workflow and ruleset: about 395. Sync lane: about 160. The fix in point 2: about 40. #405 (estimated 330) has about 70 free, #406 (360) about 40, so neither can take the sync lane. I recommend one new place for "sync lane + point 2" (about 200). Without a place, AC4 and the sync part of E6 cannot be met inside the limits.
2. A sync costs the owner a second approval today. I ran `findCleanUpdates` (s4b-6's `drafts/check`) on a scratch repository: after `sync/E` is merged into `epic/E` it stops with "its second parent is not on the base branch". A direct merge of `main` passes. GitHub kept the approval in the drill (#57, sync PR #74), but Gate will refuse it, and the second-agent review too. #569's Touches leave out `clean-update.mjs`. Fix: accept a second parent that is itself a recomputed clean merge of `main` into an earlier commit of the branch. Needed before any landing that synced after approval, also without a sweep.
3. Children into `epic/E`: I leave them out of update and merge. Their merge must be followed by `release --merged`, which the keeper cannot do; `gw status` already prints that command.
4. For the #401 sitting (A8), please add four checks: does the keeper need Workflows write to update or merge a PR that carries `.github/workflows` changes (from memory yes, not verified; #401 AC6 grants only Checks write and Actions read); does an empty squash message stay empty through the API; does `require_extra_approval_for_unattributed_changes` react to a keeper update; does the approval survive a keeper update. Until proven, the sweep skips PRs with workflow changes and says so.

**Lanes** (`GATE_SWEEP_LANES` in environment `main`; unset, empty or unknown enables nothing; `GATE_MODE` must be `active`, in `shadow` it only prints what it would do)
- `update`: oldest eligible PR to `main` that is behind; `update-branch` with `expected_head_sha`. Never for head `epic/N`.
- `merge`: oldest eligible PR to `main` that is current; squash with `sha` = judged head, title `<title> (#N)`, body empty or the landing's Release notes.
- `sync`: landing (`epic/N` to `main`, whatever type #N has) that is eligible but behind: branch `sync/N`, merge `main` in, open the PR; a later run merges it as a merge commit after `Gate (epic)`.
- `dependency` is #405, `release` is #406. Here both PR kinds are always skipped, so D-98 holds.
- Eligible: open, not draft, trusted author, branch in this repository, posted `Gate` pass by the keeper on this head, and a fresh judgement in this run that also passes. That judgement carries the #569 rule, protected paths, the second-agent review and, for a landing, "no open task". Outsider commits in a trusted PR still need the owner, through Gate.
- Per run: at most one merge, one update and one sync step. With A7 failed: only the oldest PR, the next one after its merge.

**Right before a write**
Two jobs, as in Gate: one judges without the keeper key, one writes and runs no Git. The writer reads again: PR state, head, base, title and body hash, draft, all reviews, all check runs, base change, posted Gate, `behind_by`, `mergeable`. It compares a hash of these with what was judged; any difference or unread fact means skip. `merge` also needs the live rules of `main`: Gate from the keeper, strict, no queue. So before #408, or with A8 failed, that lane stays read-only.

**Two runs, or a cut-off**
One non-cancelling concurrency group for the lanes. A session that acts at the same time loses or wins on the SHA in the request. No stored state: the next run reads GitHub again. `sync/N` is continued only when it is the Epic's tip or a merge of exactly that tip with a `main` commit; anything else is someone's work and is left alone.

**Unexpected answer**
Every write is read back (merged, by this head; new head has parents old head and base). If that fails, no further write in the run, the run is red, and one keeper comment on the PR names the cause and `say: continue #N`. That PR is skipped until its head changes. A failed read never leads to a write. Conflicts use the same comment.

**Never**
Force, rebase, direct push to `main` or `epic/*`, branch deletion, approval, arming auto-merge, a merge with a red, pending or missing check, use of `GITHUB_TOKEN` for writes.

**Known limits**
An issue edit in the seconds between judge and write is not seen. One merge an hour, so this finishes forgotten work and does not replace an open session.

**Files** (core): new `lanes.mjs` and its test, `gate-sweep.yml`, `rulesets/main.json`, small exports in `post.mjs`. `sweep.mjs` stays as s4b-6 has it. Spec sentences and log entry go in the PR text (D-37).
Proof planned: recording client for every write; all lanes off gives zero writes; each read and each write answer false, missing or failing gives no merge.
Not proven: line numbers are estimates; the drafts below me will be rebuilt.
