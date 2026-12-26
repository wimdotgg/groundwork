# Findings of p409-1, for the coordinating session

Each: what differs, where, and a recommendation. None is smoothed over in the drafts.

## Need a decision, before or in #416

**F1. Gate refuses the open PRs that On promises to accept.** #416 AC3 keeps a pre-On PR on its own branch; spec 7.2 has the row "A PR open before On and listed by Look". No code knows such a PR: `scripts/ci/pr-metadata.mjs` branchErrors and `scripts/gate/metadata.mjs:110` demand `issue/N`. Nothing records which PRs Look listed either: `adoption.json` refuses unknown keys (`KEYS` in `scripts/lib/adoption.mjs`). #416's Touches hold no `scripts/gate/` or `scripts/ci/` file.
Recommendation: a task of its own, or wider Touches for #416, with the record on the default branch. Until then the row in 7.2 is a promise; 14.5 says so.

**F2. Existing PRs are judged before the drill.** #409 AC4 and #416 AC4 say they are not. D-90 and D-92 need `GATE_MODE=active` and one real pass before the rules are imported, and from then on Gate and the hourly sweep judge every open PR to `main` (`gate/sweep.mjs` plan). Between import and drill they are also blocked.
Recommendation: read "judged" as "held by a rule", let Gate post before that, and import right before the drill. Otherwise the sweep needs a hold. The draft keeps the wording of AC4 and names the gap.

**F3. The setup issue is closed when the drill starts.** The install PR says `Closes #N` for it; #416 AC4 and AC5 open or reuse "the setup issue" for the drill.
Recommendation: an issue of its own for the drill (as in overhaul part 02, step 7). The draft says that.

**F4. Nobody records decisions on rulesets and labels, or adds our missing labels.** Look prints `keep, merge or add-beside` for them. The decision file has only `files`, `leaveOut` and `typeLabels`; #416 AC2 takes the ruleset name from "the per-item decision table", which exists only as #429's document. `apply-settings` is the only code that creates the kit's labels, and it may never run on such a project, so `size:S`, `needs-decision` and `needs-format` may be missing there.
Recommendation: a step in #416 that creates missing labels only (`createMissingLabels` exists for the old adoption), and the ruleset name as an option of its command.

**F5. The drill of the design proves more than #416 AC4.** Overhaul part 04, T12, also proves that the agent App can create `epic/E` and `plan/E`. #416 does not name it, so 14.5 does not either.

**F17. The Apps cannot reach a personal account yet** (review R1). Part 1 creates them as private Apps of the organization, so `install --write` and On cannot work on `winzelle-projects`. Open question 3 of #334, to be settled in #419. AC4 asks for support of both account kinds; the draft states the gap.
Recommendation: settle it before #430, not only at the sitting of #419; public Apps are the smaller step.

**F18. The design asks for more than spec 2.1** (review R2). Overhaul part 04, T12, wants no owner login that an agent can reach. Spec 2.1 and `docs/setup.md` let it stay on the machine and separate it by client rules only. The draft follows 2.1. Recommendation: decide in #416 whether On asks for more.

## Differences between issue text and code

**F6. Look reads less of the rulesets than AC3 suggests**: name, target, enforcement and source. Rules, bypass lists, classic branch protection and environments are not read and not reported as unread. The drafts tell the owner to check them. Recommendation: accept, or have Look print that line itself.

**F7. AC6 "every colliding path gets keep, merge or add-beside" is wider than the code.** `merge` works for four files; retired and left-out files allow only `keep`; a folder in the place of `config.json` or `kit-version.txt` allows nothing. Look still prints all three words on every row, also for `pr-metadata.yml`, which the install never asks about. The install also finds collisions that Look does not print (a file that does the same job from another place or extension). The drafts state these limits (review round 2). Recommendation for Look: change the words in its row; one line in `scripts/look-report.mjs` and its tests, in another task.

**F8. AC5 "wraps required headings around original text"**: a body that already passes the format check gets only the marker.

**F9. Look's next step for Dependabot PRs is "link each to a trusted issue before adoption"**; the contract is after the drill. Wrong text in `scripts/look-lists.mjs` checkPulls.

**F10. AC3 names private Free; Look blocks every repository that is not public.** Q1 = A fits that. The draft says "not public".

**F11. Any-blocker does not stop the install** ("Blockers stop On, not this install"), while part 02 lists "resolve collisions, move secrets" before the install PR. Code and #552 win; the draft follows them.

**F12. AC1 cannot be met as written today**: #342 is open, #408 too. D-37 lets the task run anyway; the PR text says so instead of claiming closure evidence.

**F19. The note from #415 in #408 is older than its merged code.** It says an open PR exits 1 "when that PR is not this install, was changed or lacks a label"; the merged code exits 1 for every open PR on `issue/N` (AC3, requireNoPull). It says only a `ghs_` token is accepted; the code asks GitHub who the token is (`viewer.login` in writeInstall). Recommendation: correct the note before #408 copies it.

## Outside my Touches, wrong now that #415 is merged

**F13. `AGENTS.md` "Adoption"** says "Install and On are not available yet: say so". Install is available since #415 merged. Recommendation: add `AGENTS.md` to #409's Touches at the claim, one line: "On is not available yet: say so."
**F14. `README.md`** says adoption happens "in place"; the link still works. Leave it to #408 or #419.
**F15. `.github/groundwork/on/`** is not in `KIT_PATHS`, so a later kit update will not bring changes of the On ruleset to a project. For #416 or #399.
**F16. No release holds the installer yet.** It runs only at a release tag, so nobody can use it before #427.

## Spec notes in #408

Taken into 14.4 and 14.5 here, because they are this contract:
- from #550: the sentence in 14.4 that `gw install` is the additive way;
- from #537, #414 and #566: the baseline rule, who reads it from where, and what a broken file does;
- from #558 and #552: the words and their limits, the CODEOWNERS stop, the setup issue, the labels of the PR;
- from #563: what the decision file pins and what the baseline lists.

Left for #408: section 3 (layout), 4.3, 6.3, 13 and 13.1, `kept-files.json` in 13.1, everything on other topics. Not in any note yet: `look.mjs` and the six `look-*.mjs` files in sections 3 and 13.

## Second part, 2026-12-26

**F20. PRs opened after the first install run need `issue/N`.** `adoptedAt` is the time of the first `gw install`, not of On. Kept as decided; docs/adopt.md names the time.
**F21. `PR metadata` reads `adoption.json` from the base commit of the PR**, for a PR into `epic/E` that is the copy on that branch. Gate reads the default branch. It ends when the old checks go (#397).
**F22. Look and `release-sweep.yml` (#406).** Not judged, because a schedule or a person starts it. If a workflow of the project dispatches others without naming them, Look judges every dispatchable workflow, and then it is reported as a deploy. No kit workflow does that.
