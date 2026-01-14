# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build Commands

```bash
bun install      # Install dependencies
bun run dev      # Start development server (port 5173)
bun run build    # TypeScript check + production build
bun run preview  # Preview production build
bun run lint     # Run ESLint
```

## Architecture

Focus Reader is a speed reading trainer using RSVP (Rapid Serial Visual Presentation) technique. Built with React 18 + TypeScript + Vite + Tailwind CSS v4.

### Core State Machine (`src/hooks/useReader.ts`)

The reader operates as a state machine with states: `idle` → `playing` → `paused` → `finished`

Key timing logic: WPM is converted to milliseconds per word (`60000 / wpm`), then `setTimeout` schedules word advancement. The timer is cleared and recreated on each state change.

### Focal Point Calculation (`src/utils/focalPoint.ts`)

Uses ORP (Optimal Recognition Point) algorithm - the focal letter is positioned ~1/3 into the word where the eye naturally fixates for fastest recognition. The `calculateFocalIndex` function maps word length to focal position.

### Component Structure

- **TextInput**: Handles paste, file upload (.txt/.md), and URL import
- **WordDisplay**: Renders current word with focal letter highlighted in accent color
- **SpeedGauge**: SVG circular gauge with drag interaction for WPM adjustment
- **Controls**: Start/Pause/Reset buttons with keyboard shortcuts (Space, R)

### CSS Custom Properties (defined in `src/index.css`)

```css
--color-background, --color-surface, --color-surface-light
--color-primary (green), --color-accent (orange - focal letter)
--color-text, --color-text-muted
```

Tailwind v4 uses `@theme` block for custom properties. Access via `var(--color-*)` or Tailwind classes like `bg-[var(--color-surface)]`.
