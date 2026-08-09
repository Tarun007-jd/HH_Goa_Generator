import { UploadZone } from './UploadZone';
import { TITLES } from '../utils/generator/builderTitles';

interface LandingHeroProps {
  onFile: (file: File) => void;
  error?: string | null;
}

// Marquee strip component
function Marquee({ items, speed = 40, reverse = false }: {
  items: string[];
  speed?: number;
  reverse?: boolean;
}) {
  const text = items.join(' · ') + ' · ';
  const duration = `${items.join('').length / speed * 10}s`;

  return (
    <div style={{
      overflow: 'hidden',
      whiteSpace: 'nowrap',
      width: '100%',
    }}>
      <style>{`
        @keyframes marquee-fwd {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-rev {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-inner { animation: none !important; }
        }
      `}</style>
      <div
        className="marquee-inner"
        style={{
          display: 'inline-block',
          animation: `${reverse ? 'marquee-rev' : 'marquee-fwd'} ${duration} linear infinite`,
        }}
      >
        <span>{text}{text}</span>
      </div>
    </div>
  );
}

export function LandingHero({ onFile, error }: LandingHeroProps) {
  const coordItems = [
    'OCT 28', 'OCT 29', 'OCT 30', 'OCT 31', '2026', 'GOA',
    '15.2993° N', '74.1240° E', 'LESS NOISE. MORE SIGNAL.', 'HHGOA.COM',
  ];

  return (
    <main>
      {/* ===== HERO BLOCK ===== */}
      <section style={{
        background: 'var(--green-dark)',
        paddingTop: '56px',
        paddingBottom: '0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Top yellow line */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '5px', background: 'var(--yellow)' }} />

        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 24px 52px' }}>
          {/* Eyebrow */}
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--yellow)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '24px',
            opacity: 0.85,
          }}>
            Goa, India · 28–31 Oct 2026 · 247 Builders
          </p>

          {/* Main heading */}
          <h1 style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: 'clamp(56px, 10vw, 104px)',
            fontWeight: 900,
            lineHeight: 0.92,
            letterSpacing: '-3px',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0 18px',
            alignItems: 'baseline',
          }}>
            <span style={{ color: 'var(--yellow)' }}>HH GOA</span>
            <span style={{ color: 'var(--pink)' }}>'26</span>
          </h1>

          {/* Subhead */}
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 'clamp(22px, 3.5vw, 38px)',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'var(--cream)',
            opacity: 0.85,
            marginBottom: '36px',
            letterSpacing: '-0.5px',
            lineHeight: 1.2,
          }}>
            Build your identity.
          </h2>

          {/* Steps */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}>
            {['Upload a Photo', 'Generate', 'Share to X'].map((s, i) => (
              <span key={s} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: 'var(--cream)',
                  opacity: 0.6,
                  letterSpacing: '0.03em',
                }}>
                  {s}
                </span>
                {i < 2 && <span style={{ color: 'var(--yellow)', opacity: 0.4 }}>·</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Builder titles marquee */}
        <div style={{
          borderTop: '1px solid rgba(245,240,227,0.1)',
          borderBottom: '1px solid rgba(245,240,227,0.1)',
          padding: '10px 0',
          background: 'rgba(0,0,0,0.15)',
        }}>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--yellow)',
            letterSpacing: '0.08em',
          }}>
            <Marquee items={['» ' + TITLES[0], ...TITLES.slice(1).map(t => '» ' + t)]} speed={30} />
          </p>
        </div>

        {/* Coordinates marquee */}
        <div style={{
          padding: '8px 0',
          background: 'rgba(0,0,0,0.08)',
        }}>
          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '11px',
            fontWeight: 400,
            color: 'var(--cream)',
            opacity: 0.5,
            letterSpacing: '0.1em',
          }}>
            <Marquee items={coordItems} speed={20} reverse />
          </p>
        </div>
      </section>

      {/* ===== UPLOAD SECTION ===== */}
      <section style={{
        background: 'var(--cream)',
        padding: '52px 24px 64px',
      }}>
        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <UploadZone onFile={onFile} error={error} />

          <p style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '11px',
            color: 'var(--green)',
            opacity: 0.4,
            textAlign: 'center',
            marginTop: '20px',
            letterSpacing: '0.06em',
          }}>
            NO LOGIN · NO SIGNUP · ONE PASS
          </p>
        </div>
      </section>

      {/* ===== WHAT YOU GET ===== */}
      <section style={{
        background: 'var(--cream-dark)',
        borderTop: '1px solid rgba(0,63,53,0.1)',
        padding: '44px 24px 56px',
      }}>
        <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <p style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--green)',
            opacity: 0.5,
            marginBottom: '28px',
          }}>
            What you'll get
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
          }}>
            {[
              {
                accent: 'var(--yellow)',
                title: 'PFP Frame',
                desc: 'A distinctive HH Goa branded profile frame for your X / Twitter avatar.',
                spec: '1080 × 1080 · PNG',
              },
              {
                accent: 'var(--pink)',
                title: 'Builder Pass',
                desc: 'A shareable identity card with your photo, name, stack, and builder title.',
                spec: '1080 × 1350 · PNG',
              },
            ].map((c) => (
              <div key={c.title} style={{
                background: 'var(--cream)',
                border: '1px solid rgba(0,63,53,0.12)',
                padding: '26px 24px',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 14px 30px rgba(0,63,53,0.12)';
                  e.currentTarget.style.borderColor = 'rgba(0,63,53,0.25)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(0,63,53,0.12)';
                }}
              >
                <div style={{
                  width: '32px',
                  height: '4px',
                  background: c.accent,
                  marginBottom: '18px',
                }} />
                <h3 style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '19px',
                  fontWeight: 700,
                  color: 'var(--green-dark)',
                  marginBottom: '8px',
                }}>
                  {c.title}
                </h3>
                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '15px',
                  color: 'var(--green)',
                  opacity: 0.75,
                  lineHeight: 1.6,
                  marginBottom: '14px',
                }}>
                  {c.desc}
                </p>
                <p style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '11px',
                  color: 'var(--green)',
                  opacity: 0.45,
                  letterSpacing: '0.06em',
                }}>
                  {c.spec}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
