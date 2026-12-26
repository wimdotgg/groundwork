> History since 2026-12-26: the order now stands in `../RESUME.md`.

# Lane plan, epic #334

State: 2026-12-25, after the reorder that cut waits in the later stages (`D-37` in `decisions-for-the-owner.md`). Live links win over this file.
**Hold: nothing new starts until the owner says `continue`.** The tables say what is possible after that.
Chain to #440: 36 steps by `plan-lint` on 2026-12-25 (54 before this order). Chain to the first landing #426: 21.

## What can start, and when

| When | Start | Notes |
|---|---|---|
| No open blocker | #410, #421, #424 | Not claimed, by the hold. #418 and #480 are merged |
| #421 merged | #422 | Same files as #421 |
| #410 merged | #411 | Read-only. Needs a review of `look.mjs` by another session before its first read |
| #411 and #480 merged | #412 | New: runs before #382 and fills the wait for the sitting |
| #418 or #424 merged | nothing on its own | #418 is one of five waits on #382; #424 is a wait on #403 |
| #370 merged | #379 | Both change `docs/spec.md` and the log |
| #380 closed | #381 | Owner sitting |
| #379, #380, #381, #412, #418 closed | #382 | If #412 is late while the rest is done, turn the link between #382 and #412 around |
| #382 merged | #383, #402 | |
| #383 merged | #384, #385, #387, #481, #485 | |
| #381 closed, #383 merged | #485 | |
| #384 merged | #484 | |
| #384, #385, #387, #481, #484, #485 merged | #388 | |
| #402 merged | #413 | Beside #385 and #387 |

## Lanes

1. **Gate (sets the length):** #382 > #383 > #384, #385, #387, #481, #485; #384 > #484; all > #388 > #390 > #391 > #393 > #395 > #396. #392 starts at #388; #394 starts at #387 and #413.
2. **Beside the Gate tasks:** #412 > #382 > #402 > #413 > #394. #393 also waits for #413.
3. **After #393:** #398 > #403 > #399 > #400, which closes stage 4B. #398 > #414 > #415 > #416.
4. **Stage 5:** #396 > sitting with #401 and #420 > #404 (beside #399 and #400) > #405 > #406 > #408.
5. **Settings:** #421 > #422. #405 and #416 > #423 > #425.
6. **Close and land:** #408 > #409 > #419 > #426 > #389 > #427, then stages 6C and 6D exactly as before.

## Files that two lanes share

| File | Order |
|---|---|
| `docs/spec.md` | 370, 379, 382, 384, 388, 393, 395, 399, 400, 405, 406, 408, 409, 419, 397, 438 |
| `docs/overhaul/log.md` | 370, 379, 382, 390, 400, 408, 419, 427, 432, 440 |
| `scripts/lib/config.mjs`, `config.json` | 412, 382, 402, 395 (`config.json` only), 423, 437 (`config.json` only), 440 |
| `scripts/lib/issue-model.mjs` | 480, 412, 398, 414, 440 (`next.mjs`: 412, 398, 414) |
| `scripts/human/inbox.mjs` | 413, 393, 398, 403 |
| `scripts/kit-update.mjs` | 424, 403, 399 |
| `.github/groundwork/settings.json` | 392, 395, 416, 423, 397, 437 |
| `AGENTS.md` | 370, 382, 402, 413, 394, 438 |
| `scripts/gate/sweep.mjs` | 392, 393, 404, 425 |
| `scripts/gw.mjs` | 403, 415, 416 |
| `scripts/groundwork/bootstrap-tree.test.mjs` | 415, 406, 437 |
| `.github/CODEOWNERS` | 418, 382, 437 |

## Longest remaining chain (36)

410 > 411 > 412 > 382 > 383 > 384 > 484 > 388 > 390 > 391 > 393 > 395 > 396 > 399 > 400 > 405 > 406 > 408 > 409 > 419 > 426 > 389 > 427 > 428 > 429 > 430 > 431 > 432 > 433 > 397 > 434 > 435 > 436 > 437 > 438 > 440

## Owner sittings that still cut it

- #370 drill, #380 and #381 probes: before #382.
- #396 Gate cutover drill, then #401 with #420 in one sitting: before #404 and #425.
- #408 sweep drills: before #409. #419 fresh personal repository: before #426.
- #426 landing, #389 activation, #427 release, #428 to #431 conversion, #440 landing.

## What D-37 changed in the tasks

- **Sitting:** #401 and #420 follow #396. Their entry checks moved: the re-check of stage 5 tasks to #400 (AC6), of stage 6B tasks to #419 (AC8). #408 confirms that #341 is closed, #427 that #343 is.
- **Log:** out of #389, #391, #395, #401, #409, #420, #428 and #433. #391 and #433 have no other file, so each gets a small record: `docs/overhaul/gates/stage-4b.md` and `stage-6d.md`.
- **Spec sentences carried in the PR, two cases only:** #402 (frees #402 to run beside #383 to #388) and #404 (frees #404 to run beside #399 and #400). #408 AC8 applies them.
- Every changed criterion keeps its old text in the dated note of its task.

## Started early although a result is still open

- #422 before A18: a wrong guess costs little; #425 is the user of that probe.
- #402 and #403 before A8 and A10: those results decide what the sweep and releases may do, not these settings.
- #404 and #406 wait for #401: a failed probe removes most of each task.

## Criteria that change meaning because of the new order

- #424 AC5: the guard comes with #399. Here the set of removed kit paths stays as it is.
- #410 AC3: fallback labels are an input until #412; baseline eligibility means "open at the time of the run" until #414.
- #402 AC5: it removes no Gate key, because their readers come later. #423 gets the list.
- #409 AC3 to AC6: they were the contract for #410 to #416. #409 records what was merged and lists differences.

## Open, not done because of the hold

- **Second review:** done on 2026-12-25, see `../README.md`.
- **`owner-steps.md`:** corrected. A15, A18 and #420 are in sitting S3 with #401.
- **Test App:** `D-38` is resolved by `D-39` (`decisions-for-the-owner.md`): no test App, key or environment in the stage 4A visit; #401 and #420 use the existing release App as keeper.
- **S4A-4b and S4A-3c:** created as #485 and #484, and the Gate-draft issue edits are applied.
- **#334, step 6:** corrected; it names who writes the log.
- **Stage issues #341 to #346:** their file lists still name the log for the stage as a whole, which stays true through the closing task.
- **Planning traps:** `plan-lint 334 --post` takes over six minutes. GitHub refuses a blocked-by link that closes a cycle, so check the direction of the chain first.
