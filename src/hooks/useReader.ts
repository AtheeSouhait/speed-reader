import { useState, useCallback, useRef, useEffect } from 'react';
import type { ReaderState, ChunkSize } from '../types';
import { parseText, findSentenceStarts, findPreviousSentenceStart } from '../utils/textParser';

const DEFAULT_WPM = 300;
const DEFAULT_CHUNK_SIZE: ChunkSize = 1;

interface UseReaderReturn extends ReaderState {
  setText: (text: string) => void;
  setWpm: (wpm: number) => void;
  setChunkSize: (size: ChunkSize) => void;
  start: () => void;
  pause: () => void;
  reset: () => void;
  togglePlayPause: () => void;
  goBack: (sentences?: number) => void;
  progress: number;
  currentChunk: string[];
}

export function useReader(): UseReaderReturn {
  const [state, setState] = useState<ReaderState>({
    status: 'idle',
    words: [],
    currentIndex: 0,
    wpm: DEFAULT_WPM,
    totalWords: 0,
    chunkSize: DEFAULT_CHUNK_SIZE,
    sentenceStarts: [],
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
    const sentenceStarts = findSentenceStarts(words);
    setState((prev) => ({
      status: 'idle',
      words,
      currentIndex: 0,
      wpm: prev.wpm,
      totalWords: words.length,
      chunkSize: prev.chunkSize,
      sentenceStarts,
    }));
  }, [clearTimer]);

  const setWpm = useCallback((wpm: number) => {
    setState((prev) => ({ ...prev, wpm: Math.max(100, Math.min(1000, wpm)) }));
  }, []);

  const setChunkSize = useCallback((chunkSize: ChunkSize) => {
    setState((prev) => ({ ...prev, chunkSize }));
  }, []);

  const advance = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentIndex + prev.chunkSize;
      if (nextIndex >= prev.totalWords) {
        return { ...prev, status: 'finished', currentIndex: prev.totalWords - 1 };
      }
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  const scheduleNext = useCallback(() => {
    // Adjust timing based on chunk size - more words need more time
    const msPerWord = 60000 / state.wpm;
    const chunkTime = msPerWord * state.chunkSize;
    timerRef.current = window.setTimeout(() => {
      advance();
    }, chunkTime);
  }, [state.wpm, state.chunkSize, advance]);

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

  const goBack = useCallback((sentences: number = 1) => {
    clearTimer();
    setState((prev) => {
      const newIndex = findPreviousSentenceStart(
        prev.sentenceStarts,
        prev.currentIndex,
        sentences
      );
      return { ...prev, currentIndex: newIndex, status: 'paused' };
    });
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

  // Get current chunk of words
  const currentChunk: string[] = [];
  for (let i = 0; i < state.chunkSize && state.currentIndex + i < state.totalWords; i++) {
    currentChunk.push(state.words[state.currentIndex + i] || '');
  }

  return {
    ...state,
    setText,
    setWpm,
    setChunkSize,
    start,
    pause,
    reset,
    togglePlayPause,
    goBack,
    progress,
    currentChunk,
  };
}
