# Text for the published release

> **2026-12-30: published in a newer form,** with six steps, at the end of the text of [`v0.12.0`](https://github.com/wimdotgg/groundwork/releases/tag/v0.12.0). That text wins over the one below.

By an agent, after the publication: `W gh release view TAG --json body --jq .body` into a file, append the part below, `W gh release edit TAG --notes-file FILE`. That command replaces the whole text, so the old one has to be in the file. Read back: old text and new part are there; tag, commit and author are unchanged. The App has the permission and no rule forbids it; not tried. If GitHub refuses, stop: the owner pastes the part on the release page (**Edit** → **Update release**).

The words are those of `docs/setup.md`, "Before you update from `v0.11.1` or older" (`427.patch`). Change both or none; the sentence on CODEOWNERS is corrected here since 2026-12-29 and goes into the patch when it is rebuilt (D-190): the patch has other words.

---

## Before you update

A project's first update runs its old `kit-update.mjs`. Up to `v0.11.1` that version can delete or overwrite a project's ignored files at kit paths, adds groundwork's own `legacyEpics` and `checks` to `config.json`, and skips `rulesets/epic-branches.json` and `scripts/gate/`, without which `review-queue` does not start.

1. Copy `scripts/kit-update.mjs` from the new tag and commit it on the issue branch first. Then run the update.
2. An update never changes `CODEOWNERS`. Add the lines it prints on the same branch, unless a line there covers those paths; without one, changes to them do not wait for your approval.
3. Gate arrives switched off, and rulesets that require it stay back until Gate has passed a pull request in the project: "Gate in a project" in `docs/setup.md`.
