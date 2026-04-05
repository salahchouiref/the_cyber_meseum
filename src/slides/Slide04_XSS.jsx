import SlideWrapper from '../components/SlideWrapper'
import VulnBadge from '../components/VulnBadge'
import CompanyBadge from '../components/CompanyBadge'
import LossBadge from '../components/LossBadge'
import CaseCard from '../components/CaseCard'
import SourceLine from '../components/SourceLine'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'

export default function Slide04({ direction }) {
  return (
    <SlideWrapper direction={direction}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          width: '100%',
          maxWidth: '900px',
          padding: '0 60px',
          textAlign: 'center',
        }}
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
          CASE 02 — CROSS-SITE SCRIPTING
        </motion.p>

        {/* Heading */}
        <motion.h2 variants={fadeUp} style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(48px, 7vw, 64px)',
          lineHeight: 1.1,
          marginBottom: '24px',
          color: '#fff',
        }}>
          British Airways, 2018
        </motion.h2>

        {/* Badges */}
        <motion.div variants={fadeUp} style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}>
          <VulnBadge label="Cross-Site Scripting" />
          <CompanyBadge label="British Airways" />
          <LossBadge label="$20 Million" />
        </motion.div>

        {/* Attack diagram */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '24px',
          marginBottom: '48px',
          flexWrap: 'wrap',
        }}>
          {/* Box 1 */}
          <motion.div variants={fadeUp} style={{
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '8px',
            padding: '16px 24px',
            background: 'rgba(255,255,255,0.05)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
          }}>
            BA Website
          </motion.div>

          {/* Arrow + text */}
          <motion.div variants={fadeUp} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <svg width="40" height="2" style={{ opacity: 0.6 }}>
              <motion.line
                x1="0"
                y1="1"
                x2="40"
                y2="1"
                stroke="#e63946"
                strokeWidth="2"
                strokeDasharray="40"
                initial={{ strokeDashoffset: 40 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              />
            </svg>
            <p style={{
              fontSize: '11px',
              color: '#e63946',
              fontFamily: "'JetBrains Mono', monospace",
              whiteSpace: 'nowrap',
            }}>
              22 lines injected
            </p>
          </motion.div>

          {/* Box 2 (hostile) */}
          <motion.div variants={fadeUp} style={{
            border: '2px solid #e63946',
            borderRadius: '8px',
            padding: '16px 24px',
            background: 'rgba(230,57,70,0.1)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#e63946',
          }}>
            ba.com ↦ attacker
          </motion.div>
        </motion.div>

        {/* Bullet points */}
        <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{
          marginBottom: '32px',
        }}>
          {[
            'Attackers injected 22 lines of malicious JavaScript into BA\'s payment page',
            'Every customer who typed card details unknowingly sent a copy to hackers',
            '429,000+ customers\' names, addresses, full card numbers and CVVs stolen',
            'Active for 15 days — discovered only because a third party reported it',
          ].map((point, i) => (
            <motion.div key={i} variants={fadeUp} style={{
              display: 'flex',
              gap: '12px',
              marginBottom: '12px',
              justifyContent: 'center',
            }}>
              <span style={{ color: '#e63946', minWidth: '20px' }}>—</span>
              <p style={{ fontSize: '14px', color: '#ccc', lineHeight: 1.6, maxWidth: '500px' }}>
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
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <CaseCard
            title="Root Cause"
            items={[
              'No file integrity monitoring',
              'Third-party JS without validation',
              'No CSP headers',
            ]}
          />
          <CaseCard
            title="Lesson"
            items={[
              'Implement Content Security Policy',
              'Monitor JS for unauthorized changes',
              'Enable MFA on sensitive accounts',
            ]}
          />
        </motion.div>

        <SourceLine sources={['ICO Penalty Notice Oct 2020', 'Wikipedia', 'RiskIQ']} />
      </motion.div>
    </SlideWrapper>
  )
}
