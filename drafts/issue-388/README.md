# #388 Gate workflows (S4A-5), 2026-12-26

- State: written and reviewed, not claimed. It waits only for the probe results of #380 and #381. If they show that GitHub carries an approval over a hidden edit, the rule of #485 is repaired by a Bug first.
- Base: applies with `git apply --index` on `epic/334` f214795. Not tested on that commit.
- `388.diff`: the task, 4 files. `contract.md`: rev 3, for the whole of old #388; sections 2 and later describe code that merged as #506 to #510 and #513.
- `pr-text.md`: draft of the PR body. `x`, `g`, `s` and `abc1234` are placeholders; State and the footer are written new after the claim. Its two outside review rounds (Kimi: fail, then pass) are named there.
- At the claim: compare the start of `gate.yml` with the A6 record of #380, then full suite, `actionlint` and `zizmor`.
