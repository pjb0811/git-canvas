/** The remote branch that a local branch tracks. */
export interface Upstream {
  /** Remote name, such as `origin`. */
  remote: string;
  /** Branch name on the remote, without the remote name. */
  name: string;
  /** Commits on the local branch that the upstream does not have. */
  ahead?: number;
  /** Commits on the upstream that the local branch does not have. */
  behind?: number;
}

export interface Branch {
  type: 'branch';
  /** Short name: `main`, not `refs/heads/main`. */
  name: string;
  /** The commit the branch points to. */
  oid: string;
  upstream?: Upstream;
}

export interface RemoteBranch {
  type: 'remote-branch';
  /** Remote name, such as `origin`. */
  remote: string;
  /** Name without the remote: `main`, not `origin/main`. */
  name: string;
  /** The commit the branch points to. */
  oid: string;
}

export interface Tag {
  type: 'tag';
  /** Short name: `v1.0.0`, not `refs/tags/v1.0.0`. */
  name: string;
  /** The tagged commit. For an annotated tag, not the oid of the tag object. */
  oid: string;
  /** Message of an annotated tag. */
  message?: string;
}

export type Ref = Branch | RemoteBranch | Tag;

/**
 * What HEAD points to: a local branch by name, or a commit when detached. A
 * branch name with no matching `Branch` is a branch without commits yet.
 */
export type Head =
  { type: 'branch'; name: string } | { type: 'detached'; oid: string };
