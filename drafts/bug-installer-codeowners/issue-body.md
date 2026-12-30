## Outcome

The installer finds a project's `CODEOWNERS` in any letter case, as GitHub does. The preview warns about the lines that GitHub really reads, and an adoption never puts our file in front of theirs unnoticed.

## Serves

## Scope

In:
- `gw install`: the warning "Code owners" of the preview reads the `CODEOWNERS` that GitHub reads.
- `bootstrap` with adoption: a `CODEOWNERS` in the root or in `docs/`, in any letter case, is a collision.
- One list of the places for both.

Out:
- Gate, `inbox` and `kit-update`: `#639`.
- `check`, which reads only `.github/CODEOWNERS` and reports any other place as missing.
- Two spellings in one place.

## Touches

- `scripts/groundwork/bootstrap-repo.mjs`
- `scripts/groundwork/bootstrap-tree.mjs`
- `scripts/groundwork/bootstrap.test.mjs`
- `scripts/groundwork/install-preview.mjs`
- `scripts/groundwork/install-preview.test.mjs`

## Acceptance criteria

- [ ] AC1 For a project with `Docs/codeowners`, the preview quotes the deciding line of that file. With `Codeowners` beside `docs/CODEOWNERS` it quotes the line of the first.
- [ ] AC2 The adoption plan has a failing row for a project with `docs/codeowners`, and applying it stops before any write.
- [ ] AC3 For the exact names nothing changes: the tests that exist pass unchanged.

## Verification plan

AC1: `node --test scripts/groundwork/install-preview.test.mjs`
AC2: `node --test scripts/groundwork/bootstrap.test.mjs`
AC3: `node --test "scripts/**/*.test.mjs"`. With `tests.diff` alone, 3 tests fail.

## Risk

low: 27 lines, and only a project with an odd spelling sees a difference.
Back-out: revert the squash commit.

## Context

- Found while `#639` was reviewed. A probe of 2026-12-30 in `wimdotgg/groundwork-drill` shows that GitHub reads `CODEOWNERS` and its folder in any letter case: `#657`, "Executed checks".
- `scripts/groundwork/install-tree.mjs` already takes `docs/codeowners` for a collision in any letter case. The preview and the adoption do not.
- Order: after `#639`, whose tree the patches rest on. They share no file with it.
- Protected paths: `scripts/groundwork/`. The PR needs the owner's approval.

## Reproduction

1. Take a repository that has `docs/codeowners` with `* @other` and no other `CODEOWNERS`.
2. Run `gw install` up to the preview, or the adoption plan of `bootstrap`.

## Expected vs actual

Expected: the preview quotes `* @other`, and the adoption plan stops with a collision.
Actual: the preview does not quote that line. The adoption plan has 0 failing rows, and our `.github/CODEOWNERS` would then switch the project's file off.
