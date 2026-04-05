export default function VulnBadge({ label }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      fontWeight: 500,
      color: '#e63946',
      background: 'rgba(230,57,70,0.12)',
      border: '1px solid rgba(230,57,70,0.3)',
      borderRadius: '4px',
      padding: '3px 10px',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      display: 'inline-block',
    }}>
      {label}
    </span>
  )
}
