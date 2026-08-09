import type { CSSProperties } from 'react';
import type { ImageAdjust } from '../types';
import { defaultImageAdjust } from '../utils/image/crop';

interface PhotoAdjusterProps {
  value: ImageAdjust;
  onChange: (adjust: ImageAdjust) => void;
}

const labelStyle: CSSProperties = {
  fontSize: '11px',
  fontWeight: 600,
  fontFamily: 'Inter, sans-serif',
  color: 'var(--green)',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
};

const valueStyle: CSSProperties = {
  fontFamily: 'JetBrains Mono, monospace',
  fontSize: '11px',
  color: 'var(--green)',
  opacity: 0.6,
};

const sliderStyle: CSSProperties = {
  width: '100%',
  cursor: 'pointer',
  display: 'block',
  marginTop: '6px',
};

function SliderRow({
  label,
  value,
  display,
  min,
  max,
  onInput,
}: {
  label: string;
  value: number;
  display: string;
  min: number;
  max: number;
  onInput: (v: number) => void;
}) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={labelStyle}>{label}</span>
        <span style={valueStyle}>{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={(max - min) / 100}
        value={value}
        onChange={e => onInput(Number(e.target.value))}
        style={{ ...sliderStyle, '--fill': `${((value - min) / (max - min)) * 100}%` } as CSSProperties}
        aria-label={label}
      />
    </div>
  );
}

export function PhotoAdjuster({ value, onChange }: PhotoAdjusterProps) {
  const update = (patch: Partial<ImageAdjust>) => onChange({ ...value, ...patch });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <p style={labelStyle}>Adjust Photo</p>
        <button
          type="button"
          onClick={() => onChange(defaultImageAdjust)}
          disabled={value.scale === 1 && value.offsetX === 0 && value.offsetY === 0}
          style={{
            background: 'none',
            border: '1.5px solid rgba(0,63,53,0.2)',
            color: 'var(--green)',
            padding: '4px 12px',
            fontSize: '11px',
            fontWeight: 500,
            fontFamily: 'JetBrains Mono, monospace',
            cursor: 'pointer',
            letterSpacing: '0.05em',
            opacity: value.scale === 1 && value.offsetX === 0 && value.offsetY === 0 ? 0.4 : 1,
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--green)';
            e.currentTarget.style.background = 'var(--green)';
            e.currentTarget.style.color = 'var(--cream)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(0,63,53,0.2)';
            e.currentTarget.style.background = 'none';
            e.currentTarget.style.color = 'var(--green)';
          }}
        >
          RESET
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <SliderRow
          label="Zoom"
          min={1}
          max={3}
          value={value.scale}
          display={`${Math.round(value.scale * 100)}%`}
          onInput={s => update({ scale: s })}
        />
        <SliderRow
          label="Horizontal"
          min={-0.5}
          max={0.5}
          value={value.offsetX}
          display={`${Math.round(value.offsetX * 100)}`}
          onInput={v => update({ offsetX: v })}
        />
        <SliderRow
          label="Vertical"
          min={-0.5}
          max={0.5}
          value={value.offsetY}
          display={`${Math.round(value.offsetY * 100)}`}
          onInput={v => update({ offsetY: v })}
        />
      </div>
      <p style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '10px',
        color: 'var(--green)',
        opacity: 0.45,
        marginTop: '10px',
        letterSpacing: '0.04em',
      }}>
        fine-tune how your photo sits inside the frame
      </p>
    </div>
  );
}