interface FileChangeBase {
  /** Path after the change, or the deleted path. */
  path: string;
  /** Added line count, when known. */
  additions?: number;
  /** Deleted line count, when known. */
  deletions?: number;
}

/** A changed file without its content. */
export type FileChange = FileChangeBase &
  (
    | { status: 'added' | 'modified' | 'deleted' }
    | { status: 'renamed' | 'copied'; previousPath: string }
  );

export interface DiffLine {
  type: 'context' | 'added' | 'deleted';
  /** Text without the `+`, `-` or space prefix and without the line break. */
  content: string;
  /** Whether the file ends at this line without a line break. */
  noNewlineAtEnd?: boolean;
}

/**
 * A run of changed lines with their context. Line numbers start at 1, and the
 * number of each line follows from the start and the lines before it.
 */
export interface Hunk {
  oldStart: number;
  /** Number of `context` and `deleted` lines. */
  oldLines: number;
  newStart: number;
  /** Number of `context` and `added` lines. */
  newLines: number;
  lines: readonly DiffLine[];
}

export type DiffContent =
  /** `hunks` is empty when no line changed, as in a pure rename. */
  | { type: 'text'; hunks: readonly Hunk[] }
  | { type: 'binary' }
  /** The source gave no diff, for example because the file is too large. */
  | { type: 'omitted' };

/** A changed file with its content. */
export type FileDiff = FileChange & { content: DiffContent };
