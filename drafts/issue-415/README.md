# Installing groundwork in an existing project: #550, #558, #563, #552, #415, 2026-12-26

| File | Task | State when saved |
|---|---|---|
| `550.diff` | #550 file decisions and the additive tree | Outside review passed; next to be claimed |
| `558.diff` | #558 merging into guidance files, owners of protected paths | Sixth version; its last narrow review was still open |
| `563.diff` | #563 check the target and record its issues | First version after the cut; no passed review |
| `552.diff` | #552 the command and the preview | First version after the cut; no passed review |

- Base: all four apply with `git apply --index` on `epic/334` f214795 in this order. #551 (kept files) has merged. #415 (`--write`) has no code yet.
- `contract.md`: input, output, decisions per file, what a rerun does. `split.md`: the first cut into four; since then #558 came out of #551 (D-87) and #563 out of #552 (D-89).
- Changed after both texts: if the owner keeps a CODEOWNERS file under which someone else owns the protected paths, the install warns with the line instead of stopping (D-95). #566 changes how an old issue is picked up (D-93, D-94). The live issues win.
