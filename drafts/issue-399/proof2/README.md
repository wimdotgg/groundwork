# Update proof for #399

Run from this folder in Git Bash on Node 24, so that Git's `usr/bin` is on PATH. `--source` names the clone, default `../new`; its HEAD at the start of a run is installed as v0.12.0 over a v0.11.1 project.

```sh
node run.mjs clean|changed|kept|twice|old [--source <clone>]   # builds project-<case>, prints JSON, exit 1 on a failed expectation
node load.mjs clean changed kept                               # imports every shipped script
node tests.mjs clean 1                                         # then 2: the two halves of the shipped tests
```

Cases:

- `clean`: no project edits.
- `changed`: `scripts/lib/trust.mjs`, `AGENTS.md` and `limits.draftLeaseMinutes` edited, `scripts/lib/project-only.mjs` added.
- `kept`: `scripts/lib/trust.mjs` edited and named in `.github/groundwork/kept-files.json`. The file is the same in v0.11.1 and the new commit, so keeping it does not mix releases.
- `twice`: the second run on the same tag. Every case checks it.
- `old`: update with the v0.11.1 updater, check the one-line stops, revert, update with the new one.

GitHub is a fake client over the clone; nothing is pushed.

`tests.mjs` splits by the measured seconds in its table. Update the table when a slow test file is added.
