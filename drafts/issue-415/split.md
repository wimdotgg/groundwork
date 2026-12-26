# Cut of #415 (estimate 1190 changed lines with tests)

| Order | Task | Lines | Files | Waits for |
|---|---|---|---|---|
| 1 | S6A-5a (new): file decisions and the additive tree, pure | 340 | 4 | nothing |
| 2 | S6A-5b (new): `kit-update` leaves kept files alone | 150 | 2 | #403 |
| 3 | S6A-5c (new): `gw install` preview with baseline, reads only | 370 | 4 | 5a, #403, #414 |
| 4 | #415: `--write`, branch, commit, push, PR, resume | 330 | 5 | 5b, 5c; unlocks #416 |

Why each is useful alone: 5a decides and refuses, tested without a network. 5b protects every project that keeps its own file, adopted or not. 5c shows the owner the whole install without writing. #415 writes it.

## S6A-5a `feat(adopt): plan an additive install from per-file decisions`
Serves E7. Touches: `scripts/groundwork/install-tree.mjs`, `scripts/groundwork/install-tree.test.mjs`, `scripts/look-tree.mjs`, `scripts/look-tree.test.mjs`.
- AC1 Every collision Look names needs exactly one of `keep`, `merge`, `add-beside`. A missing, unknown or superfluous row refuses, all problems at once, with the path and the allowed words. Look and the installer use the same collision rule.
- AC2 `keep` gives no entry for the path. `add-beside` gives our file under `.groundwork/groundwork/` and refuses when that place is taken. `merge` keeps their text byte for byte, and only for `.gitignore`, `.github/CODEOWNERS`, `AGENTS.md` and `CLAUDE.md`, with their rules still winning; any other path, a symlink, a directory or text that is not UTF-8 refuses.
- AC3 The plan holds only additions, chosen merges and generated files. The retired files and the event policy are left out and named. `LICENSE`, a second readme and, where the project has a release file or a `v*` tag, all release files are left out and named. The evaluators Gate imports stay in.
- AC4 `config.json` carries none of groundwork's own keys. `issueTypeLabels` holds only labels the project has, exact in case, one label per type; a wrong label, a label given twice or two labels for one type refuses.
- AC5 `kept-files.json` lists every kept, left-out and beside path, sorted. The same input gives the same bytes. `buildBootstrapTree` and `adoptTreeEntries` are unchanged.

## S6A-5b `fix(kit): leave the files a project kept alone on kit-update`
Serves E7. Touches: `scripts/kit-update.mjs`, `scripts/kit-update.test.mjs`. Bug: today the first `kit-update` after an install replaces a kept `ci.yml`, issue form or PR template with ours, and deletes a kept `pr-metadata.yml` once Gate retires ours.
- AC1 A path in `.github/groundwork/kept-files.json` is never written, deleted or given new pins, `ci.yml` included; it appears under `skipped`.
- AC2 No file: today's behaviour. A malformed or unreadable one, or one that lists a path the update itself needs (`kit-version.txt`, `config.json`), refuses before any write.
- AC3 A failing test comes first for a replaced `ci.yml` and a deleted `pr-metadata.yml`.

## S6A-5c `feat(adopt): preview the install with its baseline`
Serves E7. Touches: `scripts/groundwork/install-preview.mjs`, `scripts/groundwork/install-preview.test.mjs`, `scripts/gw.mjs`, `scripts/gw.test.mjs`.
- AC1 `gw install OWNER/REPO --clone DIR --issue N` runs Look fresh and refuses an unreadable or incomplete file, collision, issue or label list, a moved head, a dirty clone, a clone of another repository, a groundwork checkout that is not a clean release tag, and an installed project.
- AC2 Without a decision file it writes one, every collision prefilled with `keep`, the head and tag pinned, and never overwrites one.
- AC3 The baseline lists each open issue once with number and body hash, without the setup issue, in the form #537 reads. Same target and decisions: same bytes.
- AC4 The preview prints the per-file table, new workflows that start after the merge, baseline count, blockers, unreadable fields, retired and left-out files, merge instruction and rollback.
- AC5 No request but GET and no change in the clone. In a project's own copy, `gw install` refuses, because the installer does not ship; `start` and `status` are unchanged.

## #415 `feat(adopt): open the additive install PR`
Touches: `scripts/groundwork/install-write.mjs`, `scripts/groundwork/install-write.test.mjs`, `scripts/kit-update.mjs` (exports only), `scripts/gw.mjs`, `scripts/gw.test.mjs`.
- AC1 Only `--write` writes, after every check of the preview has passed again.
- AC2 One commit on `issue/N` with the pinned head as parent and one PR to the default branch, by the agent App, with the labels given by `--label`, each of which must exist. Unselected files are byte-identical.
- AC3 Each interruption in the contract's table ends as written there, without a second commit or PR and without force, reset of their work or deletion of a branch.
- AC4 A failure while writing restores the clone with `kit-update`'s rollback, which exists once.
- AC5 No write to `main`, issues, labels, settings, rulesets, deploys, and no merge.
- AC6 The old bootstrap and adoption tests pass unchanged.
