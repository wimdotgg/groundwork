# Contract: install groundwork into an existing project (#415 and its parts)

## Input
- **Kit:** one groundwork release tag. `gw install` and everything it loads come from that checkout, never from the files of the target. The command runs from a clean groundwork checkout whose `HEAD` is that tag's commit; files, labels, rulesets and Look all read that checkout, so there is one kit version.
- **Target:** a local clone of `OWNER/REPO`, plus GitHub reads. The head commit of the default branch is pinned.
- **Look:** runs fresh at every call. An unreadable file listing, collision list, issue list or label list refuses. Other blockers and unreadable fields are listed in the PR; they block On, not the install.
- **Decision file** (local, ignored, `.artifacts/adoption/OWNER-REPO.json`): written by the first run, edited by the owner or the agent that records the owner's choices.

```json
{ "schemaVersion": 1, "target": "o/r", "head": "<sha>", "kitTag": "vX.Y.Z", "adoptedAt": "2026-12-26T03:00:00Z",
  "issues": [{ "number": 7, "bodySha256": "<hex>" }],
  "files": { ".github/workflows/ci.yml": "keep", ".gitignore": "merge", "AGENTS.md": "add-beside" },
  "leaveOut": [".github/workflows/deploy.yml"],
  "typeLabels": { "type:maintenance": "Chore" } }
```

Every collision is prefilled with `keep`. A collision without a row, a row without a collision, or an unknown word refuses.

## Output
1. `gw install OWNER/REPO --clone DIR --issue N`: writes the decision file when there is none; otherwise prints the file table and the exact PR text. Writes nothing to GitHub or to the clone.
2. The same with `--write`: one local commit on `issue/N` whose parent is the pinned head, a push, one PR to the default branch. No merge, settings, ruleset, label, deploy or issue write.

## What each decision does
| Decision | Effect |
|---|---|
| `keep` | No change to the path. Also recorded in `.github/groundwork/kept-files.json`, so that no later `kit-update` replaces or deletes it. |
| `add-beside` | Our file goes to `.groundwork/groundwork/<path>`; theirs stays. Refused if that place is taken. Recorded as kept too. |
| `merge` | Only `.gitignore`, `.github/CODEOWNERS`, `AGENTS.md`, `CLAUDE.md`. Their text stays byte for byte. In the two files where the last matching line wins, our lines go above theirs, so their rules still win. Any other file refuses and asks for `keep` or `add-beside`. |

`.gitattributes` has no `merge`: our `* text=auto eol=lf` would change the line endings of all their files.

## Never touched
- Any path of theirs without a decision, any issue, label, ruleset, setting, release or deploy, and `main`.
- Never installed and named in the PR as retired: `pr-metadata.yml`, `protected-labels.yml`, `scripts/ci/protected-labels.mjs`, its test and fixture, the event policy in `settings.json`. A `pr-metadata.yml` of theirs is always kept, without a question.
- `LICENSE` is never added (#258), and no second readme.
- Release files are one group (`release-please-config.json`, `.release-please-manifest.json`, `version.txt`, `CHANGELOG.md`, `release-please.yml`): if the project has one of them or a `v*` tag, none is added. Otherwise a project at v0.4.0 would get `version.txt` 0.0.0.
- An installed project (`kit-version.txt` or `config.json` present) refuses.

## After an interruption
| State found | What the rerun does |
|---|---|
| Decision file, no branch | Preview or write again. A moved head, or an issue opened after `adoptedAt`, refuses; a new decision file takes over the old decisions. |
| Failure while writing files | The rollback of `kit-update` restores the clone. |
| Local `issue/N` with our tree and the pinned parent | Pushes and opens the PR, without a second commit. |
| Remote `issue/N` with that commit | Opens the PR. |
| PR open | Prints its URL; changes nothing. |
| `issue/N` with anything else | Refuses and names the branch. Never resets, forces or deletes. |

## Baseline file, agreed with #537/#414
`{"schemaVersion":1,"adoptedAt":"…Z","issues":[{"number":12,"bodySha256":"…"}],"pickedUp":[]}`, one entry per line, no other top-level key. `adoptedAt` in whole seconds and no earlier than the newest listed issue. Refuse above 1 MB. Validate with `parseAdoption`.
Issues: open and closed (D-85). Pull requests and the setup issue are left out.

## Conditions of D-85
- Merged CODEOWNERS: compute who owns each protected path; stop with the causing line when it is not only the owner.
- Release files left out: one sentence says what is missing.
- AGENTS.md / CLAUDE.md: our part between markers; a second run changes nothing.
- Rerun counts issues opened since the baseline.
- `kept-files.json` is read from the default branch and is a protected path.
- Labels: exactly one `type:*` and at least one `area:*` where the project has such labels; setup issue open, no sub-issues.
