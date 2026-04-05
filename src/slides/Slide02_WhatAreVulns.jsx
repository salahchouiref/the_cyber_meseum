import SlideWrapper from '../components/SlideWrapper'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'

const concepts = [
  { code: 'SQLi', label: 'SQL Injection', desc: 'Malicious commands disguised as input' },
  { code: 'XSS', label: 'Cross-Site Scripting', desc: 'Injected scripts that run in your browser' },
  { code: 'IDOR', label: 'Insecure Direct Object Ref.', desc: 'Accessing data you were never meant to see' },
  { code: '...', label: 'CSRF · CORS · Traversal', desc: 'Identity forgery, permission bypass, file theft' },
]

export default function Slide02({ direction }) {
  return (
    <SlideWrapper direction={direction}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          width: '100%',
          maxWidth: '1200px',
          padding: '0 60px',
        }}
      >
        {/* Heading */}
        <motion.h1 variants={fadeUp} style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(56px, 10vw, 84px)',
          lineHeight: 1.1,
          marginBottom: '16px',
          color: '#fff',
        }}>
          The doors we forget to lock.
        </motion.h1>

        {/* Subheading */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 'clamp(11px, 1.4vw, 14px)',
          color: '#666',
          letterSpacing: '0.1em',
          marginBottom: '60px',
        }}>
          // OWASP Top 10 — recurring failures, documented since 2003
        </motion.p>

        {/* Concept cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '20px',
          }}
        >
          {concepts.map((concept, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              whileHover={{
                background: 'rgba(255,255,255,0.06)',
                borderColor: 'rgba(255,255,255,0.12)',
              }}
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '12px',
                padding: '24px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}>
              <p style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '16px',
                fontWeight: 500,
                color: '#e63946',
                marginBottom: '12px',
              }}>
                {concept.code}
              </p>
              <p style={{
                fontSize: '14px',
                fontWeight: 500,
                color: '#fff',
                marginBottom: '8px',
              }}>
                {concept.label}
              </p>
              <p style={{
                fontSize: '12px',
                color: '#888',
                lineHeight: 1.5,
              }}>
                {concept.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SlideWrapper>
  )
}
