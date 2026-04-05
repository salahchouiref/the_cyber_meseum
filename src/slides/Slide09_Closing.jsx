import SlideWrapper from '../components/SlideWrapper'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'

const closingLines = [
  '147 million people.',
  'One missing update.',
  '',
  'Every record is a person.',
  'Every line of code is a decision.',
  '',
  'Build things that work.',
  'Build them for the people who trust you.',
]

export default function Slide09({ direction }) {
  return (
    <SlideWrapper direction={direction}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          textAlign: 'center',
          maxWidth: '700px',
          padding: '0 40px',
        }}
      >
        {/* Main text */}
        {closingLines.map((line, i) => {
          const isLarge = i >= 6
          const isHighlight = i >= 6

          return (
            <motion.div key={i} variants={fadeUp} style={{
              fontFamily: isLarge ? "'DM Serif Display', serif" : "'Inter', sans-serif",
              fontSize: isLarge ? 'clamp(28px, 5vw, 36px)' : 'clamp(20px, 4vw, 28px)',
              color: isHighlight ? '#fff' : '#999',
              lineHeight: 1.8,
              marginBottom: line === '' ? '32px' : '0',
              fontWeight: isLarge ? 400 : 400,
            }}>
              {line || '\u00A0'}
            </motion.div>
          )
        })}

        {/* Citation pills */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            marginTop: '64px',
            flexWrap: 'wrap',
          }}
        >
          {[
            { label: 'OWASP.org', icon: '📖' },
            { label: 'CSO Online', icon: '📰' },
            { label: 'ICO Penalty', icon: '⚖️' },
          ].map((citation, i) => (
            <motion.div key={i} variants={fadeUp} style={{
              border: '1px solid rgba(230,57,70,0.4)',
              borderRadius: '20px',
              padding: '8px 16px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px',
              color: '#e63946',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              {citation.label}
            </motion.div>
          ))}
        </motion.div>

        {/* Final message */}
        <motion.p
          variants={fadeUp}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#2a2a2a',
            marginTop: '64px',
            letterSpacing: '0.08em',
          }}
        >
          presentation complete
        </motion.p>
      </motion.div>
    </SlideWrapper>
  )
}
