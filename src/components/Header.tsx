interface HeaderProps {
  showReset: boolean;
  onReset: () => void;
}

export function Header({ showReset, onReset }: HeaderProps) {
  return (
    <header style={{
      position: 'relative',
      height: '56px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      background: 'var(--green-dark, #003F35)',
      color: 'var(--cream, #F5F0E3)',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--yellow, #FFD400)' }} />
      <div style={{
        fontWeight: 900,
        fontSize: '21px',
        fontFamily: '"Inter", sans-serif',
        letterSpacing: '-0.02em',
        lineHeight: 1,
      }}>
        HH GOA <span style={{ color: 'var(--pink, #FF2F6D)' }}>'26</span>
      </div>
      {showReset && (
        <button
          onClick={onReset}
          style={{
            background: 'none',
            border: '1px solid rgba(245,240,227,0.4)',
            color: 'var(--cream, #F5F0E3)',
            padding: '7px 16px',
            cursor: 'pointer',
            fontSize: '12px',
            fontFamily: '"JetBrains Mono", monospace',
            letterSpacing: '0.08em',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'var(--yellow)';
            e.currentTarget.style.borderColor = 'var(--yellow)';
            e.currentTarget.style.color = 'var(--green-deep)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'none';
            e.currentTarget.style.borderColor = 'rgba(245,240,227,0.4)';
            e.currentTarget.style.color = 'var(--cream)';
          }}
        >
          START OVER
        </button>
      )}
    </header>
  );
}