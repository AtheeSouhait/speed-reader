import { useRef, useCallback } from 'react';

interface SpeedGaugeProps {
  wpm: number;
  onWpmChange: (wpm: number) => void;
  min?: number;
  max?: number;
}

export function SpeedGauge({
  wpm,
  onWpmChange,
  min = 100,
  max = 1000,
}: SpeedGaugeProps) {
  const gaugeRef = useRef<SVGSVGElement>(null);

  const handleInteraction = useCallback(
    (clientX: number, clientY: number) => {
      if (!gaugeRef.current) return;

      const rect = gaugeRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate angle from center to mouse position
      const angle = Math.atan2(clientY - centerY, clientX - centerX);

      // Convert angle to WPM (map -PI to PI to min-max)
      // Start from bottom (-90 deg) and go clockwise
      let normalizedAngle = angle + Math.PI / 2;
      if (normalizedAngle < 0) normalizedAngle += 2 * Math.PI;

      // Map 0-2PI to min-max WPM
      const newWpm = Math.round(
        min + (normalizedAngle / (2 * Math.PI)) * (max - min)
      );

      onWpmChange(Math.max(min, Math.min(max, newWpm)));
    },
    [min, max, onWpmChange]
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleInteraction(e.clientX, e.clientY);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      handleInteraction(moveEvent.clientX, moveEvent.clientY);
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Calculate indicator position based on WPM
  const normalizedValue = (wpm - min) / (max - min);
  const indicatorAngle = normalizedValue * 2 * Math.PI - Math.PI / 2;
  const indicatorRadius = 70;
  const indicatorX = 100 + Math.cos(indicatorAngle) * indicatorRadius;
  const indicatorY = 100 + Math.sin(indicatorAngle) * indicatorRadius;

  // Arc calculation for progress
  const progressAngle = normalizedValue * 2 * Math.PI;
  const arcRadius = 80;
  const startX = 100;
  const startY = 100 - arcRadius;
  const endX = 100 + Math.sin(progressAngle) * arcRadius;
  const endY = 100 - Math.cos(progressAngle) * arcRadius;
  const largeArcFlag = progressAngle > Math.PI ? 1 : 0;

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        ref={gaugeRef}
        viewBox="0 0 200 200"
        className="h-48 w-48 cursor-pointer"
        onMouseDown={handleMouseDown}
      >
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="var(--color-surface-light)"
          strokeWidth="8"
        />

        {/* Progress arc */}
        {wpm > min && (
          <path
            d={`M ${startX} ${startY} A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} 1 ${endX} ${endY}`}
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="8"
            strokeLinecap="round"
          />
        )}

        {/* Center display */}
        <text
          x="100"
          y="90"
          textAnchor="middle"
          className="fill-[var(--color-text-muted)] text-xs uppercase"
        >
          Speed
        </text>
        <text
          x="100"
          y="115"
          textAnchor="middle"
          className="fill-[var(--color-text)] text-2xl font-bold"
        >
          {wpm}
        </text>
        <text
          x="100"
          y="135"
          textAnchor="middle"
          className="fill-[var(--color-text-muted)] text-sm"
        >
          WPM
        </text>

        {/* Indicator dot */}
        <circle
          cx={indicatorX}
          cy={indicatorY}
          r="8"
          fill="var(--color-primary)"
          className="drop-shadow-lg"
        />
      </svg>

      {/* Quick adjust buttons */}
      <div className="flex gap-2">
        {[200, 300, 400, 500].map((speed) => (
          <button
            key={speed}
            onClick={() => onWpmChange(speed)}
            className={`rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
              wpm === speed
                ? 'bg-[var(--color-primary)] text-[var(--color-background)]'
                : 'bg-[var(--color-surface-light)] text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
            }`}
          >
            {speed}
          </button>
        ))}
      </div>
    </div>
  );
}
