import { useRef, useState } from 'react';

interface UploadZoneProps {
  onFile: (file: File) => void;
  error?: string | null;
}

export function UploadZone({ onFile, error }: UploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload your profile picture"
      style={{
        border: isDragging
          ? '2.5px dashed var(--pink)'
          : '2.5px dashed rgba(0,63,53,0.25)',
        padding: '56px 40px',
        textAlign: 'center',
        background: isDragging ? 'rgba(255,47,109,0.05)' : '#fff',
        cursor: 'pointer',
        transition: 'all 0.18s ease',
      }}
      onClick={() => fileInputRef.current?.click()}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click();
      }}
      onDragOver={e => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={e => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files?.[0]) {
          onFile(e.dataTransfer.files[0]);
        }
      }}
    >
      <div style={{
        width: '56px',
        height: '56px',
        margin: '0 auto 20px',
        border: '1.5px solid var(--green)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 0.18s, color 0.18s',
        background: isDragging ? 'var(--pink)' : 'none',
      }}>
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isDragging ? '#fff' : 'var(--green)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="1" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
      </div>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '19px',
        fontWeight: 700,
        color: 'var(--green-dark)',
        marginBottom: '8px',
        letterSpacing: '-0.01em',
      }}>
        Upload your profile picture
      </p>
      <p style={{
        fontFamily: 'Inter, sans-serif',
        fontSize: '14px',
        color: 'var(--green)',
        opacity: 0.6,
      }}>
        Drag and drop or click to browse
      </p>
      <p style={{
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '11px',
        color: 'var(--green)',
        opacity: 0.4,
        marginTop: '16px',
        letterSpacing: '0.05em',
      }}>
        JPG · PNG · WEBP · HEIC
      </p>
      {error && (
        <p style={{
          marginTop: '16px',
          color: 'var(--pink)',
          fontSize: '13px',
          fontFamily: 'Inter, sans-serif',
        }}>
          {error}
        </p>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={e => {
          if (e.target.files?.[0]) {
            onFile(e.target.files[0]);
          }
        }}
      />
    </div>
  );
}