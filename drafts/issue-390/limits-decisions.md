# Known limits of Gate: recommendation for each (numbers of LIM/limits.md)

Closed by a named task: 2, 4, 5 (#393), 7 (#380, #381, #569, #390 AC7), 9 (#388, #389, #392, #395, #399, #401), 24 (#561 for #414, #389, #397), 29 (#397; its WHAT texts in bug-4).

Accepted with a decision on record: 1, 3, 6, 10, 14, 17, 20, 21, 22, 23, 27.

Without a task or a decision until now. Recommendation:

| # | Limit | Recommendation |
|---|---|---|
| 8 | Settings drift does not report an undeclared `GATE_MODE` | Task: #425 (keeper drift report) |
| 11 | A module that fails to load prints no `::error` | Accept: `post` refuses without a verdict |
| 12 | Stopping a too large fetch is not tested outside Windows | Accept: a fetch that is not stopped ends at the time limit, and no result means a fresh review |
| 13 | Closing another PR from the same branch voids earlier runs | Accept: the safe side; NEXT goes into bug-4 |
| 15 | An unreadable added test file has no exception line | Accept: push it as text |
| 16 | A NUL byte in a file that is no test hides an added suppression | Accept until #389, then a task: the second reviewer sees a binary file. Rare, but it goes around a rule |
| 18 | Some file names cannot have an exception line | Accept: rename or restore; NEXT says so |
| 19 | An exception line inside a multi-line code span counts | Accept: only the owner writes it |
| 25 | A footer without `---` counts as none in the agent scripts (#480, first) | Accept: Gate refuses it as unreadable |
| 26 | A lone carriage return in a State field (#480, second) | Repair in bug-4 with the other State values |
| 28 | A wrapped code span ends too early at `2.` or a table bar | Task: small Bug, or accept; 490 real bodies read the same |
| 30 | Five or more PRs on one head keep their refusal comment | Accept |

New from this review, recommendation accept:
- Deleting a newer failed run brings an older success back. It is real evidence for the same head, and a rerun gives the same chance.
- The owner is known by login, not by account ID. It needs the owner to rename and a stranger to take the old name.
- A transferred issue with the same number in the other repository still counts as the closing issue. GitHub answers it by a redirect.
- A base change whose event GitHub delivers late is not seen in that judgement. Not observed.
- An exception path that looks like a Markdown link is shown differently from what is read. Weighed in PR #528; only the owner writes it.
- A draft without `## State` can pass; marking it ready starts a new judgement.
- `accepted` stays valid while the agent's re-add is not in the timeline yet. Not observed; the label goes with #389.
