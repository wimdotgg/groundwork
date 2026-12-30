# Trial landing, 2026-12-29

`epic/334` e94cba8e (#408 merged) with the head e6ae535f of #419 (draft PR #637), as one squash on `main` (ea455381), in a scratch clone. Landing tree `cbb385410876`. Nothing was written to GitHub. The trial of 2026-12-28 is in commit c2d27a5b of this branch.

## What would refuse it today

| # | Refused by | Why | What clears it |
|---|---|---|---|
| 1 | `PR metadata` | Blocker #419 is open, the only one of 18 | #419 closes |
| 2 | `pr-size` | 37,251 lines, 222 files | The owner: `size-exception` |
| 3 | `test-integrity`, and with it `Check` | GitHub is expected to leave out the text of `docs/spec.md`, perhaps of more files. On complete text: 0 problems | The owner: `integrity-exception`. Then an agent reruns the failed jobs |
| 4 | Ruleset `main`: review of the code owner | 99 of the 222 files are protected | The owner's approval of the head |
| 5 | Ruleset `main`: CodeQL needs a result | None exists for the complete difference; **not proven** | The practice PR first, then the run on this PR |

Also needed, though no check enforces it: the second agent's review, and the marks `[[GAP 419-N]]` filled (28 lines of the log on this head).
**Nothing else found:** `PR metadata` passes with the real title once #419 is closed. The settings loader of `main` reads the new files. No merge conflict: `main` has not moved since the epic was cut.
**Gate does not judge the landing:** its workflows run from `main`, which has none before the merge. If it did, it would want the two exceptions as lines in the approving review (`size-exception: 37251/222`, `integrity-exception: PATH`), not as labels. That matters for a revert after the switch; the way back brings the old checks first.

## Files that need the owner

99, by CODEOWNERS: `.github/` 23 (8 of them workflows), `.claude/` 5, `AGENTS.md`, `scripts/ci/` 16, `scripts/lib/` 20, `scripts/groundwork/` 30, `scripts/owner/` 4. The landing has 136 new and 86 changed files and deletes none; 86 of them are tests or fixtures (55 new, 31 changed).
GitHub reads CODEOWNERS from the base, so that of `main` counts. The landing adds `scripts/gate/`, `scripts/agent/token*` and `docs/plans/` to it; for this PR `scripts/gate/` (47 files) does not count yet. Name it in **What you approve** all the same: these files decide every merge after the switch.

## The text of the squash

The queue takes the title and drops the body:

```text
feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install (#P)

Co-authored-by: ...
```

GitHub adds the `Co-authored-by` lines by itself; in the drill there were two. The release is expected to be 0.12.0. The repository's setting for the message is `BLANK`, read live.

## Checks run

| Check | Result |
|---|---|
| Squash, no conflict; its tree is that of the head of #419 | `cbb385410876`: 222 files, +36,115 -1,136 |
| `pr-size`, `test-integrity`, `PR metadata`, settings loader, with the scripts of `main` and with the new ones | As in the table above: `evidence/trial-checks.txt` |
| CI on e6ae535f, which has this tree | Green: `Check`, `scripts`, `verify`, `test-integrity`, `settings-plan`, `actionlint`, `zizmor`, `osv-scanner`, `gitleaks`, `dependency-review` ([run](https://github.com/wimdotgg/groundwork/actions/runs/52500524392)). `PR metadata` and `pr-size` too, for that PR |
| gitleaks 8.30.1 on the squash, locally | No leak |
| Scripts that workflows call and `main` lacks | Four, all of new workflows that run from the default branch: `lanes.mjs`, `main.mjs`, `post.mjs`, `sweep.mjs` in `scripts/gate/` |
| 6 files for issue forms and 16 workflows parse as YAML | Yes |
| Live rulesets against the files, what the agent App can read | Required checks of `main` and `epic-branches`, the merge queue of `main`. Nothing else |
| #333 merged into the landing | No conflict |
| Full suite | On the tree with `389.patch` and `427.patch`: `evidence/trial-2026-12-29.txt` |

## What starts at the merge

| What | From when | Effect with `GATE_MODE` unset |
|---|---|---|
| `ci` for the push to `main` | at once | Ordinary run, now with the new scripts |
| `release-please` | at once: the close of the PR dispatches it | Opens a release PR. Expected 0.12.0; its only entry is the landing title |
| `gate-signal` | every PR event, review and merge group | Prints one line |
| `gate` | after every `gate-signal` and `ci` run | Prints "Gate is off."; `judge` and `post` are skipped, so the environment `main` is not used |
| `gate-sweep` | after every finished `gate`; also by schedule, which GitHub often delays for hours | Every job skipped |
| `release-sweep` | after every finished `gate` and `release-please`, and by schedule | Every job skipped: it needs `GATE_MODE` = `active` and the lane `release` |
| `issue-format`, `plan-lint` | issue events | The new rules: an empty `## Serves` of a standalone task passes, types may come from labels |
| `PR metadata`, `pr-size`, `test-integrity`, `settings-plan` | next PR event of each PR to `main` | The new versions judge |
| Edit guard and `AGENTS.md` | every checkout that takes the new `main` | Claude Code refuses edits of tracked files outside `issue/N`, `epic/N`, `plan/N` and `sync/N` |

Changed workflows: `issue-format`, `plan-lint`, `reusable-security`. New: `gate`, `gate-signal`, `gate-sweep`, `gate-sweep-pr`, `release-sweep`. The other eight stay as they are. The merge changes no live ruleset or setting.

## Findings

| # | Finding | Where it is handled |
|---|---|---|
| 1 | CodeQL has never seen the whole difference. A PR shows only alerts in its own diff, and the practice repository started from a tree that already differed from `main`. The first complete look is the landing PR. The agent App may not read the alert list | Runbook 5 and 12 |
| 2 | Above 20,000 changed lines GitHub's file list is untested; this landing has 37,251 | Runbook 13: compare with `git diff --numstat`; the reviewer runs `test-integrity` on complete patches (D-114) |
| 3 | `test-integrity` does not start on a label. `Check` stays red after the owner's labels until an agent reruns the failed jobs | Runbook 17 |
| 4 | After the change of base only `gh pr ready` or a push starts `ci` with the scripts of `main` | Runbook 11: base first, ready second |
| 5 | While `main` has a queue, the body of the squash is dropped | Title fixed (D-146); #427 adds the update text to the release |
| 6 | `plan-lint 334` takes about 9 minutes | Runbook 2: start it early |
| 7 | PRs open at the landing have no signal until their branch is updated once | `389/claim-notes.md` |
| 8 | No agent can read four security settings of `groundwork`. A `check` run found them right on 2026-11-22; the next one runs in the switch | Page, step 2 (D-183) |

## The way back

> **Changed on 2026-12-30 (D-200):** this was true right after the landing. The landing alone no longer reverts: 25 files conflict at da239175, 41 at bba6a6db. All squashes together gave exactly the tree from before the landing, fd16577c, for the seven up to da239175 and for the nine up to bba6a6db, in scratch clones. The steps: `426/runbook.md`.

- `git revert` of the squash gives exactly the old tree of `main` (fd16577c), run again on 2026-12-29.
- The revert PR comes after the way back of the rules, so the old checks judge it: it needs both owner labels and an approval.
- **Never sync the revert into `epic/334`:** in the clone of 2026-12-28 that took out every file of the landing.
- Landing again: a revert of the revert gives the landing tree exactly (2026-12-28). Merging the synced `epic/334` into the reverted `main` changes 0 files, because `main` already knows those commits.
- The first sync after a normal landing leaves no difference (2026-12-28).

## Read again when #419 has merged

1. The head and tree of `epic/334`, then `tools/final-tree.sh`: numbers of lines, files and protected files. They stand in the page (step 3), the runbook and the text of the PR.
2. `389.patch` and `427.patch`: do they apply? #419 fills its log entry, so the log part of `427.patch` most likely does not: `427/claim-notes.md`.
3. The practice PR with CodeQL on the final tree.
4. No open blocker of #426 left, and no other PR open into `epic/334`.
