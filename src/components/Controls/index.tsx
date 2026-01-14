import type { ReaderStatus } from '../../types';

interface ControlsProps {
  status: ReaderStatus;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  disabled?: boolean;
}

export function Controls({
  status,
  onStart,
  onPause,
  onReset,
  disabled,
}: ControlsProps) {
  const isPlaying = status === 'playing';
  const isIdle = status === 'idle';

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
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
        <button
          onClick={onReset}
          disabled={disabled || isIdle}
          className="rounded-lg bg-[var(--color-surface-light)] px-6 py-3 font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-light)]/80 disabled:opacity-50"
        >
          Reset
        </button>
      </div>

      <p className="text-center text-xs text-[var(--color-text-muted)]">
        Tip: Press <kbd className="rounded bg-[var(--color-surface-light)] px-1.5 py-0.5">Space</kbd> to start/pause, <kbd className="rounded bg-[var(--color-surface-light)] px-1.5 py-0.5">R</kbd> to reset.
      </p>
    </div>
  );
}
