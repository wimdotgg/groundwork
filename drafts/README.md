> HANDOFF.md and RESUME.md win over this file.

# Drafts and records of epic #334

**Start with [HANDOFF.md](HANDOFF.md), then [RESUME.md](RESUME.md).** Work runs again since 2026-12-28, about 08:57Z, on the owner's word (D-162).

This branch keeps drafts, handovers and records of [epic #334](https://github.com/wimdotgg/groundwork/issues/334). It is never merged and has no PR. Only `drafts/` differs from its first commit. Delete it after #440. Live issues and the live `epic/334` win over every file here.

## Live folders

| Folder | Task | State on 2026-12-30 |
|---|---|---|
| `HANDOFF.md` | a file: the state of 2026-12-30 and the next steps | current |
| `handover/` | one file per line of work | current |
| `shared/` | rules, decisions, open points, owner steps | current, except the files its README calls history |
| `trees.md`, `order.txt`, `row-differences.md`, `issue-texts.md`, `0-repair-gate-3.diff` | files, not folders | the row of the drafts that are left: order and trees, what the rebuilds of 2026-12-27 and 2026-12-28 changed, the issue texts that went with it, and the repair of Gate, merged with #396 |
| `issue-401` | keeper probes | merged on 2026-12-28 (PR #616), history; raw results of the first two visits in `evidence/` |
| `issue-599` | timing tests of the edit guard | merged on 2026-12-30 (PR #648), history |
| `issue-636` | three repairs of the inbox, a Bug on `main` (D-180, D-183) | merged on 2026-12-30 (PR #653), history; `claim-notes.md` says what #397 takes out |
| `issue-638` | the installed tests pass in every project, a Bug on `main` (D-185, D-187) | merged on 2026-12-30 (PR #656), history |
| `issue-639` | a project's own files are read as its own, the second Bug on `main` (D-188, D-190) | merged on 2026-12-30 (PR #657), history; the patches are the change before its repairs |
| `bug-installer-codeowners` | the installer finds `CODEOWNERS` in any letter case (D-201) | merged on 2026-12-30 as #662 (PR #663), history |
| `issue-408` | lane drills, closed stage 5 | merged on 2026-12-29 (PR #634), history; `live-steps-389.md` too, since #389 is closed |
| `issue-609` | the drill of On: #609 and #615 | merged on 2026-12-28 (PR #633, #635), so its patches are history; `after-merge.md`, `drill-outputs.md` and `on-outputs.md` are current for the live runs of #428, #431 and #434 |
| `issue-419` | evidence of On, closed stage 6A | merged on 2026-12-29 (PR #637), history; `sitting.md`, `visit-2.md` and `tools/` are still of use for #428 and #434 |
| `issue-426` | landing, switch and release: #426, #389, #613, #427 | #426 landed on 2026-12-29 (`426/result.md`), #613 and both visits of #389 are done; #427 merged on 2026-12-30 (PR #661) and 0.12.0 is out: history; its patch here is an older form (D-192). `426/` is of use for #440 |
| `stage-6c` | conversion of `winzelle-projects`: #428 to #431 | #428, the rehearsal, passed on 2026-12-30; papers renewed after it; the owner answered the four questions that day (D-209); #429 comes next, after `wianvdm/winzelle-projects#129`; `429/` also holds the patch for the first step of the sync after 0.12.3 (D-223) |
| `stage-6d` | clean-up: #397, #434, #436, #438, #440 | rehearsed up to #440, reviewed; scripts and texts are drafts with marked gaps; #397 is merged (PR #664), so `397/` and its scripts are history; the others come after stage 6C (D-171) |
| `order-6d` | why #397 goes first, and the issue texts for it | written to GitHub on 2026-12-28 |

In each: `README.md` first; `criteria.md` is a copy of the live issue's criteria from 2026-12-26 about 10:00Z.

## History, because the task has merged

`issue-379`, `issue-380`, `issue-381`, `issue-382`, `issue-383`, `issue-384`, `issue-385`, `issue-387`, `issue-388`, `issue-390`, `issue-392`, `issue-393`, `issue-395`, `issue-396`, `issue-399`, `issue-400`, `issue-404`, `issue-405`, `issue-406`, `issue-408`, `issue-409`, `issue-410`, `issue-415`, `issue-416`, `issue-421`, `issue-424`, `issue-425`, `issue-481`, `issue-484`, `issue-485`, `issue-552`, `issue-559`, `issue-564`, `issue-570`, `issue-571`, `issue-572`, `issue-575`, `issue-576`, `issue-578`, `issue-590`, `issue-594`, `issue-598`, `issue-601`, `issue-604`, `issue-605`, `issue-609`, `issue-620` and `gate-series`. The drafts of #550, #558 and #563 were in `issue-415` and are taken out, because they have merged.

## How the files got here

Copied from the working folders of the paused threads by shell and committed as the agent App (D-40, D-91, ADR-74). Patches are byte for byte the originals; `issue-570/570.diff` is the same patch without its mail header. In other files session ids became `{{SESSION_ID}}` and folders of the first computer `<worktree>`. `red.txt` files hold the names of the failing tests, taken from longer logs. Left out: logs, scratch clones, ledgers, delegation packets, copies of GitHub data.

`SHA256SUMS` lists every file. Check with `(cd .artifacts/drafts && sha256sum -c --quiet SHA256SUMS)`. `.gitattributes` keeps every line ending; `git apply` needs that.

---

# History: state of 2026-12-25

> Everything below is history. "On hold", "newest" and "waits" there speak of that day.

This branch keeps drafts, evidence and records of [epic #334](https://github.com/wimdotgg/groundwork/issues/334) while its work is on hold. It starts at `epic/334` badcc5828bd87e091c7dfa7db99a4c73d2c54a61. It is never merged, has no PR, and only `drafts/` differs from that commit. Delete it after #440.

The issues win over every file here, and the live `epic/334` wins over both. **No draft was reviewed on badcc58**, which is newer than every draft. On 2026-12-25 a council reviewer applied the drafts there in a clean clone and ran the full suites once: #379 2,052 of 2,052, #421 2,070 of 2,070, #424 2,072 of 2,072, all nine Gate patches 2,510 of 2,510, #382's two patches alone 2,064 of 2,064. A draft is a proposal: the task that uses it still needs its claim, its review and a full test run on the final code.

## Get a draft

Claim only when the coordinating session (overseer) says so. Then, from the root of your worktree, after the claim, with your task number:

```bash
git fetch origin drafts/334 && mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-379 | tar -x -C .artifacts
```

Then read `.artifacts/drafts/issue-379/README.md`. `.artifacts/` is ignored by Git. Gate tasks also need `drafts/gate-series`; #381 needs `drafts/issue-380`. `drafts/.gitattributes` keeps every line ending as it was; `git apply` needs that.

## Folders

| Folder | Task | State |
|---|---|---|
| `issue-379` | #379 closes stage 3 | Patch, log entry and PR text written; last repairs not reviewed again |
| `issue-421` | #421 settings per project | Patch reviewed, pass |
| `issue-424` | #424 safe kit updates | One patch, reviewed, pass; 554 lines, so it is split into two PRs; the cut is in its README |
| `issue-410` | #410 read-only Look | Contract and tests that never ran; no program |
| `issue-380` | #380 stage 4A probes | Draft PR #479 is open; the test App was dropped, several files here are history |
| `issue-381` | #381 approval probes | Uses the material of `issue-380` |
| `issue-382`, `-383`, `-384`, `-385`, `-387`, `-481`, `-484`, `-485` | Gate tasks | One README each; the patches are in `gate-series` |
| `gate-series` | Nine ordered Gate patches | Suite green on all nine together; no passed review |
| `shared` | Stage 3 review, lane plan, owner steps, small open points, decisions made for the owner | Records |

The order to resume is in the epic, "Where things stand".

## Second review of the task order

Done on 2026-12-25 by Kimi (another vendor than the author of the order), on the order after its last change (D-37), with #481, #484 and #485. It read every open task and all live links. **The order and its links hold: no missing blocked-by link was found.** It found seven texts that did not fit the order, and all seven are corrected: #392 waited for #391 in words only; #396 did not say how the practice repository switches Gate to active (now by a small drill PR the owner approves); #420 waited for a record that #401 writes in the same sitting, and re-checked a stage that belongs to #419; #421 AC5 contradicted itself; #431 looked for the import result in the wrong record; #440 had old counts. Nobody reviewed the corrections themselves.

## How this branch was made

On 2026-12-25 the files were copied by shell from ignored working folders into a separate clone and committed as the agent App. The repository's edit guard allows edits only on `issue/`, `epic/`, `plan/` and `sync/` branches; the coordinating session allowed this one exception under the owner's delegation, because the branch holds copies and is never merged (D-40 in `shared/decisions-for-the-owner.md`).

`SHA256SUMS` lists every file with its checksum; after `git archive FETCH_HEAD drafts/SHA256SUMS | tar -x -C .artifacts`, check a folder with `(cd .artifacts/drafts && sha256sum -c --ignore-missing SHA256SUMS)`. Patches, contracts and scripts are byte for byte the originals. In ten texts under `issue-380/drill-text/` a session id became `{{SESSION_ID}}`; fill in your own. In `gate-series/lists/issue-edits.md` and `issue-380/s4a-prep/decisions.md` only the name of the deciding role changed. New text: every `README.md`, `shared/decisions-for-the-owner.md`, `shared/open-points.md`, `gate-series/reviews.md`, `gate-series/review-387.md` and `gate-series/review-481.md` (recovered reviews) and `issue-380/owner-page-draft.md`. Changed copies: `shared/owner-steps.md`, `shared/lanes.md` and `gate-series/lists/state.md` (corrected on 2026-12-25), and the files below, where machine paths became `<worktree>`:

- `issue-380/draft/sitting-2.md`
- `issue-380/s4a-prep/runbook.md`
- `issue-421/evidence/failing-first.txt`
- `issue-421/evidence/repair-proof.txt`
- `shared/stage-3-review/V4/findings.md`

## Left out on purpose

| Left out | Why |
|---|---|
| Scratch clones, whole source trees, mutated copies | They are `epic/334` plus the patches |
| Raw test logs | The totals and the failing-first output are in the READMEs or `evidence/`; every suite has to run again on the final code |
| The 1 MB of pull request facts for the Gate replay | Public data; `gate-series/replay/collect.mjs` collects it again |
| `build-patch.sh` of #379 | It needs whole copies of four documents; the README of #379 shows how to carry the patch to a newer base without it |
| The first version of #383 with its own trace rules (689 lines) | Rejected: it repeated the rules of #384 |
| The mutated control copy and the log of the Gate replay | Both can be made again with `gate-series/replay/`; the log was never stored |
| The two settings trees for the #421 loader scripts | Copies of `.github/groundwork/`, one without the key `teamAccess`; rebuild them if the scripts are needed |
| Earlier patch rounds and per-task duplicates of the Gate patches | Replaced by the final ones |
| Prompts, delegation packets, run ledgers | Working files; their verdicts are in the READMEs |
| Copies of issue and PR bodies, and their edit scripts | The live issues hold the result |
| The manifest of the test App | The test App was dropped (D-38, D-39) |
| The coordinating session's own notes and chat | Private; its decisions are in `shared/decisions-for-the-owner.md` |
