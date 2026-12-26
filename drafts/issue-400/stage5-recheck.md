# Stage 5 tasks against `epic/334` at db512a58 (AC6 of #400)

Read 2026-12-26, about 20:05Z. Method: every live issue and its blockers read; the saved drafts of #399, #594, #404, #598, #601, #590, #405 and #406 applied one after the other in a clone of db512a58. Sizes are counted from those diffs. The drafts of #401 are records, not code. Touches were compared pairwise across the open tasks: with the corrections below no two unlinked tasks share a file.

Open tasks of the stage: #401, #404, #405, #406, #408, #590, #594 (under #343), #598 (under #338), #601. #613 is outside the stage and blocks #389; it is listed because it changes the same lane.

## Wrong, with the correction

**#401**
- Size, now "about 250 changed lines in 2 files": `about 380 changed lines in 2 files` (219 and 161 lines in the drafts, already named in its note of D-127). Shorten when the PR nears 400 lines, as that note says.
- "Depends on / unlocks", now "depends on #400; unlocks #402": `depends on #396; unlocks #404 and #425`. The link itself is right (#396).
- Touches: right.

**#404**
- Size, now "at most 400 changed lines in 7 files": `383 changed lines in 6 files`. Touches name the right 6.
- Risk, now "grants unattended update and merge behavior and retires the queue": `grants unattended merge behavior`. Update and queue are #598.
- "Depends on / unlocks" in Context still says "depends on #402; unlocks #405"; the links say: `depends on #594, #401 and #399; unlocks #598, #590, #405, #416 and #425`. Blockers: right.

**#405**
- Touches, now 5 files, two of them wrong. Remove `scripts/gate/main.mjs` and `scripts/gate/main.test.mjs`. Full list, 15 files: `scripts/gate/dependency-lane.mjs` (new), `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/judge.mjs`, `scripts/gate/judge.test.mjs`, `scripts/ci/pr-metadata.mjs`, `scripts/agent/review-queue.mjs`, `scripts/agent/review-queue.test.mjs`, `scripts/human/inbox.mjs`, `scripts/human/inbox.test.mjs`, `scripts/groundwork/check.test.mjs`, `.github/workflows/gate-sweep.yml`, `docs/spec.md`, `AGENTS.md`, `.claude/skills/groundwork-worker/SKILL.md`.
- Size, now "about 330 changed lines in 5 files": `393 changed lines in 15 files`.
- Verification of AC1, AC2, AC3, AC5 and AC7: `scripts/gate/main.test.mjs` becomes `scripts/gate/lanes.test.mjs`.
- "Lands on", now `epic/342` (never created): `epic/334`. "The status lane joins both at #407" goes away; "the owner reviews the aggregate on #407" becomes `#426`; "depends on #404" becomes `depends on #404, #590 and #400`.
- New for the claim: the draft conflicts with the draft of #399 in `review-queue.mjs` and `inbox.mjs`. #399 loads Gate there after `requireGateFolder()` with `await import()`. The Gate imports that #405 adds have to go behind that call too, or AC8 of #399 breaks. 7 lines are free, so measure again after that.
- Blockers: right.

**#406**
- Touches: remove `.github/workflows/release-please.yml` (the draft leaves it unchanged), add `.github/workflows/release-sweep.yml` (new).
- Size, now "about 360 changed lines in 4 files": `about 380 changed lines in 4 files`.
- AC7: the job that reads the lane sits in `release-sweep.yml`, runs hourly or by hand on `main`, and also needs `GATE_MODE` = `active`. AC5 and the verification of AC2, AC3 and AC7 have to read that file too. Exact text: `drafts/issue-406/claim-notes.md` on `drafts/334`.
- Decision needed: `release-sweep.yml` reaches existing projects only through `KIT_PATHS`. Recommendation: #406 adds the one entry and its test line, Touches gain `scripts/kit-update.mjs` and `scripts/kit-update.test.mjs`. It has about 20 lines free.
- Blockers: right; #401 comes in through #405, #590 and #404.

**#408**
- Touches: add `docs/overhaul/cutover-gate.md` (step 6 of the live runbook is the list of lanes), `.claude/skills/groundwork-reviewer/SKILL.md`, `scripts/human/inbox.mjs`, `scripts/human/inbox.test.mjs` (its last note asks for these three).
- AC5, now "all four dead-work kinds": `all five dead-work kinds` (D-61).
- AC7, now "shadow run, exports/check/apply/read-back, active Gate, proof PRs": `shadow run, active Gate, exports/check/apply/read-back, proof PRs`. Active comes before the apply since D-92, and #389 says so.
- AC8, now "the merged PRs of #402 and #404": `of #402, #594, #404, #598, #601 and #590`. "#341 is closed": right, through #405 and #400.
- The note "from #398": sections 1 to 7 are done by #400 (agreed with the overseer); 13 and 13.1 stay.
- Three notes cannot be done here, because their source comes later: "from #409" (blocked by #408) and the `createMissingLabels` line of #604 (reached only through #416) go to #419, which comes after both and has `docs/spec.md`; "`no-issue` ... once #397 has removed the label" goes to #397, which has `docs/spec.md`.
- Size, now "about 220 changed lines in 5 files": too low with the spec sentences of about 20 notes. Take the number measured by p408-1; over 400 the sentences for section 13 need a task of their own.
- Blocker: right.

**#590**
- Size, now "about 375 changed lines in 5 files": `379 changed lines in 5 files`. The two patches hold 375 lines in 4 files. Two parts are not in them: `5c-590-fixture.diff` from `drafts/issue-405/` (2 lines; without it the AC4 fixture is red since #596), and the step name in `gate-sweep.yml` that has to change with this lane (2 lines, handover s5-3). So Touches are right with that file. Blockers: right.

**#594**
- Size, now "about 380": `392 changed lines in 6 files`. Touches and blockers: right. 8 lines are free: measure again after #399.

**#598**
- Size, now "about 365": `385 changed lines in 5 files`. Touches and blockers: right.

**#601**
- Size, now "about 350": `375 changed lines in 6 files`. Touches and blockers: right. Its draft needs a three-way apply on `requirements.mjs`, which changed on the epic since: read that file again at the rebuild.

**#613** (outside the stage)
- Touches, size (149 lines, 4 files) and blocker #426: right. `needs-format` stays until an edit after #426, as rec-1 noted.

**#342** (stage issue)
- Entry gate, now "S5-P verifies S4B closed ... re-reads S5 tasks against `main`": the re-read is #400, the proof that #341 is closed is #408.
- AC1 and "In scope" name `S5-1` to `S5-5`: add #590, #594, #598 and #601. "The five build tasks" becomes `nine` (#402 to #406 without the closer, and these four).
- Touches: add `.claude/skills/groundwork-reviewer/SKILL.md`, `.claude/skills/groundwork-triage/SKILL.md`, `.claude/skills/groundwork-worker/SKILL.md`, `.github/workflows/release-sweep.yml`, `docs/overhaul/cutover-gate.md`, `docs/overhaul/probes/stage-6.md`, `scripts/ci/pr-metadata.mjs`, `scripts/gate/dependency-lane.mjs`, `scripts/gate/judge.mjs`, `scripts/gate/judge.test.mjs`, `scripts/gate/lanes.mjs`, `scripts/gate/lanes.test.mjs`, `scripts/gate/post.mjs`, `scripts/gate/requirements.mjs`, `scripts/gate/requirements.test.mjs`, `scripts/gate/sync-lane.mjs`, `scripts/gate/sync-lane.test.mjs`, `scripts/groundwork/check.test.mjs`. Remove what no task of the stage changes now: `.github/workflows/release-please.yml`, `scripts/gate/sweep.mjs`, `scripts/gate/main.mjs`, `scripts/gate/main.test.mjs`. The rest of its list belongs to the closed #402 and #403 and stays.
- "`S5-4` and `S5-5` follow `S5-3`": the order is #594, #404, #598, #601, #590, #405, #406, #408.

## #400 itself, at its claim
See `claim-notes.md`.

