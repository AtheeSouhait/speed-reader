export function parseText(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

/**
 * Find indices of words that start a new sentence.
 * A sentence starts after punctuation (.!?) or at the beginning.
 */
export function findSentenceStarts(words: string[]): number[] {
  const starts: number[] = [0]; // First word always starts a sentence

  for (let i = 0; i < words.length - 1; i++) {
    const word = words[i];
    // Check if word ends with sentence-ending punctuation
    if (/[.!?]$/.test(word) || /[.!?]["']$/.test(word)) {
      starts.push(i + 1);
    }
  }

  return starts;
}

/**
 * Find the start of the previous sentence from the current index.
 * If no sentence boundaries exist, fall back to going back ~10 words per "sentence".
 */
export function findPreviousSentenceStart(
  sentenceStarts: number[],
  currentIndex: number,
  sentencesBack: number = 1
): number {
  // If no real sentence boundaries (only index 0), fall back to word-based navigation
  if (sentenceStarts.length <= 1) {
    const wordsPerSentence = 10;
    return Math.max(0, currentIndex - wordsPerSentence * sentencesBack);
  }

  // Find the sentence that contains the current index
  let currentSentenceIdx = 0;
  for (let i = 0; i < sentenceStarts.length; i++) {
    if (sentenceStarts[i] <= currentIndex) {
      currentSentenceIdx = i;
    } else {
      break;
    }
  }

  // If we're at the very start of a sentence, go back one more
  if (sentenceStarts[currentSentenceIdx] === currentIndex && currentSentenceIdx > 0) {
    currentSentenceIdx--;
  }

  // Go back the requested number of sentences
  const targetIdx = Math.max(0, currentSentenceIdx - (sentencesBack - 1));
  return sentenceStarts[targetIdx];
}
