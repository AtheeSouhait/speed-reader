import { useState } from 'react';

interface TextInputProps {
  onTextChange: (text: string) => void;
  wordCount: number;
  disabled?: boolean;
}

export function TextInput({ onTextChange, wordCount, disabled }: TextInputProps) {
  const [text, setText] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [isLoadingUrl, setIsLoadingUrl] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    setText(newText);
    onTextChange(newText);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      setText(content);
      onTextChange(content);
    };
    reader.readAsText(file);
  };

  const handleUrlImport = async () => {
    if (!urlInput.trim()) return;

    setIsLoadingUrl(true);
    try {
      // Using a CORS proxy for demo purposes
      // In production, you'd want your own backend
      const response = await fetch(urlInput);
      const html = await response.text();

      // Extract text content from HTML (basic extraction)
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const textContent = doc.body?.textContent || '';
      const cleanedText = textContent.replace(/\s+/g, ' ').trim();

      setText(cleanedText);
      onTextChange(cleanedText);
    } catch {
      alert('Failed to fetch URL. Try pasting the content directly.');
    } finally {
      setIsLoadingUrl(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-[var(--color-text-muted)]">
          Paste Your Text
        </span>
        <textarea
          value={text}
          onChange={handleTextChange}
          disabled={disabled}
          placeholder="David Shapiro (L/O)&#10;@DaveShapi&#10;You must prepare for Superintelligent Agent Swarms..."
          className="h-64 w-full resize-none rounded-lg bg-[var(--color-surface)] p-4 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50 disabled:opacity-50"
        />
        {wordCount > 0 && (
          <span className="text-xs text-[var(--color-text-muted)]">
            {wordCount} words
          </span>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          placeholder="Import from URL..."
          className="flex-1 rounded-lg bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/50"
        />
        <button
          onClick={handleUrlImport}
          disabled={isLoadingUrl || !urlInput.trim()}
          className="rounded-lg bg-[var(--color-surface-light)] px-4 py-2 text-sm font-medium text-[var(--color-text)] transition-colors hover:bg-[var(--color-surface-light)]/80 disabled:opacity-50"
        >
          {isLoadingUrl ? 'Loading...' : 'Import'}
        </button>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-[var(--color-text)]">
        <input
          type="file"
          accept=".txt,.md,.text"
          onChange={handleFileUpload}
          className="hidden"
        />
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
          />
        </svg>
        Upload a text file
      </label>
    </div>
  );
}
