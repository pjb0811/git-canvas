import type { Commit } from './commit';
import type { Head, Ref } from './ref';

/** The part of a repository that is loaded for display. */
export interface RepositoryState {
  commits: readonly Commit[];
  refs: readonly Ref[];
  head: Head;
  /** Whether there are older commits than the ones in `commits`. */
  hasMore?: boolean;
}
