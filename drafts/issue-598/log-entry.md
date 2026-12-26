## Log entry

#598 (S5-3c), PR #<PR>, squash `<SHA>`. The sweep can bring `main` into the oldest approved green PR that is behind, one PR at a time, and waits for a fresh Gate on the new head. A conflict gets one comment and no red run. A merge refused only because `main` moved is a skip. The file of the `main` ruleset has no merge queue any more and asks for an up-to-date branch. The live ruleset is unchanged: #408 drills the file and #389 applies it. Whether the keeper may bring workflow changes is answered by #401 (<result>).
