# #421 settings loader and ruleset-name exporter (S6B-1)

## What this is
`scripts/lib/settings.mjs` exports `rulesetNameLiteral`, `bootstrap-repo.mjs` imports it, and a parentless issue with empty `Serves` now counts as well formatted. AC3 (both settings shapes load) needed tests only.

## State in one line
Drafted and passed review, not claimed. Council trial on badcc58, 2026-12-25: full suite 2,070 of 2,070.

## Base and how to apply
On hold until the owner lifts it; see "Where things stand" in #334.

Drafted on f0bdd61; applies on ead3e32 and on `epic/334` badcc58 (`git apply --check` OK, 4 files +158 -7).

    git fetch origin drafts/334
    mkdir -p .artifacts && git archive FETCH_HEAD drafts/issue-421 | tar -x -C .artifacts
    node scripts/agent/token.mjs exec -- node scripts/agent/claim.mjs 421 --session <id> --agent <model>/<harness>
    git fetch origin issue/421 && git switch -c issue/421 origin/issue/421
    git apply .artifacts/drafts/issue-421/issue-421-final-tests.patch
    git apply .artifacts/drafts/issue-421/issue-421-final-fix.patch

Commit after each `git apply` to get the two planned commits (tests, then fix). `issue-421-final.patch` is both in one.

## Files here
- `issue-421-final.patch`: whole change.
- `issue-421-final-tests.patch`: tests only, 2 files +149 -3.
- `issue-421-final-fix.patch`: code only, 2 files +9 -4.
- `evidence/failing-first.txt`: failing run before the fix.
- `evidence/repair-proof.txt`: failing runs that show the repaired tests catch a break.
- `evidence/main-loader-ead3e32.txt`: `main`'s loader against both settings shapes.
- `main-loader.mjs`, `draft-loader.mjs`: scripts that compare the two shapes. They import fixture folders that are not published, so they do not run from here.

## Reviewed
Claude Opus 5.6 (Anthropic; writer Claude Sonnet, same vendor).
- Round 1: pass, with R1 (medium: the real-settings test was circular), R2 (low: false comment on issue-format), R3 (nit: double import). All three repaired.
- Round 2: pass, nothing new.

## Tests run
- Full suite before the repairs: 2,048 of 2,048.
- 6 affected files on the repaired code: 370 of 370 (`node --test scripts/lib/settings.test.mjs scripts/groundwork/bootstrap-repo.test.mjs scripts/groundwork/apply-settings.test.mjs scripts/ci/settings-plan.test.mjs scripts/groundwork/check.test.mjs scripts/groundwork/bootstrap.test.mjs`).
- Failing first (`evidence/failing-first.txt`, from an earlier version of the tests): 38 tests, 35 pass, 3 fail. The published tests patch alone gives 2 tests, 0 pass, 2 fail, because both files stop at the missing export `rulesetNameLiteral`.
- `origin/main` loader at ead3e32: today's shape and the shape without `teamAccess` both load 5 rulesets, comparison rows equal.

## Known faults
- `apply-settings.mjs` keeps its own copy of the exporter until #436, as AC2 requires; `bootstrap.mjs` still imports from it.
- The issue text mentions `epic/344`; the base is `epic/334`.

## What is left
About 35 active minutes after the claim.
1. Claim, apply, two commits.
2. Full suite on the final head.
3. PR into `epic/334`. Name in it: the adoption report's issue count now uses `validateIssueSyntax` for every issue, and the exporter copy stays in `apply-settings.mjs` until #436.
4. Green checks, squash merge, `release 421 --merged`. It must land before #423.

## Do not do again
- Do not edit `.github/groundwork/settings.json` here; #423 migrates it.
- Do not move or delete the exporter in `apply-settings.mjs`.
