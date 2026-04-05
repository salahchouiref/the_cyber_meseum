import SlideWrapper from '../components/SlideWrapper'
import VulnBadge from '../components/VulnBadge'
import CompanyBadge from '../components/CompanyBadge'
import LossBadge from '../components/LossBadge'
import CaseCard from '../components/CaseCard'
import SourceLine from '../components/SourceLine'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'

const codeLines = [
  "// What the developer expected:",
  "SELECT * FROM users WHERE name = 'Alice';",
  "",
  "// What the attacker sent:",
  "SELECT * FROM users WHERE name = '' OR '1'='1';",
  "//                                   ^^^^^^^^^^",
  "//                              always true — ALL records",
  "",
  "// The fix:",
  "db.query(\"SELECT * FROM users WHERE name = ?\", [input]);",
  "//                                         ^",
  "//                              parameterized — safe",
]

export default function Slide03({ direction }) {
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
            CASE 01 — SQL INJECTION
          </motion.p>

          {/* Heading */}
          <motion.h2 variants={fadeUp} style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(48px, 7vw, 64px)',
            lineHeight: 1.1,
            marginBottom: '24px',
            color: '#fff',
          }}>
            Equifax, 2017
          </motion.h2>

          {/* Badges */}
          <motion.div variants={fadeUp} style={{
            display: 'flex',
            gap: '12px',
            marginBottom: '28px',
            flexWrap: 'wrap',
          }}>
            <VulnBadge label="SQL Injection" />
            <CompanyBadge label="Equifax" />
            <LossBadge label="$1.38 Billion" />
          </motion.div>

          {/* Bullet points */}
          <motion.div variants={staggerContainer} initial="hidden" animate="show" style={{
            marginBottom: '32px',
          }}>
            {[
              'Attackers sent malicious commands disguised as normal website input',
              'The database obeyed — nobody validated whether input was safe',
              '9,000+ database queries ran undetected for 76 days',
              '147.9 million Americans\' Social Security numbers, addresses stolen',
            ].map((point, i) => (
              <motion.div key={i} variants={fadeUp} style={{
                display: 'flex',
                gap: '12px',
                marginBottom: '14px',
              }}>
                <span style={{ color: '#e63946', minWidth: '20px' }}>—</span>
                <p style={{ fontSize: 'clamp(14px, 1.6vw, 18px)', color: '#ccc', lineHeight: 1.6 }}>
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
                'Unpatched Apache Struts CVE-2017-5638',
                'Patch available for months — not applied',
              ]}
            />
            <CaseCard
              title="Lesson"
              items={[
                'Use parameterized queries',
                'Never trust user input',
                'Apply patches immediately',
              ]}
            />
          </motion.div>

          <SourceLine sources={['CSO Online', 'Wikipedia', 'FTC settlement']} />
        </motion.div>

        {/* Right column: code */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{
            background: 'rgba(0,0,0,0.5)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            padding: '24px',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: '#888',
            lineHeight: 1.8,
            overflowX: 'auto',
          }}
        >
          {codeLines.map((line, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              style={{
                color: line.includes('//') ? '#555' : line.includes("'1'='1'") ? '#e63946' : '#00b4d8',
                whiteSpace: 'pre',
              }}
            >
              {line || '\n'}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SlideWrapper>
  )
}
