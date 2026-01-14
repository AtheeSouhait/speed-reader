export type ReaderStatus = 'idle' | 'playing' | 'paused' | 'finished';

export interface ReaderState {
  status: ReaderStatus;
  words: string[];
  currentIndex: number;
  wpm: number;
  totalWords: number;
}

export interface WordPart {
  before: string;
  focal: string;
  after: string;
}
