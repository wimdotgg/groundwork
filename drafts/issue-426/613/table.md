# Every request of the closing step of #613

Every request of the closing step. "Table test" is "#613: whatever moves or cannot be understood, ..."; "read-back test" is "#613: a closing that GitHub shows otherwise ends red, ..."; "first test" is "#405: the issue of a closed update is closed ...".

| # | Request | Fields used | Missing or wrong value | Value of something else | Test |
|---|---|---|---|---|---|
| 1 | GET open issues of the App | `number`, `state`, `title`, `body`, `user.login`, `pull_request` | One bad entry refuses the list: nothing is written | Another author or a PR is passed over; another title or text keeps the issue | Table test, 19 answers |
| 2 | GET the PR of the marker | `number`, `state`, `merged`, `head.sha`, `base.ref`, `draft`, `title`, `body` | Refused: nothing is written | Another number is refused | Table test, 9 answers |
| 3 | GET open PRs | `number`, `head.sha`, `body` | Refused: nothing is written | A PR that does not close the issue changes nothing | Table test, first test |
| 4 | GET the timeline | `event`, `actor` or `user` | Empty or without `event`: refused. Without an actor: the issue stays open | **Open:** events do not name their issue, so another issue's timeline cannot be recognised | Table test |
| 5 | GET the comments | `id`, `issue_url`, `body`, `user.login` | Refused: nothing more is written | A comment of another issue is refused, so it is never edited | Table test, 12 answers |
| 6 | GET the files, checks and other facts of the PR for the digest (`choose`, `act`) | All of them, only compared | Refused: no step or no write | Another digest: the step is skipped | Table test for the files; the readers have their own tests |
| 7 | **Write 1:** POST the comment, or PATCH the App's own | Nothing of the answer | Lost or refused: red, issue open, next run goes on | Not believed: 1 to 5 are read again, and the comment has to be there with this text | First test (lost answer), table test (no comment, another text), read-back test (edit without effect) |
| 8 | **Write 2:** PATCH the issue to closed | Nothing of the answer | Lost or refused: red, next run goes on | Not believed: 9 decides | First test (lost, 502), read-back test |
| 9 | GET the issue | `number`, `state`, `state_reason` | Red, no success in the log | Another issue is refused: red | Read-back test, 7 answers |
