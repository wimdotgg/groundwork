
## [GAP 408-7: UTC time of the entry]: stage 5 closing

Approved work can finish without an open session: the drill repository shows it, and nothing is switched on here. This entry belongs to S5-C [#408](https://github.com/wimdotgg/groundwork/issues/408), PR [GAP 408-8]. [#342](https://github.com/wimdotgg/groundwork/issues/342) closes right after it merges. [#341](https://github.com/wimdotgg/groundwork/issues/341) closed as completed on [GAP 408-9: time].

### Tasks

| Issue | PR | Squash | Check on the final head |
|---|---|---|---|
| [#402](https://github.com/wimdotgg/groundwork/issues/402) dead work | [#516](https://github.com/wimdotgg/groundwork/pull/516) | `f03d0a5c` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51873292211/job/160375484918) |
| [#533](https://github.com/wimdotgg/groundwork/issues/533), [#534](https://github.com/wimdotgg/groundwork/issues/534) facts and rows of `gw status` | [#546](https://github.com/wimdotgg/groundwork/pull/546), [#549](https://github.com/wimdotgg/groundwork/pull/549) | `f767c643`, `d1b1f372` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51889288328/job/160426922607), [Check](https://github.com/wimdotgg/groundwork/actions/runs/51890926844/job/160432108323) |
| [#403](https://github.com/wimdotgg/groundwork/issues/403) `gw status` | [#555](https://github.com/wimdotgg/groundwork/pull/555) | `848fa363` | [Check](https://github.com/wimdotgg/groundwork/actions/runs/51910836590/job/160495768114) |
| [#401](https://github.com/wimdotgg/groundwork/issues/401) probes A8 and A10 | [GAP 408-11] | [GAP 408-11] | [GAP 408-11] |
| [#594](https://github.com/wimdotgg/groundwork/issues/594), [#404](https://github.com/wimdotgg/groundwork/issues/404) lane `merge` | [GAP 408-11] | [GAP 408-11] | [GAP 408-11] |
| [#598](https://github.com/wimdotgg/groundwork/issues/598) lane `update`, ruleset | [GAP 408-11] | [GAP 408-11] | [GAP 408-11] |
| [#601](https://github.com/wimdotgg/groundwork/issues/601), [#590](https://github.com/wimdotgg/groundwork/issues/590) lane `sync`, landings | [GAP 408-11] | [GAP 408-11] | [GAP 408-11] |
| [#405](https://github.com/wimdotgg/groundwork/issues/405) lane `dependency` | [GAP 408-11] | [GAP 408-11] | [GAP 408-11] |
| [#406](https://github.com/wimdotgg/groundwork/issues/406) lane `release`, first push | [GAP 408-11] | [GAP 408-11] | [GAP 408-11] |

The `Log entry` texts of these PRs: [GAP 408-12].

### Probes and drill settings

| Item | Result |
|---|---|
| A8 sweep, A10 keeper release | [GAP 408-13: passed or fallback, link to `probes/stage-5.md`] |
| Exports of the rulesets and labels before the first write | [GAP 408-14: links] |
| Settings check, drift and its repair | [GAP 408-14] |
| Read-back after the import | [GAP 408-15: queue, strict updates, merge methods, `Gate` and its App, protected paths] |

### Lane drills

Repository `wimdotgg/groundwork-drill`, one lane named at a time. Runbook: [GAP 408-25: links to the comments on #408].

| Drill | Lane | PRs and runs | Result |
|---|---|---|---|
| Behind-base update, armed and unarmed | `update` | [GAP 408-16] | [GAP 408-16] |
| Conflict of a standalone PR | `update` | [GAP 408-16] | [GAP 408-16] |
| Standalone merge, armed and unarmed (B12) | `merge` | [GAP 408-16] | [GAP 408-16] |
| Refused: red, unapproved, stale review, draft | `merge` | [GAP 408-16] | [GAP 408-16] |
| Epic: clean `sync/E`, landing, conflict | `sync`, `merge` | [GAP 408-16] | [GAP 408-16] |
| Release: patch and Epic | `release` | [GAP 408-17] | [GAP 408-17] |
| Dependency: minor or patch, major, linked issue once | `dependency` | [GAP 408-18] | [GAP 408-18] |
| Missing signal; every lane off | none | [GAP 408-16] | [GAP 408-16] |
| Secret in the older of two commits of a first push (C12) | none | [GAP 408-19] | [GAP 408-19] |
| `gw status`: five kinds, answered item, outage, sweep down | none | [GAP 408-20] | [GAP 408-20] |

Not drilled: [GAP 408-21].

### Owner time

| | Before: clicks, waiting | After: clicks, waiting |
|---|---|---|
| One ordinary PR | [GAP 408-22] | [GAP 408-22] |
| One Epic | [GAP 408-22] | [GAP 408-22] |

### Seven invariant answers

1. **Traceability:** [GAP 408-23]
2. **Current checks:** [GAP 408-23]
3. **Actionable blocks:** [GAP 408-23]
4. **One merge authority:** [GAP 408-23]
5. **Approvals, permissions and rulesets:** [GAP 408-23]
6. **Restoration:** [GAP 408-23]
7. **Generated projects and PR #333:** [GAP 408-23]

**Tests:** [GAP 408-24]. **Known limits:** [GAP 408-21]. **Next task:** [#419](https://github.com/wimdotgg/groundwork/issues/419). [#389](https://github.com/wimdotgg/groundwork/issues/389) follows the steps in `docs/setup.md`, "Sweep lanes, one at a time". **Release:** none affected; no setting, ruleset or lane of `groundwork` was changed.
