# #564 Gate rules only where Gate works (S4B-12), 2026-12-26

- State: in progress when saved, not reviewed, not claimed. It waits for #395.
- `564-decision.diff`: the first half: `apply-settings`, `check` and `bootstrap` keep the old three checks until Gate has passed a pull request in that repository. The second half (`kit-update`, the setup skill, the wizard and `docs/setup.md`) is not here.
- Base: applies on `epic/334` f214795 after `../issue-388/388.diff`, `../issue-392/392.diff`, `../issue-393/393-sweep.diff`, `../issue-393/559-inbox.diff` and `../issue-395/395.diff`, in that order.
