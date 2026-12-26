# #427: at the claim

## Read again
- #389 closed, with every lane named as on or off. #426, the syncs and #613 closed.
- `Log entry` texts in the PRs of #389, #401 (A15 and A18 apart) and #421 to #425. #420 is not planned: nothing from there. #343 closed as completed.
- `docs/setup.md`: the issue and `drafts/issue-424/setup-225.md` name line 225. At db512a5 the paragraph on the first update stands at line 265 ("A project's first update to a release that ships ..."). Find it by its text.
- `docs/setup.md:235` says "On this repository you do this in #389." Correct it here: "On `groundwork`, steps 1 to 3 were done in visit 1 of #401 and step 4 in #389."
- Three instructions for updates: copy `scripts/kit-update.mjs` first (D-83, also for `scripts/gate/` and the old tests), add the CODEOWNERS lines that the update prints (#399), rulesets held back until Gate has passed a PR (#564, #578).
- The release PR: written by the release App, renewed after the last merge to `main`, version, and which commits it names. It contains `LANDING_SHA`.

## Order at the end
1. PR of #427 merges into `epic/334`. Close #344 as completed. #427 stays open: **do not run `release --merged` yet**.
2. Prove #399 at the commit that will be released: `git grep -n -e "workflows/gate.yml" -e "allow-deletions" origin/main -- scripts/kit-update.mjs` finds both. `scripts/gate/` alone proves nothing.
3. Fill `shared/owner-steps/427-release.md`: link, version, name of the merge button (queue: "Merge when ready"; without a queue: read it on the page). Write "release may go".
4. The owner merges. `W gh release view TAG --json tagName,isDraft,isPrerelease,publishedAt`; `git merge-base --is-ancestor LANDING_SHA TAG`.
5. **Release text,** by the agent: `W gh release view TAG --json body --jq .body` into a file, append the three instructions word for word as in `docs/setup.md` under `## Before you update`, then `W gh release edit TAG --notes-file FILE`. That command replaces the whole text, so the old one must be in the file. Read back: old text and new part there; tag, commit and author unchanged. Allowed: `../evidence/release-edit.txt`. If GitHub refuses: stop, the owner pastes the part on the release page (**Edit** → **Update release**).
6. The lane `release`, below. Then `release 427 --merged`, and #428 is unblocked.

## The lane `release`

#389 switches on `merge`, `update`, `sync` and `dependency` and names `release` as off. It joins `GATE_SWEEP_LANES` here, last, by the **owner** (environment `main`; no agent can write it).

**Before, all of it read back by the agent:**
- The release with `LANDING_SHA` is published (step 4). The owner merged that one by hand.
- A10 passed (#401) and the lane passed its drill (#408). If not, `release` stays off with that reason and releases stay with the owner.
- The live `main` ruleset has no `merge_queue` rule and `strict_required_status_checks_policy` is `true`: `W gh api repos/wimdotgg/groundwork/rulesets/27449099`. With a queue, `BEHIND` never shows and the merge is refused.
- `release-sweep.yml` (#406) is on `main`, and `GATE_MODE` is `active`: a new `Gate` check of App 5796650 on an open PR shows it.
- No release PR is open: `W gh pr list --state open --json number,headRefName,author`. If one is, tell the owner first: with their approval on it, the lane may merge it in the same hour.

**Read-back after the owner's change:** `W gh workflow run release-sweep.yml --ref main`, then the run. Job `lane` passes on `release` and job `release` starts, where it was skipped before. Without a release PR it writes nothing: no merge, no tag. Link the run in the log. The first real merge by the App is the next release; note its PR, tag and actor on #427 or, when that is closed, in the closing record of #440.

**Off:** the owner takes `release` out, or deletes the variable when nothing else is in it. The next run skips job `release`; read that back in the same way. A run that has started finishes. Releases then go by hand again. All lanes off at once: delete `GATE_MODE`, but Gate then stops answering, so only with the way back of #389.

## Way back
Before the owner's merge: nothing is out; correct through a PR. After it: tags are protected against change and deletion. A wrong release is followed by a fixed one; tell projects not to update to it. `conversion` (#428) stays blocked meanwhile.

## Gaps
- **[GAP]** Version: 0.12.0 follows from `release-please-config.json`; no release PR exists yet.
- **[GAP]** The first real release PR under Gate: refused without the owner and passed with the owner alone. #401 proves it in the drill.
- **[GAP]** The merge button after #389.
- **[GAP]** An edit of a release text by the agent App has not been tried. Permission and rules allow it.
- **[GAP]** The release lane: #406 is a draft. Workflow, minute 47, job names and conditions above come from `drafts/issue-406/b2-change.diff` and must be read again on `main`. A10 and the drill have not run.
- **[GAP]** Whether AC9 holds the closing of #427 back when A10 failed: by its text it does not, "off with the reason" is enough.
- **[GAP]** The evidence for AC1 to AC5 comes from tasks that are still open; none of it is written here.
