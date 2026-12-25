# #424 kit-update exclusions and project files (S6B-4)

## What this is
Fix in `scripts/kit-update.mjs`: ignored and untracked exclusions no longer break the run, project files are not lost or overwritten, rollback restores untracked bytes, and groundwork's own `legacyEpics` and `checks` keys stay out of a project's config.

## State in one line
Drafted, reviewed and tested as one patch, not claimed; at 554 changed lines it is split into two PRs (decided 2026-12-25, no owner label asked for).

## Base and how to apply
On hold until the owner lifts it; see "Where things stand" in #334.

Drafted on f0bdd61; applies on `epic/334` badcc58 (`git apply --check` OK, 2 files +497 -57, 554 lines).

    git fetch origin drafts/334
    mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-424 | tar -x -C .artifacts
    node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 424 --session <id> --agent <model>/<harness>
    git fetch origin issue/424 && git switch -c issue/424 origin/issue/424
    git apply .artifacts/drafts/issue-424/issue-424.patch

Proof run, from the repository root with the patch applied (the script resolves the repository three folders up from itself, so copy it first; it needs tag `v0.11.1` and commit f0bdd61 locally):

    git fetch origin --tags
    mkdir -p .artifacts/issue-424/proof
    cp .artifacts/drafts/issue-424/proof/proof.mjs .artifacts/issue-424/proof/
    node .artifacts/issue-424/proof/proof.mjs --script "$PWD/scripts/kit-update.mjs"

Options: `--only id,id` runs chosen scenarios, `--keep` is accepted. Scratch projects go under `.artifacts/issue-424/proof/tmp/`. On Windows run it from a short path: with a worktree root of 119 characters all 12 scenarios failed with `Filename too long` (council trial, 2026-12-25), because the scratch remotes do not set `core.longpaths`.

## Files here
- `issue-424.patch`: the change and its tests.
- `contract.md`: behaviour rules C1 to C10 and the additions.
- `proof/proof.mjs`: runs `kit-update` on scratch projects built from `v0.11.1`.
- `evidence/unit.txt`: `node --test scripts/kit-update.test.mjs scripts/groundwork/bootstrap-tree.test.mjs`, 81 of 81.
- `setup-225.md`: proposed replacement text for `docs/setup.md:225`; not in the patch.

## Reviewed
Kimi (Moonshot; writer Claude Sonnet).
- Round 1: fail. R1 blocker (pathspec globs), R2 major (commit made but reported failed), R3 major (ENOTDIR on workflows), R4 minor (test gaps). All fixed.
- Round 2: pass, no findings.

## Tests run
- Full suite, 48 files, on the draft over f0bdd61: 2,050 of 2,050. Council trial on badcc58, 2026-12-25: 2,072 of 2,072. Both are for the single patch, not for the two parts.
- Regression tests against the code before the round 1 fixes: 51 tests, 47 pass, 4 fail.
- Proof on `v0.11.1` trees: new script 12 of 12 scenarios (214 of 214 checks); original script 0 of 12.

## Known faults
- A project's first update runs its OLD `kit-update.mjs`; `setup-225.md` describes the damage and the workaround.
- The merge of a project's own `legacyEpics` or `checks` is reachable only once the config loader accepts them (#382). For #382: do not import `GROUNDWORK_ONLY_KEYS` into `kit-update.mjs`; make `loadConfig` accept both keys.
- The issue text mentions `epic/344`; the base is `epic/334`.

## What is left
1. Claim, create the second issue as the handover note in #424 says, and cut the patch in two (about 60 minutes in all). The drafting session assigned each changed line to its function or test:

   | PR | Content | Lines |
   |---|---|---|
   | #424, first: writes and rollback | local-state checks, refusals, write audit, rollback, review findings R1 to R3, their tests (roughly contract C1 to C4 and C6) | about 352 |
   | new issue, second: removals and reporting | removals, notices, C5, C7 to C10, report output, their tests | about 202 |

   - Not written or tested: the first PR must also keep restore copies of untracked files due for removal, or a failed `git add` still loses them.
   - Until the second PR merges, removals stay as on the base branch, deletion through a directory link included.
   - If the owner offers `size-exception`, the patch can go in as one PR. Do not ask or wait for it; agents never apply it.
2. For each part: its own review by another vendor, the full suite on the final head, and the proof scenarios that apply to it. All 12 scenarios have to pass after the second part.
3. Decide where the `docs/setup.md:225` text lands (not recorded); this task's Touches do not include `docs/`.
4. In the PR, say that the five shipped tests listed in #424 under "From #464" were left alone.
5. PR into `epic/334`, green checks, squash merge, `release 424 --merged`.

## Do not do again
- AC5 means only that the set of paths an update removes does not change; the guard itself is #399.
- Do not add kit paths beyond `scripts/kit-update.test.mjs`; `docs/plans/README.md` and CODEOWNERS stay out.
- Do not touch `scripts/lib/`, `docs/` or the five shipped tests.
- Edited and committed kit files are still replaced, now named in a notice: accepted.
