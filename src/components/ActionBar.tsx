import type { Format } from '../types';

interface ActionBarProps {
  generatedImage: string | null;
  format: Format;
  isGenerating: boolean;
  onGenerate: () => void;
  canGenerate: boolean;
}

const baseButton: React.CSSProperties = {
  padding: '16px',
  fontFamily: '"JetBrains Mono", monospace',
  fontSize: '14px',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
  transition: 'transform 0.15s, opacity 0.15s, box-shadow 0.15s',
};

export function ActionBar({ generatedImage, format, isGenerating, onGenerate, canGenerate }: ActionBarProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <button
        onClick={onGenerate}
        disabled={!canGenerate || isGenerating}
        style={{
          ...baseButton,
          background: canGenerate && !isGenerating ? 'var(--pink, #FF2F6D)' : 'rgba(0,63,53,0.1)',
          color: canGenerate && !isGenerating ? 'var(--cream, #F5F0E3)' : 'rgba(0,63,53,0.4)',
          border: 'none',
          cursor: canGenerate && !isGenerating ? 'pointer' : 'not-allowed',
          boxShadow: canGenerate && !isGenerating ? '0 8px 20px rgba(255,47,109,0.25)' : 'none',
        }}
        onMouseEnter={e => {
          if (canGenerate && !isGenerating) {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 10px 24px rgba(255,47,109,0.35)';
          }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = canGenerate && !isGenerating ? '0 8px 20px rgba(255,47,109,0.25)' : 'none';
        }}
      >
        {isGenerating ? 'Generating...' : `Generate ${format === 'pfp' ? 'PFP' : 'ID Card'}`}
      </button>

      {generatedImage && (
        <>
          <a
            href={generatedImage}
            download={`hh-goa-2026-${format}.png`}
            style={{
              ...baseButton,
              padding: '16px',
              background: 'var(--yellow, #FFD400)',
              color: 'var(--green-dark, #003F35)',
              textDecoration: 'none',
              textAlign: 'center',
              display: 'block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(255,212,0,0.35)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Download Image
          </a>
          <button
            onClick={async () => {
              try {
                const response = await fetch(generatedImage);
                const blob = await response.blob();
                const file = new File([blob], `hh-goa-2026-${format}.png`, { type: 'image/png' });

                const shareData = {
                  title: 'HH Goa 2026',
                  text: 'I am building at #FrameInGoa! @hackerhousegoa',
                  files: [file],
                };

                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                  await navigator.share(shareData);
                } else {
                  const text = encodeURIComponent("I am building at #FrameInGoa! @hackerhousegoa");
                  window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
                }
              } catch (err) {
                console.error('Error sharing:', err);
              }
            }}
            style={{
              ...baseButton,
              padding: '16px',
              background: '#000',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              display: 'block',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Share
          </button>
        </>
      )}
    </div>
  );
}