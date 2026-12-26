# #399 feat(kit): carry Gate and guard kit deletions (S4B-11)

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

Gate code and workflows enter the kit, and kit updates cannot silently delete kit paths in projects that have not explicitly completed cutover. Protected-label automation remains unchanged here; #397 deletes it later. `accepted` remains valid for this legacy Epic until #440.

## Touches

- `scripts/kit-update.mjs`
- `scripts/kit-update.test.mjs`
- `docs/spec.md`
- `scripts/agent/review-queue.mjs`

## Acceptance criteria

- [ ] AC1 This task deletes nothing; #397 deletes the old checks and protected-label automation.
- [ ] AC2 The protected-label workflow and its Actions event policy are unchanged.
- [ ] AC3 `accepted` remains in the existing labels declaration and in `config.json` `labelActors`, and `validLabels` still validates timeline actors for every retained protected label; this Epic's `legacyEpics` entry and readiness remain intact (B2/B3).
- [ ] AC4 `KIT_PATHS` transports `scripts/gate/`, `.github/workflows/gate.yml`, `gate-signal.yml`, and `gate-sweep.yml`, with normal pin rewriting and no addition of the admin-only control plane.
- [ ] AC5 A pre-cutover kit update refuses every kit-path deletion before writing and names the required post-cutover Chore. The explicit default is `--allow-deletions`, accepted only with a linked completed Gate-cutover record because a tag proves no project state; on that selected release it permits only the named kit deletions.
- [ ] AC6 Tests cover pre-cutover refusal, post-cutover explicit deletion, modified-file preservation, excluded/control paths, and idempotent rerun; no test or fixture disappears, and the active Gate drill is rerun in the drill repository.
- [ ] AC7 The specification documents the deletion guard and retains `accepted`/label-actor validity and protected-label stripping until #397 and #440 perform their respective removals.
- [ ] AC8 On a project tree of `v0.11.1`, copying `scripts/kit-update.mjs` from the new tag, committing it and then running the update brings `scripts/gate/` along in that one run, and `review-queue`, `gw` and every shipped test load. After an update with the old updater instead, each script that imports Gate stops with one line that names this step, not with a module error.
