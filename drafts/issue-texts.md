# Issue texts for rec-1: the row of 2026-12-28 (p405-1)

> On GitHub since 2026-12-28: the texts below stand in the live issues, which win. The notes for #408 of all sources were joined into one text there.

"Old" stands exactly once in the live issue, compared by a script on 2026-12-28. Replace the whole quoted text, nothing around it. #406 has its own file (`issue-406/issue-text.md`), #416 to #615 theirs (`issue-609/texts/2026-12-28.md`), #404, #598, #601 and #590 theirs (`late-sweep-issue-texts.md` of s5-3).

## #405

**1. AC3, updates of workflow files.** Old:
```text
the keeper merges an eligible dependency PR to `main` when no session armed auto-merge, using the keeper App identity.
```
New:
```text
the keeper merges an eligible dependency PR to `main`, armed or not, using the keeper App identity; an update that changes `.github/workflows/` too, once the owner has approved it as a protected file.
```

**2. Size.** Old:
```text
- Size: 399 changed lines in 15 files.
```
New:
```text
- Size: 397 changed lines in 15 files.
```

`## Touches` stays: the 15 files of the issue are the files of the draft.

**3. Note to add at the end:**
```text
**Amended 2026-12-28, updates of workflow files** (coordinating session, under the owner's delegation, D-161 and D-167)
- The rule is read again, as the note above asks, and it goes: a Dependabot PR that changes `.github/workflows/` is updated and merged like any other. `#401` has shown that the release App needs no Workflows permission for it (steps 8.8 to 8.10). The owner's approval of a protected file stays, and Gate asks for it.
- The old line of the spec draft, "A change under `.github/workflows/`: the sweep opens the issue only. After review and your approval an agent enqueues the PR.", is gone with the test of that rule. A test shows the merge.
- AC3, old text: "the keeper merges an eligible dependency PR to `main` when no session armed auto-merge, using the keeper App identity." An armed one is merged too since D-151.
- The draft in `drafts/issue-405/` on the branch `drafts/334` is built again on `#404`, `#598`, `#601` and `#590` with the start of the sweep by an event. 3 lines are free.
- Not shown yet: a real Dependabot PR of that kind. `#408` drills it.
```

## #409

**1. `## Touches`.** Old:
```text
- `docs/adopt.md`
- `docs/setup.md`
- `docs/spec.md`
```
New:
```text
- `docs/adopt.md`
- `docs/setup.md`
- `docs/spec.md`
- `AGENTS.md`
- `scripts/ci/pr-metadata.mjs`
- `scripts/ci/pr-metadata.test.mjs`
- `scripts/gate/metadata.mjs`
- `scripts/lib/adoption.mjs`
- `scripts/lib/adoption.test.mjs`
- `scripts/look-files.mjs`
- `scripts/look-files.test.mjs`
- `scripts/look-lists.mjs`
- `scripts/look-lists.test.mjs`
- `scripts/look-report.mjs`
- `scripts/look-report.test.mjs`
- `scripts/look-tree.mjs`
- `scripts/look-tree.test.mjs`
```

**2. Note to add at the end:**
```text
**Added 2026-12-28, the start of the sweep by an event** (coordinating session, under the owner's delegation, D-167)
- Since `#598` a finished `gate` starts `gate-sweep.yml`, and since `#406` it starts `release-sweep.yml`. So a push reaches both in every project. The note of 2026-12-26 on where the lines of `gate-sweep.yml` block On holds no longer: an unknown line in one of its jobs that name an environment now blocks On everywhere, as with `gate.yml`.
- `GATE_LINE` in the draft knows the three lines of the group on `act` (`concurrency:`, `group: gate-sweep-act`, `cancel-in-progress: false`), word for word. The usual report of an installed project names two more workflows under `unreadable`; that blocks nothing.
- `## Touches` has the 14 further files that the notes above announced, 17 in all. `scripts/gate/metadata.test.mjs`, which the verification of AC8 runs, does not change.
```

## #425

**1. `## Touches`.** Old:
```text
- `scripts/ci/fixtures/settings-plan.json`
- `.github/workflows/ci.yml`
```
New:
```text
- `scripts/ci/fixtures/settings-drift.json`
- `scripts/gate/drift.mjs`
- `scripts/gate/drift.test.mjs`
- `.github/workflows/gate-sweep.yml`
- `scripts/groundwork/check.test.mjs`
```

