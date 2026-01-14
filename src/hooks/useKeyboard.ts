import { useEffect } from 'react';

interface UseKeyboardOptions {
  onTogglePlayPause: () => void;
  onReset: () => void;
  onGoBack: (sentences?: number) => void;
}

export function useKeyboard({ onTogglePlayPause, onReset, onGoBack }: UseKeyboardOptions) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input or textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        onTogglePlayPause();
      } else if (e.code === 'KeyR') {
        e.preventDefault();
        onReset();
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyB') {
        e.preventDefault();
        // Shift+Arrow or Shift+B goes back 2 sentences
        onGoBack(e.shiftKey ? 2 : 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onTogglePlayPause, onReset, onGoBack]);
}
