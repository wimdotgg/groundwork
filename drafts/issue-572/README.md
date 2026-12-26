# #572 wrong refusals, hidden suppressions, edited reviews

- State: **no code.** The issue text is current and is the contract; `criteria.md` is a copy. Waits for #571. Must be in before #396 and #389. Estimate: 260 lines. Handover: `../handover/s4a-5.md`.
- Findings behind it: RUN, A4 and limit 16 in `../issue-390/`.

## Facts already read
- AC1, AC2: two `ci` runs of one head can be created in the same second. PR #560 had one cancelled (51913789103) and one successful (51913789906); Gate refused it by eight `check-failed`. `run_number` rises with each run: in the last 1,000 runs none of 995 neighbouring pairs was out of order, 35 were created in the same second.
- AC3: PR #547 changed `docs/plans/README.md` and was refused by `base-plan`.
- AC4: `suppressionPatterns` cover every file, so they cannot tell files apart; that is why the rule became strict for all types that are not binary by nature. In the last 148 merged PRs (663 files) no file came without a patch.
- AC5, AC6 (D-100): the agent App can edit the text of an owner's review or comment. Only text with `lastEditedAt` null counts.
- To add to the text: deleting a newer failed run brings an older success back (report A4, accepted).
