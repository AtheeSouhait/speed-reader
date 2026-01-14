import { splitWordAtFocal } from '../../utils/focalPoint';

interface WordDisplayProps {
  word: string;
  totalWords: number;
  progress: number;
}

export function WordDisplay({ word, totalWords, progress }: WordDisplayProps) {
  const { before, focal, after } = splitWordAtFocal(word);

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl bg-[var(--color-surface)] p-8">
      {/* Stats bar */}
      <div className="mb-8 flex w-full justify-end gap-8 text-sm">
        <div className="flex flex-col items-center">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
            Words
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

      {/* Word display */}
      <div className="flex min-h-[120px] items-center justify-center">
        {word ? (
          <div className="flex items-center font-mono text-5xl font-light tracking-wide">
            <span className="text-[var(--color-text)]">{before}</span>
            <span className="text-[var(--color-accent)]">{focal}</span>
            <span className="text-[var(--color-text)]">{after}</span>
          </div>
        ) : (
          <span className="text-2xl text-[var(--color-text-muted)]">
            Paste text and press Start
          </span>
        )}
      </div>
    </div>
  );
}
