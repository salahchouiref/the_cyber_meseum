import { motion } from 'framer-motion'
import { fadeUp } from '../variants'

export default function CaseCard({ title, items }) {
  return (
    <motion.div variants={fadeUp} style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderRadius: '10px',
      padding: '20px 24px',
      flex: 1,
    }}>
      <p style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px',
        fontWeight: 500,
        color: '#555',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        marginBottom: '12px',
      }}>
        {title}
      </p>
      {items.map((item, i) => (
        <p key={i} style={{
          fontSize: '14px',
          color: '#ccc',
          lineHeight: 1.6,
          marginBottom: i < items.length - 1 ? '8px' : 0,
        }}>
          {item}
        </p>
      ))}
    </motion.div>
  )
}
