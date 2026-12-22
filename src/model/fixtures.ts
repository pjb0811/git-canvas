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
