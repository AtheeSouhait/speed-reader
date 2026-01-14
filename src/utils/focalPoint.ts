import type { WordPart } from '../types';

/**
 * Calculate the Optimal Recognition Point (ORP) for a word.
 * The ORP is typically around 1/3 into the word, which is where
 * the eye naturally focuses for fastest recognition.
 */
export function calculateFocalIndex(word: string): number {
  const len = word.length;

  if (len <= 1) return 0;
  if (len <= 3) return 1;
  if (len <= 5) return 1;
  if (len <= 9) return 2;
  if (len <= 13) return 3;

  return Math.floor(len / 4);
}

export function splitWordAtFocal(word: string): WordPart {
  const focalIndex = calculateFocalIndex(word);

  return {
    before: word.slice(0, focalIndex),
    focal: word[focalIndex] || '',
    after: word.slice(focalIndex + 1),
  };
}
