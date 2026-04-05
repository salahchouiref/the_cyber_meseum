import SlideWrapper from '../components/SlideWrapper'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'

const patterns = [
  {
    num: '01',
    title: 'Never trust user input',
    examples: 'SQL Injection · XSS · Directory Traversal',
  },
  {
    num: '02',
    title: 'Always verify identity',
    examples: 'IDOR · CSRF · CORS',
  },
  {
    num: '03',
    title: 'Never stop maintaining',
    examples: 'Equifax (unpatched) · Optus (forgotten API) · Fortinet (known CVE)',
  },
]

export default function Slide07({ direction }) {
  return (
    <SlideWrapper direction={direction}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          width: '100%',
          maxWidth: '800px',
          padding: '0 60px',
          textAlign: 'center',
        }}
      >
        {/* Pattern rows */}
        {patterns.map((pattern, i) => (
          <motion.div key={i} variants={fadeUp} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '40px',
            marginBottom: '56px',
            fontSize: '16px',
          }}>
            {/* Number */}
            <p style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 'clamp(64px, 12vw, 96px)',
              color: '#e63946',
              lineHeight: 1,
              minWidth: '110px',
              marginTop: '-8px',
            }}>
              {pattern.num}
            </p>

            {/* Content */}
            <div style={{ flex: 1, textAlign: 'left' }}>
              <p style={{
                fontSize: 'clamp(18px, 2vw, 24px)',
                fontWeight: 500,
                color: '#fff',
                marginBottom: '10px',
                lineHeight: 1.4,
              }}>
                {pattern.title}
              </p>
              <p style={{
                fontSize: 'clamp(12px, 1.4vw, 15px)',
                color: '#888',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.05em',
              }}>
                {pattern.examples}
              </p>
            </div>
          </motion.div>
        ))}

        {/* Bottom quote */}
        <motion.p
          variants={fadeUp}
          style={{
            marginTop: '64px',
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(28px, 5vw, 40px)',
            color: '#fff',
            fontWeight: 400,
            lineHeight: 1.4,
          }}
        >
          Security is not a feature.
          <br />
          It is a foundation.
        </motion.p>
      </motion.div>
    </SlideWrapper>
  )
}
