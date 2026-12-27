import type { ExpertiseItem } from '../data/brochureData';

interface ExpertiseGridProps {
  items: ExpertiseItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function ExpertiseGrid({ items, activeId, onSelect }: ExpertiseGridProps) {
  return (
    <div className="expertise-grid">
      {items.map(item => (
        <button
          key={item.id}
          type="button"
          aria-pressed={item.id === activeId}
          onClick={() => onSelect(item.id)}
          onPointerEnter={event => {
            if (event.pointerType === 'mouse') onSelect(item.id);
          }}
        >
          <span className="font-mono-tech">{item.code}</span>
          {item.title}
        </button>
      ))}
    </div>
  );
}
