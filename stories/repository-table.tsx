import type { Ref, RepositoryState } from '../src';

interface RepositoryTableProps extends RepositoryState {
  onSelect?: (oid: string) => void;
}

const getRefLabel = (ref: Ref) =>
  ref.type === 'remote-branch' ? `${ref.remote}/${ref.name}` : ref.name;

const formatTime = (timestamp: number) =>
  new Date(timestamp * 1000).toISOString().slice(0, 16).replace('T', ' ');

/** Plain listing of the sample data. Not part of the library. */
export const RepositoryTable = ({
  commits,
  refs,
  head,
  hasMore = false,
  onSelect,
}: RepositoryTableProps) => (
  <div>
    <p>HEAD: {head.type === 'branch' ? head.name : head.oid}</p>
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr>
          <th className="p-2">Commit</th>
          <th className="p-2">Parents</th>
          <th className="p-2">Subject</th>
          <th className="p-2">Refs</th>
          <th className="p-2">Author</th>
          <th className="p-2">Time (UTC)</th>
        </tr>
      </thead>
      <tbody>
        {commits.map(({ oid, parents, message, author }) => (
          <tr key={oid} className="border-t">
            <td className="p-2">
              <button
                type="button"
                className="font-mono"
                onClick={() => onSelect?.(oid)}
              >
                {oid}
              </button>
            </td>
            <td className="p-2 font-mono">{parents.join(', ')}</td>
            <td className="p-2">{message.split('\n')[0]}</td>
            <td className="p-2">
              {refs
                .filter(ref => ref.oid === oid)
                .map(getRefLabel)
                .join(', ')}
            </td>
            <td className="p-2">{author.name}</td>
            <td className="p-2">{formatTime(author.timestamp)}</td>
          </tr>
        ))}
      </tbody>
    </table>
    {hasMore && <p>Older commits are not loaded.</p>}
  </div>
);
