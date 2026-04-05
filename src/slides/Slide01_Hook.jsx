import SlideWrapper from '../components/SlideWrapper'
import AnimatedNumber from '../components/AnimatedNumber'
import { motion } from 'framer-motion'
import { staggerContainer, fadeUp, scaleUp } from '../variants'

export default function Slide01({ direction }) {
  return (
    <SlideWrapper direction={direction}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="show"
        style={{
          textAlign: 'center',
          maxWidth: '800px',
          padding: '0 40px',
        }}
      >
        {/* Eyebrow */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '11px',
          color: '#e63946',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '32px',
        }}>
          Engineering Failures & Lessons Learned
        </motion.p>

        {/* Giant animated number */}
        <motion.div variants={scaleUp} style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(72px, 14vw, 160px)',
          lineHeight: 1,
          color: '#ffffff',
          marginBottom: '24px',
        }}>
          <AnimatedNumber target={147000000} duration={2500} />
        </motion.div>

        {/* Subtitle */}
        <motion.p variants={fadeUp} style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '13px',
          color: '#555',
          letterSpacing: '0.08em',
          marginBottom: '48px',
        }}>
          Americans whose data was stolen — Equifax, 2017
        </motion.p>

        {/* Divider line */}
        <motion.div variants={fadeUp} style={{
          width: '40px', height: '1px',
          background: '#e63946',
          margin: '0 auto 32px',
        }} />

        {/* Hook text */}
        <motion.p variants={fadeUp} style={{
          fontSize: '18px',
          color: '#888',
          lineHeight: 1.8,
          maxWidth: '560px',
          margin: '0 auto',
        }}>
          One missing software update. One ignored warning.
          <br />
          <span style={{ color: '#fff' }}>147 million people paid the price.</span>
        </motion.p>

        {/* Keyboard hint */}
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
          press → to navigate
        </motion.p>
      </motion.div>
    </SlideWrapper>
  )
}
