# Sync of `main` (0.12.3) into `epic/334`, order of D-223

Tried on 2026-12-30 with `main` 72caea81 and `epic/334` 89598fbd, in local worktrees; nothing was pushed.

1. **First #429 carries `step1-epic.patch`:** `gate-sweep.yml` as on `main` (three `environment:` lines) and the two pins in `scripts/groundwork/repository-files.test.mjs` (lines 77 and 96). 2 files, 5 lines added, 5 removed, patch id c3168a17849ed045a117d4d0c6d68de93ecf624a. Alone on the epic: 213 of 213 tests in the seven files below.
2. **Then the sync, before #430.** One conflict: `scripts/groundwork/check.test.mjs`. Take the epic's whole version (`git checkout --ours`): `main` changed only two lines there since the sync of 0.12.1, and both stand in `repository-files.test.mjs` on the epic. Check that again if `main` has moved. 214 of 214 tests in the seven files; without step 1 it is 212 of 214, red are `#404` and `#425 AC1`.
3. Full suite on the real merge before "ready". Merge with a merge commit, never a squash.

Why not in one PR: Gate refuses in a sync every changed file that Git did not conflict on (`syncErrors` in `scripts/ci/pr-metadata.mjs`).

Seven files: `scripts/groundwork/repository-files.test.mjs`, `scripts/groundwork/check.test.mjs`, `scripts/gate/workflows.test.mjs`, `scripts/look-files.test.mjs`, `scripts/groundwork/bootstrap-tree.test.mjs`, `scripts/ci/failure-alert.test.mjs`, `scripts/gate/sweep.test.mjs`.

## Wording for the body of the sync PR

The bullet has to stand exactly like this; the explanation goes under `## Summary`.

```markdown
## Conflicts
- `scripts/groundwork/check.test.mjs`
```

For the summary: "`check.test.mjs` keeps the version of the epic: the two lines that `main` changed there have moved to `repository-files.test.mjs`, where #429 has already changed them."
