'use client';

import { useRef, useState, useCallback } from 'react';

type Props = {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
};

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = 'Antes',
  afterLabel = 'Depois',
}: Props) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(98, Math.max(2, pct)));
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ink-line bg-ink-soft select-none touch-none"
      onPointerDown={(e) => {
        dragging.current = true;
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging.current) updateFromClientX(e.clientX);
      }}
      onPointerUp={() => (dragging.current = false)}
      onPointerLeave={() => (dragging.current = false)}
    >
      <div className="absolute inset-0 flex items-center justify-center">{after}</div>

      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {before}
      </div>

      <div
        className="absolute top-0 bottom-0 w-px bg-gold/70"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-9 w-9 rounded-full bg-gold flex items-center justify-center cursor-ew-resize">
          <span className="block h-3 w-px bg-ink mx-0.5" />
          <span className="block h-3 w-px bg-ink mx-0.5" />
        </div>
      </div>

      <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider text-bone-muted bg-ink/70 rounded-full px-2.5 py-1">
        {beforeLabel}
      </span>
      <span className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider text-gold-bright bg-ink/70 rounded-full px-2.5 py-1">
        {afterLabel}
      </span>
    </div>
  );
}
