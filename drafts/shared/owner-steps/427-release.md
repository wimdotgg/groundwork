# Let the release go

> **Done on 2026-12-30, a record.** 0.12.0 is out. An agent did both steps with your account, on your yes; you confirmed the access prompt yourself, in step 1. For the next release step 1 falls away, because the helper stays on: **your approval of a release PR is the release.**

One visit in the browser, phone or computer: 5 clicks and one wait of about 5 minutes in the middle, 20 minutes in all. Start when the agent writes "release may go". Your yes for the earlier visits does not cover this one.

**Not between 23:00 and 02:00 (South African time).** The release PR carries the date. From 02:00 on GitHub's robot may write it anew, and then your approval ends. So approval and release have to fall between 02:00 and the next 02:00.
Until the agent writes, leave the release PR alone.
GitHub may ask you to confirm who you are, most likely in step 1. If an agent does the clicks for you, do that in the browser inside T3 Code.

**You or an agent.** The clicks are yours. An agent does them only with your express yes for this one visit and these steps (your exception of 2026-12-27, D-155); without it no agent uses your account. **Only you judge:** whether this version may go out. A released version cannot be taken back.

**1** [Environment main](https://github.com/wimdotgg/groundwork/settings/environments/32310914723/edit) → pencil at `GATE_SWEEP_LANES` → `merge,update,sync,dependency,release` → **Update variable**.
You see: `merge,update,sync,dependency,release`.
**Next:** the agent starts the release helper; without that its hourly run would. If the release PR is behind `main`, the helper brings it up to date and Gate judges it again. It releases nothing without your approval.
Undo: put `merge,update,sync,dependency` back.
**If you stop here:** nothing is released. From now on every release PR goes out once you approve it, so approve one only when you mean it.
**Wait about 5 minutes** for "approve now", with the version and the exact state of the PR you approve. Right before it the agent checks that nobody but the release App has written into the PR; if anybody has, it stops and tells you. Do not approve earlier, so that you approve the state that goes out.

**2** [The release PR](https://github.com/wimdotgg/groundwork/pull/645) → read version and entries.
You see: written by **wimdotgg-release**; version `0.12.0`; under "Breaking changes" the big update with Gate (#642), below it the small repairs since.
Then [its files](https://github.com/wimdotgg/groundwork/pull/645/files) → **Submit review** (top right) → **Approve** → **Submit review**. **This approval is the release.**
**Starts by itself:** Gate turns green, the App merges, makes the tag and publishes the version, within about 15 minutes. In the practice repository it took 8 and 2 minutes. You press no merge button.
You see then, on [Releases](https://github.com/wimdotgg/groundwork/releases): the new version, marked "Latest".
Undo before the merge: **Submit review** → **Request changes** → **Submit review**, or **Convert to draft**, on the right under **Reviewers**. Closing it is not enough. **No undo after it:** a mistake is repaired by the next release.

## What the release does, and what it does not

- **It is the first version with Gate.** Projects that use groundwork change only when they update; nothing reaches them by itself.
- **A project that updates keeps its old checks.** Gate comes with the update but stays switched off until you switch it on there.
- **A project on `v0.11.1` or older needs a few steps first.** The release text lists them; the agent adds it right after the publication.
- **Nothing else merges to `main` meanwhile.** The helpers stay on, but they take no draft: the agent turns every other pull request to `main` into a draft before it writes "release may go", and back afterwards.

## If something goes wrong

| What you see | What to do |
|---|---|
| The PR says it changed after your approval | Nothing. The agent tells you what changed; a new version of it needs a new approval |
| Nothing has happened 15 minutes after the approval | Nothing. The agent starts the helper by hand and reads why it waits |
| The agent writes "somebody else has written into the release PR" | Do not approve. Undo step 1; the agent finds out why |
| It gets later than 01:30 and nothing is released | Undo of step 1. The next day starts with a new approval |
| The agent writes "the release helper stays off" | Undo step 1. Do step 2, wait for the green **Gate**, then press the green merge button on the PR and confirm. The agent names the button when it comes to that |
| A wrong version is out | Nothing to undo. Projects change only when they update; the repair is the next release |
