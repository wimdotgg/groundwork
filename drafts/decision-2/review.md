VERDICT pass
Findings: none (blocker, major or minor).
Claim judgement: holds. `clean-update.mjs:115-131` admits either a direct base commit or exactly S=(P,b), with tree(S)=tree(M), b on the current base, then independently requires tree(M)=merge-tree(P,b). Thus history(M) adds only M and S over history(P) U history(b), and S adds no ancestry beyond P and b.
No unseen file content is covered. S's message/authorship can differ, but M already had arbitrary metadata under the old direct rule; squash subject/body remain the explicit landing inputs. A later merge base can involve S only where another branch contains S; if that branch is the base, it already contains P, b and their merged tree.
PR retargeting voids earlier evidence (`approvals.mjs:43`, `review.mjs:164`). Second-agent reviews and size/integrity exceptions consume the same list (`review.mjs:138-164`, `requirements.mjs:178-190`). S itself is not in `from`, and an approval before an ordinary commit stays refused (`clean-update.test.mjs:213-223`).
Required refusals have named cases at `clean-update.test.mjs:164-200`; mutation results for every sync condition, merge-tree equality and conflict detection are exit 1 after the single-parent test repair (`logs/U1.md:37-74`). The test diff has 106 additions and zero deletions; `git diff --check` passed.
`prove.mjs:175-188` independently recomputes merge trees and the added-history bound, with assertions at 231-234. Its no-merge-tree mutant produced violations and exit 1 (`logs/U1.md:163-180`). The repaired proof accepted 2 direct + 10 sync commits across 51 tampered inputs with no violations or honest refusals.
Own hostile histories (real Git, independent tree oracle; `hostile.mjs`):
| History | Result |
|---|---|
| Executable + symlink + gitlink | accepted; invariant verified |
| Executable smuggled into M | refused: sync tree mismatch |
| Clean rename in P | accepted; invariant verified |
| Rename/delete solved in S and M | refused: files differ |
| Conflicting sync with hostile .gitattributes | refused: conflict |
| Criss-cross, two merge bases | accepted; invariant verified |
| Root b already contained in P | accepted; invariant verified |
| P itself on main | accepted; invariant verified |
| S also on another branch | accepted; invariant verified |
| Encoding, gpgsig, mergetag, extra headers, multiline messages | accepted; parse unaffected |
| Duplicate parent lines in S | accepted; invariant verified |
| Clean sync with non-main base | accepted; invariant verified |
| Same sync against main | refused: not on base |
| Unrelated root b | not computed: unrelated histories |
| Three syncs below limit four | accepted; all three verified |
| Fourth sync with limit three | not computed: commit limit |
Commands (from checkout root except the first, run in the clone):
| Command | Exit |
|---|---|
| `node --test scripts/gate/clean-update.test.mjs` (12/12) | 0 |
| `node .artifacts/decision-2/prove.mjs .artifacts/decision-2/clone` | 0 |
| `node .artifacts/decision-2/kimi/hostile.mjs core` (14 histories) | 0 |
| `node .artifacts/decision-2/kimi/hostile.mjs limit` (2 histories) | 0 |
| `node .artifacts/decision-2/kimi/consumers.mjs` (approval/review/exceptions/retarget) | 0 |
| `git -C .artifacts/decision-2/clone diff --check` | 0 |
Early review-harness iterations exited 1 or timed out on my own bad refs/assertions; the corrected final runs above are the evidence used for this verdict.
