import { splitWordAtFocal } from '../../utils/focalPoint';
import type { ChunkSize } from '../../types';

interface WordDisplayProps {
  chunk: string[];
  chunkSize: ChunkSize;
  totalWords: number;
  progress: number;
  onChunkSizeChange: (size: ChunkSize) => void;
}

export function WordDisplay({
  chunk,
  chunkSize,
  totalWords,
  progress,
  onChunkSizeChange,
}: WordDisplayProps) {
  const hasContent = chunk.length > 0 && chunk[0] !== '';

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--color-surface)] p-8">
      {/* Stats bar */}
      <div className="mb-8 flex w-full items-center justify-between text-sm">
        {/* Chunk size selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Words
          </span>
          <div className="flex gap-1">
            {([1, 2, 3] as ChunkSize[]).map((size) => (
              <button
                key={size}
                onClick={() => onChunkSizeChange(size)}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors ${
                  chunkSize === size
                    ? 'bg-[var(--color-primary)] text-[var(--color-background)]'
                    : 'bg-[var(--color-surface-light)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-8">
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Total
            </span>
            <span className="text-xl font-bold text-[var(--color-text)]">
              {totalWords}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
              Progress
            </span>
            <span className="text-xl font-bold text-[var(--color-text)]">
              {progress}%
            </span>
          </div>
        </div>
      </div>

      {/* Word display */}
      <div className="flex min-h-[120px] items-center justify-center gap-4">
        {hasContent ? (
          chunk.map((word, idx) => {
            const { before, focal, after } = splitWordAtFocal(word);
            return (
              <div
                key={idx}
                className="flex items-center font-mono text-5xl font-light tracking-wide"
              >
                <span className="text-[var(--color-text)]">{before}</span>
                <span className="text-[var(--color-accent)]">{focal}</span>
                <span className="text-[var(--color-text)]">{after}</span>
              </div>
            );
          })
        ) : (
          <span className="text-2xl text-[var(--color-text-muted)]">
            Paste text and press Start
          </span>
        )}
      </div>
    </div>
  );
}
