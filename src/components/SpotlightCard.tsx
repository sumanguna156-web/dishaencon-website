import { type CSSProperties, type ReactNode, useRef } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
  cursorLabel?: string;
}

export function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(245, 158, 11, 0.2)',
  onClick,
  cursorLabel,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handleMove}
      onClick={onClick}
      data-cursor={cursorLabel}
      style={{ '--spotlight-color': spotlightColor } as CSSProperties}
      className={`spotlight-card ${className}`}
    >
      {children}
    </div>
  );
}
