/** Who wrote or applied a commit, and when. */
export interface Signature {
  name: string;
  email?: string;
  /** Epoch seconds, as git stores it. Multiply by 1000 for a JS `Date`. */
  timestamp: number;
  /** Image URL to show next to the name. The library never looks one up. */
  avatarUrl?: string;
}

export interface Commit {
  /** Full object id. Commits are identified by this alone. */
  oid: string;
  /**
   * Parent oids, first parent first; empty for a root commit. A parent that is
   * not among the loaded commits is treated as history that is not loaded.
   */
  parents: readonly string[];
  /** Full message: subject line, then the body. */
  message: string;
  author: Signature;
  /** Differs from `author` after a rebase or cherry-pick, for example. */
  committer?: Signature;
}
