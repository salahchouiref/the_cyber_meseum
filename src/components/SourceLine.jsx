export default function SourceLine({ sources }) {
  return (
    <p style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: '10px',
      color: '#333',
      marginTop: '24px',
      letterSpacing: '0.03em',
    }}>
      // sources: {sources.join(' · ')}
    </p>
  )
}
