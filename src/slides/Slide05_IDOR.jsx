import SlideWrapper from '../components/SlideWrapper'
import VulnBadge from '../components/VulnBadge'
import CompanyBadge from '../components/CompanyBadge'
import LossBadge from '../components/LossBadge'
import CaseCard from '../components/CaseCard'
import SourceLine from '../components/SourceLine'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'
import { useState, useEffect } from 'react'

export default function Slide05({ direction }) {
  const [displayCount, setDisplayCount] = useState(0)
  const [isAnimating, setIsAnimating] = useState(true)

  useEffect(() => {
    if (!isAnimating) return
    
    let startTime
    const animateCounter = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min(
        (timestamp - startTime) / 2000,
        1
      )
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayCount(Math.floor(eased * 9800000))
      if (progress < 1) {
        requestAnimationFrame(animateCounter)
      } else {
        setIsAnimating(false)
      }
    }

    requestAnimationFrame(animateCounter)
  }, [isAnimating])

  return (
    <SlideWrapper direction={direction}>
      <motion.div
        style={{
          width: '100%',
          height: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          padding: '60px',
          alignItems: 'center',
        }}
      >
        {/* Left column */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {/* Eyebrow */}
          <motion.p variants={fadeUp} style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '10px',
            color: '#e63946',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}>
            CASE 03 — INSECURE DIRECT OBJECT REFERENCE
          </motion.p>

          {/* Heading */}
          <motion.h2 variants={fadeUp} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(42px, 6vw, 56px)',
            lineHeight: 1.1,
            marginBottom: '20px',
            color: '#fff',
          }}>
            Optus, 2022
          </motion.h2>

          {/* Badges */}
          <motion.div variants={fadeUp} style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '28px',
            flexWrap: 'wrap',
          }}>
            <VulnBadge label="IDOR" />
            <CompanyBadge label="Optus" />
            <LossBadge label="$145 Million" />
          </motion.div>

          {/* Bullet points */}
          <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{
            marginBottom: '32px',
          }}>
            {[
              'An API gateway was left open to the internet — no authentication required',
              'Customer IDs were sequential integers: 1, 2, 3… attacker just counted',
              'An automated script downloaded 9.8 million records — a third of Australia\'s population',
              'Vulnerability introduced 2018, partially fixed 2021, exploited 2022',
            ].map((point, i) => (
              <motion.div key={i} variants={fadeUp} style={{
                display: 'flex',
                gap: '12px',
                marginBottom: '12px',
              }}>
                <span style={{ color: '#e63946', minWidth: '20px' }}>—</span>
                <p style={{ fontSize: '14px', color: '#ccc', lineHeight: 1.6 }}>
                  {point}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Case cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            style={{
              display: 'flex',
              gap: '16px',
              marginBottom: '20px',
            }}
          >
            <CaseCard
              title="Root Cause"
              items={[
                'API had no authentication',
                'Sequential, guessable IDs',
                'No rate-limiting or anomaly detection',
              ]}
            />
            <CaseCard
              title="Lesson"
              items={[
                'Authenticate every endpoint',
                'Use random UUIDs',
                'Audit and decommission dormant APIs',
              ]}
            />
          </motion.div>

          <SourceLine sources={['ACMA court filing 2024', 'The Register', 'Wikipedia']} />
        </motion.div>

        {/* Right column: animated counter */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '12px',
            padding: '40px 24px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '14px',
            color: '#888',
            lineHeight: 2.4,
          }}
        >
          {[0, 1, 2, 3, 4, 5].map((i, idx) => (
            <motion.div key={i} variants={fadeUp} style={{
              display: 'flex',
              justifyContent: 'space-between',
              color: idx < 3 ? '#00b4d8' : idx < 5 ? '#e63946' : '#00b4d8',
            }}>
              <span>contactId: {String(i === 5 ? 9800000 : i + 1).padStart(7, '0')}</span>
              <span style={{ color: idx < 5 ? '#00b4d8' : '#e63946' }}>
                {idx < 5 ? '→ customer data ✓' : '→ customer data ✓'}
              </span>
            </motion.div>
          ))}
          <motion.div
            variants={fadeUp}
            style={{
              textAlign: 'center',
              marginTop: '24px',
              fontSize: '16px',
              color: '#e63946',
              fontWeight: 500,
            }}
          >
            Not sophisticated.
            <br />
            Not advanced.
            <br />
            Just counting.
          </motion.div>
        </motion.div>
      </motion.div>
    </SlideWrapper>
  )
}
