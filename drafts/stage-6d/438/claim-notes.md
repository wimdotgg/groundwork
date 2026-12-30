# Claim notes for #438

**Before the claim:** #436 merged; the evidence of #428 to #431 for AC2.

1. Apply `438-guides.diff` on the merged base, `git apply --index --3way`. It fits on the row of drafts with #419, then #397 with its guides, #434 and #436. #408, #389, #427 and #431 change the same files before: expect conflicts in `docs/spec.md` and `docs/adopt.md`, and read each against the code. **Since 2026-12-30:** #658 changed "Required checks" in section 17 of `docs/spec.md`, so the hunk at 1576 fails as well. On `epic/334` c2eb066b, without the tasks before this one, 34 hunks do not fit: port the guides whole. `docs/spec.md` 9.6 and "live apply is #389" in `docs/setup.md` are untouched and still belong here. Section 16, column "Enforced by" (`PR metadata`, `pr-size`), belongs to #397.
2. `node tools/texts.mjs CHECKOUT 260`: outside spec 19 to 21 no line may stand in the columns #434, #436 and #437.
3. Relative links and anchors, then the test files that read guides, then the full suite.

Rehearsed on 2026-12-28: 226 lines added and 755 deleted in 6 files, so it needs the size exception, as the line `size-exception: LINES/6` in the owner's approving review (981 lines then). No integrity line.

## New in the guides
- The owner sets `GROUNDWORK_READY` after On, and `DEPLOY_ENABLED` in a project that deploys. Without the first no release PR opens.
- A copied control repository has no labels, and `gw on --create-labels` refuses there: the agent creates them one by one.
- D2 of the spec no longer says "no personal-account fallback": 14.5 supports personal accounts since stage 6A. It is a row of the decisions record, so read it at the claim.
- Issue types, settings, environments and rulesets are the owner's, by hand; the drift report names each difference.

## Gaps
- [GAP 438-1: evidence of the conversion, from #428 to #431.] It stands in `docs/adopt.md`.
- [GAP 438-2: `gw drill` was never run on a copied control repository.] It stands in `docs/setup.md`.
- [GAP 438-3: permissions of the keeper. Compare spec 2.3 and 2.4 with what #401 and #389 recorded, before all whether updates of workflow files (D-169) need Workflows.]
- The gaps 419-1, 419-3, 419-4 and 419-5 in the text belong to #419 and are filled there.

## From #397, rebuilt on 2026-12-30
- `docs/setup.md` and `docs/adopt.md` are as #427 leaves them: #397 does not touch them. `docs/spec.md` 7.1, 7.2, 8, 13.1 and 16 are new after #397, so the hunks there have to be written again, not applied.
- `docs/spec.md` 9 still says that rulesets are applied with `Check`, `PR metadata` and `pr-size` until Gate has passed a PR. That is what `apply-settings` does until #436 deletes it; then the sentence goes.
- `scripts/groundwork/own-files.test.mjs`, last test, refuses a guide that says one of the old jobs still runs. It reads `docs/setup.md` and `docs/adopt.md` not yet: add them.
- `AGENTS.md`, Definition of Done: "in the PR; The checks" has a capital letter in the middle of the sentence. Left in #397, because a push would have ended its review: correct it here.

## One sentence for `docs/adopt.md` (D-217)

`adopt-maybe-yours.patch` explains the words `maybe yours` in the report "Settings drift", in the point **Drift** of "After On: settings, drift and updates", line 108 on `epic/334` 89598fbd. The issue has the same patch. Apply it with `git apply --index`; if its place has moved, put in the sentence by hand.
