## Log entry

#601 (S5-3d), PR #<PR>, squash `<SHA>`. For every landing that is behind `main` the sweep names the next step for `sync/N`: make, open, merge, make again, or none and why. It writes nothing. A sync PR waits while an unfinished `Gate (epic)` stands beside a passed one, and `review-queue` reads every check run of a Dependabot PR for the same reason. Gate now accepts one more shape from the release App: a PR from `sync/N` of this repository into `epic/N`, judged like any sync. Anything else from that App but its release PRs is refused as before. Split from #590 for size.
