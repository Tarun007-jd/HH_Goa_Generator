import { getBuilderTitle } from '../utils/generator/builderTitles';
import type { BuilderInfo } from '../types';

interface BuilderFormProps {
  value: BuilderInfo;
  onChange: (info: BuilderInfo) => void;
}

interface FieldProps {
  label: string;
  id: string;
  value: string;
  placeholder: string;
  required?: boolean;
  hint?: string;
  onChange: (v: string) => void;
}

function Field({ label, id, value, placeholder, required, hint, onChange }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} style={{
        display: 'block',
        fontFamily: 'Inter, sans-serif',
        fontSize: '11px',
        fontWeight: 600,
        color: 'var(--green)',
        opacity: 0.6,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: '6px',
      }}>
        {label}
        {required && <span style={{ color: 'var(--pink)', marginLeft: '4px' }}>*</span>}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        style={{
          width: '100%',
          padding: '10px 14px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '15px',
          fontWeight: 500,
          color: 'var(--green-ink)',
          background: '#fff',
          border: '1.5px solid rgba(0,63,53,0.18)',
          outline: 'none',
          boxSizing: 'border-box',
          transition: 'border-color 0.15s',
        }}
        onFocus={e => { e.currentTarget.style.borderColor = 'var(--yellow)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,212,0,0.15)'; }}
        onBlur={e => { e.currentTarget.style.borderColor = 'rgba(0,63,53,0.18)'; e.currentTarget.style.boxShadow = 'none'; }}
      />
      {hint && (
        <p style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '10px',
          color: 'var(--green)',
          opacity: 0.45,
          marginTop: '5px',
          letterSpacing: '0.04em',
        }}>{hint}</p>
      )}
    </div>
  );
}

export function BuilderForm({ value, onChange }: BuilderFormProps) {
  const update = (key: keyof BuilderInfo) => (v: string) =>
    onChange({ ...value, [key]: v });

  // Auto-generate builder title when name changes
  const autoTitle = value.name ? getBuilderTitle(value.name) : '';

  return (
    <div>
      <p style={{
        fontSize: '11px',
        fontWeight: 600,
        fontFamily: 'Inter, sans-serif',
        color: 'var(--green)',
        opacity: 0.55,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: '16px',
      }}>
        Details
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <Field
          id="name"
          label="Name / Handle"
          value={value.name}
          placeholder="e.g. Tarun Dharsan"
          required
          onChange={update('name')}
        />
        <Field
          id="role"
          label="Stack / Role"
          value={value.role}
          placeholder="e.g. Full Stack Developer"
          required
          onChange={update('role')}
        />
        <div>
          <label htmlFor="builderTitle" style={{
            display: 'block',
            fontFamily: 'Inter, sans-serif',
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--green)',
            opacity: 0.6,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '6px',
          }}>
            Builder Title
          </label>
          <input
            id="builderTitle"
            type="text"
            value={value.builderTitle || ''}
            placeholder={autoTitle || 'e.g. LATENCY SHAMAN'}
            onChange={(e) => update('builderTitle')(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--green-ink)',
              background: '#fff',
              border: '1.5px solid rgba(0,63,53,0.18)',
              outline: 'none',
              boxSizing: 'border-box',
              transition: 'border-color 0.15s',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'var(--yellow)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(255,212,0,0.15)'; }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(0,63,53,0.18)'; e.currentTarget.style.boxShadow = 'none'; }}
          />
          {autoTitle && !value.builderTitle && (
            <p style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '10px',
              color: 'var(--green)',
              opacity: 0.5,
              marginTop: '5px',
              letterSpacing: '0.04em',
            }}>
              ↑ auto-generated · override by typing
            </p>
          )}
        </div>
        <Field
          id="currentlyBuilding"
          label="Currently Building"
          value={value.currentlyBuilding || ''}
          placeholder="e.g. AI × Cloud infrastructure"
          onChange={update('currentlyBuilding')}
        />
      </div>
    </div>
  );
}
