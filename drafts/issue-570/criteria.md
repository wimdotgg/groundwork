# #570 fix(gate): exempt a bot's pull request only for the bot's own commits

Copied from the live issue on 2026-12-26 about 10:00Z. The live issue wins.

## Outcome

A pull request by Dependabot or the release App gets its exemptions in Gate only for what that bot wrote itself. A commit of an agent on such a branch is judged like any other agent work: it needs an issue, the size limit, a footer and a review by another session.

## Touches

- `scripts/ci/pr-metadata.mjs`
- `scripts/ci/pr-metadata.test.mjs`
- `scripts/agent/review-queue.mjs`
- `scripts/agent/review-queue.test.mjs`
- `scripts/gate/requirements.mjs`
- `scripts/gate/requirements.test.mjs`
- `scripts/gate/metadata.mjs`
- `scripts/gate/metadata.test.mjs`
- `scripts/ci/pr-size.mjs`
- `scripts/ci/pr-size.test.mjs`
- `scripts/gate/review.mjs`
- `scripts/gate/review.test.mjs`
- `scripts/gate/judge.mjs`
- `scripts/gate/judge.test.mjs`
- `docs/spec.md`

## Acceptance criteria

- [ ] AC1 A commit does not count as Dependabot's when it only carries its noreply e-mail, when GitHub has not verified it, or when another account pushed it, a squash that names Dependabot as author included. The PR is refused without an issue, and WHAT names the commit.
- [ ] AC2 A Dependabot PR with a commit by any other author needs an Agent footer, and a review by the session in that footer is refused. A PR with only verified Dependabot commits and clean base updates still passes without a footer.
- [ ] AC3 A Dependabot PR with a commit that is not proven to be Dependabot's needs the owner's approval as an unclassified update while `dependency.majorApproval` is `on`, whatever its trailers say.
- [ ] AC4 A PR of the release App into `epic/*`, or from a branch that does not start with `release-please--`, is refused with a NEXT that closes it. A real release PR into `main` is judged as before.
- [ ] AC5 A minor Dependabot PR that a clean base update brought up to date needs neither a footer nor the owner.
- [ ] AC6 `docs/spec.md` 7.2 says which commits count as the bot's own.
- [ ] AC7 `PR metadata` refuses a Dependabot PR into `main` and into `epic/334` whose commit carries Dependabot's e-mail without a verified signature, both when GitHub links no account and when it links `dependabot[bot]`. The test fails before the repair. `pr-size` gives it no exemption, and `review-queue` prints no `enqueue` line for it.
- [ ] AC8 Gate refuses a PR without an issue also when the owner has set `no-issue`, and NEXT gives the `scripts/gw.mjs start` command that creates the issue. The old check keeps its answer.