**2. AC1.** Old:
```text
- [ ] AC1 On a scheduled sweep, the keeper reads
```
New:
```text
- [ ] AC1 On a full sweep, by schedule or by hand and never on one that a finished `gate` starts, the keeper reads
```

**3. AC4 (A19, D-153).** Old:
```text
the exact exported file to import, expected update/no-duplicate result from A19, and the fallback to edit the named ruleset or remove a proven duplicate after export.
```
New:
```text
the exact file to import, and the way that A19 leaves: export the live ruleset, if there is one, rename it, which keeps it active, import the file, compare, delete the renamed one. It names the way back for a missing ruleset, before that deletion and after it.
```

**4. Verification, AC1.** Old:
```text
AC1: `node --test scripts/gate/sweep.test.mjs` with trusted-base
```
New:
```text
AC1: `node --test scripts/gate/sweep.test.mjs scripts/gate/drift.test.mjs scripts/groundwork/check.test.mjs` with trusted-base
```

**5. Verification, AC2.** Old:
```text
AC2: `node --test scripts/gate/sweep.test.mjs scripts/ci/settings-plan.test.mjs`
```
New:
```text
AC2: `node --test scripts/gate/drift.test.mjs scripts/ci/settings-plan.test.mjs`
```

**6. Verification, AC3.** Old:
```text
AC3: `node --test scripts/gate/sweep.test.mjs scripts/ci/settings-plan.test.mjs`
```
New:
```text
AC3: `node --test scripts/gate/drift.test.mjs scripts/ci/settings-plan.test.mjs`
```

**7. Verification, AC4.** Old:
```text
AC4: `node --test scripts/gate/sweep.test.mjs` and inspect the rendered guide for page, filename, A19 result/fallback,
```
New:
```text
AC4: `node --test scripts/gate/drift.test.mjs` and inspect the rendered guide for page, filename, the rename before the import, the way back,
```

**8. Verification, AC5.** Old:
```text
AC5: `node --test scripts/gate/sweep.test.mjs` with first,
```
New:
```text
AC5: `node --test scripts/gate/drift.test.mjs` with first,
```

**9. Verification, AC6.** Old:
```text
AC6: `node --test scripts/ci/settings-plan.test.mjs scripts/gate/sweep.test.mjs && node --test "scripts/**/*.test.mjs"` and inspect `.github/workflows/ci.yml` permissions,
```
New:
```text
AC6: `node --test scripts/ci/settings-plan.test.mjs scripts/gate/sweep.test.mjs && node --test "scripts/**/*.test.mjs"` and inspect `.github/workflows/ci.yml` (unchanged) and `.github/workflows/gate-sweep.yml` for permissions,
```

**10. Size.** Old:
```text
- Size: about 380 changed lines in 6 files.
```
New:
```text
- Size: 400 changed lines in 9 files, none free.
```

**11. Note to add at the end:**
```text
**Amended 2026-12-28, the draft for the late sweep** (coordinating session, under the owner's delegation, D-153, D-158 and D-167)
- The job `drift` runs in a full sweep only. Every finished `gate` starts a light sweep since `#598`; with `drift` in it the settings would be read after each of them.
- The new import steps are in the draft now, no longer a repair at the claim. For a missing ruleset nothing is renamed.
- A18 is answered: the App has the three read permissions that the job asks for, so the second state without Actions read is not needed. The eight merge settings that GitHub leaves out read `unreadable` with the draft as it is.
- `## Touches`, old: `scripts/ci/fixtures/settings-plan.json` and `.github/workflows/ci.yml` stood there; neither changes. Old texts of AC1 and AC4: `drafts/issue-texts.md` on the branch `drafts/334`.
```

## #408, note to add at the end
```text
**Added 2026-12-28, for the drill of `dependency` and the text on the drift report** (coordinating session, under the owner's delegation, D-161 and D-167)
- Drill one Dependabot PR that changes a file under `.github/workflows/`: the keeper links its issue, updates it when it is behind, and merges it after a review and the owner's approval. The limit "opens the issue only" is gone.
- The spec text for the drift report in `drafts/issue-425/pr-notes.md` says "each full sweep" now. A light one, which a finished `gate` starts, does not compare settings.
```
