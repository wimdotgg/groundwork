# Claim notes for #419

## Files here
| File | For |
|---|---|
| `ac3-options.md` | The decision on AC3, with proof and proposed issue text |
| `sitting.md` | The owner's pages: 4 visits, about 91 clicks (were 6 and 114), and the fallback with own Apps |
| `issue-text.md` | The new text for the issue, to paste |
| `runbook.md` | The agent's steps around the visits |
| `419.patch` | `docs/adopt.md`, `setup.md`, `spec.md`, `overhaul/log.md`; every open fact is `[[GAP 419-n: ...]]` |
| `0-base-409-docs.diff` | The documents of #409 with its one conflict against #614 solved (both sides kept) |
| `scratch/proof.mjs`, `scratch/out-*` | Script and outputs behind `ac3-options.md`; `kit`, `drafts-kit`, `work` are clones |

**Base:** `419.patch` changes sentences that #409 brings, so it applies on `epic/334` db512a5 plus `0-base-409-docs.diff`. After #409 has merged it is meant to apply alone.

## Order at the claim
1. All of #409, #416, #604, #605, #609, #399, #598, #408 merged. Read #409 as merged: if its sentences differ, `git apply --index --3way 419.patch` conflicts there; the merged text wins.
2. Check that the issue has the text of `issue-text.md`.
3. Compare every sentence on `gw on` and `gw drill` with merged code and its real output (GAP 419-2).
4. Runbook steps 0 to 9 with the visits. AC8. Fill the gaps, only from saved evidence or live GitHub.
5. `git grep -n 'GAP 419' docs` prints nothing before ready.
6. Two commits are not needed: no code. Full suite in two groups, `plan-lint` once in the background.

## Touches
- As in the issue: the four documents.
- To widen, one line each:
  - `scripts/groundwork/stubs/setup/epic.md`: "The owner applies `accepted` to this epic" is as outdated as step 3 of `docs/setup.md`; now it is "approves this epic's `plan/E` PR". Its test: `setup-epic.test.mjs`.
  - `AGENTS.md`, "Adoption": #409 leaves "On is not available yet: say so". Protected path, still no approval into `epic/334`. If #609 has not changed it, it belongs here.
  - `docs/adopt.md` sections 8 and 9 of the older way also say "accept the Project setup epic"; same file, left as they are because #346 removes that way. Say so in the PR.
- `scripts/look*.mjs`: none.
- Section 7.1 of the spec still says that `accepted` approves an Epic. Its new text is in #408, which leaves only "project setup step 3" to this task.
- #343 has the type Feature, not Epic, so this session closes it, as with #339.

## Proofs per criterion
| AC | Proof |
|---|---|
| 1 | Log, "Early Look": already filled from the merged `look.md` |
| 2 | Test names, runbook 3 and 4 |
| 3 | Runbook 0.4 and 1 to 7, visits 1 to 3 |
| 4 | Runbook 0.3, 0.5, 1.1, 6.1, 9.1; visit 1.1 |
| 5 | `419.patch`; follow each documented command against the record |
| 6 | Log |
| 7 | `release 419 --merged`, then close #343 |
| 8 | Runbook 9.2 |
| 9 | Runbook 5.2 and 7.6 |

## Not proven, only the sitting can show it
- Whether the install page offers the personal account after **Make public**; what the button and its question look like. The place is from GitHub's documentation ("Modifying a GitHub App registration").
- Whether the link with account and repository filled in works for our Apps; without it visit 1 has 8 clicks more.
- Whether GitHub accepts the five import files on a personal account.
- `/issue-types` on a personal account: a refusal there stops the drill before any write.
- That Gate's workflows work in an installed project; #399 is not merged.
- Every click count and the agent's times: estimates.

## Size
See the end of the handover. Room is needed for the filled gaps: the log lines get longer, not more, except the row for five tasks (4 more) and the copied log entries. If those do not fit under 400, link them in the PR.
