# Allow the clean-up of the old checks (#397)

> **Done on 2026-12-30, a record:** the review with the ten lines was given at 13:12:01Z by an agent with your account, on your yes.

One visit in the browser, about 3 minutes, 5 clicks and one paste. Start when the agent writes "#397 is ready for you": by then Gate has refused the PR only for the lines below.

**What you allow:** the old checks `Check`, `PR metadata`, `pr-size` and the automation that took labels off leave `epic/334`. Gate has done their work since 2026-12-29. It is a big PR because it deletes: about 2,600 lines, five of six of them deletions. Nothing changes on `main` until the last landing (#440), which comes to you separately.

1. `<LINK PR/files>` → **Submit review** (top right) → **Approve**.
2. Paste these lines into the text field, each on its own line, exactly as Gate's comment on the PR has them:
```
<THE LINES OF GATE'S COMMENT; expected: size-exception: LINES/41 and nine integrity-exception lines>
```
3. **Submit review**.

You see: your approval on the PR and, about a minute later, the check **Gate (epic)** in green.
**Starts by itself:** nothing. The agent merges once Gate is green and the last facts have been read again.
Do not edit the review afterwards: an edited review keeps the approval but loses the lines. Write a new one instead.
Undo before the merge: **Submit review** → **Request changes**. After it: the agent can bring the old files back with one PR.
If the PR changes after your review, the lines are void, and the agent sends you the new ones.
