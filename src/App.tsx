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
  });

  const isRunning = reader.status === 'playing' || reader.status === 'paused';

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <header className="mb-8">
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

        {/* Main content */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left panel - Text input */}
          <div className="flex flex-col gap-6">
            <TextInput
              onTextChange={reader.setText}
              wordCount={reader.totalWords}
              disabled={isRunning}
            />
            <Controls
              status={reader.status}
              onStart={reader.start}
              onPause={reader.pause}
              onReset={reader.reset}
              disabled={reader.totalWords === 0}
            />
          </div>

          {/* Right panel - Display */}
          <div className="flex flex-col gap-8">
            <WordDisplay
              word={reader.currentWord}
              totalWords={reader.totalWords}
              progress={reader.progress}
            />
            <SpeedGauge wpm={reader.wpm} onWpmChange={reader.setWpm} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
