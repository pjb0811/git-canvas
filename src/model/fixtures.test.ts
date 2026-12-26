import { describe, expect, test } from 'vitest';

import { fileDiffs, repositoryState } from './fixtures';

const { commits, head, refs } = repositoryState;
const oids = commits.map(commit => commit.oid);

describe('repositoryState', () => {
  test('lists every commit once, before its parents', () => {
    expect(new Set(oids).size).toBe(oids.length);

    commits.forEach((commit, index) => {
      const loadedParents = commit.parents.filter(oid => oids.includes(oid));

      loadedParents.forEach(oid => {
        expect(oids.indexOf(oid)).toBeGreaterThan(index);
      });
    });
  });

  test('points every ref and HEAD at something that exists', () => {
    refs.forEach(ref => {
      expect(oids).toContain(ref.oid);
    });

    expect(refs).toContainEqual(expect.objectContaining(head));
  });
});

describe('fileDiffs', () => {
  test('has line counts that match the hunk lines', () => {
    fileDiffs.forEach(({ additions, deletions, content }) => {
      if (content.type !== 'text') {
        return;
      }

      const count = (lines: (typeof content.hunks)[number]['lines']) => ({
        added: lines.filter(line => line.type === 'added').length,
        deleted: lines.filter(line => line.type === 'deleted').length,
        context: lines.filter(line => line.type === 'context').length,
      });

      content.hunks.forEach(hunk => {
        const { added, deleted, context } = count(hunk.lines);

        expect(hunk.oldLines).toBe(context + deleted);
        expect(hunk.newLines).toBe(context + added);
      });

      const total = count(content.hunks.flatMap(hunk => hunk.lines));

      expect(additions).toBe(total.added);
      expect(deletions).toBe(total.deleted);
    });
  });
});
