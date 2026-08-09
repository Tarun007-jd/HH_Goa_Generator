import { useEffect, useRef, useCallback } from 'react';
import type { AppState, ImageAdjust } from '../types';
import { FormatSelector } from './FormatSelector';
import { BuilderForm } from './BuilderForm';
import { ActionBar } from './ActionBar';
import { PhotoAdjuster } from './PhotoAdjuster';
import { generatePfp } from '../utils/generator/pfp';
import { generateBuilder } from '../utils/generator/builder';

interface GeneratorLayoutProps {
  state: AppState;
  onFormatChange: (f: 'pfp' | 'builder') => void;
  onBuilderInfoChange: (info: AppState['builderInfo']) => void;
  onImageAdjustChange: (adjust: ImageAdjust) => void;
  onGeneratedImage: (url: string) => void;
  onGenerating: (v: boolean) => void;
  onError: (e: string | null) => void;
  onChangePhoto: () => void;
}

export function GeneratorLayout({
  state,
  onFormatChange,
  onBuilderInfoChange,
  onImageAdjustChange,
  onGeneratedImage,
  onGenerating,
  onError,
  onChangePhoto,
}: GeneratorLayoutProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const prevGenUrlRef = useRef<string | null>(null);

  // Load image element once from URL
  useEffect(() => {
    if (!state.photoUrl) return;
    const img = new Image();
    img.onload = () => { imgRef.current = img; };
    img.src = state.photoUrl;
  }, [state.photoUrl]);

  const canGenerate =
    !!state.photoUrl &&
    (state.format === 'pfp' || (!!state.builderInfo.name && !!state.builderInfo.role));

  const handleGenerate = useCallback(async () => {
    if (!imgRef.current) return;
    onGenerating(true);
    onError(null);

    // Revoke previous generated URL
    if (prevGenUrlRef.current) {
      URL.revokeObjectURL(prevGenUrlRef.current);
    }

    try {
      let url: string;
      if (state.format === 'pfp') {
        url = await generatePfp(imgRef.current, state.imageAdjust);
      } else {
        url = await generateBuilder(imgRef.current, state.builderInfo, state.imageAdjust);
      }
      prevGenUrlRef.current = url;
      onGeneratedImage(url);
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Generation failed. Please try again.');
    } finally {
      onGenerating(false);
    }
  }, [state.format, state.builderInfo, state.imageAdjust, onGeneratedImage, onGenerating, onError]);

  // Auto-generate on format/info change if photo is loaded
  useEffect(() => {
    if (!canGenerate) return;
    // Debounce for form typing
    const timer = setTimeout(() => {
      handleGenerate();
    }, state.format === 'builder' ? 800 : 100);
    return () => clearTimeout(timer);
  }, [state.format, state.builderInfo, state.imageAdjust, state.photoUrl, canGenerate, handleGenerate]);

  const isPortrait = state.format === 'builder';

  return (
    <main style={{ minHeight: 'calc(100vh - 56px)', background: 'var(--cream)' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 380px) 1fr',
        minHeight: 'calc(100vh - 56px)',
        maxWidth: '1440px',
        margin: '0 auto',
      }}
      className="generator-grid"
      >
        {/* LEFT CONTROLS PANEL */}
        <aside style={{
          background: 'var(--cream)',
          borderRight: '1px solid rgba(0,63,53,0.12)',
          padding: '32px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
          overflowY: 'auto',
        }}>
          {/* Current photo + change */}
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
              Photo
            </p>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              {state.photoUrl && (
                <div style={{
                  width: '56px',
                  height: '56px',
                  flexShrink: 0,
                  overflow: 'hidden',
                  background: 'var(--green-dark)',
                }}>
                  <img
                    src={state.photoUrl}
                    alt="Your uploaded photo"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              )}
              <button
                type="button"
                onClick={onChangePhoto}
                style={{
                  background: 'none',
                  border: '1.5px solid rgba(0,63,53,0.2)',
                  color: 'var(--green)',
                  padding: '8px 14px',
                  fontSize: '13px',
                  fontWeight: 600,
                  fontFamily: 'Inter, sans-serif',
                  cursor: 'pointer',
                  letterSpacing: '0.03em',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => {
                  (e.currentTarget).style.borderColor = 'var(--green)';
                  (e.currentTarget).style.background = 'var(--green)';
                  (e.currentTarget).style.color = 'var(--cream)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget).style.borderColor = 'rgba(0,63,53,0.2)';
                  (e.currentTarget).style.background = 'none';
                  (e.currentTarget).style.color = 'var(--green)';
                }}
              >
                Change Photo
              </button>
            </div>
          </div>

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(0,63,53,0.1)' }} />

          {/* Photo adjust */}
          <PhotoAdjuster value={state.imageAdjust} onChange={onImageAdjustChange} />

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(0,63,53,0.1)' }} />

          {/* Format selector */}
          <FormatSelector value={state.format} onChange={onFormatChange} />

          {/* Builder form (only for builder mode) */}
          {state.format === 'builder' && (
            <>
              <div style={{ height: '1px', background: 'rgba(0,63,53,0.1)' }} />
              <BuilderForm value={state.builderInfo} onChange={onBuilderInfoChange} />
            </>
          )}

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(0,63,53,0.1)' }} />

          {/* Actions */}
          <ActionBar
            generatedImage={state.generatedImage}
            format={state.format}
            isGenerating={state.isGenerating}
            onGenerate={handleGenerate}
            canGenerate={canGenerate}
          />

          {/* Error */}
          {state.error && (
            <div role="alert" style={{
              padding: '12px',
              background: 'rgba(255,47,109,0.08)',
              border: '1px solid rgba(255,47,109,0.3)',
              color: 'var(--pink)',
              fontSize: '13px',
              fontFamily: 'Inter, sans-serif',
            }}>
              {state.error}
            </div>
          )}

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Footer note */}
          <p style={{
            fontSize: '11px',
            color: 'var(--green)',
            opacity: 0.4,
            fontFamily: 'JetBrains Mono, monospace',
            letterSpacing: '0.04em',
            lineHeight: 1.6,
          }}>
            Photos processed locally<br />Nothing leaves your device
          </p>
        </aside>

        {/* RIGHT PREVIEW PANEL */}
        <section
          style={{
            background: '#E8E3D4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 32px',
            minHeight: '600px',
          }}
          aria-label="Generated image preview"
        >
          {state.isGenerating && (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '40px',
                height: '40px',
                border: '3px solid rgba(0,63,53,0.15)',
                borderTop: '3px solid var(--green)',
                borderRadius: '50%',
                margin: '0 auto 16px',
                animation: 'spin 0.8s linear infinite',
              }} />
              <p style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '13px',
                color: 'var(--green)',
                opacity: 0.6,
                letterSpacing: '0.06em',
              }}>
                GENERATING YOUR FRAME…
              </p>
            </div>
          )}

          {!state.isGenerating && state.generatedImage && (
            <div style={{
              maxWidth: isPortrait ? '480px' : '600px',
              width: '100%',
            }}>
              <img
                src={state.generatedImage}
                alt={`Generated HH Goa 2026 ${state.format === 'pfp' ? 'PFP frame' : 'Builder ID card'}`}
                style={{
                  width: '100%',
                  display: 'block',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                }}
              />
              <p style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '11px',
                color: 'var(--green)',
                opacity: 0.5,
                textAlign: 'center',
                marginTop: '16px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                HH Goa 2026 · {state.format === 'pfp' ? 'PFP Frame · 1080×1080' : 'Builder ID · 1080×1350'}
              </p>
            </div>
          )}

          {!state.isGenerating && !state.generatedImage && (
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'rgba(0,63,53,0.08)',
                margin: '0 auto 16px',
              }} />
              <p style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: 'var(--green)',
                opacity: 0.45,
              }}>
                Your generated frame will appear here
              </p>
            </div>
          )}
        </section>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .generator-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
