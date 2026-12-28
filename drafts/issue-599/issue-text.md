> Written to #599 on 2026-12-28. Edit 1 stands in the body. Of edit 2 only the sentence on the size label went, because the files are not on `main` before #426; its new text stands in the last note of the issue, for the claim. #599 is blocked by #426 on GitHub since that day.

# Issue text of #599

All headings of the Bug template are there. `## Serves` is empty, which is right for a standalone task. No AC needs a change. Touches is complete. Size label: `size:S` (35 lines, 1 file; an agent may set it).

Two edits that make the text true at the claim. The first is optional, the second belongs after the landing of #426.

## 1. Touches: the guard itself does not change
Old:
```
- `scripts/agent/edit-guard.test.mjs`
- `scripts/agent/edit-guard.mjs`
```
New:
```
- `scripts/agent/edit-guard.test.mjs`
```

## 2. Context: the wait for #426 is over
Old:
```
The two files are on `epic/334` and reach `main` with #426. A standalone task starts from `main`, so do not start this one before that. It has no size label yet, so `next` does not offer it.
```
New:
```
The two files reached `main` with #426.
```
