import type { ReaderStatus } from '../../types';

interface ControlsProps {
  status: ReaderStatus;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onGoBack: (sentences?: number) => void;
  disabled?: boolean;
}

export function Controls({
  status,
  onStart,
  onPause,
  onReset,
  onGoBack,
  disabled,
}: ControlsProps) {
  const isPlaying = status === 'playing';
  const isIdle = status === 'idle';
  const canGoBack = !isIdle && !disabled;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        {/* Back button */}
        <button
          onClick={() => onGoBack(1)}
          disabled={!canGoBack}
          className="rounded-lg bg-[var(--color-surface-light)] px-4 py-3 font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-light)]/80 disabled:opacity-50"
          title="Go back one sentence (← or B)"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0019 16V8a1 1 0 00-1.6-.8l-5.333 4zM4.066 11.2a1 1 0 000 1.6l5.334 4A1 1 0 0011 16V8a1 1 0 00-1.6-.8l-5.334 4z"
            />
          </svg>
        </button>

        {/* Play/Pause */}
        {isPlaying ? (
          <button
            onClick={onPause}
            className="flex-1 rounded-lg bg-[var(--color-surface-light)] px-6 py-3 font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-light)]/80"
          >
            Pause
          </button>
        ) : (
          <button
            onClick={onStart}
            disabled={disabled}
            className="flex-1 rounded-lg bg-[var(--color-primary)] px-6 py-3 font-medium text-[var(--color-background)] transition-colors hover:bg-[var(--color-primary)]/90 disabled:opacity-50"
          >
            {isIdle ? 'Start' : 'Resume'}
          </button>
        )}

        {/* Reset */}
        <button
          onClick={onReset}
          disabled={disabled || isIdle}
          className="rounded-lg bg-[var(--color-surface-light)] px-6 py-3 font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-light)]/80 disabled:opacity-50"
        >
          Reset
        </button>
      </div>

      <p className="text-center text-xs text-[var(--color-text-muted)]">
        <kbd className="rounded bg-[var(--color-surface-light)] px-1.5 py-0.5">Space</kbd> play/pause
        {' · '}
        <kbd className="rounded bg-[var(--color-surface-light)] px-1.5 py-0.5">←</kbd> back 1 sentence
        {' · '}
        <kbd className="rounded bg-[var(--color-surface-light)] px-1.5 py-0.5">Shift+←</kbd> back 2
        {' · '}
        <kbd className="rounded bg-[var(--color-surface-light)] px-1.5 py-0.5">R</kbd> reset
      </p>
    </div>
  );
}
