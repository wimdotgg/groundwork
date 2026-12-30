> Last entry of `docs/overhaul/log.md`, written by #440. The rows of #397, #434, #436 and #438 come from the `Log entry` of their PRs.

## [GAP 440-2: UTC time] Stage 6D closing, end of the overhaul

Landing [GAP 440-3: PR of #440], built on `epic/334` [GAP 440-4: head] over `main` [GAP 440-5: SHA before the merge]. Release may go.

### Deletions and clean-up

| Task | PR and squash | Gone | Lines, files | Exceptions of the owner |
|---|---|---|---|---|
| [#397](https://github.com/wimdotgg/groundwork/issues/397), before stage 6C | [GAP 440-6] | Jobs `Check`, `PR metadata`, `pr-size`, `test-integrity`; the label automation; `no-issue` | [GAP 440-6; rehearsal 2,461 in 38] | size, integrity for 9 files |
| [#434](https://github.com/wimdotgg/groundwork/issues/434), with the [gate record](gates/stage-6d.md) | [GAP 440-7] | Request CLI, wizard, setup skill, `admin-run` and its operations | [GAP 440-7; 6,581 in 19 and the record] | size, integrity for 8 files |
| [#436](https://github.com/wimdotgg/groundwork/issues/436) | [GAP 440-8] | Bootstrap, setup Epic, App token, `apply-settings`, `check`, setup stubs; `apps.admin`, `app:admin`, environment `admin` | [GAP 440-8; 6,571 in 37] | size, integrity for 10 files |
| [#438](https://github.com/wimdotgg/groundwork/issues/438) | [GAP 440-9] | The guides of all that | [GAP 440-9] | size |
| [#440](https://github.com/wimdotgg/groundwork/issues/440), this PR | [GAP 440-3] | `legacyEpics` with its landing rule, `accepted` | [GAP 440-10; 756 in 42 of its own, without the overhaul documents] | size and integrity, for the whole landing |

First landing: [#426](https://github.com/wimdotgg/groundwork/issues/426). Switch to Gate: [#389](https://github.com/wimdotgg/groundwork/issues/389), which ran the last admin apply: [GAP 440-11: run].

### Bridges

| Bridge | State |
|---|---|
| `B1` `legacyEpics` | Removed here. Every other entry: [GAP 440-12: none, or closed by the owner or moved to a merged plan, with links] |
| `B2` `accepted` | Removed here from `labels.json` and `labelActors`; #397, #398 and #399 are on `epic/334`: [GAP 440-13: three SHAs]. The live label stays until the owner deletes it |
| `B3` `validLabels` | Kept for good: `priority:*` and the labels of the bots need it |
| `B10` old check names | Removed by #397 |
| `B15`, `B16` exceptions | Used five times, above |
| `B19` admin keys in `config.json` | Removed by #436 |
| `B31`, `B32` admin apply | No run after #389, and no code for one since #436 |
| `B33` to `B35` stage branches | Dropped with the stage branches on 2026-12-23 |
| Kept on purpose | `controlRepo` and `bootstrap-tree.mjs` (source of the kit); the rows of removed files in `KIT_PATHS` (they remove them from projects); `actions.eventPolicies` in the settings loader (a project may still hold the old policy) |

### The end state

Two Apps: agent (App ID [GAP 440-14]) and keeper (5796650). Required: `Gate` on `main`, `Gate (epic)` on `epic/*`. Settings: by the owner; drift: the hourly report ([GAP 440-15: newest run, open drift issue or none]).

Only the owner can still remove, none of it needed by any code: the App and environment `admin`, the label `accepted`, the Actions policy `protected-labels-events`, the branch `epic/334`, the drill repositories.

### Seven invariant answers

1. **Traceability:** [GAP 440-16: every merged commit since stage 6C, its issue and PR].
2. **Current checks:** [GAP 440-17: head, `Gate`, project checks, review of another session].
3. **Actionable blocks:** [GAP 440-18: the refusals of this PR before the exceptions, with their next step].
4. **One merge authority:** [GAP 440-19: live rulesets with time]. Since #397 on `epic/*`, and with this merge on `main`, no old check runs any more.
5. **Approvals, permissions and rulesets:** [GAP 440-20: owner's approval at the head, rulesets read back].
6. **Restoration:** a revert of this squash, approved by the owner, brings back the config, the loader, the label, the old jobs and the runner together: [GAP 440-21: tried in a clone, tree; when other merges have followed on `main`, all of them together, as after #426 (D-200)]. The old rules can be required again only after it.
7. **Generated projects and PR #333:** `winzelle-projects`: [GAP 440-22]. The repository of #419: [GAP 440-22]. An update to the next release deletes kit files, so each project needs its cutover record and `--allow-deletions`. #333: [GAP 440-23: merged by #389, or its state].

After this merge all [GAP 440-24: 155] leaf tasks are closed: [GAP 440-24: 144] completed and [GAP 440-24: 11] not planned, each of these with its line in `## Decisions`. (AC6 of #440 says 102, the count of 2026-12-25; count again and correct both.) The owner closes the Epic.
