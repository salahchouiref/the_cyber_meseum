export default function CompanyBadge({ label }) {
  return (
    <span style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '11px',
      fontWeight: 500,
      color: '#00b4d8',
      background: 'rgba(0,180,216,0.1)',
      border: '1px solid rgba(0,180,216,0.25)',
      borderRadius: '4px',
      padding: '3px 10px',
      letterSpacing: '0.05em',
      display: 'inline-block',
    }}>
      {label}
    </span>
  )
}
