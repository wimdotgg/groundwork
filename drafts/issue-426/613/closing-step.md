# The closing step of #613, in order

One decision (`findLeftover` in `dependency-lane.mjs`) reads everything. It is made three times: by `choose`, by `act` before the first write, and by `act` between its two writes. It writes nothing.

**The decision reads, in this order:**
1. The list of open issues of the release App. Every entry has to be readable: a whole number above 0, state `open`, a title, a text or null, an author. One that is not refuses the whole list. Then those count that the App opened, that are no PR and that carry the marker with the PR number.
2. The PR of the marker. Needed: state `closed` and a boolean `merged`.
3. All open PRs. None may close the issue; each text has to be a string or null.
4. Title and text of the issue from 1: exactly what the sweep writes for that PR (a missing last line break is let through).
5. The timeline: not empty, each event has a name, and every act is by the App, or is a mention, a cross-reference or a subscription.
6. The comments: each has a number, names this issue, and has a text and a readable author (null for a removed account). The App's own closing comment is part of the answer.

"Keep the issue" ends the search for this issue and is logged. "Not understood" is an error: nothing is closed in this run, the log says so in one line, the other lanes go on, and the next sweep tries again.

**The step:**

| # | Job | What | When something moved or was not understood |
|---|---|---|---|
| 1 | `choose` | The decision, and a digest over the PR with `state` and `merged` | No step, no write |
| 2 | `act` | The rules and the lane switch, the decision, the same digest | Skipped, no write |
| 3 | `act` | **Write 1:** the comment with the reason; edited when the App's own has another text, left alone when it is right | An error: the run is red, the next one goes on |
| 4 | `act` | The decision again, now with the comment: same issue, same `merged`, the comment shown with this text | The run is red, the issue stays open |
| 5 | `act` | **Write 2:** closed, with `completed` or `not_planned` | The run is red; if it took effect all the same, the issue is closed and the comment is there |
| 6 | `act` | The issue read back: this number, `closed`, with this reason | The run is red |

**What may change in between:** the PR (reopened, merged after all), the issue (title, text, state, an act by somebody), another open PR, the comment, the reason. The table test "#613: whatever moves or cannot be understood, ..." puts each of these, and each malformed form of the six answers, before 1, between 1 and 2, and between 3 and 4. Never is write 2 sent.

**Accepted, no finding:**
- A change while 4 itself reads, or between 4 and 5, is not seen: GitHub has no conditional write for an issue. Seconds, and the issue can be reopened; the sweep then leaves it alone.
- After a red run at 4 the comment says "Closed by the sweep" on an open issue. If the PR stays closed, a later run corrects the reason or closes the issue, unless somebody works on it. If the PR was reopened, the comment stays as it is for as long as the PR is open.
- A list that GitHub cuts short without saying so cannot be recognised. The client follows every page that GitHub names.
