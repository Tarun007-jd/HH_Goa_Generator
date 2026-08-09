import { useState } from 'react';
import type { Format } from '../types';

interface FormatSelectorProps {
  value: Format;
  onChange: (f: Format) => void;
}

const OPTIONS: { id: Format; label: string; hint: string }[] = [
  { id: 'pfp', label: 'PFP', hint: '1080×1080' },
  { id: 'builder', label: 'BUILDER ID', hint: '1080×1350' },
];

export function FormatSelector({ value, onChange }: FormatSelectorProps) {
  const [hovered, setHovered] = useState<Format | null>(null);

  return (
    <div>
      <p style={{
        fontSize: '12px',
        fontWeight: 700,
        fontFamily: 'Inter, sans-serif',
        color: 'var(--green)',
        opacity: 0.55,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: '10px',
      }}>
        Format
      </p>
      <div style={{ display: 'flex', gap: '10px' }}>
        {OPTIONS.map((opt) => {
          const active = value === opt.id;
          const hover = hovered === opt.id;
          const isHighlighted = active || hover;
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              onMouseEnter={() => setHovered(opt.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                flex: 1,
                padding: '12px 10px',
                background: isHighlighted ? 'var(--green)' : 'transparent',
                color: isHighlighted ? 'var(--cream)' : 'var(--green)',
                border: '1.5px solid var(--green)',
                cursor: 'pointer',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '14px',
                fontWeight: 700,
                letterSpacing: '0.04em',
                lineHeight: 1.2,
                transition: 'all 0.15s ease',
                opacity: !active && hover ? 0.9 : 1,
              }}
            >
              {opt.label}
              <span style={{
                display: 'block',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '9px',
                fontWeight: 400,
                marginTop: '3px',
                letterSpacing: '0.08em',
                opacity: isHighlighted ? 0.7 : 0.4,
              }}>
                {opt.hint}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}