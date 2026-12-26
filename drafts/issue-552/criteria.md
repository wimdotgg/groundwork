# #552 feat(adopt): preview the additive install with its baseline (S6A-5c)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

The owner sees the whole install before anything is written: `gw install OWNER/REPO` prints the table of files, the baseline and the exact text of the PR, and changes nothing in the project.

## Touches

- `scripts/groundwork/install-preview.mjs`
- `scripts/groundwork/install-preview.test.mjs`
- `scripts/gw.mjs`
- `scripts/gw.test.mjs`

## Acceptance criteria

- [ ] AC1 `node scripts/agent/token.mjs exec -- node scripts/gw.mjs install OWNER/REPO --clone DIR --issue N` writes the decision file on its first run and prints the preview on a later one. Every refusal of #563 ends the command with exit 1, the reason and the next step.
- [ ] AC2 The preview returns the plan, the baseline, the title, the body, the labels and the pinned head next to the printed text, and both hold the same body, so that #415 writes exactly what was shown.
- [ ] AC3 A rerun shows how many issues were opened since the baseline, with their numbers, and changes nothing by itself. An older issue that the decision file lacks refuses.
- [ ] AC4 The preview shows the decision for each file, new workflows that start after the merge, what our `.gitignore` lines newly ignore, blockers, unreadable fields, retired and left-out files, the baseline count, the open PRs, how to merge under the project's own rules, and the rollback. It says that open PRs stay on their branches and are not part of the baseline, and that a new public repository needs its Dependency graph on.
- [ ] AC5 It stops with the line that causes it when the merged CODEOWNERS gives a protected path to anyone but the owner. It also stops when a label given with `--label` does not exist, when the project has `type:*` or `area:*` labels and the PR would not carry exactly one type and at least one area, and when the setup issue is closed or has sub-issues.
- [ ] AC6 It sends only GET requests and changes nothing in the clone. A project's own copy refuses `install`, because the installer does not ship; `start` and `status` work as before.
