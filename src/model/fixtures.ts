import type { Commit, Signature } from './commit';
import type { FileDiff } from './diff';
import type { RepositoryState } from './repository';

const signature = (name: string, timestamp: number): Signature => ({
  name,
  email: `${name.toLowerCase()}@example.com`,
  timestamp,
});

/**
 * Newest first. `feature` branches off `b2` and is merged in `d4`; the parent
 * of `a1` is not loaded.
 */
const commits: readonly Commit[] = [
  {
    oid: 'e5',
    parents: ['d4'],
    message: 'docs: describe the feature\n\n- add a usage example',
    author: signature('Alice', 1_767_225_900),
    committer: signature('Bob', 1_767_226_000),
  },
  {
    oid: 'd4',
    parents: ['b2', 'c3'],
    message: "Merge branch 'feature'",
    author: signature('Alice', 1_767_225_800),
  },
  {
    oid: 'c3',
    parents: ['b2'],
    message: 'feat: add the feature',
    author: signature('Bob', 1_767_225_700),
  },
  {
    oid: 'b2',
    parents: ['a1'],
    message: 'fix: handle empty input',
    author: signature('Alice', 1_767_225_600),
  },
  {
    oid: 'a1',
    parents: ['f0'],
    message: 'chore: set up the project',
    author: { name: 'Unknown', timestamp: 1_767_225_500 },
  },
];

/** A merged branch, an unloaded parent, and each kind of ref. */
export const repositoryState: RepositoryState = {
  commits,
  refs: [
    {
      type: 'branch',
      name: 'main',
      oid: 'e5',
      upstream: { remote: 'origin', name: 'main', ahead: 1, behind: 0 },
    },
    { type: 'branch', name: 'feature', oid: 'c3' },
    { type: 'remote-branch', remote: 'origin', name: 'main', oid: 'd4' },
    { type: 'tag', name: 'v0.1.0', oid: 'b2', message: 'First release' },
  ],
  head: { type: 'branch', name: 'main' },
  hasMore: true,
};

/** One branch without merges, down to the root commit. */
export const linearState: RepositoryState = {
  commits: [
    {
      oid: 'c3',
      parents: ['b2'],
      message: 'fix: handle empty input',
      author: signature('Alice', 1_767_225_700),
    },
    {
      oid: 'b2',
      parents: ['a1'],
      message: 'feat: add the parser',
      author: signature('Bob', 1_767_225_600),
    },
    {
      oid: 'a1',
      parents: [],
      message: 'chore: set up the project',
      author: signature('Alice', 1_767_225_500),
    },
  ],
  refs: [{ type: 'branch', name: 'main', oid: 'c3' }],
  head: { type: 'branch', name: 'main' },
};

/** `main` and `feature` have both moved on from `a1`; HEAD is on `feature`. */
export const branchedState: RepositoryState = {
  commits: [
    {
      oid: 'd4',
      parents: ['b2'],
      message: 'feat: finish the search box',
      author: signature('Bob', 1_767_225_800),
    },
    {
      oid: 'c3',
      parents: ['a1'],
      message: 'fix: correct the page title',
      author: signature('Alice', 1_767_225_700),
    },
    {
      oid: 'b2',
      parents: ['a1'],
      message: 'feat: start the search box',
      author: signature('Bob', 1_767_225_600),
    },
    {
      oid: 'a1',
      parents: [],
      message: 'chore: set up the project',
      author: signature('Alice', 1_767_225_500),
    },
  ],
  refs: [
    { type: 'branch', name: 'main', oid: 'c3' },
    { type: 'branch', name: 'feature', oid: 'd4' },
  ],
  head: { type: 'branch', name: 'feature' },
};

/**
 * Builds a history of `count` commits, the same one for the same `count`.
 * Every tenth commit merges a side branch of one commit.
 */
export const createLargeState = (count: number): RepositoryState => {
  const getOid = (index: number) => index.toString(16).padStart(8, '0');

  // Index 0 is the root. At a merge, `index - 1` is the side branch commit and
  // `index - 2` is the commit on `main` that both sides start from.
  const isMerge = (index: number) => index > 0 && index % 10 === 0;

  const getParents = (index: number) => {
    if (index === 0) {
      return [];
    }

    return isMerge(index)
      ? [getOid(index - 2), getOid(index - 1)]
      : [getOid(index - 1)];
  };

  const largeCommits = Array.from({ length: count }, (_, position): Commit => {
    const index = count - 1 - position;

    return {
      oid: getOid(index),
      parents: getParents(index),
      message: isMerge(index)
        ? `Merge branch 'topic-${index / 10}'`
        : `feat: change number ${index}`,
      author: signature(
        index % 2 === 0 ? 'Alice' : 'Bob',
        1_767_225_600 + index * 60,
      ),
    };
  });

  return {
    commits: largeCommits,
    refs: largeCommits
      .slice(0, 1)
      .map(({ oid }) => ({ type: 'branch', name: 'main', oid })),
    head: { type: 'branch', name: 'main' },
  };
};

export const fileDiffs: readonly FileDiff[] = [
  {
    path: 'src/sum.ts',
    status: 'modified',
    additions: 2,
    deletions: 1,
    content: {
      type: 'text',
      hunks: [
        {
          oldStart: 1,
          oldLines: 3,
          newStart: 1,
          newLines: 4,
          lines: [
            { type: 'context', content: 'export const sum = values => {' },
            { type: 'deleted', content: '  return values.reduce(add);' },
            { type: 'added', content: '' },
            { type: 'added', content: '  return values.reduce(add, 0);' },
            { type: 'context', content: '};', noNewlineAtEnd: true },
          ],
        },
      ],
    },
  },
  {
    path: 'docs/usage.md',
    previousPath: 'docs/guide.md',
    status: 'renamed',
    additions: 0,
    deletions: 0,
    content: { type: 'text', hunks: [] },
  },
  { path: 'logo.png', status: 'added', content: { type: 'binary' } },
  {
    path: 'pnpm-lock.yaml',
    status: 'modified',
    additions: 3494,
    deletions: 12,
    content: { type: 'omitted' },
  },
];
