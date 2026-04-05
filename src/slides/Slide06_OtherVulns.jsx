import SlideWrapper from '../components/SlideWrapper'
import VulnBadge from '../components/VulnBadge'
import CaseCard from '../components/CaseCard'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp } from '../variants'

const vulns = [
  {
    tag: 'CSRF',
    title: 'Cross-Site Request Forgery',
    desc: 'Forged cross-site requests can perform actions on a logged-in user\'s account without their knowledge.',
    case: 'GitHub 2008',
    fix: 'Anti-CSRF tokens',
  },
  {
    tag: 'CORS',
    title: 'Cross-Origin Resource Sharing',
    desc: 'APIs set Access-Control-Allow-Origin: * allowing any website to read private responses.',
    case: 'HackerOne, widespread',
    fix: 'Allowlist only trusted origins',
  },
  {
    tag: 'DIR TRAVERSAL',
    title: 'Directory Traversal',
    desc: 'Attackers read VPN credentials by traversing the file system via URL parameters.',
    case: 'Fortinet CVE-2018-13379',
    fix: 'Validate and sanitize file paths',
  },
]

export default function Slide06({ direction }) {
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
        <motion.h2 variants={fadeUp} style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(42px, 6vw, 56px)',
          lineHeight: 1.1,
          marginBottom: '48px',
          color: '#fff',
          textAlign: 'center',
        }}>
          Other Vulnerabilities
        </motion.h2>

        {/* Three cards grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {vulns.map((vuln, i) => (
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
                padding: '28px',
                transition: 'all 0.3s ease',
              }}>
              {/* Tag */}
              <VulnBadge label={vuln.tag} />

              {/* Title */}
              <p style={{
                fontSize: '16px',
                fontWeight: 500,
                color: '#fff',
                marginTop: '16px',
                marginBottom: '12px',
              }}>
                {vuln.title}
              </p>

              {/* Description */}
              <p style={{
                fontSize: '13px',
                color: '#888',
                lineHeight: 1.6,
                marginBottom: '16px',
              }}>
                {vuln.desc}
              </p>

              {/* Case */}
              <p style={{
                fontSize: '11px',
                color: '#555',
                fontFamily: "'JetBrains Mono', monospace",
                marginBottom: '12px',
              }}>
                Case: {vuln.case}
              </p>

              {/* Fix */}
              <p style={{
                fontSize: '12px',
                color: '#00b4d8',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 500,
              }}>
                Fix: {vuln.fix}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </SlideWrapper>
  )
}
