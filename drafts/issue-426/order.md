# Order: #426, #613, #389, #427

| Task | Needs from before | Gives to the next | May be prepared earlier |
|---|---|---|---|
| #426 landing | Every task before it closed: stages 5 and 6A, #399 (by way of #404), #425. App permissions from #401. A practice PR with the final tree that passed CodeQL. No other PR open into `epic/334` | The squash SHA (`LANDING_SHA`), the sync, environment `main` with the key, `scripts/gate/` on `main` | Environment `main` and its key, in visit 1 of #401; the PR body; the review brief; the practice PR as soon as the tree is final |
| #613 closes issues of closed updates | #426 merged (it starts from `main`), with #405 in it | A merge on `main`, then a **second sync** into `epic/334` | The two patches, on the landed tree; the review |
| #389 switch | #613 merged and synced; every open PR updated once from its base; the runbook of #396 with its drill results | Gate decides; lanes `merge`, `update`, `sync`, `dependency` on, or named as off | The PR with the runbook text; the saved rulesets of today |
| #427 closing | #389 closed, its `Log entry`; those of #401 and #421 to #425 | "Release may go"; then the owner merges the release PR, and #428 is free | Texts for `docs/setup.md`, `docs/adopt.md` and the log; the release text |

**The hold on the release.** The merge of #426 opens a release PR by itself, and every later merge to `main` renews it. No rule stops the owner from merging it early; only the text does. It stays unmerged until #427 has merged. The lane `release` joins `GATE_SWEEP_LANES` last: by the owner, in #427, after this release is published (`427/claim-notes.md`).

**No release with #395 but without #399.** #564 and #578 fall under the same rule (D-112). Before the landing, prove it twice: #399 is closed as completed, and `scripts/kit-update.mjs` holds `.github/workflows/gate.yml` in `KIT_PATHS` and the option `--allow-deletions`. `scripts/gate/` alone proves nothing: it has been there since #403.

**No PR into `epic/334`** from the claim of #426 until #389 closes, except the syncs after #426 and #613 and the PR of #389. The sync after #613 merges before #389 is claimed, because AC1 of #389 wants the sync merged and no other PR open.

**The revert of the landing is never synced into `epic/334`:** it would remove the product there.

## Owner visits

| Visit | Where | Page | About |
|---|---|---|---|
| 0. With #401, visit 1: place and key in `groundwork` | Computer | `../issue-401/sitting.md`, B3 and C | 15 more there |
| 1. The landing | Phone or computer | `shared/owner-steps/426-landing.md` | 15 clicks |
| 2. Approve #613, trial run on | Phone | `shared/owner-steps/389-switch-on.md` | 10 clicks |
| 3. Gate answers | Phone | same | 6 clicks |
| 4. The switch | Computer or phone browser | same | 23 clicks, with a wait after the first three and one before the last two |
| 5. Helpers, up to four short stops | Phone | same | 5 clicks each |
| 6. Release | Phone | `shared/owner-steps/427-release.md` | 6 clicks, and 4 for the release lane once the version is out |

The clicks are counted from the steps, not tried on GitHub.

## Decided by the overseer, 2026-12-26 about 21:58Z

1. **Landing title:** `feat(gate)!: add Gate and its sweep, Epic branches, Look and the additive install`. It is the whole release entry. The `!` stands for the updater that every project copies by hand first; the version is 0.12.0 with or without it.
2. **Update instructions:** in `docs/setup.md`, and an agent adds them to the text of the published release. Checked: `evidence/release-edit.txt`.
3. **AC7 of #426:** the `gate` log proves `GATE_MODE`; the owner reads `GATE_SWEEP_LANES` again at the start of #389. Text: `426/issue-text.md`.
4. **Fewer visits:** the environment with #401 (`401-block.md`); the approval of #613 together with `shadow`.
