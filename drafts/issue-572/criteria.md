# #572 fix(gate): stop refusing doubled check runs and shared plan files

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

Two pull requests that followed the rules get a green Gate, or a step that works: one whose checks ran twice in the same second, and one that changes a shared file beside the plan files.

## Touches

- `scripts/gate/checks.mjs`
- `scripts/gate/checks.test.mjs`
- `scripts/gate/read-pr.mjs`
- `scripts/gate/read-pr.test.mjs`
- `scripts/gate/limits.mjs`
- `scripts/gate/limits.test.mjs`
- `scripts/gate/requirements.mjs`
- `scripts/gate/requirements.test.mjs`
- `scripts/gate/judge.mjs`
- `scripts/gate/judge.test.mjs`
- `scripts/human/status.mjs`
- `scripts/human/status.test.mjs`
- `scripts/human/work-facts.mjs`
- `scripts/human/work-facts.test.mjs`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 Of several runs of one workflow on the head, the one with the highest `run_number` counts, also when they were created in the same second. When jobs of different workflows carry the name of a required check, the newest run of each workflow has to pass. Tests cover both orders of one successful and one cancelled run, a failed newer run, and a second workflow with the same job name.
- [ ] AC2 When the run that counts was cancelled, NEXT gives the command that reruns it, and does not speak of a failing step.
- [ ] AC3 A child that changes `docs/plans/README.md` is not refused by `base-plan`. One that changes `docs/plans/3.md`, or renames that file, is.
- [ ] AC4 A changed, renamed or copied file with no patch, no counted line and another blob than before is refused by `integrity`, whatever its name, and NEXT says to push it as text. The same goes for an added file whose content could not be read. Only file types that are binary by nature (images, fonts, archives, media, PDF; a short list of extensions in the module) pass as before. An owner exception for the file lifts the refusal.
- [ ] AC5 An exception line counts only in a review that was never edited (`lastEditedAt` is null). An edited review, and one whose edits could not be read, keep their approval but record no exception, and NEXT asks for a new approval that holds the line, never for an edit of the old one.
- [ ] AC6 `gw status` shows the text of an owner's answer to a `needs-decision` question only when the comment was never edited. For an edited or unread one it says so and asks the owner for a new comment.
