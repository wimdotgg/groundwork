# #424 kit-update exclusions and project files (S6B-4)

## What this is
Fix in `scripts/kit-update.mjs`: ignored and untracked exclusions no longer break the run, project files are not lost or overwritten, rollback restores untracked bytes, and groundwork's own `legacyEpics` and `checks` keys stay out of a project's config.

## State in one line
Drafted, reviewed and tested, not claimed; at 554 changed lines it needs an owner choice before a PR.

## Base and how to apply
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

Options: `--only id,id` runs chosen scenarios, `--keep` is accepted. Scratch projects go under `.artifacts/issue-424/proof/tmp/`.

## Files here
- `issue-424.patch`: the change and its tests.
- `contract.md`: behaviour rules C1 to C10 and the additions.
- `proof/proof.mjs`: runs `kit-update` on scratch projects built from `v0.11.1`.
- `evidence/unit.txt`: a test run, 81 of 81.
- `setup-225.md`: proposed replacement text for `docs/setup.md:225`; not in the patch.

## Reviewed
Kimi (Moonshot; writer Claude Sonnet).
- Round 1: fail. R1 blocker (pathspec globs), R2 major (commit made but reported failed), R3 major (ENOTDIR on workflows), R4 minor (test gaps). All fixed.
- Round 2: pass, no findings.

## Tests run
- Full suite, 48 files, on the draft over f0bdd61: 2,050 of 2,050.
- Regression tests against the code before the round 1 fixes: 51 tests, 47 pass, 4 fail.
- Proof on `v0.11.1` trees: new script 12 of 12 scenarios (214 of 214 checks); original script 0 of 12.

## Known faults
- A project's first update runs its OLD `kit-update.mjs`; `setup-225.md` describes the damage and the workaround.
- The merge of a project's own `legacyEpics` or `checks` is reachable only once the config loader accepts them (#382). For #382: do not import `GROUNDWORK_ONLY_KEYS` into `kit-update.mjs`; make `loadConfig` accept both keys.
- The issue text mentions `epic/344`; the base is `epic/334`.

## What is left
1. Owner choice: `size-exception` label on one PR (recommended, about 25 minutes), or a split into two PRs of about 352 and 202 lines, with new code and a second issue (about 60 minutes). Where to cut is not recorded. Agents never apply that label.
2. Claim, apply, run the full suite on the final head and the proof.
3. Decide where the `docs/setup.md:225` text lands (not recorded); this task's Touches do not include `docs/`.
4. In the PR, say that the five shipped tests listed in #424 under "From #464" were left alone.
5. PR into `epic/334`, green checks, squash merge, `release 424 --merged`.

## Do not do again
- AC5 means only that the set of paths an update removes does not change; the guard itself is #399.
- Do not add kit paths beyond `scripts/kit-update.test.mjs`; `docs/plans/README.md` and CODEOWNERS stay out.
- Do not touch `scripts/lib/`, `docs/` or the five shipped tests.
- Edited and committed kit files are still replaced, now named in a notice: accepted.
