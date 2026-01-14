import { useState, useCallback, useRef, useEffect } from 'react';
import type { ReaderState } from '../types';
import { parseText } from '../utils/textParser';

const DEFAULT_WPM = 300;

interface UseReaderReturn extends ReaderState {
  setText: (text: string) => void;
  setWpm: (wpm: number) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  togglePlayPause: () => void;
  progress: number;
  currentWord: string;
}

export function useReader(): UseReaderReturn {
  const [state, setState] = useState<ReaderState>({
    status: 'idle',
    words: [],
    currentIndex: 0,
    wpm: DEFAULT_WPM,
    totalWords: 0,
  });

  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const setText = useCallback((text: string) => {
    clearTimer();
    const words = parseText(text);
    setState({
      status: words.length > 0 ? 'idle' : 'idle',
      words,
      currentIndex: 0,
      wpm: DEFAULT_WPM,
      totalWords: words.length,
    });
  }, [clearTimer]);

  const setWpm = useCallback((wpm: number) => {
    setState((prev) => ({ ...prev, wpm: Math.max(100, Math.min(1000, wpm)) }));
  }, []);

  const advance = useCallback(() => {
    setState((prev) => {
      if (prev.currentIndex >= prev.totalWords - 1) {
        return { ...prev, status: 'finished' };
      }
      return { ...prev, currentIndex: prev.currentIndex + 1 };
    });
  }, []);

  const scheduleNext = useCallback(() => {
    const msPerWord = 60000 / state.wpm;
    timerRef.current = window.setTimeout(() => {
      advance();
    }, msPerWord);
  }, [state.wpm, advance]);

  useEffect(() => {
    if (state.status === 'playing' && state.currentIndex < state.totalWords) {
      scheduleNext();
    }
    return clearTimer;
  }, [state.status, state.currentIndex, state.totalWords, scheduleNext, clearTimer]);

  const start = useCallback(() => {
    if (state.totalWords === 0) return;
    setState((prev) => ({ ...prev, status: 'playing' }));
  }, [state.totalWords]);

  const pause = useCallback(() => {
    clearTimer();
    setState((prev) => ({ ...prev, status: 'paused' }));
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setState((prev) => ({ ...prev, status: 'idle', currentIndex: 0 }));
  }, [clearTimer]);

  const togglePlayPause = useCallback(() => {
    if (state.status === 'playing') {
      pause();
    } else if (state.status === 'finished') {
      reset();
      start();
    } else {
      start();
    }
  }, [state.status, start, pause, reset]);

  const progress = state.totalWords > 0
    ? Math.round((state.currentIndex / state.totalWords) * 100)
    : 0;

  const currentWord = state.words[state.currentIndex] || '';

  return {
    ...state,
    setText,
    setWpm,
    start,
    pause,
    reset,
    togglePlayPause,
    progress,
    currentWord,
  };
}
