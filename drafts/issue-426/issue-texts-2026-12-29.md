# Issue texts, 2026-12-29 (p426-1)

**On GitHub since 2026-12-29 (D-184), with a few words more; the live issues win.** Written after the edits of D-183 of the same day; every old text stood exactly once in the live body, read at about 10:45Z. No link changes.

## #426, the landing

### 426.1 New note at the end

````text
**Added 2026-12-29, a new trial** (coordinating session, under the owner's delegation, D-184)
- With the merged #408 and the draft of #419: no conflict, 222 files, 37,251 lines, 99 of the files under the CODEOWNERS of `main`; the revert gives the old tree of `main` exactly. Left before the claim: #419, and a practice PR with the final tree that passes CodeQL.
- The look at the four settings (D-183) is step 2 of the owner's page. No agent can read them: 403, `administration=read`. The `check` run of 2026-11-22 found all four right, and the apply of `#389` sets them.
- What would refuse the landing: `drafts/issue-426/trial-landing.md` on the branch `drafts/334`.
````

## #389, the switch

### 389.1 Size

Old:
````text
Size: about 120 changed lines in 2 files, excluding linked run evidence.
````

New:
````text
Size: about 70 changed lines in 2 files, excluding linked run evidence.
````

### 389.2 New note at the end

````text
**Added 2026-12-29, how the armed PR and the lanes run** (coordinating session, under the owner's delegation, D-184)
- The armed docs PR must be blocked by an old check alone, with its Gate passed: rerun its newest `pr-metadata` run and cancel it at once. Arm it only when it reads `BLOCKED`; otherwise the queue merges it. Not tried yet.
- The proof is the reading in the ten minutes after the apply. If GitHub merges it then, record that; `#613` gets a clean update before its approval, and no later step needs the docs PR. If it is still open, it stays armed; `#613` puts it behind `main`, so the lane `update` takes it first, and GitHub or the lane `merge` finishes it. Record which.
- An approved PR that is behind is updated and judged again after the approval: 6 min 38 s in the drill (PR 197). `#333` will need that.
- All lanes off: the owner deletes the environment variable `GATE_SWEEP_LANES`. Shown in the drill. Where this issue says "empty", read "delete".
- When an agent does the owner's clicks (D-155), GitHub's confirmation of identity is the owner's and counts only in T3 Code's own browser.
````

## #427, the release

### 427.1 Size

Old:
````text
- Size: about 293 changed lines in 7 files, 92 of them the edits from `#408` (D-180) and `#419` (D-181).
````

New:
````text
- Size: about 230 changed lines in 7 files, the edits from `#408` (D-180) and `#419` (D-181) included.
````

### 427.2 AC8, last sentence

The PR of this task merges before the release exists, so its log entry cannot hold these links.

Old:
````text
The log links the merged release PR, immutable tag, and published release; only then does #397 unblock, and #428 after it.
````

New:
````text
The closing comment on this issue links the merged release PR, immutable tag, and published release, and the log entry points to this issue for them; only then does #397 unblock, and #428 after it.
````

### 427.3 New note at the end

````text
**Added 2026-12-29, one patch** (coordinating session, under the owner's delegation, D-184)
- `drafts/issue-426/427/427.patch` on the branch `drafts/334` now holds everything: the guides, the log entry, the 21 edits from `#408`, the 19 from `#419` and the sentence of D-183; 229 changed lines in 7 files on the draft head e6ae535f of `#419`. For a moved base its parts lie beside it.
- The lane `release` has passed its drill twice (`#408`: 0.12.1 and 0.13.0 in the drill repository).
````

## #334, the epic

### 334.1 Row of #426

Old:
````text
Papers rebuilt on 2026-12-28 (D-172). A trial landing with all drafts had no conflict: 223 files, 37,016 lines; its revert
````

New:
````text
Papers read again on 2026-12-29 (D-184). A trial landing with the merged #408 and the draft of #419 had no conflict: 222 files, 37,251 lines; its revert
````

### 334.2 Row of #427

Old:
````text
40 exact edits beside them, 92 lines in the spec, the README and two skills: 21 from #408 (D-180) and 19 from #419 (D-181) | Put in the edits, fill the marks
````

New:
````text
one patch of 229 lines in 7 files, with the 21 edits from #408 (D-180) and the 19 from #419 (D-181) in it | Compare the patch with the merged #419, fill the marks
````

### 334.3 Later, in this order: the landing

Old:
````text
also from the phone, 12 clicks: apply `size-exception` and `integrity-exception`, approve, and after the merge `shadow`;
````

New:
````text
also from the phone, 14 clicks: look at two settings pages, apply `size-exception` and `integrity-exception`, approve, and after the merge `shadow`;
````

### 334.4 The helpers and the release

Old:
````text
then #333 and the helpers one by one (14 clicks); the release in #427, one visit, 9 clicks:
````

New:
````text
then #333 and the helpers one by one (13 clicks); the release in #427, one visit, 8 clicks:
````
