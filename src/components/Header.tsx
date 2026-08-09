interface HeaderProps {
  showReset: boolean;
  onReset: () => void;
}

export function Header({ showReset, onReset }: HeaderProps) {
  return (
    <header style={{
      position: 'relative',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      background: 'var(--green-dark, #003F35)',
      color: 'var(--cream, #F5F0E3)',
      zIndex: 10,
    }}>
      {/* Yellow top strip */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--yellow, #FFD400)' }} />

      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Logo mark */}
        <div style={{
          width: '38px',
          height: '38px',
          background: 'var(--yellow, #FFD400)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"Inter", sans-serif',
          fontWeight: 900,
          fontSize: '16px',
          color: 'var(--green-deep, #002B24)',
          letterSpacing: '-0.02em',
        }}>
          HH
        </div>

        <div>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '6px',
            fontFamily: '"Inter", sans-serif',
            fontWeight: 900,
            fontSize: '20px',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            HH GOA
            <span style={{ color: 'var(--pink, #FF2F6D)', fontSize: '16px' }}>'26</span>
          </div>
          <div className="header-tagline" style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '9px',
            fontWeight: 500,
            color: 'var(--cream, #F5F0E3)',
            opacity: 0.45,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            lineHeight: 1.2,
          }}>
            Identity Frame Generator
          </div>
        </div>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <div className="header-badge" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          fontWeight: 600,
          color: 'var(--cream, #F5F0E3)',
          opacity: 0.6,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--yellow, #FFD400)',
            boxShadow: '0 0 0 3px rgba(255,212,0,0.2)',
          }} />
          Goa · Oct 2026
        </div>

        {showReset && (
          <button
            onClick={onReset}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(245,240,227,0.06)',
              border: '1px solid rgba(245,240,227,0.3)',
              color: 'var(--cream, #F5F0E3)',
              padding: '8px 16px',
              cursor: 'pointer',
              fontSize: '12px',
              fontFamily: '"JetBrains Mono", monospace',
              letterSpacing: '0.08em',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--yellow, #FFD400)';
              e.currentTarget.style.borderColor = 'var(--yellow, #FFD400)';
              e.currentTarget.style.color = 'var(--green-deep, #002B24)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(255,240,227,0.06)';
              e.currentTarget.style.borderColor = 'rgba(245,240,227,0.3)';
              e.currentTarget.style.color = 'var(--cream, #F5F0E3)';
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7" />
              <path d="M3 4v5h5" />
            </svg>
            Start Over
          </button>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .header-tagline { display: none; }
          .header-badge { display: none; }
        }
      `}</style>
    </header>
  );
}