import { useReader } from './hooks/useReader';
import { useKeyboard } from './hooks/useKeyboard';
import { TextInput } from './components/TextInput';
import { WordDisplay } from './components/WordDisplay';
import { SpeedGauge } from './components/SpeedGauge';
import { Controls } from './components/Controls';

function App() {
  const reader = useReader();

  useKeyboard({
    onTogglePlayPause: reader.togglePlayPause,
    onReset: reader.reset,
    onGoBack: reader.goBack,
  });

  const isRunning = reader.status === 'playing' || reader.status === 'paused';

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-6">
          <p className="text-xs uppercase tracking-widest text-[var(--color-text-muted)]">
            Reading Comprehension Trainer
          </p>
          <h1 className="text-4xl font-bold text-[var(--color-text)]">
            Focus Reader
          </h1>
          <p className="mt-2 text-[var(--color-text-muted)]">
            Paste anything, lock your gaze on the red letter, and let the words
            flow at your pace.
          </p>
        </header>

        {/* Word Display - Full width at top */}
        <div className="mb-8">
          <WordDisplay
            chunk={reader.currentChunk}
            chunkSize={reader.chunkSize}
            totalWords={reader.totalWords}
            progress={reader.progress}
            onChunkSizeChange={reader.setChunkSize}
          />
        </div>

        {/* Bottom section: Text input, Controls, Speed gauge */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Text input - takes 2 columns */}
          <div className="lg:col-span-2">
            <TextInput
              onTextChange={reader.setText}
              wordCount={reader.totalWords}
              disabled={isRunning}
            />
          </div>

          {/* Right column: Speed gauge + Controls */}
          <div className="flex flex-col gap-6">
            <SpeedGauge wpm={reader.wpm} onWpmChange={reader.setWpm} />
            <Controls
              status={reader.status}
              onStart={reader.start}
              onPause={reader.pause}
              onReset={reader.reset}
              onGoBack={reader.goBack}
              disabled={reader.totalWords === 0}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
