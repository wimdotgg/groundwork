# Texts for rec-1: #406 and #408 (D-161, D-167)

2026-12-28, from `p406-1`. Each pair is exact.

> On GitHub since 2026-12-28: the texts below stand in the live issues, which win. The notes for #408 of all sources were joined into one text there. The places in `lane-drills.md` are not changed yet: `p408-1` takes them in with its own papers.

## #406, body

**AC7, old:**
> The job that reads the lane sits in `release-sweep.yml`, has `environment: main`, runs hourly or by hand on `main`, and also needs the repository variable `GATE_MODE` = `active`; every new keeper write depends on it.

**AC7, new:**
> The job that reads the lane sits in `release-sweep.yml`, has `environment: main`, runs only on `main` (after a finished run of `gate` or `release-please`, hourly, or by hand), and also needs the repository variable `GATE_MODE` = `active`; every new keeper write depends on it.

**AC10, new, after AC9:**
> - [ ] AC10 The release lane does not wait for its schedule: each finished run of `gate` or `release-please` starts it, whatever its result, and the schedule stays as the net. A started run uses nothing of the run that started it, checks out no code, and ends green when there is nothing to do, also after a `gate` run that failed or was cancelled. `docs/spec.md` names the cases without an event and who starts the lane by hand then.

**Verification plan, AC7, old:**
> AC7: Parse `.github/workflows/release-sweep.yml` and assert that the lane job uses `environment: main`, runs only hourly or by hand on `main`, needs `GATE_MODE` = `active`, and that every new keeper write depends on it.

**Verification plan, AC7, new:**
> AC7: Parse `.github/workflows/release-sweep.yml` and assert that the lane job uses `environment: main`, runs only on `main` through its three triggers, needs `GATE_MODE` = `active`, and that every new keeper write depends on it.

**Verification plan, new line after AC9:**
> AC10: `node --test scripts/groundwork/bootstrap-tree.test.mjs` compares the triggers, the two workflow names, the absence of a checkout and of any field of the event, and the quiet waits without a green Gate; `#408` records the first live start.

**Dated note, new, at the end of the body:**
> **Amended 2026-12-28, the lane starts from an event** (coordinating session, under the owner's delegation, D-161 and D-167)
> - Why: GitHub starts the schedule hours late. `release-sweep.yml` now also has `workflow_run` on `gate` and `release-please`, the same way as the sweep in `#598`. That answers the question in the note "the schedule, and what `#401` showed".
> - AC7, old text: "runs hourly or by hand on `main`"; its verification, old: "runs only hourly or by hand on `main`". AC10 is new.
> - No event follows a resolved review thread, a result that `gate-sweep` posts, a required check that finishes after `gate`, or naming the lane. Then a session of the agent App runs `node scripts/agent/token.mjs exec -- gh workflow run release-sweep.yml --ref main`; the owner may too. Without one, the schedule does it.
> - If A10 fails (`#401`), AC10 leaves this issue together with AC8 and AC9.
> - Touches and size stay: 400 changed lines in 6 files, none free. The draft in `drafts/issue-406/` on the branch `drafts/334` holds it.

## #408, body

**Old** (the point under "For the drills"):
> - Leave the release PR P1 unarmed, so that only the keeper can have merged it. The release lane merges an armed one that is `CLEAN` too.

**New:**
> - Leave the release PR P1 unarmed, so that only the keeper can have merged it. The release lane merges an armed one that is `CLEAN` too.
> - The release lane starts by itself after each finished run of `gate` or `release-please` (`#406` AC10). The drill shows both without a start by hand: the update of P1 after a merge to `main`, and its merge after the green Gate; the log names for each the run of `release-sweep` with the event `workflow_run` and the run before it. Have the docs PR of that merge ready and green before the owner names the lane, or the lane merges P1 before it is behind.

## `drafts/issue-408/lane-drills.md`, section 3

**3.2, old:** `A run of `release-sweep` before V3 is skipped`
**3.2, new:** `A run of `release-sweep` before V3 is skipped. Before V3 the docs PR of 3.3 is ready, reviewed and green. Naming the lane starts nothing by itself`

**3.4, old:** `| 3.4 | When `release-please.yml` has finished: `W gh workflow run release-sweep.yml --repo $D` | P1 updated by the keeper, not merged in this run; approval still counts |`
**3.4, new:** `| 3.4 | Nobody starts anything. When `release-please.yml` has finished: `W gh run list --repo $D --workflow release-sweep.yml --event workflow_run --limit 5` | A run right after it; P1 updated by the keeper, not merged in this run; approval still counts |`

**3.5, old:** `| 3.5 | After a green Gate, the same command | P1 merged by the keeper; the run names the follow-on run |`
**3.5, new:** `| 3.5 | Nobody starts anything. After a green Gate, the same list | A run right after `gate`; P1 merged by the keeper; the run names the follow-on run. If none came in ten minutes, record that and start it by hand: `W gh workflow run release-sweep.yml --repo $D` |`

**Below the table, old:** `If the hourly run (minute 47) merges P1 before 3.3`
**Below the table, new:** `If any run merges P1 before 3.3`
