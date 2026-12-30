> **2026-12-30: history.** The entry of stage 6B stands in `docs/overhaul/log.md` on `epic/334` since PR #661. It still says that `release` is to be named and that the release may go; both happened after its merge (2026-12-30, 10:31Z to 10:39Z), and it points to #427 for the links.

## [[GAP 427-2: UTC time of this entry, ending in Z]]: stage 6B closing

The landing is on `main`, Gate decides here, and drift and migrations are proven. This entry belongs to S6B-C [#427](https://github.com/wimdotgg/groundwork/issues/427), PR [[GAP 427-3: number and link]]. [#344](https://github.com/wimdotgg/groundwork/issues/344) closes after it merges; #427 stays open until the release is out.

### Tasks

| Task | PR | Squash | Evidence |
|---|---|---|---|
| [#421](https://github.com/wimdotgg/groundwork/issues/421) | [#486](https://github.com/wimdotgg/groundwork/pull/486) | `86800981` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51854029553/job/160313507180) |
| [#422](https://github.com/wimdotgg/groundwork/issues/422) | [#492](https://github.com/wimdotgg/groundwork/pull/492) | `24dd029f` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51856330854/job/160320904856) |
| [#424](https://github.com/wimdotgg/groundwork/issues/424) | [#490](https://github.com/wimdotgg/groundwork/pull/490) | `3055c804` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51858461506/job/160327749527) |
| [#488](https://github.com/wimdotgg/groundwork/issues/488) | [#497](https://github.com/wimdotgg/groundwork/pull/497) | `9640e83f` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51861029228/job/160336055969) |
| [#423](https://github.com/wimdotgg/groundwork/issues/423) | [#595](https://github.com/wimdotgg/groundwork/pull/595) | `e933c4fd` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51956981770/job/160641639650) |
| [#425](https://github.com/wimdotgg/groundwork/issues/425) | [#630](https://github.com/wimdotgg/groundwork/pull/630) | `493dc666` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/52327052739/job/161836579820) |
| [#426](https://github.com/wimdotgg/groundwork/issues/426), the landing | [[GAP 427-5: PR, squash on `main`, checks of the merge group]] | | |
| [#389](https://github.com/wimdotgg/groundwork/issues/389), the switch | [[GAP 427-6: PR, squash, `Gate (epic)` run]] | | |

[#491](https://github.com/wimdotgg/groundwork/issues/491), [#493](https://github.com/wimdotgg/groundwork/issues/493) and [#605](https://github.com/wimdotgg/groundwork/issues/605) hang under #344 for want of a place and belong to stage 6A. #420 was not planned: its probes A15 and A18 ran in [#401](https://github.com/wimdotgg/groundwork/issues/401). [#613](https://github.com/wimdotgg/groundwork/issues/613), outside the stage, went to `main` as the first merge on Gate alone: [[GAP 427-7: PR, squash, Gate run, sync PR]]. [#636](https://github.com/wimdotgg/groundwork/issues/636), a repair of the inbox and outside the stage too, followed: [[GAP 427-31: PR, squash, sync PR]]. #343 is closed as completed: [[GAP 427-8: read back, time]].

### Log entries of the tasks

- **A15 and A18** ([#401](https://github.com/wimdotgg/groundwork/issues/401), PR [#616](https://github.com/wimdotgg/groundwork/pull/616), squash `2e2e7e17`, 2026-12-27): "A18: a read-only token of the App sees rulesets but no bypass lists, environments but no secrets or variables, and neither the merge settings nor the Actions, security and team settings. A15: the pinned reusable workflow resolves by SHA on all three systems without a cache, also from the control repository; the vendored copy is not needed."
- **#425** (S6B-5), PR #630, squash `493dc666`. Every full sweep, by schedule or by hand, compares the settings files on `main` with the live repository in its own job `drift`, with a keeper token that can only read. The report goes to the job summary, and with `GATE_MODE` = `active` also to one issue, "Settings drift", written with the built-in token; it changes only when the state changes and opens again only for something new. A field the token may not read, or that an answer leaves out, is `unreadable` for the owner to compare, a name groundwork does not declare is `not ours`. The issue names page, file and undo for each repair. It changes no setting and blocks no merge. `settings-plan` shows `not ours` too. Known limits: names of undeclared Actions event policies are not listed, and a job `plan` that fails also skips the report. The import steps rename a live ruleset first, because GitHub refuses a file whose name exists (A19); the App has the three read permissions it asks for (A18).
- **#389:** [[GAP 427-9: copy "Log entry" from its PR]]

The PRs of #421 to #424 and #488 are older than the rule for such entries; the tables below stand for them.

### Probes A15 and A18 (AC1)

Both ran on 2026-12-27 in `wimdotgg/groundwork-drill` and passed: [record](probes/stage-6.md).

| Probe | Result |
|---|---|
| A15, an action pinned by SHA in a reusable workflow: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52175011642) | Ubuntu, Windows, macOS and the real `reusable-verify.yml` all green, with an empty cache list. No copy of an action is needed. Limit: a runner image may bring its own copies |
| A18, what the release App reads with read-only permissions: [run](https://github.com/wimdotgg/groundwork-drill/actions/runs/52174726203) | Readable: labels; rulesets with target, conditions and rules; environments with their protection; visibility, issues, projects, wiki, discussions, template flag; private vulnerability reporting |
| A18, unreadable: 33 fields | Eight merge settings, secret scanning (2), team access, vulnerability alerts, automated fixes, code scanning setup, Actions permissions, defaults and fork approval (6), the event policy (4), variables, names of secrets and variables of both environments (4), `bypass_actors` of all four rulesets of the drill. [Each by name](https://github.com/wimdotgg/groundwork/issues/401#issuecomment-8131043655); the owner compares each, in a repository without the admin App. On `groundwork` the green `check` of #389 reads them instead (D-172): [[GAP 427-10: the green check run that closed the apply of #389, rows, 0 unreadable]] |

### Defects and migration (AC2, AC3)

| Defect | Before the repair | Test | Now |
|---|---|---|---|
| C3 | A live ruleset with `required_reviewers` that no file declares read `match` | "C3 reports writable required_reviewers drift", `scripts/lib/settings.test.mjs` | `differ` |
| C4 | An extra App in a bypass list got the note "plan only", as if only a placeholder differed, in the plan of `scripts/ci/settings-plan.mjs` | "C4 keeps extra Integration actors as ordinary drift", `scripts/ci/settings-plan.test.mjs` | `differ` without that note |
| C6 | Secret scanning that GitHub hid read `missing` | "C6 reports redacted security_and_analysis as unreadable", `scripts/lib/settings.test.mjs` | `unreadable` |
| SS-7 | A kit update stopped at an ignored excluded file: `fatal: pathspec ... did not match any files` | "SS-7 removes an ignored excluded file without staging its absent path", `scripts/kit-update.test.mjs` | The file goes, nothing absent is staged, a rerun changes nothing; a failed update puts every file back byte for byte (#424) |

Shown first on the old code: [#492](https://github.com/wimdotgg/groundwork/pull/492) with 0 of 3 of these tests passing (`match` instead of `differ`, the note instead of plain `differ`, `missing` instead of `unreadable`), [#497](https://github.com/wimdotgg/groundwork/pull/497) with 13 failing of 56 and `fatal: pathspec '.claude/skills/groundwork-setup/SKILL.md' did not match any files`.

Migration: #421 merged 2026-12-25T22:00:41Z, #423 on 2026-12-26T13:53:48Z, so the loader could read the new shape before a file had it. Four limits that no script read left `config.json`; the empty `teamAccess` went without a lost grant, because it held none. A project with a value there keeps it, and is told. `apply-settings` and `check` pass with both shapes.

### Drift, live (AC4)

| Reading | Evidence |
|---|---|
| Real drift: before the apply the files wanted Gate and no merge queue, live had the old checks and the queue | [[GAP 427-12: first active sweep, the issue "Settings drift", rows]] |
| Unchanged state, no second issue and no new comment | [[GAP 427-13: two full sweeps, the issue unchanged between them]] |
| After the apply only `unreadable` rows; compared by the green `check`, closed | [[GAP 427-14: sweep, issue closed, time]] |
| Known API defaults, extra Apps, hidden fields, `not ours`, a second name, import steps | Tests: `scripts/gate/drift.test.mjs` "#425 AC1" to "#425 AC5", `scripts/ci/settings-plan.test.mjs` "#425 AC2, AC6" |
| No secret value in any log, issue or summary | [[GAP 427-15: read by hand in the runs above]] |

### Landing and switch (AC6)

- **Landing:** one squash on `main`, [[GAP 427-16: SHA, lines, files, second agent's review, owner's approval and labels]]. Its way back, tried in scratch clones on 2026-12-30: first the old checks back, with one approved `apply-settings` with `{"requiredChecks":"old"}`; then the owner deletes `GATE_SWEEP_LANES` and `GATE_MODE`; then one PR that reverts every squash on `main` since the landing, newest first, and the landing last. The landing alone no longer reverts (25 files conflict at da239175, 41 at bba6a6db); all squashes together give the old tree of `main`, fd16577c, exactly. That PR must never be synced into `epic/334`.
- **Switch:** [live record](cutover-gate.md#live-record). Required now: `Gate` on `main`, `Gate (epic)` on `epic/*`, both from App ID 5796650; no merge queue. [[GAP 427-17: apply run and time]]
- **`main` on Gate alone:** #613 and [[GAP 427-18: #333 or its replacement: PR, both reviews, merge by the lane `dependency`]].
- **Lanes:** [[GAP 427-19: for `merge`, `update`, `sync` and `dependency` each: the clean run, or off with the reason]]. `release` is named in the visit in which this stage's release goes out.
- **Way back:** one approved `apply-settings` with `{"requiredChecks":"old"}` puts the old three checks back, without the queue; then the lanes and `GATE_MODE` go. Tested in code ([#564](https://github.com/wimdotgg/groundwork/issues/564)), not run live here.
- **Tests:** [[GAP 427-20: full suite on this head, count]]. The settings, config, kit-update, sweep and drift files alone: [[GAP 427-21: count]].

### Seven invariant answers

1. **Traceability:** [[GAP 427-22: yes, with the table above and the list of child PRs in the landing PR]]
2. **Current checks:** [[GAP 427-23: strict updates on `main` and `epic/*`, read back; a merge refused as `BEHIND`]]
3. **Actionable blocks:** [[GAP 427-24: every refusal met during the switch, and whether its NEXT led on]]
4. **One merge authority:** [[GAP 427-25: Gate alone since the apply; the old jobs run and are not required]]
5. **Approvals, permissions and rulesets:** [[GAP 427-26: five rulesets as in the files, bypass lists read by `check`; keeper App unchanged since #401; the admin App stays until #436]]
6. **Restoration:** [[GAP 427-27: the way back above, and reverts of the stage in a throwaway clone, with the tree]]
7. **Generated projects and PR #333:** [[GAP 427-28: no project changed; outcome of #333]]

**Settings routes today:** `groundwork` by `apply-settings` until #436; `wianvdm/winzelle-projects` by the owner's import, and nothing has been changed there.

**Release may go.** The release PR has waited since the landing. When this PR has merged, the lane `release` is named and the release PR approved, by the owner or on their yes by an agent with their account (D-203: `p426-1`, after the "go" of the coordinating session); the App merges it. #427 closes with the links of PR, tag and release. **Next task:** [[GAP 427-30: what follows, read from the table in #334]]. **Not proven:** an update of a real project from `v0.11.1` (stage 6C); [[GAP 427-29: what else is left from the live record]].
