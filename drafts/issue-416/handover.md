> **#416 merged as 5a5989ba, history.** Do not apply the patches here.

> 2026-12-28: `1-416.diff`, `../issue-604/2-604.diff` and `../issue-605/3-605.diff` are repaired for D-160 and D-165; `../issue-609/claim-notes.md` says what changed. All three have no room left, so point 2 under "At each claim" is old.
> 2026-12-27T15:01Z: the base is a new one, with the repaired Gate of #396 (D-151). `1-416.diff` here and `../issue-604/2-604.diff` are rebuilt on it, `../issue-605/3-605.diff` is unchanged; order and trees are in `../trees.md`. `0-base.diff` is history.
> Saved 2026-12-26T18:05Z from the worktree of the thread. On this branch: `drafts/0-base.diff` and `drafts/1-416.diff` lie here in `issue-416/`, `drafts/2-604.diff` in `issue-604/`, `drafts/3-605.diff` in `issue-605/`. `pr-notes.md`, `contract.md`, `contract-R2.md` `look-gate-fixture/`, `drill-with-step3/` and `review/imports.txt` lie here too. Every other path (`drafts/commits/`, `work-f`, the rest of `review/`) exists only in that worktree.

# Handover p416-1 (#416, On): FINISHED 2026-12-26T17:25Z

No claim, lease, process or allowed GitHub write is left. Paths below `.artifacts/`.

## Drafts, in the order they land
| Task | Content | Lines | Kimi | Full suite | Patch |
|---|---|---|---|---|---|
| #416 | `scripts/groundwork/on.mjs`: readiness, On rules derived from the kit, import files | 383 | PASS, round 2 | 3220 of 3220, alone | `drafts/1-416.diff` |
| #604 | `gw on`, token rules, `--create-labels`, `live-rules.mjs` | 394 | PASS, round 3 | 3227 of 3228; the edit-guard timing test (#599) passes alone, 11 of 11 | `drafts/2-604.diff` |
| #605 | `drill.mjs`: live rules, two drill issues, forbidden tag | 370 | PASS, round 2 | 3234 of 3234, whole stack | `drafts/3-605.diff` |
| #609 | merges, Epic branches, `gw drill` | about 390, estimate | text only | not started, waits for #399 | none |

- Base: epic 190eedc plus `drafts/0-base.diff` (drafts #588, #393, #559, #395, #564, #578, the ruleset of #598 and its test line). The four patches together rebuild the reviewed code exactly. Single commits in `drafts/commits/`, checksums in `drafts/SHA256SUMS`.
- Clone `work-f`, tags bf, f416, f604, f605 (write `refs/tags/f605`: a commit id looks the same).

## At each claim
1. Apply on the live epic, with #395, #564 and #598 merged. Compare `gate-rules.mjs`, `rulesets/main.json` and `lib/settings.mjs` with the base here; have what changed read again; full suite.
2. #604 has 6 lines left up to 400. If the rebuild needs more: move the relocation of `createMissingLabels` (about 25 lines) into an earlier task with room.
3. #416 and #605: say in the PR that nothing calls the module yet.
4. PR text: `issue-416/pr-notes.md` (unproven points, owner steps, known limits).

## For #609
- Text is on GitHub. Draft of its Epic branches with tests: `issue-416/drill-with-step3/`, older than f605: take only step 3 from it.
- Contract: `issue-416/contract.md`, part D and everything after it. GitHub's squash title gets ` (#N)`; the Release notes go in as `commit_message`; a refusal counts only when it names Gate.

## Found, for others
- #409: Look called our own `gate.yml` a deploy workflow; fixture `issue-416/look-gate-fixture/`. Without that repair `gw on` refuses every project with Gate.
- #409, spec 14.5 and its AC4: they name `.github/groundwork/on/ruleset.json`. That file does not exist; and a ruleset with the name of ours is no blocker for On.
- #408: `docs/spec.md:1113` lists `createMissingLabels` under `bootstrap-repo.mjs`.
- #436 can stay a pure deletion: `issue-416/review/imports.txt`, checked by Kimi too.
