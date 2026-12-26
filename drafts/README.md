# Drafts and records of epic #334

> **Update 2026-12-26.** The hold is lifted. The section "Newer drafts" is current; everything after it describes the state of 2026-12-25 and is history, except how to fetch a folder.

## Newer drafts, 2026-12-26

| Folder | Task | State |
|---|---|---|
| `issue-388` | #388 Gate workflows | Reviewed; waits for #380 and #381 |
| `issue-392` | #392 keeper setup and shadow sweep | Reviewed; waits for #388 |
| `issue-393` | #393 missing results, #559 inbox | Reviewed; wait for #392 |
| `issue-395` | #395 rulesets, drill edits for #396, owner steps for #389 and #396 | Newest version; review not recorded |
| `issue-564` | #564 Gate rules only where Gate works | First half, not reviewed |
| `issue-415` | #550, #558, #563, #552, and the contract for #415 | #550 reviewed, the others in review |
| `issue-380/by-hand` | #380 and #381 after the owner's approvals | Checked list, run by hand |

The five Gate patches (#388, #392, #393, #559, #395) apply one after another, and so do #550, #558, #563 and #552; each README names its base. No suite has run on that base. A task still needs its claim, a full test run and a review of its final code, and the live issue wins.

**Merged since 2026-12-25, their folders are history:** `issue-379`, `issue-382`, `issue-383`, `issue-384`, `issue-385`, `issue-387`, `issue-410`, `issue-421`, `issue-424`, `issue-481`, `issue-484`, `issue-485` and `gate-series`.

Decisions made for the owner: `shared/decisions-for-the-owner.md` (D-1 to D-42) and `shared/decisions-for-the-owner-2.md` (D-43 to D-95).

Changed copies: a note on top of the READMEs of #392, #393 and #395, and session ids in `issue-388/pr-text.md` became `{{SESSION_ID}}`. Test logs, delegation packets and machine paths were left out.

# State of 2026-12-25

This branch keeps drafts, evidence and records of [epic #334](https://github.com/wimdotgg/groundwork/issues/334) while its work is on hold. It starts at `epic/334` badcc5828bd87e091c7dfa7db99a4c73d2c54a61. It is never merged, has no PR, and only `drafts/` differs from that commit. Delete it after #440.

The issues win over every file here, and the live `epic/334` wins over both. **No draft was reviewed on badcc58**, which is newer than every draft. On 2026-12-25 a council reviewer applied the drafts there in a clean clone and ran the full suites once: #379 2,052 of 2,052, #421 2,070 of 2,070, #424 2,072 of 2,072, all nine Gate patches 2,510 of 2,510, #382's two patches alone 2,064 of 2,064. A draft is a proposal: the task that uses it still needs its claim, its review and a full test run on the final code.

## Get a draft

Everything here is on hold: claim nothing until the owner has lifted the hold ("Where things stand" in #334). Then, from the root of your worktree, after the claim, with your task number:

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
