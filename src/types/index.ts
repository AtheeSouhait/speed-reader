export type ReaderStatus = 'idle' | 'playing' | 'paused' | 'finished';
export type ChunkSize = 1 | 2 | 3;

export interface ReaderState {
  status: ReaderStatus;
  words: string[];
  currentIndex: number;
  wpm: number;
  totalWords: number;
  chunkSize: ChunkSize;
  sentenceStarts: number[]; // indices where sentences begin
}

export interface WordPart {
  before: string;
  focal: string;
  after: string;
}
