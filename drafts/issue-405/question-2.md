# Open question 2: who starts the second agent's review of an unattended update

Recommendation: B. The next working session of any kind does it; the owner's own session stays the fallback.

| Option | Cost | Waiting | Risk |
|---|---|---|---|
| A. Owner opens a session `Review the open groundwork PRs` | the owner's attention for every batch, weekly at most | until the owner acts | none new; makes the owner the starter of unattended work |
| **B. Any session reviews waiting updates before it takes a new task** | one review per PR. `dependabot.yml` here: weekly, minor and patch grouped, majors apart, so usually 1 PR a week plus majors. No secret, no new workflow | until the next session; with none open the update waits | the session reads release notes of strangers with the agent token, as every reviewer does today |
| C. A scheduled agent (cloud task or workflow with a model key) | model cost for each run, a new secret or a paid service (against `P8` zero cost), one more thing to watch | an hour or so | nobody watches an agent that holds the agent token and reads text from outside |
| D. No review for minor and patch | nothing | none | overturns the owner's decision of 2026-12-22 (Q5 = B) |

Why B: a Dependabot PR has no authoring session, so every session is "another session" for it (one that pushed to its branch turns it into an ordinary PR). The owner settled the same for stage reviews: the working session may. `review-queue` already lists these PRs first. Merging afterwards needs nobody: the lane does it at the next hour.
Limit to say openly: without any session, updates are linked but not merged. That keeps E6 true for approved work, because an unreviewed update is not approved work. A security update waits just as long; `gw status` or the inbox should show it, which is not part of #405.
Needs: one sentence in spec 10.2 (in the draft) and one in the worker skill and `AGENTS.md` (protected, for #408).
