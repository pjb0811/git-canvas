---
'@jbpark/git-canvas': minor
---

Add the public data types: `Commit`, `Signature`, `Ref` (`Branch`, `RemoteBranch`, `Tag`), `Upstream`, `Head`, `RepositoryState`, `FileChange`, `FileDiff`, `DiffContent`, `Hunk` and `DiffLine`. They do not depend on a git engine, and timestamps are epoch seconds.
