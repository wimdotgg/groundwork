# Text for issue #427

Live body read on 2026-12-26 (last changed 15:36:40Z). It names the lane `release` nowhere. For the overseer to post; then `plan-lint 334` once.

**1. New line at the end of `## Acceptance criteria`:**

- [ ] AC9 After the release of AC8 is published, the owner adds `release` to `GATE_SWEEP_LANES` in environment `main`, and one run of `release-sweep.yml` on `main` with the lane on is linked; or the lane is named as off with the reason. Before the change it is read back that the live `main` ruleset has no merge queue and requires branches to be up to date.

**2. `## Verification plan`, line AC8:** replace its last sentence, "Then run `node scripts/agent/token.mjs exec -- node scripts/agent/release.mjs 427 --merged --session SESSION_ID`, close #427 as completed if it remains open, and verify #428 is unblocked.", by:

Leave #427 open and #428 blocked until AC9; AC9 performs the handover and closure after the lane read-back or the off decision.

**New line after it:**

AC9: Require the release of AC8 published and run `node scripts/agent/token.mjs exec -- gh api repos/wimdotgg/groundwork/rulesets/27449099`. If A10 (#401) or the lane drill (#408) has not passed, or the ruleset has a `merge_queue` rule or lacks `strict_required_status_checks_policy` `true`, record `release` as off with the reason and evidence and make no owner change. Otherwise, after the owner adds `release`, run `node scripts/agent/token.mjs exec -- gh workflow run release-sweep.yml --ref main`; require that its job `release` started and, without an open release PR, wrote nothing. Then run `node scripts/agent/token.mjs exec -- node scripts/agent/release.mjs 427 --merged --session SESSION_ID`, close #427 as completed if it remains open, and verify #428 is unblocked.

**3. Note at the end of `## Context`:**

**Added 2026-12-26, the lane `release`** (coordinating session, under the owner's delegation)
- #389 switches on `merge`, `update`, `sync` and `dependency`. `release` is added here, last, because no release may go out before this task has merged. AC9 is new.
- Order: this PR merges; the owner merges the held release PR by hand; the release is published; the owner adds `release`; the agent reads one run back; this issue closes. `release 427 --merged` moved from the verification of AC8 to that of AC9. Old last sentence of AC8 there: "Then run `node scripts/agent/token.mjs exec -- node scripts/agent/release.mjs 427 --merged --session SESSION_ID`, close #427 as completed if it remains open, and verify #428 is unblocked."
- When probe A10 (#401) or the drill of the lane (#408) failed, the lane stays off with that reason, and the owner goes on merging releases.
- The lane merges only a release PR that the owner approved on its current head and that Gate passed (#406).
- Way off: the owner takes `release` out of `GATE_SWEEP_LANES`. A published release stays.
- The owner's steps: `shared/owner-steps/427-release.md` in the papers of #427.

**Added 2026-12-26, the update instructions** (coordinating session, under the owner's delegation)
- The squash of the landing carries only its title, so the release text cannot hold them by itself. `docs/setup.md` carries the three steps: copy the new `scripts/kit-update.mjs` first (D-83), add the CODEOWNERS lines that the update prints (#399), rulesets stay back until Gate has passed a PR (#564, #578).
- After the publication the agent appends the same words to the text of the release with `gh release edit` through the wrapper. It changes neither tag nor commit.
