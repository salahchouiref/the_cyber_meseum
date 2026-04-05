export default function LossBadge({ label }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      fontWeight: 500,
      color: '#ffffff',
      background: '#e63946',
      borderRadius: '4px',
      padding: '3px 10px',
      letterSpacing: '0.04em',
      display: 'inline-block',
    }}>
      {label}
    </span>
  )
}
